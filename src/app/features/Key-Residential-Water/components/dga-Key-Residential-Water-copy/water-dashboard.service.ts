import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../../environments/environment';

// ---- Interfaces for chart data ----
export interface ConsumptionData {
  labels: string[];
  datasets: {
    label: string;
    values: number[];
  }[];
}

export interface BillValueData {
  labels: string[];
  values: number[];
}

export interface TariffBandsData {
  labels: string[];
  datasets: {
    label: string;
    values: number[];
    color: string;
  }[];
}

@Injectable({ providedIn: 'root' })
export class WaterDashboardService {

  constructor(private http: HttpClient) { }


  // years for the filter dropdown
  getAvailableYears(): Observable<{ id: any; nameAr: string; nameEn: string }[]> {
    return of([
      { id: 'all', nameAr: 'الكل', nameEn: 'All' },
      { id: 2019, nameAr: '2019', nameEn: '2019' },
      { id: 2020, nameAr: '2020', nameEn: '2020' },
      { id: 2021, nameAr: '2021', nameEn: '2021' },
      { id: 2022, nameAr: '2022', nameEn: '2022' },
      { id: 2023, nameAr: '2023', nameEn: '2023' },
      { id: 2024, nameAr: '2024', nameEn: '2024' }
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
      { id: 'residential', nameAr: 'سكني', nameEn: 'Residential' },
      { id: 'governmental', nameAr: 'حكومي', nameEn: 'Governmental' },
      { id: 'commercial', nameAr: 'تجاري', nameEn: 'Commercial' }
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

  // Chart 1: Two bars per region (Consumption per unit, Consumption per meter)
  getConsumptionData(years: number[], months: number[], categories: string[], areas: string[]): Observable<ConsumptionData> {
    const dataList = [
      { id: 'Riyadh', ar: 'الرياض', u: 20.6, m: 45.1 },
      { id: 'Makkah', ar: 'مكة المكرمة', u: 18.2, m: 40.5 },
      { id: 'Al Madinah', ar: 'المدينة المنورة', u: 16.2, m: 38.3 },
      { id: 'Eastern Province', ar: 'المنطقة الشرقية', u: 19.7, m: 42.1 },
      { id: 'Al Qassim', ar: 'القصيم', u: 18.3, m: 39.5 },
      { id: 'Asir', ar: 'عسير', u: 14.5, m: 32.8 },
      { id: 'Tabuk', ar: 'تبوك', u: 15.7, m: 36.4 },
      { id: 'Hail', ar: 'حائل', u: 14.0, m: 33.2 },
      { id: 'Northern Borders', ar: 'الحدود الشمالية', u: 13.5, m: 31.9 },
      { id: 'Jazan', ar: 'جازان', u: 11.0, m: 28.5 },
      { id: 'Najran', ar: 'نجران', u: 14.9, m: 35.1 },
      { id: 'Al Baha', ar: 'الباحة', u: 12.2, m: 29.8 },
      { id: 'Al Jouf', ar: 'الجوف', u: 23.1, m: 50.4 }
    ];

    const labels: string[] = [];
    const filteredUnitValues: number[] = [];
    const filteredMeterValues: number[] = [];

    dataList.forEach((item) => {
      if (!areas || areas.length === 0 || areas.includes(item.id)) {
        labels.push(item.ar);
        filteredUnitValues.push(item.u);
        filteredMeterValues.push(item.m);
      }
    });

    return of({
      labels,
      datasets: [
        { label: 'معدل الاستهلاك بالمتر لكل وحدة', values: filteredUnitValues },
        { label: 'معدل الاستهلاك بالمتر لكل عداد', values: filteredMeterValues }
      ]
    });
  }

  // Chart 2: One bar per region (Average bill amount per region)
  getBillValueData(years: number[], months: number[], categories: string[], areas: string[]): Observable<BillValueData> {
    const dataList = [
      { id: 'Riyadh', ar: 'الرياض', v: 185.3 },
      { id: 'Makkah', ar: 'مكة المكرمة', v: 150.7 },
      { id: 'Al Madinah', ar: 'المدينة المنورة', v: 145.3 },
      { id: 'Eastern Province', ar: 'المنطقة الشرقية', v: 156.7 },
      { id: 'Al Qassim', ar: 'القصيم', v: 136.5 },
      { id: 'Asir', ar: 'عسير', v: 116.8 },
      { id: 'Tabuk', ar: 'تبوك', v: 149.6 },
      { id: 'Hail', ar: 'حائل', v: 122.0 },
      { id: 'Northern Borders', ar: 'الحدود الشمالية', v: 118.6 },
      { id: 'Jazan', ar: 'جازان', v: 105.6 },
      { id: 'Najran', ar: 'نجران', v: 125.1 },
      { id: 'Al Baha', ar: 'الباحة', v: 98.2 },
      { id: 'Al Jouf', ar: 'الجوف', v: 230.4 }
    ];
    
    const labels: string[] = [];
    const values: number[] = [];
    
    dataList.forEach((item) => {
      if (!areas || areas.length === 0 || areas.includes(item.id)) {
        labels.push(item.ar);
        values.push(item.v);
      }
    });

    return of({ labels, values });
  }

  // Chart 3: Water tariff price bands per m³ by admin region — stacked bar (Stays the same)
  getTariffBandsData(years: number[], months: number[], categories: string[], areas: string[]): Observable<TariffBandsData> {
    const allLabels = [
      'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'المنطقة الشرقية',
      'القصيم', 'عسير', 'تبوك', 'حائل', 'الحدود الشمالية',
      'جازان', 'نجران', 'الباحة', 'الجوف'
    ];
    
    const d1 = [42, 38, 35, 40, 36, 30, 34, 32, 28, 25, 30, 24, 45];
    const d2 = [28, 25, 22, 26, 24, 20, 22, 20, 18, 16, 19, 15, 30];
    const d3 = [18, 16, 14, 17, 15, 13, 14, 13, 11, 10, 12, 10, 20];
    const d4 = [10, 9, 8, 9, 8, 7, 8, 7, 6, 5, 7, 5, 12];
    const d5 = [5, 4, 3, 5, 4, 3, 3, 3, 2, 2, 3, 2, 6];

    const labels: string[] = [];
    const v1: number[] = [], v2: number[] = [], v3: number[] = [], v4: number[] = [], v5: number[] = [];

    allLabels.forEach((label, idx) => {
      if (!areas || areas.length === 0 || areas.includes(label)) {
        labels.push(label);
        v1.push(d1[idx]);
        v2.push(d2[idx]);
        v3.push(d3[idx]);
        v4.push(d4[idx]);
        v5.push(d5[idx]);
      }
    });

    return of({
      labels,
      datasets: [
        { label: '1-15 م³', values: v1, color: '#1a5632' },
        { label: '16-30 م³', values: v2, color: '#2d8a4e' },
        { label: '31-45 م³', values: v3, color: '#4db06a' },
        { label: '46-60 م³', values: v4, color: '#7ecf96' },
        { label: 'أكثر من 60 م³', values: v5, color: '#b5e6c5' },
      ]
    });
  }

  // --- NEW API REQUEST ---
  getBillRangesFromApi(years: any[], months: any[], categories: any[], areas: any[]): Observable<any> {
    let params = new HttpParams();

    if (years && years.length > 0) {
      years.filter(y => y !== 'all').forEach(y => { params = params.append('Years', y.toString()); });
    }
    if (months && months.length > 0) {
      months.filter(m => m !== 'all').forEach(m => { params = params.append('Months', m.toString()); });
    }
    if (categories && categories.length > 0) {
      categories.filter(c => c !== 'all').forEach(c => { params = params.append('ConsumerCategory', c); });
    }
    if (areas && areas.length > 0) {
      areas.filter(a => a !== 'all').forEach(a => { params = params.append('Regions', a); });
    }

    return this.http.get<any>(`${environment.apiUrl}/api/WaterCalculator/GetBillRanges`, { params });
  }
}
