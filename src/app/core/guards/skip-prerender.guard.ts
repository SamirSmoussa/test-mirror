import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { isPlatformBrowser, isPlatformServer } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class SkipPrerenderGuard implements CanActivate {

  private isBrowser: boolean;
  private isServer: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {

    // Server-side rendering
    if (this.isServer) {

      // Check route data for skipPrerender flag
      const skipPrerender = route.data?.['skipPrerender'] || false;

      if (skipPrerender) {
        console.log('Skipping pre-render for this route:', state.url);
        return false; // Block this route during pre-rendering
      }

      // Allow SSR for SEO important routes
      console.log('Allowing SSR for route:', state.url);
      return true;
    }

    // Browser-side - always allow
    if (this.isBrowser) {
      return true;
    }

    // Fallback
    return true;
  }
}