import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class UserwayService {
  private script: HTMLScriptElement | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }
  // s.setAttribute("data-widget_layout", "mini");
  // s.setAttribute("data-position", 5);
  // s.setAttribute("data-widget_layout", "mini");

  loadScript(delay: number = 4000): void {
    // UserWay script disabled per user request
    /*
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.script = document.createElement('script');
        this.script.innerHTML = `
          (function (d) {
            var s = d.createElement("script");
            s.setAttribute("data-position", 5);
            s.setAttribute("data-language", "ar");
            s.setAttribute("data-account", "0UYGxnoXJv");
            s.setAttribute("src", "https://cdn.userway.org/widget.js");
            (d.body || d.head).appendChild(s);
          })(document);
        `;
        document.body.appendChild(this.script);
      }, delay);
    }
    */
  }
}
