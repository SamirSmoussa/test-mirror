import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class RatingService {
  private baseUrl = environment.apiUrl + 'ServiceRatingFeedback';

  constructor(private http: HttpClient) {}

  getUrlRatingStatistics(page: number, pageSize: number): Observable<any> {
    let params = new HttpParams().set('page', page.toString()).set('pageSize', pageSize.toString());

    return this.http.get<any>(`${this.baseUrl}/url-statistics`, { params });
  }

  submitRating(ratingSubmission: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}`, ratingSubmission);
  }

  getAllRatings(page: number, pageSize: number): Observable<any> {
    let params = new HttpParams().set('page', page.toString()).set('pageSize', pageSize.toString());

    return this.http.get<any>(`${this.baseUrl}`, { params });
  }
}
