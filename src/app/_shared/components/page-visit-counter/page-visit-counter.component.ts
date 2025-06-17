import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter, switchMap, tap } from 'rxjs/operators';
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
      // Get initial page statistics
      this.currentUrl = this.document.location.href;
      this.stats$ = this.pageVisitsService.getPageVisitsCount(this.currentUrl);

      // Record the visit
      this.pageVisitsService.addPageVisitsCount().subscribe();

      // Handle route changes to update statistics
      this.router.events
        .pipe(
          filter((event) => event instanceof NavigationEnd),
          tap(() => {
            // Update current URL
            this.currentUrl = this.document.location.href;

            // Record new page visit
            this.pageVisitsService.addPageVisitsCount().subscribe();
          }),
          switchMap(() =>
            this.pageVisitsService.getPageVisitsCount(this.currentUrl)
          )
        )
        .subscribe((stats) => {
          this.stats$ = of(stats);
        });
    }
  }
}
