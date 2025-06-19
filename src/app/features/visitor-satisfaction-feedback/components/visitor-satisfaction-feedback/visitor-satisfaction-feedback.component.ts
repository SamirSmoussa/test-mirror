import { Component, Inject, PLATFORM_ID, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { VisitorSatisfactionFeedbackService } from '../../services/visitor-satisfaction-feedback.service';

import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-visitor-satisfaction-feedback',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    DgaPageContainerComponent,
    ContentComponent,
    DropdownInputComponent,
    DgaLoaderComponent
  ],
  templateUrl: './visitor-satisfaction-feedback.component.html',
  styleUrl: './visitor-satisfaction-feedback.component.scss'
})
export class VisitorSatisfactionFeedbackComponent implements OnInit, OnDestroy {
  // Language and localization
  language: string = $localize`:@@en:en`;
  en = $localize`:@@en:en`;
  isBrowser: boolean;
  showLogo = false;
  loaderForHigtestRatedContent: boolean = false;
  loaderForLowestRatedContent: boolean = false;


  // Page configuration
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: {
        en: 'Community Participation',
        ar: 'المشاركة المجتمعية'
      }, link: { path: '/community-participation' }
    }
  ];

  description: ILocalizedItem = {
    en: 'Share your opinion about our services through the Visitor Satisfaction Feedback Form.',
    ar: 'شاركنا رأيك في خدماتنا من خلال نموذج التغذية الراجعة لرضى الزوار.'
  };

  keywords: ILocalizedItem = {
    en: 'Visitor Feedback, Satisfaction, Feedback Form, Service Evaluation',
    ar: 'تغذية راجعة، رضا الزوار، نموذج تقييم، تقييم الخدمات'
  };

  pageName: ILocalizedItem = {
    en: 'Visitor Satisfaction Feedback',
    ar: 'التغذية الراجعة لرضى الزوار'
  };

  // Data properties
  selectedYear: number = new Date().getFullYear();
  satisfiedCount: number = 0;
  unsatisfiedCount: number = 0;
  satisfiedReasons: any
  unsatisfiedReasons: any
  lowestRatedContent: any
  highestRatedContent: any


  // Form and filter
  yearsList: { value: string; label: string }[] = [];

  monthList: { value: number; label: string }[] = [
    { value: 1, label: this.en === 'en' ? 'January' : 'يناير' },
    { value: 2, label: this.en === 'en' ? 'February' : 'فبراير' },
    { value: 3, label: this.en === 'en' ? 'March' : 'مارس' },
    { value: 4, label: this.en === 'en' ? 'April' : 'أبريل' },
    { value: 5, label: this.en === 'en' ? 'May' : 'مايو' },
    { value: 6, label: this.en === 'en' ? 'June' : 'يونيو' },
    { value: 7, label: this.en === 'en' ? 'July' : 'يوليو' },
    { value: 8, label: this.en === 'en' ? 'August' : 'أغسطس' },
    { value: 9, label: this.en === 'en' ? 'September' : 'سبتمبر' },
    { value: 10, label: this.en === 'en' ? 'October' : 'أكتوبر' },
    { value: 11, label: this.en === 'en' ? 'November' : 'نوفمبر' },
    { value: 12, label: this.en === 'en' ? 'December' : 'ديسمبر' }
  ];
  filterYears = this.fb.group({
    selectYear: ['']
  });

  filterLowest = this.fb.group({
    lowMonth: ['']
  });

  filterHighest = this.fb.group({
    highMonth: ['']
  });

  // Animation properties
  animatedSatisfiedWidth: number = 0;
  animatedUnsatisfiedWidth: number = 0;
  animatedSatisfiedCount: number = 0;
  animatedUnsatisfiedCount: number = 0;
  animatedTotalCount: number = 0;

  private animationFrameId?: number;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private fb: FormBuilder,
    private visitorService: VisitorSatisfactionFeedbackService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.setMetaTags();
    this.initializeYears();
    this.loadData(this.selectedYear.toString());


  }

  ngOnDestroy(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  // Computed properties
  get satisfiedPercentage(): number {
    const total = this.satisfiedCount + this.unsatisfiedCount;
    return total ? (this.satisfiedCount / total) * 100 : 0;
  }

  get unsatisfiedPercentage(): number {
    const total = this.satisfiedCount + this.unsatisfiedCount;
    return total ? (this.unsatisfiedCount / total) * 100 : 0;
  }

  get totalCount(): number {
    return this.satisfiedCount + this.unsatisfiedCount;
  }

  // Event handlers
  onYearChange(): void {
    this.filterHighest.reset();
    this.filterLowest.reset();
    const selectedYear = this.filterYears.get('selectYear')?.value;

    if (!selectedYear) {
      this.loadData(this.selectedYear.toString());
      return;
    }

    if (this.selectedYear === parseInt(selectedYear)) return;

    this.selectedYear = parseInt(selectedYear);
    this.loadData(selectedYear);
  }

  onHightRatedContentChange(): void {
    const selectedMonth = this.filterHighest.get('highMonth')?.value ?? '';
    console.log(selectedMonth);
    if (!selectedMonth) {
      this.loadHighestRatedContent(this.selectedYear.toString());
      return;
    }

    this.loadHighestRatedContentByMonth(this.selectedYear.toString(), selectedMonth);
  }

  onLowRatedContentChange(): void {
    const selectedMonth = this.filterLowest.get('lowMonth')?.value ?? '';
    console.log(selectedMonth);
    if (!selectedMonth) {
      this.loadLowestRatedContent(this.selectedYear.toString());
      return;
    }

    this.loadLowestRatedContentByMonth(this.selectedYear.toString(), selectedMonth);
  }

  // Private methods
  private setMetaTags(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  private initializeYears(): void {
    const currentYear = new Date().getFullYear();
    for (let year = 2024; year <= currentYear; year++) {
      this.yearsList.push({
        value: year.toString(),
        label: year.toString()
      });
    }
  }

  private loadData(year: string): void {
    this.showLogo = true;
    this.visitorService.getVisitorSatisfactionFeedbackByYear(year)
      .pipe(
        finalize(() => {
          this.showLogo = false;
        })
      )
      .subscribe({
        next: (response: any) => {
          this.satisfiedCount = response.satisfiedVisitors || 0;
          this.unsatisfiedCount = response.unsatisfiedVisitors || 0;
          this.satisfiedReasons = response.satisfiedReasons
          this.unsatisfiedReasons = response.unsatisfiedReasons
          this.startAnimation();
        },
        error: (error) => {
          console.error('Error loading data:', error);
        }
      });
    this.initLoadLowAndHigh(year);



  }

  initLoadLowAndHigh(year: string) {
    this.loadLowestRatedContent(year);
    this.loadHighestRatedContent(year);
  }
  loadLowestRatedContent(year: string) {
    this.lowestRatedContent = null;
    this.loaderForLowestRatedContent = true;
    this.visitorService.getLowestRatedContent(year)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.lowestRatedContent = response;
          this.loaderForLowestRatedContent = false;
        },
        error: (error) => {
          this.loaderForLowestRatedContent = false;
          console.error('Error loading data:', error);
        }
      });
  }
  loadHighestRatedContent(year: string) {
    this.highestRatedContent = null;
    this.loaderForHigtestRatedContent = true;
    this.visitorService.getHighestRatedContent(year)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.highestRatedContent = response;
          this.loaderForHigtestRatedContent = false;
        },
        error: (error) => {
          this.loaderForHigtestRatedContent = false;
          console.error('Error loading data:', error);
        }
      });
  }

  loadLowestRatedContentByMonth(year: string, month: string) {
    this.lowestRatedContent = null;
    this.loaderForLowestRatedContent = true;
    this.visitorService.getLowestRatedContentByMonth(year, month)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.lowestRatedContent = response;
          this.loaderForLowestRatedContent = false;
        },
        error: (error) => {
          this.loaderForLowestRatedContent = false;
          console.error('Error loading data:', error);
        }
      });
  }
  loadHighestRatedContentByMonth(year: string, month: string) {
    this.highestRatedContent = null;
    this.loaderForHigtestRatedContent = true;
    this.visitorService.getHighestRatedContentByMonth(year, month)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.highestRatedContent = response;
          this.loaderForHigtestRatedContent = false;
        },
        error: (error) => {
          this.loaderForHigtestRatedContent = false;
          console.error('Error loading data:', error);
        }
      });
  }

  private startAnimation(): void {
    this.resetAnimation();

    if (!this.isBrowser) return;

    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic

      // Update animated values
      this.animatedSatisfiedWidth = this.satisfiedPercentage * easeProgress;
      this.animatedUnsatisfiedWidth = this.unsatisfiedPercentage * easeProgress;
      this.animatedSatisfiedCount = Math.floor(this.satisfiedCount * easeProgress);
      this.animatedUnsatisfiedCount = Math.floor(this.unsatisfiedCount * easeProgress);
      this.animatedTotalCount = Math.floor(this.totalCount * easeProgress);

      if (progress < 1) {
        this.animationFrameId = requestAnimationFrame(animate);
      } else {
        // Ensure final values are exact
        this.animatedSatisfiedWidth = this.satisfiedPercentage;
        this.animatedUnsatisfiedWidth = this.unsatisfiedPercentage;
        this.animatedSatisfiedCount = this.satisfiedCount;
        this.animatedUnsatisfiedCount = this.unsatisfiedCount;
        this.animatedTotalCount = this.totalCount;
      }
    };

    setTimeout(() => {
      this.animationFrameId = requestAnimationFrame(animate);
    }, 100);
  }

  private resetAnimation(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }

    this.animatedSatisfiedWidth = 0;
    this.animatedUnsatisfiedWidth = 0;
    this.animatedSatisfiedCount = 0;
    this.animatedUnsatisfiedCount = 0;
    this.animatedTotalCount = 0;
  }
}
