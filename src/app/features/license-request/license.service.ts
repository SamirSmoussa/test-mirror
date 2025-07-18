import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CreateNonNetworkWaterLicenseRequest } from './non-network-water/non-network-water-license-request.component';
import { CreateNonPotableWaterLicenseRequest } from './non-potable-water/non-potable-water-license-request.component';

@Injectable({
  providedIn: 'root'
})
export class LicenseService {

  baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  createExternalLicenseRequest(requestModel: CreateNonNetworkWaterLicenseRequest): Observable<CreateNonNetworkWaterLicenseRequest> {
    const formData = this.createFormData(requestModel);
    return this.http.post<CreateNonNetworkWaterLicenseRequest>(this.baseUrl + '/api/ExternalLicenseRequest', formData);
  }

  // todo
  createNonPotableWaterLicenseRequest(requestModel: CreateNonPotableWaterLicenseRequest): Observable<CreateNonPotableWaterLicenseRequest> {
    const formData = this.createFormData(requestModel);
    return this.http.post<CreateNonPotableWaterLicenseRequest>(this.baseUrl + '/api/ExternalLicenseRequest', formData);
  }

  private createFormData(request: CreateNonNetworkWaterLicenseRequest | CreateNonPotableWaterLicenseRequest): FormData {
    const formData = new FormData();

    try {
      Object.keys(request).forEach((key) => {
        const value = (request as any)[key];
        if (value !== null && value !== undefined) {
          if (value instanceof File) {
            formData.append(key, value, value.name);
          } else {
            formData.append(key, value.toString());
          }
        }
      });
    } catch (error) {
      console.error('Error creating FormData:', error);
      throw error;
    }

    return formData;
  }

}
