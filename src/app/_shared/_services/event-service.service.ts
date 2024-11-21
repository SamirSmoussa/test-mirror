import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ResearchResult,
  WaterResearchDTO,
} from '../_models/event.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  // private readonly baseUrl: string;
  en = $localize`:@@en:en`;
  private apiUrl = environment.apiUrl + '/api/WaterResearch';

  constructor(private readonly http: HttpClient) {}

  submit(statement: WaterResearchDTO): Observable<ResearchResult> {
    const formData = this.createFormData(statement);
    return this.http.post<WaterResearchDTO>(`${this.apiUrl}`, formData);
  }

  private createFormData(data: WaterResearchDTO): FormData {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      const value = (data as any)[key];

      if (value !== null && value !== undefined) {
        if (key == 'interestFields' && Array.isArray(value)) {
          // Handle interestFields array
          value.forEach((interestField: any, index: number) => {
            formData.append(`${key}[${index}]`, interestField.toString());
          });
        } else if (value instanceof File) {
          formData.append(key, value);
        } else {
          // Handle other key-value pairs
          formData.append(key, value.toString());
        }
      }
    });

    return formData;
  }
}
