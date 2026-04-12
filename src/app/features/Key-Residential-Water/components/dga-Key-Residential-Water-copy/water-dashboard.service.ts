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

  // areas for the filter dropdown
  getAvailableAreas(): Observable<{ id: string; nameAr: string; nameEn: string }[]> {
    const areas = [
      'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'المنطقة الشرقية',
      'القصيم', 'عسير', 'تبوك', 'حائل', 'الحدود الشمالية',
      'جازان', 'نجران', 'الباحة', 'الجوف'
    ];
    return of(areas.map(a => ({ id: a, nameAr: a, nameEn: a })));
  }

  // Chart 1: Two bars per region (Consumption per unit, Consumption per meter)
  getConsumptionData(years: number[], months: number[], categories: string[], areas: string[]): Observable<ConsumptionData> {
    const allLabels = [
      'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'المنطقة الشرقية',
      'القصيم', 'عسير', 'تبوك', 'حائل', 'الحدود الشمالية',
      'جازان', 'نجران', 'الباحة', 'الجوف'
    ];
    const unitValues = [20.6, 18.2, 16.2, 19.7, 18.3, 14.5, 15.7, 14.0, 13.5, 11.0, 14.9, 12.2, 23.1];
    const meterValues = [45.1, 40.5, 38.3, 42.1, 39.5, 32.8, 36.4, 33.2, 31.9, 28.5, 35.1, 29.8, 50.4];

    const labels: string[] = [];
    const filteredUnitValues: number[] = [];
    const filteredMeterValues: number[] = [];

    allLabels.forEach((label, idx) => {
      if (!areas || areas.length === 0 || areas.includes(label)) {
        labels.push(label);
        filteredUnitValues.push(unitValues[idx]);
        filteredMeterValues.push(meterValues[idx]);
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
    const allLabels = [
      'الرياض', 'مكة المكرمة', 'المدينة المنورة', 'المنطقة الشرقية',
      'القصيم', 'عسير', 'تبوك', 'حائل', 'الحدود الشمالية',
      'جازان', 'نجران', 'الباحة', 'الجوف'
    ];
    const allValues = [185.3, 150.7, 145.3, 156.7, 136.5, 116.8, 149.6, 122.0, 118.6, 105.6, 125.1, 98.2, 230.4];
    
    const labels: string[] = [];
    const values: number[] = [];
    
    allLabels.forEach((label, idx) => {
      if (!areas || areas.length === 0 || areas.includes(label)) {
        labels.push(label);
        values.push(allValues[idx]);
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
}
