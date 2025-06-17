import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter, switchMap, startWith, map, shareReplay } from 'rxjs/operators';
import {
  PageVisitsService,
  PageVisitStats,
} from '../../../core/services/page-visits.service';

@Component({
  selector: 'app-page-visit-counter',
  standalone: true,
  imports: [CommonModule],
  template: ` <div class=""></div> `,
})
export class PageVisitCounterComponent implements OnInit {
  ngOnInit(): void {
    console.log('PageVisitCounterComponent initialized');
  }
}
