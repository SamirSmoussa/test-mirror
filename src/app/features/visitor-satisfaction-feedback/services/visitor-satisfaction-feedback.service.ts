import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VisitorSatisfactionFeedbackService {

  apiUrl = environment.apiUrl + '/api/evaluationpage/';

  constructor(
    private http: HttpClient
  ) { }

  getAllVisitorSatisfactionFeedbacks(): Observable<any> {
    return this.http.get(this.apiUrl + 'visitor-satisfaction-feedback');
  }

  getVisitorSatisfactionFeedbackByYear(year: string): Observable<any> {
    return this.http.get(`${this.apiUrl}visitor-satisfaction-feedback`, {
      params: { year }
    });
  }

  getLowestRatedContent(year: string, limit = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}lowest-rated-content`, {
      params: { year, limit }
    });
  }
  getLowestRatedContentByMonth(year: string, month: string, limit = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}lowest-rated-content`, {
      params: { year, month, limit }
    });
  }

  getHighestRatedContent(year: string, limit = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}highest-rated-content`, {
      params: { year, limit }
    });
  }
  getHighestRatedContentByMonth(year: string, month: string, limit = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}highest-rated-content`, {
      params: { year, month, limit }
    });
  }

}
