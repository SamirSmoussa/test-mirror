import {
  Component,
  Inject,
  OnInit,
  OnDestroy,
  Optional,
  PLATFORM_ID,
} from '@angular/core';
import {
  CommonModule,
  isPlatformBrowser,
  isPlatformServer,
} from '@angular/common';
import { CheckboxInputComponent } from '../../_forms/checkbox-input/checkbox-input.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EvaluationPageService } from '../../_services/evaluation-page.service';
import { IpAddressService } from '../../_services/ip-address.service';
import { EvaluationPage } from '../../_models/evaluation-page';
import { environment } from '../../../../environments/environment';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { StarRatingComponent } from '../../components/star-rating/star-rating.component';
import { PageVisitCounterComponent } from '../../components/page-visit-counter/page-visit-counter.component';
import { Router, NavigationEnd } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { DgaServiceRatingComponent } from '../dga-service-rating/dga-service-rating.component';
import { ServiceConfigurationService } from '../../_services/service-configuration.service';

@Component({
  selector: 'app-dga-evaluation-page',
  templateUrl: './dga-evaluation-page.component.html',
  styleUrls: ['./dga-evaluation-page.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CheckboxInputComponent,
    DgaButtonComponent,
    StarRatingComponent,
    PageVisitCounterComponent,
    DgaServiceRatingComponent
  ],
})
export class DgaEvaluationPageComponent implements OnInit, OnDestroy {
  // Component cleanup
  private destroy$ = new Subject<void>();

  // Platform detection
  isBrowser: boolean;
  isServer: boolean;
  isProduction: boolean = environment.production;

  // Localization
  en = $localize`:@@en:en`;

  // URL and routing
  url: string = '';
  isService!: boolean;
  isServiceDetails!: boolean;
  // isServiceWithRating!: boolean;
  fullUrl: string = '';
  serviceFullUrl: string = '';

  // Evaluation data
  evaluationPage: EvaluationPage | undefined;
  userIpAddress: string = '';
  reasons: any[] = [];
  showReasons: any[] = [];
  selectedReasons: any[] = [];
  answer: boolean = false;
  comment: string = '';
  selectedGender: string = '';

  // UI state
  showSuccessMessage: boolean = false;
  showSubQuestions: boolean = false;
  showHavePreviouslyProvidedFeedbackMsg: boolean = false;

  // Statistics
  rate: number = 0;
  totalEvaluations: number = 0;
  yesCount: number = 0;
  lastUpdate!: Date;

