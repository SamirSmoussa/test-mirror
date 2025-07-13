import {
  Component,
  OnInit,
  Input,
  inject,
  signal,
  computed,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import {
  PageVisitsService,
  PageVisitStats,
} from '../../../core/services/page-visits.service';

@Component({
  selector: 'app-page-visit-counter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="inline-flex">
      <ng-container *ngIf="showLabel">
        <span class="me-1">{{ labelText }}: </span>
      </ng-container>
      <span class="font-semibold" [attr.title]="tooltipText()">
        {{ displayCount() }}
      </span>
    </div>
  `,
  styles: [],
})
export class PageVisitCounterComponent implements OnInit {
  private pageVisitsService = inject(PageVisitsService);
  private platformId = inject(PLATFORM_ID);
  en = $localize`:@@en:en`


  @Input() showLabel = true;
  @Input() labelText = this.en == 'ar' ? 'عدد زوار الصفحة' : 'Page Visitors';
  @Input() showToday = false;

  // Using signals for reactive state
  stats = signal<PageVisitStats | null>(null);


  // Computed values
  displayCount = computed(() => {
    if (!this.stats()) return '0';
    return this.showToday
      ? this.stats()!.todayCount.toString()
      : this.stats()!.totalCount.toString();
  });

  tooltipText = computed(() => {
    if (!this.stats()) return '';
    const total = this.stats()!.totalCount;
    const today = this.stats()!.todayCount;

    return this.en === 'ar'
      ? `إجمالي عدد زوار الصفحة: ${total}، اليوم: ${today}`
      : `Total page visitors: ${total}, Today: ${today}`;
  });


  ngOnInit(): void {
  }

  ngAfterViewInit(): void{
    // Only subscribe to page stats in browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.pageVisitsService.currentPageStats$.subscribe((stats) => {
        if (stats) {
          this.stats.set(stats);
        }
      });

      // Initial fetch for current URL // Remove
      // this.pageVisitsService.getPageVisitsCount();
    }
  }
}
