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
            this.pageName = {
              en: item.newsEn.shortTitle + "...",
              ar: item.newsAr.shortTitle + "..."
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

  setMetaTagsNewsApi() {
    const truncateString = (value: string, limit: number = 30): string => {
      if (!value) return '';
      return value.length > limit ? value.substring(0, limit) + '...' : value;
    };

    const title =
      this.en === 'en'
        ? 'SWA | ' + truncateString(this.news?.newsEn.shortTitle || '')
        : 'الهيئة السعودية للمياه | ' +
        truncateString(this.news?.newsAr.shortTitle || '');

    // Function to sanitize and encode URL properly
    const sanitizeImageUrl = (url: string): string => {
      if (!url) return '';
      try {
        // Replace spaces and special characters in URL
        return encodeURI(url);
      } catch (error) {
        console.error('Error sanitizing image URL:', error);
        return this.urlWithoutLang + 'assets/images/default_meta_image.png';
      }
    };

    // Get image URL with proper encoding - declare as any to avoid type issues
    const imageUrl: any = this.en === 'en'
      ? (this.news?.newsEn?.mainImage?.fileUrl
        ? this.toAbsoluteUrl(sanitizeImageUrl(this.news.newsEn.mainImage.fileUrl))
        : this.sanitizeUrl(this.urlWithoutLang + 'assets/images/default_meta_image.png'))
      : (this.news?.newsAr?.mainImage?.fileUrl
        ? this.toAbsoluteUrl(sanitizeImageUrl(this.news.newsAr.mainImage.fileUrl))
        : this.sanitizeUrl(this.urlWithoutLang + 'assets/images/default_meta_image.png'));

    const stripHtmlTags = (html: string): string => {
      if (!html) return '';
      return html.replace(/<\/?[^>]+(>|$)/g, '');
    };

    const description =
      this.en === 'en'
        ? stripHtmlTags(this.news.newsEn.title || '')
        : stripHtmlTags(this.news.newsAr.title || '');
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
          ? `Saudi Water Authority, SWA, News, ${stripHtmlTags(this.news.newsEn.title || '')}`
          : `الهيئة السعودية للمياه, SWA, الأخبار، ${stripHtmlTags(this.news.newsAr.title || '')}`,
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

    // Convert the SafeUrl to string for meta tags
    const imageUrlString = typeof imageUrl === 'string' ? imageUrl : imageUrl.toString();

    this.metaService.updateTag({
      property: 'og:image',
      content: imageUrlString
    });

    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });

    this.metaService.updateTag({
      name: 'twitter:image',
      content: imageUrlString
    });

    //The Meta Tag init function should never be restricted to run in the server.
    //The below code is used to prevent the duplication of content, (NewsItemService doesn't make any url calls)
    if (this.isServer) {
      this.news.newsEn.bodyHtml = "";
      this.news.newsAr.bodyHtml = "";
    }
  }

}

