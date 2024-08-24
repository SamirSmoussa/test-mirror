import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ReCaptchaService {
  baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  verifyRecaptcha(token: string) {
    return this.http.post<{ message: string }>(`${this.baseUrl}recaptcha/verify-recaptcha?recaptchaToken=${token}`, {});
  }
}
