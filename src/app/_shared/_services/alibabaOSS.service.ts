import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AlibabaOSSService {

  private apiUrl = `${environment.apiUrl}AlibabaOSS`;

  constructor(private http: HttpClient) {}

  // Method to get a file URL
  getFileUrl(objectKey: string, isPrivate: boolean = false, expirationMinutes: number = 60): Observable<any> {
    const params = new HttpParams()
      .set('objectKey', objectKey)
      .set('isPrivate', isPrivate.toString())
      .set('expirationMinutes', expirationMinutes.toString());
    
    return this.http.get<any>(`${this.apiUrl}/file/url`, { params });
  }

  // Method to download a file
  downloadFile(objectKey: string, isPrivate: boolean = false): Observable<Blob> {
    const params = new HttpParams().set('isPrivate', isPrivate.toString());
    return this.http.get(`${this.apiUrl}/file/download/${objectKey}`, {
      params,
      responseType: 'blob'
    });
  }

  // Method to upload a file
  uploadFile(file: File, isPrivate: boolean = false): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.http.post<any>(`${this.apiUrl}/upload`, formData, { params: new HttpParams().set('isPrivate', isPrivate.toString()) });
  }

  // Method to list files
  listFiles(isPrivate: boolean = false): Observable<any> {
    const params = new HttpParams().set('isPrivate', isPrivate.toString());
    return this.http.get<any>(`${this.apiUrl}/files`, { params });
  }

  // Method to delete a file
  deleteFile(objectKey: string, isPrivate: boolean = false): Observable<any> {
    const formData = new FormData();
    formData.append('objectKey', objectKey);
    
    return this.http.post<any>(`${this.apiUrl}/file/delete`, formData, { params: new HttpParams().set('isPrivate', isPrivate.toString()) });
  }
}
