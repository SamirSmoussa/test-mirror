import { Injectable, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class MuneerService {
  private loaded = false;
  private readonly clientId = '622f0a75-655c-4160-9a93-2212818a0d37';

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone
  ) {}

  loadScript(delay: number = 2000): void {
    if (!isPlatformBrowser(this.platformId) || this.loaded) {
      return;
    }
    this.loaded = true;

    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        // Create the script element the same way the Muneer docs recommend,
        // but dynamically to avoid SSR/hydration issues.
        // The loader looks for: document.querySelector("script#muneer-loader-js")
        // and extracts the cid from its src attribute.
        const script = document.createElement('script');
        script.id = 'muneer-loader-js';
        script.src = `https://muneer.cx/static/v3/js/loader.min.js?cid=${this.clientId}`;
        document.body.appendChild(script);
      }, delay);
    });
  }
}
