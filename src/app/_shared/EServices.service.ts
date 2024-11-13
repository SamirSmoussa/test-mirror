import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../../src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EServicesService {
  baseUrl = environment.apiUrl;
  isProduction = environment.production;
  // private apiUrl = `${this.baseUrl}/assets/data/eservice.json`;
  // private apiUrl = `/assets/data/eservice.json`;

  // private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  // private apiUrl = 'http://localhost:4200/assets/data/eservice.json';
  // private apiUrl = 'http://localhost:4200/assets/data/eservice.json';
  // private apiUrl = '/assets/data/eservice.json';
  // private apiUrl = '../../../assets/data/eservice.json';

  // private apiUrl = `https://e-services-swa-api.atit.sa/api/eservicesexternal`;
  private apiUrl = `${this.baseUrl}/api/eservicesexternal`;

  constructor(private http: HttpClient) {
    if (!this.isProduction) {
      this.apiUrl = `https://e-services-swa-api.atit.sa/api/eservicesexternal`;
      // this.apiUrl = `http://localhost:5000/api/eservicesexternal`;
    }
  }

  getPosts(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getEservice2(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getEservice(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getEserviceBySlug(slug: string): Observable<any[]> {
    const url = `${this.apiUrl}/${slug}`;
    return this.http.get<any[]>(url).pipe(catchError(this.handleError));
  }

  getEserviceBySlugLocal(slug: string): Observable<any> {
    return this.getEservice().pipe(
      map((eservices: any[]) => {
        return eservices.find((eservice) => eservice.slug === slug);
      })
    );
  }

  getSwiperData(): Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/swiperImage.json');
  }

  getGuidelinesData(): Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/guidelines.json');
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
