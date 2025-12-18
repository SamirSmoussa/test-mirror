import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  InjectionToken,
  OnInit,
  Optional,
  PLATFORM_ID,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from 'express';
import { UrlService } from '../../core/services/url.service';

@Component({
  selector: 'app-coming-soon',
  templateUrl: './coming-soon.component.html',
  styleUrls: ['./coming-soon.component.scss'],
})
export class ComingSoonComponent {
  currentLang: string;
  hover: boolean = false;
  showFullText: boolean = false;
  delayHideFullText: boolean = false;
  isBrowser: boolean;
  en = $localize`:@@en:en`;
  isSmallScreen = false;

  fullUrl = '';
  constructor(
    private urlService: UrlService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private el: ElementRef,
    private metaService: Meta,
    private titleService: Title
  ) {
    let lang =
      this.el.nativeElement.ownerDocument.documentElement.getAttribute('lang');
    this.currentLang = lang;

    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }

    this.fullUrl = this.urlService.fullUrl;
  }

  changeLang(lang: String) {
    let newFullUrl = '' + this.fullUrl;
    if (this.isBrowser) {
      newFullUrl = window.location.href;
      let hostname = window.location.host;

      // Regular expression to match the language part in the URL
      const langRegex = /\/(ar|en)(\/|$)/;

      if (langRegex.test(newFullUrl)) {
        // Replace the existing language segment with the new language
        newFullUrl = newFullUrl.replace(langRegex, `/${lang}$2`);
      } else {
        // If the URL does not contain a language segment, add the new language segment
        if (newFullUrl.endsWith('/')) {
          newFullUrl = hostname + '/' + lang;
        } else {
          newFullUrl = hostname + '/' + lang;
        }
      }
    }

    return newFullUrl;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize(event.target.innerWidth);
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width <= 768;
  }

  ngOnInit() {
    this.setMetaTags();
  }

  setMetaTags() {
    // const siteUrl = 'https://swa.atit.sa/';
    const siteUrl = 'https://swa.gov.sa/';

    this.titleService.setTitle(this.en === 'en' ? 'Soon' : 'قريباُ');
    this.metaService.updateTag({
      name: 'keywords',
      content: this.en === 'en' ? 'Soon' : 'قريباُ',
    });
    this.metaService.updateTag({
      name: 'description',
      content: this.en === 'en' ? 'Soon' : 'قريباُ',
    });
    this.metaService.updateTag({
      property: 'og:image',
      content: siteUrl + 'assets/images/default_meta_image.png',
    });
  }
}
