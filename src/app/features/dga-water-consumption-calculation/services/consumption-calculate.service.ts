import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { CalculationResult, WaterInputModel } from '../../../_shared/_models/consumption-calculate';


@Injectable({
  providedIn: 'root'
})
export class ConsumptionCalculator {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }


  //Calculate Consumption
  calculateConsumption(request: WaterInputModel): Observable<CalculationResult> {
    return this.http.post<CalculationResult>(`${this.baseUrl}/api/WaterCalculator/Calculate`, request);
  }

}
