import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CompanyWithUserDto,
  CreateCompanyDto,
  CompanyDto,
  UpdateCompanyDto,
  CompanyStatus,
  CompanyStatusHistoryDto,
} from '../_models/company';

@Injectable({
  providedIn: 'root',
})
export class CompaniesService {
  baseUrl = environment.apiUrl + 'companies/';

  constructor(private http: HttpClient) {}

  getCompanies(): Observable<CompanyDto[]> {
    return this.http.get<CompanyDto[]>(this.baseUrl);
  }

  getCompanyById(id: number): Observable<CompanyWithUserDto> {
    return this.http.get<CompanyWithUserDto>(`${this.baseUrl}${id}`);
  }

  addCompany(company: CreateCompanyDto): Observable<CompanyDto> {
    const formData = this.createFormData(company);
    return this.http.post<CompanyDto>(this.baseUrl, formData);
  }

  updateCompany(id: number, company: UpdateCompanyDto): Observable<void> {
    const formData = this.createFormData(company);
    return this.http.put<void>(`${this.baseUrl}${id}`, formData);
  }

  deleteCompany(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${id}`);
  }

  deleteFile(id: number, fileType: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${id}/files/${fileType}`);
  }

  downloadFile(companyId: number, filename: string): Observable<Blob> {
    const url = `${this.baseUrl}${companyId}/files/${filename}`;
    return this.http.get(url, { responseType: 'blob' });
  }

  private createFormData(company: CreateCompanyDto | UpdateCompanyDto): FormData {
    const formData = new FormData();
    Object.keys(company).forEach((key) => {
      const value = (company as any)[key];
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

  getCompanyStatusHistory(companyId: number): Observable<CompanyStatusHistoryDto[]> {
    return this.http.get<CompanyStatusHistoryDto[]>(`${this.baseUrl}${companyId}/status-history`);
  }

  updateCompanyStatus(
    companyId: number,
    newStatus: CompanyStatus,
    comment: string
  ): Observable<any> {
    return this.http.patch(`${this.baseUrl}${companyId}/status`, { newStatus, comment });
  }
}
