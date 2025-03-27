import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { OpenDataRequest } from '../../../_shared/_models/open-data-request';

export interface EntityType {
  id: string;
  nameEn: string;
  nameAr: string;
}

export interface RequestImportance {
  id: string;
  nameEn: string;
  nameAr: string;
}

export interface DropdownOption {
  value: string;
  label: string;
}

@Injectable({
  providedIn: 'root',
})

export class OpenDataService {
  private readonly baseUrl: string;
  en = $localize`:@@en:en`;
  private apiUrl = environment.apiUrl + '/api/';


  private entities: EntityType[] = [
    { id: "1", nameEn: 'Government Entity', nameAr: 'جهة حكومية' },
    { id: "2", nameEn: 'Private Sector', nameAr: 'قطاع خاص' },
    { id: "3", nameEn: 'Individual', nameAr: 'أفراد' }
  ];

  private importance: RequestImportance[] = [
    { id: "1", nameEn: 'Normal', nameAr: 'عادي' },
    { id: "2", nameEn: 'Urgent', nameAr: 'عاجل' },
    { id: "3", nameEn: 'Very Urgent', nameAr: 'عاجل جداً' }
  ];


  getAll(): Observable<any> {
    return this.http
      .get(`${this.apiUrl}opendata/all-resources`)
      .pipe(catchError(this.handleError));
  }
  getEntityTypeById(id: string): EntityType | undefined {
    return this.entities.find(auth => auth.id === id);
  }

  getEntityTypeCodeByName(name: string): string | null {
    const authority = this.entities.find(auth =>
      auth.nameEn?.toLowerCase() === name?.toLowerCase() || auth.nameAr === name
    );
    return authority ? authority.id : null;
  }

  getAllEntityType(): EntityType[] {
    return this.entities;
  }

  getRequestImportanceById(id: string): RequestImportance | undefined {
    return this.importance.find(auth => auth.id === id);
  }

  getRequestImportanceCodeByName(name: string): string | null {
    const authority = this.importance.find(auth =>
      auth.nameEn?.toLowerCase() === name?.toLowerCase() || auth.nameAr === name
    );
    return authority ? authority.id : null;
  }

  getAllRequestImportance(): RequestImportance[] {
    return this.importance;
  }

  constructor(private readonly http: HttpClient) {
    this.baseUrl =
      environment.production || environment.staging
        ? 'https://e-services-api.swa.gov.sa/api/OpenData/'
        : `${environment.apiUrl}/api/OpenData/`;

    this.baseUrl = 'https://e-services-api.swa.gov.sa/api/OpenData/';
  }

  getOrganization(): Observable<any> {
    return this.http
      .get(`${this.baseUrl}organizations`)
      .pipe(catchError(this.handleError));
  }

  getDataset(datasetId: string): Observable<any> {
    const url = `${this.baseUrl}resources?dataset=${datasetId}`;
    return this.http.get(url).pipe(catchError(this.handleError));
  }

  downloadFile(fileUrl: string): void {
    const encodedUrl = encodeURIComponent(fileUrl);
    const proxyUrl = `${this.baseUrl}download?url=${encodedUrl}`;
    window.location.href = proxyUrl;
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else if (typeof error.error === 'object' && error.error.message) {
      // Server-side error with a structured error response
      errorMessage = `${error.error.error}: ${error.error.message}`;
    } else {
      // Fallback for other types of errors
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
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

  addNewRequest(request: OpenDataRequest): Observable<OpenDataRequest> {
    // console.log('Sending request:', JSON.stringify(request));
    const formData = this.createFormData(request);
    return this.http.post<OpenDataRequest>(`${this.apiUrl}OpenDataRequest`, formData);
  }
}

