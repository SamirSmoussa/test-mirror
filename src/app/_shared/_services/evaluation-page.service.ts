import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { EvaluationPage } from '../_models/evaluation-page';

@Injectable({
  providedIn: 'root'
})
export class EvaluationPageService {

  private readonly baseUrl = `${environment.apiUrl}/api/EvaluationPage/`;

  constructor(private readonly http: HttpClient) { }

  getReasons(): Observable<any> {
    return this.http.get(`${this.baseUrl}reasons`);
  }

  add(evaluationPage: EvaluationPage): Observable<any> {
    return this.http.post(`${this.baseUrl}add-user-evaluation`, evaluationPage);
  }

  getEvaluationCounts(fullUrl: string): Observable<any> {
    return this.http.get(`${this.baseUrl}evaluation-counts?fullUrl=${fullUrl}`);
  }
}
