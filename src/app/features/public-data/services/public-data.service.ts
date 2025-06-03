import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { OpenDataRequest } from '../../../_shared/_models/open-data-request';


export interface PublicDataRequest {
  applicantName: string;
  identityNumber: string;
  mobileNumber: string;
  email: string;
  dataDescription: string;
  requestPurpose: string;
}

export interface ApplicantQuery {
  mobileNumber: string;
  identityNumber: string;
}
@Injectable({
  providedIn: 'root'
})
export class PublicDataService {

  en = $localize`:@@en:en`;
  private apiUrl = environment.apiUrl + '/api/PublicDataRequest';

  constructor(
    private http: HttpClient
  ) { }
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


  addNewRequest(request: PublicDataRequest): Observable<OpenDataRequest> {
    console.log('Sending request:', JSON.stringify(request));
    const formData = this.createFormData(request);
    return this.http.post<PublicDataRequest>(`${this.apiUrl}`, formData);
  }

  getApplicants(query: ApplicantQuery): Observable<PublicDataRequest[]> {
    const params = new HttpParams()
      .set('mobileNumber', query.mobileNumber)
      .set('identityNumber', query.identityNumber);

    return this.http.get<PublicDataRequest[]>(
      `${this.apiUrl}/ApplicantRequests`,
      { params }
    );
  }
}
