import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WaterDashboardService {
  constructor(private http: HttpClient) { }

  // years for the filter dropdown
  getAvailableYears(): Observable<{ id: any; nameAr: string; nameEn: string }[]> {
    return of([
      { id: 'all', nameAr: 'الكل', nameEn: 'All' },
      { id: 2022, nameAr: '2022', nameEn: '2022' },
      { id: 2023, nameAr: '2023', nameEn: '2023' },
      { id: 2024, nameAr: '2024', nameEn: '2024' },
      { id: 2025, nameAr: '2025', nameEn: '2025' },
      { id: 2026, nameAr: '2026', nameEn: '2026' }
    ]);
  }

  // months for the filter dropdown
  getAvailableMonths(): Observable<{ id: any; nameAr: string; nameEn: string }[]> {
    return of([
      { id: 'all', nameAr: 'الكل', nameEn: 'All' },
      { id: 1, nameAr: 'يناير', nameEn: 'January' },
      { id: 2, nameAr: 'فبراير', nameEn: 'February' },
      { id: 3, nameAr: 'مارس', nameEn: 'March' },
      { id: 4, nameAr: 'أبريل', nameEn: 'April' },
      { id: 5, nameAr: 'مايو', nameEn: 'May' },
      { id: 6, nameAr: 'يونيو', nameEn: 'June' },
      { id: 7, nameAr: 'يوليو', nameEn: 'July' },
      { id: 8, nameAr: 'أغسطس', nameEn: 'August' },
      { id: 9, nameAr: 'سبتمبر', nameEn: 'September' },
      { id: 10, nameAr: 'أكتوبر', nameEn: 'October' },
      { id: 11, nameAr: 'نوفمبر', nameEn: 'November' },
      { id: 12, nameAr: 'ديسمبر', nameEn: 'December' },
    ]);
  }

  // consumer categories for the filter dropdown
  getConsumerCategories(): Observable<{ id: string; nameAr: string; nameEn: string }[]> {
    return of([
      { id: 'all', nameAr: 'الكل', nameEn: 'All' },
      { id: 'Residential', nameAr: 'سكني', nameEn: 'Residential' },
      { id: 'Government', nameAr: 'حكومي', nameEn: 'Governmental' },
      { id: 'Commercial', nameAr: 'تجاري', nameEn: 'Commercial' }
    ]);
  }

  // areas for the filter dropdown
  getAvailableAreas(): Observable<{ id: string; nameAr: string; nameEn: string }[]> {
    const areas = [
      { id: 'Riyadh', nameAr: 'الرياض', nameEn: 'Riyadh' },
      { id: 'Makkah', nameAr: 'مكة المكرمة', nameEn: 'Makkah' },
      { id: 'Al Madinah', nameAr: 'المدينة المنورة', nameEn: 'Al Madinah' },
      { id: 'Eastern Province', nameAr: 'المنطقة الشرقية', nameEn: 'Eastern Province' },
      { id: 'Al Qassim', nameAr: 'القصيم', nameEn: 'Al Qassim' },
      { id: 'Asir', nameAr: 'عسير', nameEn: 'Asir' },
      { id: 'Tabuk', nameAr: 'تبوك', nameEn: 'Tabuk' },
      { id: 'Hail', nameAr: 'حائل', nameEn: 'Hail' },
      { id: 'Northern Borders', nameAr: 'الحدود الشمالية', nameEn: 'Northern Borders' },
      { id: 'Jazan', nameAr: 'جازان', nameEn: 'Jazan' },
      { id: 'Najran', nameAr: 'نجران', nameEn: 'Najran' },
      { id: 'Al Baha', nameAr: 'الباحة', nameEn: 'Al Baha' },
      { id: 'Al Jouf', nameAr: 'الجوف', nameEn: 'Al Jouf' },
    ];
    return of([
      { id: 'all', nameAr: 'الكل', nameEn: 'All' },
      ...areas
    ]);
  }

  // Chart 1: Average water consumption per m³
  getAverageConsumptionsFromApi(years: any[], months: any[], categories: any[], areas: any[]): Observable<any> {
    let params = new HttpParams();

    if (years && years.length > 0) {
      years.filter(y => y !== 'all').forEach(y => { params = params.append('Years', y.toString()); });
    }
    if (months && months.length > 0) {
      months.filter(m => m !== 'all').forEach(m => { params = params.append('Months', m.toString()); });
    }
    if (categories && categories.length > 0) {
      categories.filter(c => c !== 'all').forEach(c => { params = params.append('customerClassifications', c); });
    }
    if (areas && areas.length > 0) {
      areas.filter(a => a !== 'all').forEach(a => { params = params.append('Regions', a); });
    }

    return this.http.get<any>(`${environment.apiUrl}/api/WaterCalculator/GetAverageConsumptions`, { params });
  }

  // Chart 2: Average water bill value per region
  getAverageBillsFromApi(years: any[], months: any[], categories: any[], areas: any[]): Observable<any> {
    let params = new HttpParams();

    if (years && years.length > 0) {
      years.filter(y => y !== 'all').forEach(y => { params = params.append('Years', y.toString()); });
    }
    if (months && months.length > 0) {
      months.filter(m => m !== 'all').forEach(m => { params = params.append('Months', m.toString()); });
    }
    if (categories && categories.length > 0) {
      categories.filter(c => c !== 'all').forEach(c => { params = params.append('customerClassifications', c); });
    }
    if (areas && areas.length > 0) {
      areas.filter(a => a !== 'all').forEach(a => { params = params.append('Regions', a); });
    }

    return this.http.get<any>(`${environment.apiUrl}/api/WaterCalculator/GetAverageBills`, { params });
  }

  // Chart 3: Water tariff price bands per m³ by region
  getBillRangesFromApi(years: any[], months: any[], categories: any[], areas: any[]): Observable<any> {
    let params = new HttpParams();

    if (years && years.length > 0) {
      years.filter(y => y !== 'all').forEach(y => { params = params.append('Years', y.toString()); });
    }
    if (months && months.length > 0) {
      months.filter(m => m !== 'all').forEach(m => { params = params.append('Months', m.toString()); });
    }
    if (categories && categories.length > 0) {
      categories.filter(c => c !== 'all').forEach(c => { params = params.append('customerClassifications', c); });
    }
    if (areas && areas.length > 0) {
      areas.filter(a => a !== 'all').forEach(a => { params = params.append('Regions', a); });
    }

    return this.http.get<any>(`${environment.apiUrl}/api/WaterCalculator/GetBillRanges`, { params });
  }
}
