import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = environment.apiUrl + '/api/suggestion';


  constructor(private http: HttpClient) { }

  sendMessage(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, formData);
  }
}
