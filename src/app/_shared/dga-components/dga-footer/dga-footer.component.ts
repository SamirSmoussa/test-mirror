import { isPlatformBrowser, isPlatformServer } from '@angular/common';
import { Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { UrlService } from 'src/services/url.service';

@Component({
  selector: 'app-dga-footer',
  templateUrl: './dga-footer.component.html',
  styleUrls: ['./dga-footer.component.scss']
})
export class DgaFooterComponent {
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  en = $localize`:@@en:en`;

  fullUrlWithoutPath = '';
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      );
  }
}
