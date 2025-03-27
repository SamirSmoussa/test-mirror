import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
} from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { VisitPresidentRequest } from '../../../_shared/_models/visit-president-request';

@Injectable({
  providedIn: 'root',
})
export class VisitPresidentService {
  private apiUrl = environment.apiUrl + '/api/'; // Replace with your actual API URL
  private requestsSubject = new BehaviorSubject<VisitPresidentRequest[]>([]);

  constructor(private http: HttpClient) { }

  addNewRequest(
    request: VisitPresidentRequest
  ): Observable<VisitPresidentRequest> {
    // console.log('Sending request:', JSON.stringify(request));
    const formData = this.createFormData(request);

    return this.http.post<VisitPresidentRequest>(
      `${this.apiUrl}VisitPresidentRequest`,
      formData
    );
  }

  // CRUD Operations
  getAllRequests(): Observable<VisitPresidentRequest[]> {
    return this.http
      .get<VisitPresidentRequest[]>(`${this.apiUrl}VisitPresidentRequest`)
      .pipe(
        map((requests) => {
          this.requestsSubject.next(requests);
          return requests;
        })
      );
  }

  getRequestById(id: number): Observable<VisitPresidentRequest> {
    return this.http.get<VisitPresidentRequest>(
      `${this.apiUrl}VisitPresidentRequest/${id}`
    );
  }

  createRequest(
    request: VisitPresidentRequest
  ): Observable<VisitPresidentRequest> {
    return this.http
      .post<VisitPresidentRequest>(
        `${this.apiUrl}VisitPresidentRequest`,
        request
      )
      .pipe(
        map((newRequest) => {
          const currentRequests = this.requestsSubject.value;
          this.requestsSubject.next([...currentRequests, newRequest]);
          return newRequest;
        })
      );
  }

  updateRequest(
    request: VisitPresidentRequest
  ): Observable<VisitPresidentRequest> {
    return this.http
      .put<VisitPresidentRequest>(
        `${this.apiUrl}VisitPresidentRequest/${request.requestNumber}`,
        request
      )
      .pipe(
        map((updatedRequest) => {
          const currentRequests = this.requestsSubject.value;
          const index = currentRequests.findIndex(
            (r) => r.requestNumber === updatedRequest.requestNumber
          );
          if (index !== -1) {
            currentRequests[index] = updatedRequest;
            this.requestsSubject.next([...currentRequests]);
          }
          return updatedRequest;
        })
      );
  }

  deleteRequest(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.apiUrl}VisitPresidentRequest/${id}`)
      .pipe(
        map(() => {
          const currentRequests = this.requestsSubject.value;
          this.requestsSubject.next(
            currentRequests.filter((r) => r.requestNumber !== id)
          );
        })
      );
  }

  // State Management
  getRequestsState(): Observable<VisitPresidentRequest[]> {
    return this.requestsSubject.asObservable();
  }

  // Business Logic
  getRequestsByType(type: string): Observable<VisitPresidentRequest[]> {
    return this.requestsSubject.pipe(
      map((requests) => requests.filter((r) => r.requestType === type))
    );
  }

  getRequestsByTypeAndStatus(
    type: string,
    status: string
  ): Observable<VisitPresidentRequest[]> {
    return this.requestsSubject.pipe(
      map((requests) =>
        requests.filter(
          (r) => r.requestType === type && r.requestStatus === status
        )
      )
    );
  }

  updateVisitRequest(
    id: number,
    request: VisitPresidentRequest
  ): Observable<any> {
    return this.http
      .put(`${this.apiUrl}VisitPresidentRequest/${id}`, request)
      .pipe(catchError(this.handleError));
  }

  getFilteredRequests(
    types: string[],
    statuses: string[]
  ): Observable<VisitPresidentRequest[]> {
    let params = new HttpParams();

    if (types && types.length > 0) {
      types.forEach((type) => {
        params = params.append('types', type);
      });
    }

    if (statuses && statuses.length > 0) {
      statuses.forEach((status) => {
        params = params.append('statuses', status);
      });
    }

    return this.http.get<VisitPresidentRequest[]>(
      `${this.apiUrl}VisitPresidentRequest/filter`,
      { params }
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Backend error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      if (error.error && typeof error.error === 'object') {
        const serverError = error.error as any;
        if (serverError.title) {
          errorMessage += `\nDetails: ${serverError.title}`;
        }
      }
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  private createFormData(request: any): FormData {
    const formData = new FormData();
    Object.keys(request).forEach((key) => {
      const value = (request as any)[key];
      if (value !== null && value !== undefined) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });
    return formData;
  }
}
