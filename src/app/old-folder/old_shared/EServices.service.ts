import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EServicesService {
  baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getEservice(): Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/eservice.json');
  }

  getEserviceBySlug(slug: string): Observable<any> {
    return this.getEservice().pipe(
      map((eservices: any[]) => {
        return eservices.find((eservice) => eservice.slug === slug);
      })
    );
  }

  getSwiperData(): Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/swiperImage.json');
  }

  getGuidelinesData(): Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/guidelines.json');
  }
}
