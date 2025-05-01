import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TarasulDocumentRequest} from '../_models/tarasul-document-request.interface';
import { Observable } from 'rxjs';
import { TarasulDocumentResponse } from '../_models/tarasul-document-response.interface';

@Injectable({
  providedIn: 'root'
})
export class TarasulDocumentStatusService {
  private baseUrl!: string;

  constructor(private http: HttpClient) {
    if(environment.production || environment.staging){
      this.baseUrl= environment.url;
  }
  else{
    this.baseUrl= "https://tst.swa.gov.sa";
  }
  }
    private authHeader = 'Basic ' + btoa('devatit' + ':' + 'S7aging$2025');
    private headers = new HttpHeaders({
      'Authorization': this.authHeader
    });

  tarasulGetDocumentStatus(requestBody: TarasulDocumentRequest): Observable<any> {

    const endpoint = `${this.baseUrl}/api/GetDocumentStatus`;
    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.post<TarasulDocumentResponse>(endpoint, requestBody, {
        headers: this.headers,
      });
      return observable;
    }

    return this.http.post<TarasulDocumentResponse>(endpoint, requestBody);
  }

  tarasulGetExternalDepartmentList(): Observable<any> {
    const endpoint = `${this.baseUrl}/api/GetExternalDepartmentList`;

    if (environment.url === 'https://tst.swa.gov.sa') {
      const observable = this.http.get<any>(endpoint,{
        headers: this.headers,
      });
      return observable;
    }
    return this.http.get<any>(endpoint);
  }
}
