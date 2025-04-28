import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map, finalize } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface ELMComplaintEscalationRequest {
  // Beneficiary Information
  beneficiaryFirstName: string;
  beneficiaryLastName: string;
  beneficiaryIdentityNumber: string;
  beneficiaryMobileNumber: string;
  beneficiaryRegion: string;
  beneficiaryCity: string;

  // Complaint Information
  relatedAuthorityName: number;
  relatedAuthorityComplaintNumber: string;
  description: string;
  title: string;

  // Classification
  classification: number;

  // Classification-specific fields (optional)
  invoicingComplaintsType?: number;
  invoiceNumber?: string;
  qualityOfServiceType?: number;
  serviceQualityNote?: string;
  tankerComplaintType?: number;
  tankerRequestNumber?: string;
  violationReason?: string;
  violationNumber?: string;
  waterQualityType?: number;
  waterSourceType?: number;
  waterOutageType?: number;

  // Optional Attachment
  attachment?: File;
}

export interface ELMComplaintEscalationResponse {
  success: boolean;
  message: string;
  escalationId?: string;
  crmTicketNumber?: string;
  errorDetails?: any;
}

export enum ComplaintClassification {
  InvoicingComplaints = 342,
  Tanker = 343,
  GeneralComplaint = 344,
  QualityOfService = 345,
  Violation = 346,
  WaterQuality = 347,
  WaterSource = 348
}

@Injectable({
  providedIn: 'root',
})
export class ElmComplaintEscalationService {
  private apiUrl = environment.apiUrl + '/api/ELM_CRM_ComplaintEscalation';

  // Classification options for dropdowns
  invoicingTypes: any[] = [
    { id: 1, title: { en: 'High Invoice', ar: 'فاتورة مرتفعة' } },
    { id: 2, title: { en: 'Wrong Calculation', ar: 'خطأ في الحساب' } },
    { id: 3, title: { en: 'Wrong Reading', ar: 'قراءة خاطئة' } },
    { id: 4, title: { en: 'Request for Installment', ar: 'طلب تقسيط' } },
    { id: 5, title: { en: 'Other', ar: 'أخرى' } }
  ];

  tankerTypes: any[] = [
    { id: 1, title: { en: 'Tanker Not Delivered', ar: 'لم يتم توصيل الصهريج' } }
  ];

  qualityOfServiceTypes: any[] = [
    { id: 1, title: { en: 'Staff Behavior', ar: 'سلوك الموظفين' } },
    { id: 2, title: { en: 'Service Delay', ar: 'تأخير الخدمة' } }
  ];

  waterQualityTypes: any[] = [
    { id: 1, title: { en: 'Water Quality Issue', ar: 'مشكلة في جودة المياه' } }
  ];

  waterSourceTypes: any[] = [
    { id: 1, title: { en: 'Water Source Issue', ar: 'مشكلة في مصدر المياه' } }
  ];

  waterOutageTypes: any[] = [
    { id: 1, title: { en: 'Scheduled Maintenance', ar: 'صيانة مجدولة' } },
    { id: 2, title: { en: 'Unexpected Outage', ar: 'انقطاع غير متوقع' } },
    { id: 3, title: { en: 'Low Pressure', ar: 'ضغط منخفض' } },
    { id: 4, title: { en: 'Complete Outage', ar: 'انقطاع كامل' } },
    { id: 5, title: { en: 'Intermittent Supply', ar: 'إمداد متقطع' } },
    { id: 6, title: { en: 'Other', ar: 'أخرى' } }
  ];

  constructor(private http: HttpClient) { }

  // Submit complaint escalation
  escalateComplaint(request: ELMComplaintEscalationRequest): Observable<ELMComplaintEscalationResponse> {
    const formData = this.createFormData(request);
    return this.http.post<ELMComplaintEscalationResponse>(this.apiUrl, formData)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Check if complaint exists (to prevent duplicates)
  checkComplaintExists(complaintNumber: string): Observable<boolean> {
    return this.http.get<boolean>(`${environment.apiUrl}/api/complaints/exists/${complaintNumber}`);
  }

  // Convert request to FormData for file upload
  private createFormData(request: ELMComplaintEscalationRequest): FormData {
    const formData = new FormData();

    // Add all fields to form data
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

  // Format mobile number to match backend expectations (add 966 prefix if needed)
  formatMobileNumber(mobileNumber: string): string {
    if (mobileNumber.startsWith('05')) {
      return '966' + mobileNumber.substring(1);
    } else if (!mobileNumber.startsWith('966')) {
      return '966' + mobileNumber;
    }
    return mobileNumber;
  }

  // Error handling
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Backend error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;

      if (error.error && typeof error.error === 'object') {
        const problemDetails = error.error as any;
        if (problemDetails.detail) {
          errorMessage = problemDetails.detail;
        } else if (problemDetails.title) {
          errorMessage = problemDetails.title;
        }
      }
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}