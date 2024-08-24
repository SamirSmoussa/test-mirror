import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { CheckLicenseRequestDto, LicenseRequest, LicenseRequestDto, LicenseRequestResponseDto } from '../_models/license-request';
import { Observable } from 'rxjs';
import { LicenseRequestApproval } from '../_models/license-request-approval';
import { License, LicenseDto } from '../_models/license';

@Injectable({
  providedIn: 'root',
})
export class LicenseService {
  baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getLicenseRequsts(companyId: number): Observable<LicenseRequestDto[]> {
    return this.http.get<LicenseRequestDto[]>(`${this.baseUrl + 'LicenseRequest/requests/'}${companyId}`);
  }

  // getLicenseRequstById(id: number) {
  //   return this.http.get<LicenseRequest>(this.baseUrl + 'LicenseRequest/' + id);
  // }

  getLicenseRequstById(id: number): Observable<LicenseRequestDto> {
    return this.http.get<LicenseRequestDto>(`${this.baseUrl + 'LicenseRequest/'}${id}`);
  }

  createRequest(requestModel: LicenseRequest) {
    return this.http.post(this.baseUrl + 'LicenseRequest', requestModel);
  }

  // new
  // addLicenseRequest(formData: FormData): Observable<any> {
  //   return this.http.post(this.baseUrl + 'LicenseRequest', formData, {
  //     headers: new HttpHeaders({
  //       Accept: 'application/json',
  //     }),
  //   });
  // }

  addLicenseRequest(requestModel: LicenseRequest): Observable<LicenseRequest> {
    const formData = this.createFormData(requestModel);
    return this.http.post<LicenseRequest>(this.baseUrl + 'LicenseRequest', formData);
  }

  checkLicenseEligibility(request: CheckLicenseRequestDto): Observable<LicenseRequestResponseDto> {
    return this.http.get<LicenseRequestResponseDto>(`${this.baseUrl}LicenseRequest/Check/${request.companyId}/${request.licenseServiceId}`);
  }
  
  createRequestApproval(requestModel: LicenseRequestApproval): Observable<LicenseRequestApproval> {
    const formData = this.createFormData(requestModel);
    return this.http.post<LicenseRequestApproval>(this.baseUrl + 'LicenseRequest/Approval', formData);
  }

  // createRequestApproval(requestApprovalModel: LicenseRequestApproval) {
  //   return this.http.post(this.baseUrl + 'LicenseRequest/Approval', requestApprovalModel);
  // }

  getLicenses(): Observable<LicenseDto[]> {
    return this.http.get<LicenseDto[]>(this.baseUrl + 'License');
  }

  getLicenseById(id: number) {
    return this.http.get<License>(this.baseUrl + 'License' + id);
  }

  downloadFile(requestId: number, filename: string): Observable<Blob> {
    const url = `${this.baseUrl}LicenseRequest/${requestId}/files/${filename}`;
    return this.http.get(url, { responseType: 'blob' });
  }

  downloadContractFile(contractId: number, filename: string): Observable<Blob> {
    const url = `${this.baseUrl}LicenseRequest/contracts/${contractId}/files/${filename}`;
    return this.http.get(url, { responseType: 'blob' });
  }
  
  private createFormData(request: LicenseRequest | LicenseRequestApproval): FormData {
    const formData = new FormData();
    Object.keys(request).forEach((key) => {
      const value = (request as any)[key];
      if (value !== null && value !== undefined) {
        if (key === 'contracts' && Array.isArray(value)) {
          // Handle contracts array
          value.forEach((contract: any, index: number) => {
            Object.keys(contract).forEach(contractKey => {
              const contractValue = contract[contractKey];
              if (contractValue instanceof File) {
                formData.append(`contracts[${index}].${contractKey}`, contractValue, contractValue.name);
              } else if (contractValue !== null && contractValue !== undefined) {
                formData.append(`contracts[${index}].${contractKey}`, contractValue.toString());
              }
            });
          });
        } else if (value instanceof File) {
          formData.append(key, value, value.name);
        } else {
          formData.append(key, value.toString());
        }
      }
    });
    return formData;
  }

  private createFormData2(request: LicenseRequest | LicenseRequestApproval): FormData {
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
