import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NewsItem, NewsService } from '../../features/news/services/news.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Meta, Title, DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { UrlService } from '../../../../src/services/url.service';
import { LatestNewsSectionComponent } from "./latest-news-section/latest-news-section.component";

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, LatestNewsSectionComponent]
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
    private urlService: UrlService,
    private sanitizer: DomSanitizer
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.urlWithoutLang = urlService.urlWithoutLang;
  }

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.newsId = params.get('id');
      if (this.newsId) {
        const id = parseInt(this.newsId, 10);
        this.newsService.getNewsById(id).subscribe({
          next: (item) => {
            this.showImage = true;
            this.newsItem = item;
            this.setMetaTagsNews();
          },
          error: () => {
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

  sanitizeUrl(url: string): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  toAbsoluteUrl(relativePath: string): SafeUrl {
    try {
      const baseUrl = this.urlWithoutLang;
      var url = new URL(relativePath, baseUrl).href;
      return this.sanitizeUrl(url);
    } catch (error) {
      console.error('Failed to construct URL:', error);
      return this.sanitizeUrl('');
    }
  }

  setMetaTagsNews() {
    const truncateString = (value: string, limit: number = 30): string => {
      if (!value) return '';
      return value.length > limit ? value.substring(0, limit) + '...' : value;
    };

    const title =
      this.en === 'en'
        ? 'SWA | ' + truncateString(this.newsItem?.shortTitle || '')
        : 'الهيئة السعودية للمياه | ' +
        truncateString(this.newsItem?.shortTitleAr || '');

    const imageUrl = this.newsItem?.contentImageUrl
      ? this.toAbsoluteUrl(this.newsItem.contentImageUrl)
      : this.sanitizeUrl(
        this.urlWithoutLang + 'assets/images/default_meta_image.png'
      );

    const description =
      this.en === 'en' ? this.newsItem!.title : this.newsItem!.titleAr;

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? `Saudi Water Authority, SWA, News, ${this.newsItem!.title}`
          : `الهيئة السعودية للمياه, SWA, الأخبار، ${this.newsItem!.titleAr}`,
    });

    this.metaService.updateTag({ name: 'description', content: description });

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
    this.metaService.updateTag({
      property: 'og:image',
      content: imageUrl.toString(),
    });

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
    this.metaService.updateTag({
      name: 'twitter:image',
      content: imageUrl.toString(),
    });
  }
}
