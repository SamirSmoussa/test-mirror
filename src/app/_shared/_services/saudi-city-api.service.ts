import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';

export interface Province {
  code: string;
  nameAr: string;
  nameEn: string;
}

export interface City {
  code: string;
  nameAr: string;
  nameEn: string;
  provinceCode: string;
}

@Injectable({
  providedIn: 'root'
})
export class SaudiCityApiService {
  private apiUrl = "https://e-services-api.swa.gov.sa";
  en = $localize`:@@en:en`;

  cities: { value: string; label: string }[] = [];
  provinces: { value: string; label: string }[] = [];

  constructor(private http: HttpClient) { }

  /**
   * Fetch all provinces from Saudi Arabia
   */
  getAllProvinces(): Observable<Province[]> {
    return this.http.get<Province[]>(`${this.apiUrl}/api/SaudiRegions/Provinces`)
      .pipe(
        tap(provinces => {
          this.provinces = provinces.map(province => ({
            value: province.code,
            label: this.en === 'en' ? province.nameEn : province.nameAr
          }));
        }),
        catchError(error => {
          console.error('Error fetching provinces:', error);
          return of([]);
        })
      );
  }

  /**
   * Get province by code
   * @param provinceCode The code of the province
   */
  getProvinceByCode(provinceCode: string): Observable<Province | null> {
    return this.http.get<Province>(`${this.apiUrl}/api/SaudiRegions/Provinces/${provinceCode}`)
      .pipe(
        catchError(error => {
          console.error(`Error fetching province with code ${provinceCode}:`, error);
          return of(null);
        })
      );
  }

  /**
   * Fetch all cities from Saudi Arabia
   */
  getAllCities(): Observable<City[]> {
    return this.http.get<City[]>(`${this.apiUrl}/api/SaudiRegions/Cities`)
      .pipe(
        tap(cities => {
          this.cities = cities.map(city => ({
            value: city.code,
            label: this.en === 'en' ? city.nameEn : city.nameAr
          }));
        }),
        catchError(error => {
          console.error('Error fetching cities:', error);
          return of([]);
        })
      );
  }

  /**
   * Get city by code
   * @param cityCode The code of the city
   */
  getCityByCode(cityCode: string): Observable<City | null> {
    return this.http.get<City>(`${this.apiUrl}/api/SaudiRegions/Cities/${cityCode}`)
      .pipe(
        catchError(error => {
          console.error(`Error fetching city with code ${cityCode}:`, error);
          return of(null);
        })
      );
  }

  /**
   * Get cities by province code
   * @param provinceCode The code of the province
   */
  getCitiesByProvinceCode(provinceCode: string): Observable<City[]> {
    return this.getAllCities().pipe(
      map(cities => cities.filter(city => city.provinceCode === provinceCode)),
      tap(filteredCities => {
        this.cities = filteredCities.map(city => ({
          value: city.code,
          label: this.en === 'en' ? city.nameEn : city.nameAr
        }));
      })
    );
  }

  /**
   * Get formatted provinces for dropdown
   */
  getProvincesForDropdown(): Observable<{ value: string; label: string }[]> {
    if (this.provinces.length > 0) {
      return of(this.provinces);
    }

    return this.getAllProvinces().pipe(
      map(() => this.provinces)
    );
  }

  /**
   * Get formatted cities for dropdown
   * @param provinceCode Optional province code to filter cities
   */
  getCitiesForDropdown(provinceCode?: string): Observable<{ value: string; label: string }[]> {
    if (provinceCode) {
      return this.getCitiesByProvinceCode(provinceCode).pipe(
        map(() => this.cities)
      );
    }

    if (this.cities.length > 0) {
      return of(this.cities);
    }

    return this.getAllCities().pipe(
      map(() => this.cities)
    );
  }
}