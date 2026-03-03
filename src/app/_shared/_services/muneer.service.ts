import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class MuneerService {
  private script: HTMLScriptElement | null = null;
  private readonly clientId = '622f0a75-655c-4160-9a93-2212818a0d37';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  loadScript(delay: number = 4000): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.script = document.createElement('script');
        this.script.type = 'module';
        this.script.id = 'muneer-loader-js';
        this.script.src = `https://muneer.cx/static/v3/js/loader.min.js?cid=${this.clientId}`;
        document.body.appendChild(this.script);
      }, delay);
    }
  }
}
