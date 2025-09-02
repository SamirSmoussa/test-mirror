import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpParams,
} from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { VisitPresidentRequest } from '../../../_shared/_models/visit-president-request';
import {
  ComplaintStatus,
  CreateComplaintDTO,
  CreateComplaintResponse,
  IComplaint,
  ReopenComplaintDto,
} from '../../../_shared/_models/IEscalations.interface';

@Injectable({
  providedIn: 'root',
})
export class EscalationsService {
  private apiUrl = environment.apiUrl + '/api/ComplaintEscalation';
  private apiNwcServiceUrl = environment.apiUrl + '/api/NWC';

  status: any[] = [
    {
      id: ComplaintStatus.New,
      title: { en: 'New', ar: 'جديد' },
      class: 'new',
    },
    {
      id: ComplaintStatus.UnderReview,
      title: { en: 'In Progress', ar: 'قيد المراجعة' },
      class: 'under-review',
    },
    {
      id: ComplaintStatus.Accepted,
      title: { en: 'Accepted', ar: 'مقبول' },
      class: 'accepted',
    },
    {
      id: ComplaintStatus.Rejected,
      title: { en: 'Rejected', ar: 'مرفوض' },
      class: 'rejected',
    },
    {
      id: ComplaintStatus.Processed,
      title: { en: 'Resolved', ar: 'تمت المعالجة' },
      class: 'processed',
    },
    {
      id: ComplaintStatus.Completed,
      title: { en: 'Completed', ar: 'مكتمل' },
      class: 'completed',
    },
    {
      id: 6, // InquiryForSupportingDocuments
      title: {
        en: 'Awaiting Supporting Documents',
        ar: 'في انتظار المستندات الداعمة',
      },
      class: 'inquiry-documents',
    },
  ];

  constructor(private http: HttpClient) {}

  addComplaint(
    complaint: CreateComplaintDTO
  ): Observable<CreateComplaintResponse> {
    const formData = this.createFormData(complaint);
    return this.http.post<CreateComplaintResponse>(this.apiUrl, formData);
  }

  getById(id: number, beneficiaryId: number): Observable<IComplaint> {
    return this.http.get<IComplaint>(
      `${this.apiUrl}/id/${id}/${beneficiaryId}`
    );
  }

  reOpenComplaint(dto: ReopenComplaintDto): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/reOpen`, dto);
  }

  // New method for responding with supporting documents
  respondWithSupportingDocuments(
    complaintId: number,
    formData: FormData
  ): Observable<any> {
    return this.http
      .post<any>(
        `${this.apiUrl}/respond-supporting-documents/${complaintId}`,
        formData
      )
      .pipe(catchError(this.handleError));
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

  // Add validation method
  validateComplaint(complaintId: string, nationalId: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    const body = {
      complaintId: complaintId,
      nationalId: nationalId,
    };

    return this.http.post(`${this.apiUrl}`, body, { headers: headers });
  }

  checkComplaintExists(complaintNumber: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/exists/${complaintNumber}`);
  }

  getUserComplaintsOptions(identityNumber: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/user-complaints/${identityNumber}`
    );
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

  ComplaintEscalationUrl =
    environment.apiUrl + '/api/ComplaintEscalation/user-complaints';

  getByIdAndPhone(phone: string, nid: string): Observable<IComplaint> {
    return this.http.get<IComplaint>(
      `${this.ComplaintEscalationUrl}?mobile=${phone}&nid=${nid}`
    );
  }

  getByNID(nid: string): Observable<IComplaint> {
    return this.http.get<IComplaint>(
      `${this.ComplaintEscalationUrl}?nid=${nid}`
    );
  }
  getClosedComplaintsByNID(nid: string): Observable<IComplaint> {
    return this.http.get<IComplaint>(
      `${environment.apiUrl}/api/ComplaintEscalation/user-closed-complaints?nid=${nid}`
    );
  }
}
