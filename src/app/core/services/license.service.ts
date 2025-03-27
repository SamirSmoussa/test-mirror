import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LicenseService {
  baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) { }

  // postLicenseRequestForm(requestModel: any): Observable<any> {

  //   console.log('requestModel', requestModel)

  //   const formData = this.createFormData(requestModel);
  //   console.log('formData', formData)

  //   return this.http.post<any>(this.baseUrl + 'LicenseRequestForm', formData);
  // }

  // // Service method
  postLicenseForm(requestModel: any): Observable<any> {
    console.log('Sending request:', requestModel);
    return this.http.post<any>(`${this.baseUrl}/LicenseForm`, requestModel);
  }

  private createFormData(request: any): FormData {
    const formData = new FormData();
    Object.keys(request).forEach((key) => {
      const value = request[key];
      if (value !== null && value !== undefined) {
        if (value instanceof Date) {
          formData.append(key, value.toISOString());
        } else if (typeof value === 'boolean') {
          formData.append(key, value.toString());
        } else {
          formData.append(key, value);
        }
      }
    });
    return formData;
  }

}
