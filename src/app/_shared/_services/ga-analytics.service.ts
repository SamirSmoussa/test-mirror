import { inject, Injectable } from '@angular/core';
import { NavigationEnd, Router, Event } from '@angular/router';
import { filter } from 'rxjs/operators';

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

@Injectable({
  providedIn: 'root'
})
export class GaAnalyticsService {

  private router = inject(Router);
  
  constructor() {
    // Initialize data layer if it doesn't exist
    window.dataLayer = window.dataLayer || [];
    
    // Define gtag function
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
    
    this.router.events.pipe(
      filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.trackPageView(event.urlAfterRedirects);
    });
  }
  
  // Initialize Google Analytics
  initialize(measurementId: string): void {
    // Create script element for Google Analytics
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
    
    // Initialize GA with your measurement ID
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: false // Disable automatic page views (we'll handle this manually)
    });
  }
  
  // Track page views
  trackPageView(path: string): void {
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_path: path
      });
    }
  }
  
  // Track custom events
  trackEvent(eventName: string, eventParams: Record<string, any> = {}): void {
    if (window.gtag) {
      window.gtag('event', eventName, eventParams);
    }
  }
}
