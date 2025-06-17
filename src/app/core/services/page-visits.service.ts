import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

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

  constructor(private http: HttpClient) {}

  /**
   * Get page visit statistics for the current URL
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
   */
  addPageVisitsCount(): Observable<any> {
    // The API will extract the URL from the Referer header
    return this.http.post(this.apiUrl, {}).pipe(
      catchError((error) => {
        console.error('Error recording page visit:', error);
        return of(null);
      })
    );
  }
}
