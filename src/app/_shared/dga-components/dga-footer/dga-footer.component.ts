import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { UrlService } from '../../../core/services/url.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-dga-footer',
  templateUrl: './dga-footer.component.html',
  // templateUrl: './dga-footer-redesign.component.html',
  // templateUrl: './dga-footer-foundation-day.component.html',
  styleUrls: ['./dga-footer.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class DgaFooterComponent {
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  en = $localize`:@@en:en`;

  env = environment;

  year = new Date().getFullYear();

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

  dgaLink() {
    if (this.isBrowser) {
      window.open(this.en == 'ar' ? 'https://my.gov.sa/ar' : 'https://my.gov.sa/en', '_blank');
    }
  }
}
