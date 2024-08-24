import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DummyService {
  baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getEservice():Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/eservice.json');
  }

  getSwiperData():Observable<any[]> {
     return this.http.get<any[]>('../../../assets/data/swiperImage.json');
  }

  getGuidelinesData():Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/guidelines.json');
  }

  getFaqsData():Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/faqs.json');
  }
}
