import { HttpClient } from '@angular/common/http';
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

  tarasulGetDocumentStatus(requestBody: TarasulDocumentRequest): Observable<any> {
    const endpoint = `${this.baseUrl}/api/GetDocumentStatus`;
    return this.http.post<TarasulDocumentResponse>(endpoint, requestBody);
  }

  tarasulGetExternalDepartmentList(): Observable<any> {
    const endpoint = `${this.baseUrl}/api/GetExternalDepartmentList`;
    return this.http.get<any>(endpoint);
  }
}
