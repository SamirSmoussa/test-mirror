import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, tap, ReplaySubject, timer } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import { switchMap } from 'rxjs/operators';

export interface PageVisitStats {
  id: number;
  url: string;
  pageTitle: string;
  totalCount: number;
  todayCount: number;
  lastUpdated: string;
}

@Injectable({
  providedIn: 'root',
})
export class PageVisitsService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);
  private titleService = inject(Title);

  // Base API URL - should be configured from environment
  private apiUrl = environment.apiUrl + '/api/PageVisitsCount';

  // Current page stats
  private currentPageStats = new ReplaySubject<PageVisitStats>(1);
  currentPageStats$ = this.currentPageStats.asObservable();

  constructor() {
    // Subscribe to router events to track page changes
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.trackPageVisit();
      }
    });
  }

  /**
   * Gets the full URL of the current page
   */
  private getFullUrl(): string {
    if (isPlatformBrowser(this.platformId)) {
      return window.location.href;
    }

    // Fallback for SSR (though tracking shouldn't happen in SSR)
    return 'https://placeholder-for-ssr';
  }

  /**
   * Records a page visit and fetches updated stats
   */
  trackPageVisit(): void {
    // Only track visits in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Delay the request by 300ms to ensure meta tags are updated
    timer(300)
      .pipe(
        switchMap(() => {
          // Get full URL including domain
          const fullUrl = this.getFullUrl();
          const pageTitle = this.titleService.getTitle();

          console.log('Tracking page visit:', fullUrl, pageTitle);

          // Record the page visit
          return this.http
            .post(
              `${this.apiUrl}?url=${encodeURIComponent(
                fullUrl
              )}&pageTitle=${encodeURIComponent(pageTitle)}`,
              {}
            )
            .pipe(
              // Get updated stats after recording the visit
              tap(() => this.getPageVisitsCount()),
              catchError((error) => {
                console.error('Error recording page visit:', error);
                return of(null);
              })
            );
        })
      )
      .subscribe();
  }

  /**
   * Gets visit stats for the current URL
   */
  getPageVisitsCount(): void {
    // Get full URL including domain
    const fullUrl = this.getFullUrl();

    console.log('Getting page visit stats for:', fullUrl);

    this.http
      .get<PageVisitStats>(`${this.apiUrl}?url=${encodeURIComponent(fullUrl)}`)
      .pipe(
        catchError((error) => {
          console.error('Error fetching page visit stats:', error);
          return of({
            id: 0,
            url: fullUrl,
            pageTitle: 'Unknown Page',
            totalCount: 0,
            todayCount: 0,
            lastUpdated: new Date().toISOString(),
          } as PageVisitStats);
        })
      )
      .subscribe((stats) => {
        this.currentPageStats.next(stats);
      });
  }

  /**
   * Gets stats for all pages
   */
  getAllPageVisits(): Observable<PageVisitStats[]> {
    return this.http.get<PageVisitStats[]>(`${this.apiUrl}/all`).pipe(
      catchError((error) => {
        console.error('Error fetching all page visit stats:', error);
        return of([]);
      })
    );
  }
}
