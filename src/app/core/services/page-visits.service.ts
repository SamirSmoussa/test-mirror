import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DOCUMENT } from '@angular/common';

export interface PageVisitStats {
  id?: number;
  url: string;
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
            totalCount: 0,
            todayCount: 0,
            lastUpdated: new Date().toISOString(),
          });
        })
      );
  }

  /**
   * Record a page visit for the current URL
   * This method now accepts an optional URL parameter to ensure we're logging the correct URL
   * If no URL is provided, it uses the current document location
   */
  addPageVisitsCount(url?: string): Observable<any> {
    const currentUrl = url || this.document.location.href;

    // Pass the URL in the request body instead of relying on Referer header
    return this.http.post(`${this.apiUrl}?url=${currentUrl}`, {}).pipe(
      catchError((error) => {
        console.error('Error recording page visit:', error);
        return of(null);
      })
    );
  }
}
