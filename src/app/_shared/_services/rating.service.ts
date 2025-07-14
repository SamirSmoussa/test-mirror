import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RatingService {

  private readonly baseUrl = `${environment.apiUrl}/api/ServiceRatingFeedback/`;

  constructor(private readonly http: HttpClient) { }

  getRatingsCounts(fullUrl: string): Observable<any> {
    return this.http.get(`${this.baseUrl}ratings-counts?fullUrl=${fullUrl}`);
  }

  getRatingsCountsBySlug(slug: string): Observable<any> {
    return this.http.get(`${this.baseUrl}ratings-counts-by-slug?slug=${slug}`);
  }
}
