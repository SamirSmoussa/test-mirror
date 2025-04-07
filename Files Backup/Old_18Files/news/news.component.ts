import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
// import * as AOS from 'aos';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

import { NewsItem, NewsService } from '../../../src/app/features/news/services/news.service';
import { UrlService } from '../../../src/app/core/services/url.service';
import { LatestNewsSectionComponent } from '../../../src/app/old-folder/news/latest-news-section/latest-news-section.component';

// const siteUrl = 'https://swa.atit.sa/';
// const siteUrl = 'https://swa.gov.sa/';
@Component({
  standalone: true,
  imports: [CommonModule, LatestNewsSectionComponent],
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss'],
})
export class NewsComponent implements OnInit {
  newsId: string | null = null;
  newsItem: NewsItem | undefined;
  showImage = false;
  en = $localize`:@@en:en`;
  isBrowser: boolean;

  urlWithoutLang = '';
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private route: ActivatedRoute,
    private router: Router,
    private newsService: NewsService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      // AOS.init();
    }
    // console.log('fullUrl:', urlService.fullUrl);
    // console.log('urlWithoutLang:', urlService.urlWithoutLang);
    // console.log('urlWithoutPath:', urlService.urlWithoutPath);
    this.urlWithoutLang = urlService.urlWithoutLang;
  }

  ngOnInit() {
    // this.setMetaTags2();
    this.route.paramMap.subscribe((params) => {
      this.newsId = params.get('id');
      if (this.newsId) {
        const id = parseInt(this.newsId, 10);
        this.newsService.getNewsById(id).subscribe({
          //Object is possibly 'undefined'.ts(2532)

          next: (item: any) => {
            this.showImage = true;
            this.newsItem = item;

            this.setMetaTagsNews();
          },
          error: () => {
            // Redirect to the 404 page or handle the invalid ID appropriately
            this.router.navigate(['/404']);
          },
        });
      }
    });
  }

  onImageLoad() {
    this.showImage = true;
  }

  hideImage() {
    this.showImage = false;
  }

  toAbsoluteUrl2(relativePath: string) {
    return new URL(relativePath, this.urlService.urlWithoutLang).href;
  }

  toAbsoluteUrl(relativePath: string): string {
    try {
      const baseUrl = this.urlWithoutLang;
      // console.log('Base URL:', baseUrl);
      var url = new URL(relativePath, baseUrl).href;
      // console.log('URL:', url);
      return url;
    } catch (error) {
      console.error('Failed to construct URL:', error);
      // Handle the error appropriately, maybe return a fallback URL or log the error
      return '';
    }
  }

  setMetaTagsNews() {
    // const siteUrl = 'https://swa.atit.sa/';
    // const siteUrl = 'https://swa.gov.sa/';
    // Define the truncateString function first
    const truncateString = (value: string, limit: number = 50): string => {
      if (!value) return ''; // Handle null or undefined values
      return value.length > limit ? value.substring(0, limit) + '...' : value;
    };

    // Then use it in your title logic
    const title =
      this.en === 'en'
        ? 'SWA | ' + truncateString(this.newsItem?.shortTitle || '')
        : 'الهيئة السعودية للمياه | ' +
        truncateString(this.newsItem?.shortTitleAr || ''); // this.newsItem = this.newsService.getNewsById2(2);
    const imageUrl = this.newsItem?.contentImageUrl
      ? this.toAbsoluteUrl(this.newsItem.contentImageUrl)
      : this.urlWithoutLang + 'assets/images/default_meta_image.png';

    // const image = this.urlService.urlWithoutLang + this.newsItem!.contentImageUrl;
    // if (this.isBrowser) {
    //   console.log('image Server', image);

    // }

    // if (this.isBrowser) {
    //   console.log('image Broswer', image);

    // }

    const description =
      this.en === 'en' ? this.newsItem!.title : this.newsItem!.titleAr;
    // const image = siteUrl + 'assets/images/news/minister-large.webp';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? `Saudi Water Authority, SWA, News, ${this.newsItem!.title}`
          : `الهيئة السعودية للمياه, SWA, الأخبار، ${this.newsItem!.titleAr}`,
    });

    this.metaService.updateTag({ name: 'description', content: description });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });
    this.metaService.updateTag({ property: 'og:image', content: imageUrl });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: description });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({ name: 'twitter:image', content: imageUrl });
  }
}
