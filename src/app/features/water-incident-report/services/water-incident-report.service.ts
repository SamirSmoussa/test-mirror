import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { SubmitReportResponse } from '../../../_shared/_models/ICitizensViolationReport.interface';
import {
  IncidentType,
  IWaterIncidentReport,
  SubmitWaterIncidentReportDTO,
  SubmitWaterIncidentReportResponse,
} from '../../../_shared/_models/IWaterIncidentReport.interface';

@Injectable({
  providedIn: 'root',
})
export class WaterIncidentReportService {
  private apiUrl = environment.apiUrl + '/api/water-incident-reports';
  en = $localize`:@@en:en`;

  constructor(private http: HttpClient) {}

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
  private createFormData(request: any): FormData {
    const formData = new FormData();

    // Handle reportedByUser object
    if (request.reportedByUser) {
      Object.keys(request.reportedByUser).forEach((key) => {
        const value = request.reportedByUser[key];
        if (value !== null && value !== undefined) {
          formData.append(`reportedByUser.${key}`, value.toString());
        }
      });
    }

    // Handle location data
    if (request.latitude !== null && request.latitude !== undefined) {
      formData.append('latitude', request.latitude.toString());
    }

    if (request.longitude !== null && request.longitude !== undefined) {
      formData.append('longitude', request.longitude.toString());
    }

    // Handle optional address fields
    if (request.buildingNumber) {
      formData.append('buildingNumber', request.buildingNumber);
    }

    if (request.additionalNumber) {
      formData.append('additionalNumber', request.additionalNumber);
    }

    if (request.shortAddress) {
      formData.append('shortAddress', request.shortAddress);
    }

    // Add other fields
    formData.append('incidentTypeCode', request.incidentTypeCode);

    if (request.comments) {
      formData.append('comments', request.comments);
    }

    // Handle images (multiple files)
    if (request.images && request.images.length > 0) {
      for (let i = 0; i < request.images.length; i++) {
        formData.append('images', request.images[i]);
      }
    }

    return formData;
  }
}
