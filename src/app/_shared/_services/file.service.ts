// file.service.ts
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { concatMap, forkJoin, map, Observable, of, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IAllFilesData } from '../_forms/file-dropzone-modern/file-dropzone-modern.component';
import { IAttachment } from '../_models/IAttachment.interface';

export interface IUrlGenerateRequest {
  folder?: string;
  fileName: string;
  fileType?: string;
}
export interface IUrlGenerateResponse {
  uploadUrl: string;
  objectName: string;
  expirationInMinutes: number;
}
@Injectable({
  providedIn: 'root',
})
export class FileService {
  private baseUrl = 'http://localhost:5000/api/companies';
  constructor(private http: HttpClient) {}

  downloadFile(companyId: number, filename: string): Observable<Blob> {
    const url = `${this.baseUrl}/${companyId}/files/${filename}`;
    return this.http.get(url, { responseType: 'blob' });
  }
  getFilesUrl(fileName: string, isPublic: boolean): Observable<any> {
    const params = new HttpParams().set('fileName', fileName);
    if (isPublic) {
      return this.http.get<any>(`${environment.apiUrl}files/generate-public-download-url`, {
        params,
      });
    } else {
      return this.http.get<any>(`${environment.apiUrl}files/generate-download-url`, {
        params,
      });
    }
  }

  deleteFile(fileName: string): Observable<any> {
    const params = new HttpParams().set('fileName', fileName);
    return this.http.delete<any>(`${environment.apiUrl}files/delete-file`, {
      params,
    });
  }

}