  constructor(
    private readonly evaluationPageService: EvaluationPageService,
    private readonly ipAddressService: IpAddressService,
    private readonly serviceConfig: ServiceConfigurationService,
    private readonly router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    @Optional() @Inject('ORIGIN_URL') private originUrl: any
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.initializeRouteWatcher();
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(){
      if (this.isBrowser) {
      this.updateUrlState();

      if (environment.production || environment.staging) {
        this.getReasons();
        this.getEvaluationCounts();
      }
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeRouteWatcher(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.updateUrlState();
        this.resetComponentState();

        if (this.isBrowser && (environment.production || environment.staging)) {
          this.getEvaluationCounts();
        }
      });
  }

  private updateUrlState(): void {
    this.url = this.router.url;

    // this.isService = this.url.startsWith('/services/') || this.url.includes('/services/') 
    // || this.url.includes('/request-visit') || this.url.includes('/communication-channels')
    // || this.url.includes('/request-service/request-non-networked-water-license');

    this.isServiceDetails = this.serviceConfig.isServiceDetails(this.url);
    this.isService = this.serviceConfig.isServicePageWithRating(this.url);
    const ratingPath = this.serviceConfig.getRatingUrl(this.url);
  
    // console.log("yyyyyy router.url: " + this.url);
    // console.log("yyyyyy ratingPath: " + ratingPath);
    // console.log("yyyyyy isServiceDetails? " + this.isServiceDetails);
    // console.log("yyyyyy isService? " + this.isService);

    if (ratingPath) {
      // Use window.location.pathname to get the FULL path with language
      const fullPath = this.isBrowser ? window.location.pathname : this.url;
      const languagePrefix = this.extractLanguagePrefix(fullPath);
      const fullRatingPath = languagePrefix + ratingPath;
      
      // console.log("yyyyyy fullPath: " + fullPath);
      // console.log("yyyyyy xxxxxx languagePrefix: " + languagePrefix);
      // console.log("yyyyyy fullRatingPath: " + fullRatingPath);
  
      this.serviceFullUrl = this.isBrowser ? 
        window.location.origin + fullRatingPath : 
        (this.originUrl ? new URL(this.originUrl).origin + fullRatingPath : fullRatingPath);
    } 
  
    if (this.isBrowser) {
      this.fullUrl = window.location.href;
    } else if (this.isServer && this.originUrl) {
      this.fullUrl = this.originUrl;
    }
  
    // console.log("yyyyyy serviceFullUrl: " + this.serviceFullUrl);
    // console.log("yyyyyy fullUrl: " + this.fullUrl);
  }

  private extractLanguagePrefix(url: string): string {
    const match = url?.match(/^\/(ar|en)\//);
    return match ? `/${match[1]}` : '';
  }

  private resetComponentState(): void {
    this.showSuccessMessage = false;
    this.showSubQuestions = false;
    this.showHavePreviouslyProvidedFeedbackMsg = false;
    this.selectedReasons = [];
    this.answer = false;
    this.comment = '';
    this.selectedGender = '';
  }

  getUserIp(): Promise<void> {
    return new Promise((resolve) => {
      this.ipAddressService.getUserIp().subscribe({
        next: (response) => {
          this.userIpAddress = response.ip;
          resolve();
        },
        error: (error) => {
          this.userIpAddress = '';
          resolve(); // Still resolve to continue submission
        },
      });
    });
  }

  // getUserIp() {
  //   this.ipAddressService.getUserIp().subscribe({
  //     next: (response) => {
  //       this.userIpAddress = response.ip;
  //     },
  //     error: (error) => {
  //       this.userIpAddress = '';
  //     },
  //   });
  // }

  getReasons() {
    if (environment.production || environment.staging) {
      this.evaluationPageService.getReasons().subscribe({
        next: (response) => {
          this.reasons = response;
        },
        error: (error) => { },
      });
    }
  }

  likeIt(answer: boolean): void {
    this.showReasons = this.reasons.filter((w) => w.showForYes == answer);
    this.showSubQuestions = true;
    this.answer = answer;
  }

  submit(): void {
    // get IP only when submitting
    this.getUserIp().then(() => {
      this.evaluationPage = {
        answer: this.answer,
        fullUrl: this.fullUrl,
        ipAddress: this.userIpAddress,
        ReasonIds: this.selectedReasons,
        comment: this.comment,
        gender: this.selectedGender,
      };
  
      this.evaluationPageService.add(this.evaluationPage).subscribe({
        next: () => {
          this.showSubQuestions = false;
          this.showSuccessMessage = true;
          this.getEvaluationCounts();
        },
        error: (res) => {
          this.showSubQuestions = false;
          this.showHavePreviouslyProvidedFeedbackMsg = true;
        },
        complete: () => { },
      });
    });
  }

  onCheckboxChange(event: any) {
    let index = this.selectedReasons.findIndex((s) => s == event);

    if (index == -1) {
      this.selectedReasons = [...this.selectedReasons, event];
    } else {
      this.selectedReasons.splice(index, 1);
    }
  }

  // This is page evaluation
  getEvaluationCounts(): void {
    if (environment.production || environment.staging) {
      this.evaluationPageService.getEvaluationCounts(this.fullUrl).subscribe({
        next: (res) => {
          this.totalEvaluations = res.totalEvaluations;
          this.yesCount = res.yesCount;
          this.lastUpdate = res.latestPageUpdate;
          // this.rate = this.getScaledYesCount(this.totalEvaluations, this.yesCount);
        },
        error: () => { },
        complete: () => { },
      });
    }
  }

  getYesPercentage(): number {
    if (this.totalEvaluations === 0) return 0;
    return Math.round((this.yesCount / this.totalEvaluations) * 100);
  }

  // getScaledYesCount(total: number, yes: number): number {
  //   if (total === 0) return 0; // Avoid division by zero
  //   return Math.round((yes / total) * 5 * 10) / 10;
  // }

  reset(): void {
    if (this.isBrowser) {
      this.fullUrl = window.location.href;
      this.showHavePreviouslyProvidedFeedbackMsg = false;
      this.showSubQuestions = false;
      this.showSuccessMessage = false;
      this.comment = '';
      this.selectedGender = '';
    }
    if (this.isServer) {
      this.fullUrl = this.originUrl;
      this.showHavePreviouslyProvidedFeedbackMsg = false;
      this.showSubQuestions = false;
      this.showSuccessMessage = false;
      this.comment = '';
      this.selectedGender = '';
    }
  }
}