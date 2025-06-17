import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

export interface PageVisitStats {
  id?: number;
  url: string;
  pageTitle?: string; // Added pageTitle to match the backend model
  totalCount: number;
  todayCount: number;
  lastUpdated: string;
}

@Injectable({
  providedIn: 'root',
})
export class PageVisitsService {
  private apiUrl = `${environment.apiUrl}/api/PageVisitsCount`;
  private document = inject(DOCUMENT);
  private metaService = inject(Meta);
  private titleService = inject(Title);

  constructor(private http: HttpClient) {}

  /**
   * Get page visit statistics for the specified URL
   */
  getPageVisitsCount(url: string): Observable<PageVisitStats> {
    console.log('Fetching page visit stats for URL:', url);
    return this.http
      .get<PageVisitStats>(`${this.apiUrl}?url=${encodeURIComponent(url)}`)
      .pipe(
        catchError((error) => {
          console.error('Error fetching page visit stats:', error);
          // Return default stats object on error
          return of({
            url: url,
            pageTitle: this.getPageTitle(),
            totalCount: 0,
            todayCount: 0,
            lastUpdated: new Date().toISOString(),
          });
        })
      );
  }

  /**
   * Record a page visit for the current URL
   * This method automatically extracts page title from meta tags
   * If no URL is provided, it uses the current document location
   */
  addPageVisitsCount(url?: string): Observable<any> {
    const currentUrl = url || this.document.location.href;
    const title = this.getPageTitle();

    // Pass both URL and pageTitle as query parameters
    return this.http
      .post(
        `${this.apiUrl}?url=${encodeURIComponent(
          currentUrl
        )}&pageTitle=${encodeURIComponent(title)}`,
        {}
      )
      .pipe(
        catchError((error) => {
          console.error('Error recording page visit:', error);
          return of(null);
        })
      );
  }

  /**
   * Gets the page title from various sources
   * Prioritizes Title service, then meta tags, then document title
   */
  private getPageTitle(): string {
    // Try to get from Title service first
    // let title = this.titleService.getTitle();
    let title = null;

    // If that fails, try meta tags
    if (!title) {
      // Try og:title first (for social media sharing)
      const ogTitle = this.metaService.getTag('property="og:title"')?.content;
      if (ogTitle) {
        title = ogTitle;
      } else {
        // Then try standard meta title
        const metaTitle = this.metaService.getTag('name="title"')?.content;
        if (metaTitle) {
          title = metaTitle;
        }
      }
    }

    // Finally, fall back to document title if all else fails
    if (!title && this.document) {
      title = this.document.title;
    }

    return title || 'Unknown Page';
  }
}
