import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

//Migrate all the interfaces from here

export interface CategoryApiResponse {
  valueEn: string;
  labelEn: string;
  valueAr: string;
  labelAr: string;
}

export interface Category{
    value: string;
    label: string;
}

export interface ReportsApiResponse {
    titleEn: string;
    titleAr: string;
    subTitleEn: string;
    subTitleAr: string;
    cloudFileUrlEn: string;
    cloudFileUrlAr: string;
    flipBookUrlEn: string;
    flipBookUrlAr: string;
    date: string;
    thumbnailUrl: string;
    color: string;
  }
  
  export interface ReportsData {
    title: string;
    description: string;
    fileUrl: string;
    date: string;
    img: string;
    color: string;
  }
  

@Injectable({
  providedIn: 'root'
})
export class ReportsService {
  
  constructor(private http: HttpClient) { }

  getCategories(language: string = 'en'): Observable<Category[]> {
    return this.http.get<CategoryApiResponse[]>('https://swa-dga.atit.sa/api/reports/categories')
      .pipe(
        map(categories => this.transformCategories(categories, language)),
        catchError(error => {
          console.error('Error fetching categories:', error);
          return of([]);
        })
      );
  }

  private transformCategories(categories: CategoryApiResponse[], language: string): Category[] {
    return categories.map(category => ({
      value: language === 'en' ? category.valueEn : category.valueAr,
      label: language === 'en' ? category.labelEn : category.labelAr
    }));
  }


  getReportsData(language: string = 'en'): Observable<ReportsData[]> {
    return this.http.get<ReportsApiResponse[]>('https://swa-dga.atit.sa/api/reports/data')
      .pipe(
        map(cards => this.transformCards(cards, language)),
        catchError(error => {
          console.error('Error fetching Reports Data:', error);
          return of([]);
        })
      );
  }

  private transformCards(cards: ReportsApiResponse[], language: string): ReportsData[] {
    return cards.map(card => ({
      title: language === 'en' ? card.titleEn : card.titleAr,
      description: language === 'en' ? card.subTitleEn : card.subTitleAr,
      fileUrl: card.cloudFileUrlEn,
      date: card.date,
      img: card.thumbnailUrl,
      color: card.color
    }));
  }
}