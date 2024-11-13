// video-banner.component.ts
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, Input, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-video-banner',
  templateUrl: './video-banner.component.html',
  styleUrls: ['./video-banner.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class VideoBannerComponent {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;

  @Input() videoSrcLarge: string = 'https://swcc-cdn.swcc.gov.sa/1920X1080.mp4';
  @Input() videoSrcSmall: string = 'https://swcc-cdn.swcc.gov.sa/1080X1920.mp4';

  @Input() Title: string = '';
  // @Input() TitleAr: string = '';
  @Input() breadcrumbName: string = '';
  @Input() breadcrumbLink: string | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width < 768;
  }
}
