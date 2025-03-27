// src/app/services/userway.service.ts
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class UserwayService {
  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  loadUserway(position: 'bottom-left' | 'bottom-right' = 'bottom-right') {
    if (isPlatformBrowser(this.platformId)) {
      const script = this.document.createElement('script');
      script.type = 'text/javascript';
      script.innerHTML = `
        window.onUserwayReady = function() {
          UserWay.setPosition('${position}');
        };
        (function(d) {
          var s = d.createElement("script");
          s.setAttribute("data-account", "0UYGxnoXJv");
          s.setAttribute("src", "https://cdn.userway.org/widget.js");
          (d.body || d.head).appendChild(s);
        })(document)
      `;
      this.document.body.appendChild(script);
    }
  }
}
