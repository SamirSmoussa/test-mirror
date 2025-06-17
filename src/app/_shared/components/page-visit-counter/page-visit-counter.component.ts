import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter, switchMap } from 'rxjs/operators';
import { DOCUMENT } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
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
    <div class="page-visit-counter">
      <span *ngIf="stats$ | async as stats">
        TotalVisits: {{ stats.totalCount | number }}
        <span class="separator">|</span>
        TodayVisits: {{ stats.todayCount | number }}
      </span>
    </div>
  `,
  styles: [
    `
      .page-visit-counter {
        font-size: 0.85rem;
        color: inherit;
        opacity: 0.8;
      }
      .separator {
        margin: 0 0.5rem;
      }
    `,
  ],
})
export class PageVisitCounterComponent implements OnInit {
  private document = inject(DOCUMENT);
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);
  private pageVisitsService = inject(PageVisitsService);

  stats$: Observable<PageVisitStats> = of({
    url: '',
    totalCount: 0,
    todayCount: 0,
    lastUpdated: '',
  });
  currentUrl: string = '';

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Get initial URL
      this.currentUrl = this.document.location.href;

      // Record the initial visit and get statistics in one call
      this.refreshStats();

      // Handle route changes
      this.router.events
        .pipe(
          filter((event) => event instanceof NavigationEnd),
          switchMap(() => {
            // Update current URL
            this.currentUrl = this.document.location.href;

            // Refresh stats for new URL
            return this.refreshStats();
          })
        )
        .subscribe();
    }
  }

  /**
   * Records a page visit and updates statistics in a single operation
   */
  private refreshStats(): Observable<PageVisitStats> {
    return this.pageVisitsService.addPageVisitsCount().pipe(
      switchMap(() =>
        this.pageVisitsService.getPageVisitsCount(this.currentUrl)
      ),
      switchMap((stats) => {
        this.stats$ = of(stats);
        return of(stats);
      })
    );
  }
}
