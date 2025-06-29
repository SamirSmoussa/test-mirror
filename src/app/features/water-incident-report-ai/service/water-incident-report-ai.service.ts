import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { IncidentType, SubmitWaterIncidentReportDTO, SubmitWaterIncidentReportResponse, IWaterIncidentReport } from '../../../_shared/_models/IWaterIncidentReport.interface';

@Injectable({
  providedIn: 'root'
})
export class WaterIncidentReportAiService {
  private apiUrl = environment.apiUrl + '/api/water-incident-reports';
  en = $localize`:@@en:en`;

  // signal
  step = signal(1);

  constructor(private http: HttpClient) { }

  /**
   * Get all available incident types
   */
  getIncidentTypes(): Observable<IncidentType[]> {
    return this.http.get<IncidentType[]>(`${this.apiUrl}/incident-types`);
  }

  /**
   * Submit a new water incident report
   * @param report The report data to submit
   */
  submitReport(
    report: SubmitWaterIncidentReportDTO
  ): Observable<SubmitWaterIncidentReportResponse> {
    const formData = this.createFormData(report);
    return this.http.post<SubmitWaterIncidentReportResponse>(
      `${this.apiUrl}/create-user-water-incident-report`,
      formData
    );
  }

  /**
   * Get a report by its reference number and associated identity number
   * @param referenceNumber The unique reference number of the report
   * @param identityNumber The identity number of the person who submitted the report
   */
  getReportByReference(
    referenceNumber: string,
    identityNumber: string
  ): Observable<IWaterIncidentReport> {
    return this.http.get<IWaterIncidentReport>(
      `${this.apiUrl}/get-my-water-incident-report`,
      {
        params: {
          incidentReferenceNumber: referenceNumber,
          identityNumber: identityNumber,
        },
      }
    );
  }

  /**
   * Helper method to convert the DTO to FormData for file uploads
   * @param request The request object to convert
   */
  private createFormData(request: SubmitWaterIncidentReportDTO): FormData {
    const formData = new FormData();

    // Add user information
    this.addUserInfoToFormData(formData, request.reportedByUser);

    // Add location coordinates
    this.addLocationToFormData(formData, request);

    // Add incident details
    formData.append('incidentTypeCode', request.incidentTypeCode);
    if (request.UserComment) {
      formData.append('UserComment', request.UserComment);
    }
    if (request.IncidentReferenceNumber) {
      formData.append('incidentReferenceNumber', request.IncidentReferenceNumber);
    }

    // Add images
    this.addImagesToFormData(formData, request.images);

    // Fix #1: Add image transaction IDs with proper capitalization
    if (request.imageTransactionIds && request.imageTransactionIds.length > 0) {
      // Using correct capitalization as shown in the Postman example
      request.imageTransactionIds.forEach((transactionId) => {
        formData.append('ImageTransactionIds', transactionId);
      });
    }

    // Fix #2: Update image hashes with proper capitalization
    if (request.imageHashes && request.imageHashes.length > 0) {
      // Using correct capitalization as shown in the Postman example
      request.imageHashes.forEach((hash) => {
        formData.append('ImageHashes', hash);
      });
    }

    return formData;
  }

  private addUserInfoToFormData(formData: FormData, userInfo: any): void {
    if (!userInfo) return;

    // Fix #3: Update user info field capitalization to match Postman example
    Object.keys(userInfo).forEach((key) => {
      const value = userInfo[key];
      if (value !== null && value !== undefined) {
        // Change from reportedByUser.identityNumber to ReportedByUser.IdentityNumber
        const formKey =
          'ReportedByUser.' + key.charAt(0).toUpperCase() + key.slice(1);
        formData.append(formKey, value.toString());
      }
    });
  }

  private addLocationToFormData(formData: FormData, request: any): void {
    // Add coordinates
    if (request.latitude !== null && request.latitude !== undefined) {
      formData.append('latitude', request.latitude.toString());
    }
    if (request.longitude !== null && request.longitude !== undefined) {
      formData.append('longitude', request.longitude.toString());
    }

    // Add optional address fields
    const addressFields = [
      'buildingNumber',
      'additionalNumber',
      'shortAddress',
    ];
    addressFields.forEach((field) => {
      if (request[field]) {
        formData.append(field, request[field]);
      }
    });
  }

  private addImagesToFormData(formData: FormData, images: any): void {
    if (!images) return;

    if (Array.isArray(images)) {
      // Multiple images
      images.forEach((file: any) => {
        if (file instanceof File) {
          formData.append('images', file);
        }
      });
    } else if (images instanceof File) {
      // Single image
      formData.append('images', images);
    }
  }

  checkDuplicate(data: any): Observable<any> {
    return this.http.post(this.apiUrl + '/check-duplicate-incident', data)
  }

  addSupportReport(
    report: SubmitWaterIncidentReportDTO
  ): Observable<any> {
    const formData = this.createFormData(report);
    return this.http.post(this.apiUrl + '/support-existing-water-incident-report', formData);

  }

}
