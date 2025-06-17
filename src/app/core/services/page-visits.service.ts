import { Injectable } from '@angular/core';

export interface PageVisitStats {
  id?: number;
  url: string;
  pageTitle?: string;
  totalCount: number;
  todayCount: number;
  lastUpdated: string;
}

@Injectable({
  providedIn: 'root',
})
export class PageVisitsService {}
