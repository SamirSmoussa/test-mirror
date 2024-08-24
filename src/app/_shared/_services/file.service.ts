// file.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class FileService {

    private baseUrl = 'http://localhost:5000/api/companies';

    constructor(private http: HttpClient) { }

    downloadFile(companyId: number, filename: string): Observable<Blob> {
        const url = `${this.baseUrl}/${companyId}/files/${filename}`;
        return this.http.get(url, { responseType: 'blob' });
    }
}
