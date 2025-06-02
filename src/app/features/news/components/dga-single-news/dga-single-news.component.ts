import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NewsItem, NewsService } from '../../services/news.service';
import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { Meta, Title, DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { UrlService } from '../../../../core/services/url.service';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaBreadcrumbComponent } from "../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component";
import { DgaLatestNewsComponent } from "../dga-latest-news/dga-latest-news.component";
import { environment } from '../../../../../environments/environment';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dga-single-news',
  templateUrl: './dga-single-news.component.html',
  styleUrls: ['./dga-single-news.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaBreadcrumbComponent, DgaLatestNewsComponent]
})
export class DgaSingleNewsComponent {

  newsId: string | null = null;
  newsItem: NewsItem | undefined;
  showImage = false;
  en = $localize`:@@en:en`;
  isBrowser: boolean;
  isServer: boolean;
  urlWithoutLang = '';
  imageUrl: SafeUrl | null = null;


  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Media Center', ar: 'المركز الإعلامي' } },
    { title: { en: 'News', ar: 'أخبار الهيئة السعودية للمياه' }, link: { path: '/news' } },
  ];

  pageName: ILocalizedItem = {
    en: '',
    ar: '',
  };

  env = environment;
  news: any = null
  private routeSubscription: Subscription | null = null;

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
    this.isServer = isPlatformServer(this.platformId);
    this.urlWithoutLang = urlService.urlWithoutLang;
  }

  ngOnInit() {
    // Always use paramMap subscription for consistent route parameter handling
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id')!;

      this.newsService.gitNewsBySlugFromApi(id).subscribe({
        next: (item) => {
          console.log(item);
          this.news = item
          this.showImage = true;
          this.setMetaTagsNewsApi();
          if (item) {
            const stripHtmlTags = (str: string): string => str.replace(/<[^>]*>/g, '');
            const truncate = (str: string, max: number): string =>
              str.length > max ? str.slice(0, max) + "..." : str;

            const rawArTitle = item.newsAr?.title || "(no Arabic title)";
            const rawEnTitle = item.newsEn?.title;

            const arTitle = truncate(stripHtmlTags(rawArTitle), 60);
            const enTitle = rawEnTitle ? truncate(stripHtmlTags(rawEnTitle), 60) : `(no English) ${arTitle}`;

            this.pageName = {
              en: enTitle,
              ar: arTitle
            };
          }

        },

        error: (err) => {
          console.log(err);
          this.router.navigate(['/404']);
        },
      });
      //  else {
      //   // Non-staging environment logic
      //   this.newsId = id;
      //   if (this.newsId) {
      //     const numId = parseInt(this.newsId, 10);
      //     this.newsService.getNewsById(numId).subscribe({
      //       next: (item) => {
      //         this.showImage = true;
      //         this.newsItem = item;
      //         if (item?.contentImageUrl) {
      //           this.imageUrl = this.sanitizer.bypassSecurityTrustUrl(item.contentImageUrl);
      //         }
      //         this.setMetaTagsNews();
      //         if (item) {
      //           this.pageName = {
      //             en: item.shortTitle + "...",
      //             ar: item.shortTitleAr + "..."
      //           };
      //         }
      //       },
      //       error: () => {
      //         this.router.navigate(['/404']);
      //       },
      //     });
      //   }
      // }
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


  getImageUrl(): string {
    const domain = environment.url

    try {
      if (this.newsItem?.contentImageUrl) {
        // Remove the relative path segments (../../) if present
        const cleanPath = this.newsItem.contentImageUrl.replace(/^\.\.\/\.\.\//g, '');
        return `${domain}/${cleanPath}`;
      } else {
        // Return default image path if no contentImageUrl
        return `${domain}/assets/images/default_meta_image.png`;
      }
    } catch (error) {
      console.error('Failed to construct URL:', error);
      // Return default image path in case of error
      return `${domain}/assets/images/default_meta_image.png`;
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
    // console.log(description);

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
      content: this.getImageUrl()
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
      content: this.getImageUrl()
    });

    //The Meta Tag init function should never be restricted to run in the server.
    //The below code is used to prevent the duplication of content, (NewsItemService doesn't make any url calls)
    if (this.isServer) {
      this.newsItem!.contentAr = "";
      this.newsItem!.content = "";
    }
  }

  setMetaTagsNewsApi(): void {
    const truncateString = (value: string, limit: number = 60): string => {
      if (!value) return '';
      return value.length > limit ? value.substring(0, limit) + '...' : value;
    };

    const stripHtmlTags = (html: string): string => {
      if (!html) return '';
      return html.replace(/<\/?[^>]+(>|$)/g, '');
    };

    // Function to sanitize and encode URL properly
    const sanitizeImageUrl = (url: string): string => {
      if (!url) return '';
      try {
        // Replace spaces with %20 and handle special characters properly
        const cleanUrl = url
          .replace(/\s+/g, '%20')  // Replace all spaces with %20
          .replace(/[^\w\-._~:/?#[\]@!$&'()*+,;=%]/g, (match) => {
            return encodeURIComponent(match);
          });
        return cleanUrl;
      } catch (error) {
        console.error('Error sanitizing image URL:', error);
        return this.urlWithoutLang + 'assets/images/default_meta_image.png';
      }
    };

    // Get the appropriate image URL based on language
    const seoImg = this.en === 'en'
      ? this.news?.newsEn?.mainImage?.fileUrl
      : this.news?.newsAr?.mainImage?.fileUrl;

    // Use seoImg as the primary image source with fallback - seoImg is already absolute URL
    const imageUrl = seoImg
      ? sanitizeImageUrl(seoImg)  // seoImg is already absolute URL from CDN
      : this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Generate clean title without HTML tags
    let title = this.en === 'en'
      ? 'SWA | ' + stripHtmlTags(this.news?.newsEn?.title || " ( No English )" + this.news?.newsAr?.title)
      : 'الهيئة السعودية للمياه | ' + stripHtmlTags(this.news?.newsAr?.title || '');

    title = truncateString(title, 60);

    // Generate description from title with proper truncation for SEO
    const description = this.en === 'en'
      ? truncateString(stripHtmlTags(this.news?.newsEn?.title || ''), 160)
      : truncateString(stripHtmlTags(this.news?.newsAr?.title || ''), 160);

    // Generate keywords
    const keywords = this.en === 'en'
      ? `Saudi Water Authority, SWA, News, ${stripHtmlTags(this.news?.newsEn?.title || '')}`
      : `الهيئة السعودية للمياه, SWA, الأخبار، ${stripHtmlTags(this.news?.newsAr?.title || '')}`;

    // Debug logs
    console.log('SEO Image:', seoImg);
    console.log('Sanitized Image:', seoImg ? sanitizeImageUrl(seoImg) : 'No image');
    console.log('Final Image URL:', imageUrl);
    console.log('Title:', title);
    console.log('Description:', description);

    // Set page title
    this.titleService.setTitle(title);

    // Update canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Update basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content: keywords,
    });

    this.metaService.updateTag({
      name: 'description',
      content: description
    });

    // Update Open Graph meta tags
    this.metaService.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      property: 'og:title',
      content: title
    });

    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });

    // Direct string usage for meta tags
    this.metaService.updateTag({
      property: 'og:image',
      content: imageUrl
    });

    // Update Twitter Card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });

    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: title
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });

    this.metaService.updateTag({
      name: 'twitter:image',
      content: imageUrl
    });

    // Optional: Clear body HTML on server-side rendering
    // if (this.isServer) {
    //   if (this.news?.newsEn) this.news.newsEn.bodyHtml = "";
    //   if (this.news?.newsAr) this.news.newsAr.bodyHtml = "";
    // }
  }
}

