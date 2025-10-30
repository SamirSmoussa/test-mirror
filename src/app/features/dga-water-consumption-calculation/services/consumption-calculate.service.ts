import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

export interface IConsumptionCalculateRequest {
  numPeople: number;
  landScapeArea: number;
  numTrees: number;
  poolDimensionsM: number[];
  poolChangeMonths: string[];
  openSpaceArea: number;
  openSpaceWashFreq: number;
  numbCars: number;
  carWashFreq: number;
  meterSize: number;
}



@Injectable({
  providedIn: 'root'
})
export class ConsumptionCalculator {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }


  //Calculate Consumption
  calculateConsumption(request: IConsumptionCalculateRequest): Observable<number> {
    return this.http.post<number>(`${this.baseUrl}/api/WaterCalculator/Calculate`, request);
  }


}
