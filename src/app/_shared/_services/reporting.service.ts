import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
} from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

import {
  IReport,
  LeakAmount,
  ReportedWaterType,
  SubmitReportDTO,
  SubmitReportResponse,
  CitizensViolationStatus,
} from '../_models/IReporting.interface';

@Injectable({
  providedIn: 'root',
})
export class ReportingService {
  private apiUrl = environment.apiUrl + '/api/citizensViolation';
  en = $localize`:@@en:en`;

  status: any[] = [
    {
      id: CitizensViolationStatus.New,
      title: { en: 'New', ar: 'جديد' },
      class: 'new',
    },
    {
      id: CitizensViolationStatus.InProgress,
      title: { en: 'In Progress', ar: 'قيد المراجعة' },
      class: 'under-committee-review',
    },
    {
      id: CitizensViolationStatus.Rejected,
      title: { en: 'Rejected', ar: 'مرفوض' },
      class: 'under-user-review',
    },
    {
      id: CitizensViolationStatus.NotRelatedRejected,
      title: { en: 'Not Related Rejected', ar: 'مرفوض لعدم الاختصاص' },
      class: 'pending',
    },
    {
      id: CitizensViolationStatus.Completed,
      title: { en: 'Completed', ar: 'مكتمل' },
      class: 'completed',
    },
  ];
  
  types: any[] = [
    {
      value: ReportedWaterType.Water,
      label: this.en == 'en' ? 'Water' : 'مياه',
    },
    {
      value: ReportedWaterType.Sewage,
      label: this.en == 'en' ? 'Sewage' : 'صرف صحي',
    },
  ];
  leakAmount: any[] = [
    {
      value: LeakAmount.WaterPool,
      label: this.en == 'en' ? 'Water pool' : 'تجمع مياه ',
    },
    {
      value: LeakAmount.WaterFlow,
      label: this.en == 'en' ? 'Water flow': ' سريان مياه',
    },
  ];


  constructor(private http: HttpClient) {}

  submitReport(report: SubmitReportDTO): Observable<SubmitReportResponse> {
    const formData = this.createFormData(report);
    return this.http.post<SubmitReportResponse>(this.apiUrl, formData);
  }
  getById(id: number, beneficiaryId: number): Observable<IReport> {
    return this.http.get<IReport>(`${this.apiUrl}/id/${id}/${beneficiaryId}`);
  }
  // reOpenComplaint(dto: ReopenComplaintDto): Observable<any> {
  //   return this.http.put<any>(`${this.apiUrl}/reOpen`, dto);
  // }
  // private handleError(error: HttpErrorResponse) {
  //   let errorMessage = 'An unknown error occurred!';
  //   if (error.error instanceof ErrorEvent) {
  //     // Client-side or network error
  //     errorMessage = `Error: ${error.error.message}`;
  //   } else {
  //     // Backend error
  //     errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
  //     if (error.error && typeof error.error === 'object') {
  //       const serverError = error.error as any;
  //       if (serverError.title) {
  //         errorMessage += `\nDetails: ${serverError.title}`;
  //       }
  //     }
  //   }
  //   console.error(errorMessage);
  //   return throwError(() => new Error(errorMessage));
  // }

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
