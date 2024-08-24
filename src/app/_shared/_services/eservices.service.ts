import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
//import { environment } from '/client/src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class EServicesService {

  baseUrl = 'https://localhost:5000/api/';

  constructor(private http: HttpClient) { }

  getEservice():Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/eservice.json');
  }

  getEserviceBySlug(slug: string): Observable<any> {
    return this.getEservice().pipe(
      map((eservices: any[]) => {
        return eservices.find(eservice => eservice.slug === slug);
      })
    );
  }

  getEserviceById(id: number): Observable<any> {
    return this.getEservice().pipe(
      map((eservices: any[]) => {
        return eservices.find(eservice => eservice.id === id.toString());
      })
    );
  }

  getSwiperData():Observable<any[]> {
     return this.http.get<any[]>('../../../assets/data/swiperImage.json');
  }

  getGuidelinesData():Observable<any[]> {
    return this.http.get<any[]>('../../../assets/data/guidelines.json');
  }
}