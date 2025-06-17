import {
  Component,
  Inject,
  OnInit,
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
  ],
})
export class DgaEvaluationPageComponent implements OnInit {
  evaluationPage: EvaluationPage | undefined;
  userIpAddress: string = '';
  reasons: any[] = [];
  showReasons: any[] = [];
  en = $localize`:@@en:en`;
  isBrowser: boolean | undefined;
  isServer: boolean;
  selectedReasons: any[] = [];
  fullUrl: string = '';
  lastUpdate!: Date;
  showSuccessMessage: boolean = false;
  showSubQuestions: boolean = false;
  showHavePreviouslyProvidedFeedbackMsg: boolean = false;
  isProduction: boolean = environment.production;
  rate: number = 0;
  constructor(
    private readonly evaluationPageService: EvaluationPageService,
    private readonly ipAddressService: IpAddressService,
    @Inject(PLATFORM_ID) private platformId: Object,
    @Optional() @Inject('ORIGIN_URL') private originUrl: any
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.fullUrl = window.location.href;
      this.getUserIp();

      if (environment.production || environment.staging) {
        this.getReasons();
        this.getEvaluationCounts();
      }
    }
  }

  getUserIp() {
    this.ipAddressService.getUserIp().subscribe({
      next: (response) => {
        this.userIpAddress = response.ip;
      },
      error: (error) => {
        this.userIpAddress = '';
      },
    });
  }

  getReasons() {
    if (environment.production || environment.staging) {
      this.evaluationPageService.getReasons().subscribe({
        next: (response) => {
          this.reasons = response;
        },
        error: (error) => {},
      });
    }
  }

  answer: boolean = false;
  likeIt(answer: boolean): void {
    this.showReasons = this.reasons.filter((w) => w.showForYes == answer);
    this.showSubQuestions = true;

    this.answer = answer;
  }

  submit(): void {
    this.evaluationPage = {
      answer: this.answer,
      fullUrl: this.fullUrl,
      ipAddress: this.userIpAddress,
      ReasonIds: this.selectedReasons,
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
      complete: () => {},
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

  totalEvaluations: number = 0;
  yesCount: number = 0;

  getEvaluationCounts(): void {
    if (environment.production || environment.staging) {
      this.evaluationPageService.getEvaluationCounts(this.fullUrl).subscribe({
        next: (res) => {
          this.totalEvaluations = res.totalEvaluations;
          this.yesCount = res.yesCount;
          this.lastUpdate = res.latestPageUpdate;

          this.rate = this.getScaledYesCount(
            this.totalEvaluations,
            this.yesCount
          );
        },
        error: () => {},
        complete: () => {},
      });
    }
  }
  getScaledYesCount(total: number, yes: number): number {
    if (total === 0) return 0; // Avoid division by zero
    return Math.round((yes / total) * 5 * 10) / 10;
  }

  reset(): void {
    if (this.isBrowser) {
      this.fullUrl = window.location.href;
      this.showHavePreviouslyProvidedFeedbackMsg = false;
      this.showSubQuestions = false;
      this.showSuccessMessage = false;
    }
    if (this.isServer) {
      this.fullUrl = this.originUrl;
      this.showHavePreviouslyProvidedFeedbackMsg = false;
      this.showSubQuestions = false;
      this.showSuccessMessage = false;
    }
  }
}
