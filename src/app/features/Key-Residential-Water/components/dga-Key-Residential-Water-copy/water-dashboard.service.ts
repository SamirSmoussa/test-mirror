import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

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

  constructor() { }


  // years for the filter dropdown
  getAvailableYears(): Observable<number[]> {
    return of([2019, 2020, 2021, 2022, 2023, 2024]);
  }

  // months for the filter dropdown
  getAvailableMonths(): Observable<{ id: number; nameAr: string; nameEn: string }[]> {
    return of([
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

  // Chart 1: Two bars per region (Consumption per unit, Consumption per meter)
  getConsumptionData(year: number, month: number, category: string): Observable<ConsumptionData> {
    const labels = [
      'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'المنطقة الشرقية',
      'القصيم', 'عسير', 'تبوك', 'حائل', 'الحدود الشمالية',
      'جازان', 'نجران', 'الباحة', 'الجوف'
    ];
    return of({
      labels,
      datasets: [
        {
          label: 'معدل الاستهلاك بالمتر لكل وحدة',
          values: [20.6, 18.2, 16.2, 19.7, 18.3, 14.5, 15.7, 14.0, 13.5, 11.0, 14.9, 12.2, 23.1]
        },
        {
          label: 'معدل الاستهلاك بالمتر لكل عداد',
          values: [45.1, 40.5, 38.3, 42.1, 39.5, 32.8, 36.4, 33.2, 31.9, 28.5, 35.1, 29.8, 50.4]
        }
      ]
    });
  }

  // Chart 2: One bar per region (Average bill amount per region)
  getBillValueData(year: number, month: number, category: string): Observable<BillValueData> {
    const labels = [
      'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'المنطقة الشرقية',
      'القصيم', 'عسير', 'تبوك', 'حائل', 'الحدود الشمالية',
      'جازان', 'نجران', 'الباحة', 'الجوف'
    ];
    const values = [185.3, 150.7, 145.3, 156.7, 136.5, 116.8, 149.6, 122.0, 118.6, 105.6, 125.1, 98.2, 230.4];
    return of({ labels, values });
  }

  // Chart 3: Water tariff price bands per m³ by admin region — stacked bar (Stays the same)
  getTariffBandsData(year: number, month: number, category: string): Observable<TariffBandsData> {
    const labels = [
      'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'المنطقة الشرقية',
      'القصيم', 'عسير', 'تبوك', 'حائل', 'الحدود الشمالية',
      'جازان', 'نجران', 'الباحة', 'الجوف'
    ];
    return of({
      labels,
      datasets: [
        { label: '1-15 م³', values: [42, 38, 35, 40, 36, 30, 34, 32, 28, 25, 30, 24, 45], color: '#1a5632' },
        { label: '16-30 م³', values: [28, 25, 22, 26, 24, 20, 22, 20, 18, 16, 19, 15, 30], color: '#2d8a4e' },
        { label: '31-45 م³', values: [18, 16, 14, 17, 15, 13, 14, 13, 11, 10, 12, 10, 20], color: '#4db06a' },
        { label: '46-60 م³', values: [10, 9, 8, 9, 8, 7, 8, 7, 6, 5, 7, 5, 12], color: '#7ecf96' },
        { label: 'أكثر من 60 م³', values: [5, 4, 3, 5, 4, 3, 3, 3, 2, 2, 3, 2, 6], color: '#b5e6c5' },
      ]
    });
  }
}
