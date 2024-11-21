import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IpAddressService {

  constructor(private readonly http: HttpClient) { }

  getUserIp(): Observable<any> {
    return this.http.get('https://api.ipify.org?format=json');
  }
}
