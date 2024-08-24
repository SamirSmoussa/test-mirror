import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { StrategicStorageUnit } from '../_models/strategic-storage';
import { ProductionPlant, ProductionPlantDto } from '../_models/production-plant';
import { TreatmentPlant, TreatmentPlantDto } from '../_models/treatment-plant';

@Injectable({
  providedIn: 'root'
})
export class CompanyAssetsService {

  baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  // Production Plants
  getProductionPlants(companyId: number): Observable<ProductionPlant[]> {
    return this.http.get<ProductionPlant[]>(`${this.baseUrl}ProductionPlant?companyId=${companyId}`);
  }

  getProductionPlantsDto(companyId: number): Observable<ProductionPlantDto[]> {
    return this.http.get<ProductionPlantDto[]>(`${this.baseUrl}ProductionPlant?companyId=${companyId}`);
  }

  manageProductionPlants(payload: any): Observable<any> { //dto
    const formData = this.createFormData(payload);
    return this.http.put(`${this.baseUrl}ProductionPlant/Manage`, formData);
  }

  downloadP_PlantFile(plantId: number, filename: string): Observable<Blob> {
    const url = `${this.baseUrl}ProductionPlant/${plantId}/files/${filename}`;
    return this.http.get(url, { responseType: 'blob' });
  }

  // Treatment Plants
  getTreatmentPlants(companyId: number): Observable<TreatmentPlant[]> {
    return this.http.get<TreatmentPlant[]>(`${this.baseUrl}TreatmentPlant?companyId=${companyId}`);
  }

  getTreatmentPlantsDto(companyId: number): Observable<TreatmentPlantDto[]> {
    return this.http.get<TreatmentPlantDto[]>(`${this.baseUrl}TreatmentPlant?companyId=${companyId}`);
  }

  manageTreatmentPlants(payload: any): Observable<any> { //dto
    const formData = this.createFormData(payload);
    return this.http.put(`${this.baseUrl}TreatmentPlant/Manage`, formData);
  }

  downloadT_PlantFile(plantId: number, filename: string): Observable<Blob> {
    const url = `${this.baseUrl}TreatmentPlant/${plantId}/files/${filename}`;
    return this.http.get(url, { responseType: 'blob' });
  }

  // Storage Units
  getStorageUnits(companyId: number): Observable<StrategicStorageUnit[]> {
    return this.http.get<StrategicStorageUnit[]>(`${this.baseUrl}StorageUnit?companyId=${companyId}`);
  }

  manageStorageUnits(payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}StorageUnit/Manage`, payload);
  }

  private createFormData(object: any): FormData {
    const formData = new FormData();
    Object.keys(object).forEach((key) => {
      const value = (object as any)[key];
      if (value !== null && value !== undefined) {
        if (key === 'productionPlants' && Array.isArray(value)) {
          // Handle productionPlants array
          value.forEach((productionPlant: any, index: number) => {
            Object.keys(productionPlant).forEach(productionPlantKey => {
              const productionPlantValue = productionPlant[productionPlantKey];
              if (productionPlantValue instanceof File) {
                formData.append(`productionPlants[${index}].${productionPlantKey}`, productionPlantValue, productionPlantValue.name);
              } else if (productionPlantValue !== null && productionPlantValue !== undefined) {
                formData.append(`productionPlants[${index}].${productionPlantKey}`, productionPlantValue.toString());
              }
            });
          });
        } else if (key === 'treatmentPlants' && Array.isArray(value)) {
          // Handle treatmentPlants array
          value.forEach((treatmentPlants: any, index: number) => {
            Object.keys(treatmentPlants).forEach(treatmentPlantKey => {
              const treatmentPlantValue = treatmentPlants[treatmentPlantKey];
              if (treatmentPlantValue instanceof File) {
                formData.append(`treatmentPlants[${index}].${treatmentPlantKey}`, treatmentPlantValue, treatmentPlantValue.name);
              } else if (treatmentPlantValue !== null && treatmentPlantValue !== undefined) {
                formData.append(`treatmentPlants[${index}].${treatmentPlantKey}`, treatmentPlantValue.toString());
              }
            });
          });
        } else if (value instanceof File) {
          formData.append(key, value, value.name);
        } else {
          formData.append(key, value.toString());
        }
      }
    });
    return formData;
  }

}

// export enum CompanyAssetStatus {
//   Unlicensed = 0,
//   Licensed = 1,
//   Expired = 2
// }