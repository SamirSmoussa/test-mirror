import { Component, Inject, Input, Optional, PLATFORM_ID, OnInit } from '@angular/core';
import { ILocalizedItem } from '../../_models/ILocalizedItem.interface';
import { ILink, IPreviousRoutes } from '../dga-page-container/IPreviousRoutes.interface';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-dga-breadcrumb',
  // templateUrl: './dga-breadcrumb.component.html',
  templateUrl: './dga-breadcrumb-foundation.component.html',
  styleUrls: ['./dga-breadcrumb.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class DgaBreadcrumbComponent implements OnInit {
  @Input() previousRoutes: IPreviousRoutes[] = [];
  @Input() pageName!: ILocalizedItem;
  @Input() language: string = $localize`:@@en:en`;
  @Input() textColor = 'text-black';
  @Input() noLink = "text-[#c0c3c7]";

  url: string = '';
  fullUrl: string = '';
  isBrowser: boolean;

  private destroy$ = new Subject<void>();

  constructor(
    private readonly router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    @Optional() @Inject('ORIGIN_URL') private originUrl: any
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  navigateTo(link: ILink): void {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  ngOnInit(): void {
    this.updateUrlState();

    // Listen to route changes
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.updateUrlState();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateUrlState(): void {
    this.url = this.router.url;

    if (this.isBrowser) {
      this.fullUrl = window.location.href;
    } else {
      // Handle SSR case
      this.handleServerSideUrl();
    }
  }

  private handleServerSideUrl(): void {
    if (this.originUrl) {
      this.fullUrl = `${this.originUrl}${this.url}`;
    } else {
      // You might want to set your actual domain here
      this.fullUrl = `https://yourdomain.com${this.url}`;
    }
  }

  // Method to get encoded URL for sharing
  getEncodedUrl(): string {
    return encodeURIComponent(this.fullUrl);
  }

  // LinkedIn sharing method
  shareOnLinkedIn(): void {
    if (this.isBrowser) {
      // Try the newer LinkedIn sharing URL first
      const linkedInUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${this.getEncodedUrl()}`;

      // Open in a popup window
      const popup = window.open(
        linkedInUrl,
        'linkedin-share',
        'width=600,height=600,scrollbars=yes,resizable=yes'
      );

      // Fallback: If popup is blocked, try direct navigation
      if (!popup || popup.closed || typeof popup.closed === 'undefined') {
        window.open(linkedInUrl, '_blank', 'noopener,noreferrer');
      }
    }
  }
}