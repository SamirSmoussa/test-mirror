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
    <div class="text-sm text-current opacity-80 flex items-center gap-3 hidden">
      <ng-container *ngIf="stats$ | async as stats">
        <div class="flex items-center">
          <span class="font-medium">Total Visits:</span>
          <span class="ms-1">{{ stats.totalCount | number }}</span>
        </div>
        <div class="h-4 w-px bg-current opacity-30"></div>
        <div class="flex items-center">
          <span class="font-medium">Today:</span>
          <span class="ms-1">{{ stats.todayCount | number }}</span>
        </div>
      </ng-container>
    </div>
  `,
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
      console.log('Fetching page visit stats for URL:', this.currentUrl);

      this.refreshStats();

      // Handle route changes
      this.router.events
        .pipe(
          filter((event) => event instanceof NavigationEnd),
          switchMap(() => {
            // Update current URL
            this.currentUrl = this.document.location.href;

            // Refresh stats for new URL
            console.log(
              'Route: Fetching page visit stats for URL:',
              this.currentUrl
            );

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
    // Add the current path as a header to ensure backend gets the full URL
    return this.pageVisitsService.addPageVisitsCount(this.currentUrl).pipe(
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
