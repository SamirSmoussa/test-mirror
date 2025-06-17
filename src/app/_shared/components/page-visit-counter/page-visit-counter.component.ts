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
    <div class="page-visit-counter" *ngIf="stats()">
      <ng-container *ngIf="showLabel">
        <span class="counter-label">{{ labelText }}: </span>
      </ng-container>
      <span class="counter-value" [attr.title]="tooltipText()">
        {{ displayCount() }}
      </span>
    </div>
  `,
  styles: [
    `
      .page-visit-counter {
        display: inline-flex;
        align-items: center;
        font-size: 0.875rem;
        color: var(--text-muted, #6c757d);
      }

      .counter-label {
        margin-right: 0.25rem;
      }

      .counter-value {
        font-weight: 600;
      }
    `,
  ],
})
export class PageVisitCounterComponent implements OnInit {
  private pageVisitsService = inject(PageVisitsService);
  private platformId = inject(PLATFORM_ID);

  @Input() showLabel = true;
  @Input() labelText = 'Page Views';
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
    return `Total views: ${total}, Today: ${today}`;
  });

  ngOnInit(): void {
    // Only subscribe to page stats in browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.pageVisitsService.currentPageStats$.subscribe((stats) => {
        if (stats) {
          this.stats.set(stats);
        }
      });

      // Initial fetch for current URL
      this.pageVisitsService.getPageVisitsCount();
    }
  }
}
