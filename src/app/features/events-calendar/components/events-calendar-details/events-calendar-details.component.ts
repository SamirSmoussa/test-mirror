import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DgaBreadcrumbComponent } from '../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaSuggestionsComponent } from '../../../../_shared/dga-components/dga-suggestions/dga-suggestions.component';
import { ServiceBoxDetailComponent } from '../../../../_shared/dga-components/service-box-detail/service-box-detail.component';
import { SkeletonComponent } from '../../../../_shared/dga-components/skeleton/skeleton.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import {
  map,
  filter,
  distinctUntilChanged,
  switchMap,
  catchError,
  EMPTY,
  takeUntil,
  Subject,
} from 'rxjs';
import { NewsService } from '../../../news/services/news.service';
import { EventsCalendarService } from '../../services/events-calendar.service';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { UrlService } from '../../../../core/services/url.service';
import { Meta, Title } from '@angular/platform-browser';
import { EventsBoxDetailComponent } from '../events-box-detail/events-box-detail.component';

@Component({
  selector: 'app-events-calendar-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SkeletonComponent,
    DgaBreadcrumbComponent,
    DgaButtonComponent,
    EventsBoxDetailComponent,
    DgaSuggestionsComponent,
    DgaLoaderComponent,
  ],
  templateUrl: './events-calendar-details.component.html',
  styleUrl: './events-calendar-details.component.scss',
})
export class EventsCalendarDetailsComponent {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;
  showLogo = true;

  eventData: any;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Media Center', ar: 'المركز الإعلامي' } },
    {
      title: { en: 'Events Calendar', ar: 'روزنامة الفعاليات' },
      link: { path: '/events' },
    },
  ];

  pageName: ILocalizedItem = {
    en: '',
    ar: '',
  };
  private destroy$ = new Subject<void>();

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private route: ActivatedRoute,
    private router: Router,
    private eventsCalendarService: EventsCalendarService,
    private urlService: UrlService,
    private newsService: NewsService,
    private metaService: Meta,
    private titleService: Title
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // ngOnInit(): void {
  //   this.route.paramMap
  //     .pipe(
  //       map((params) => params.get('id')),
  //       filter((id) => !!id),
  //       distinctUntilChanged(),
  //       switchMap((id) =>
  //         this.eventsCalendarService.getEventById(id!).pipe(
  //           catchError(() => {
  //             this.router.navigate(['/404']);
  //             return EMPTY;
  //           })
  //         )
  //       ),
  //       takeUntil(this.destroy$)
  //     )
  //     .subscribe({
  //       next: (item) => {
  //         console.log(item);
  //         this.eventData = item;
  //         this.pageName.en = item.title.en;
  //         this.pageName.ar = item.title.ar;
  //         this.showLogo = false;
  //       },
  //     });
  // }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    console.log(id);

    if (!id) {
      this.router.navigate(['/404']);
      return;
    }

    this.eventsCalendarService.getEventById(id).subscribe({
      next: (item) => {
        console.log(item);
        this.eventData = item;
        this.pageName.en = item.title.en;
        this.pageName.ar = item.title.ar;
        this.setMetaTagsEvent();
        this.showLogo = false;
      },
      error: () => {
        this.router.navigate(['/404']);
      },
    });
  }

  setMetaTagsEvent(): void {
    const truncateWithId = (
      value: string,
      id: number | string,
      limit: number = 60
    ): string => {
      if (!value) return '';
      const suffix = ``;
      const adjustedLimit = limit - suffix.length;
      const clean = value.trim();
      if (clean.length <= adjustedLimit) return clean + suffix;
      const words = clean.split(' ');
      let result = '';
      for (let word of words) {
        if ((result + ' ' + word).trim().length > adjustedLimit) break;
        result = (result + ' ' + word).trim();
      }
      return result + suffix;
    };

    const truncateString = (value: string, limit: number = 160): string => {
      if (!value) return '';
      return value.length > limit
        ? value.substring(0, limit).trim() + '...'
        : value;
    };

    const stripHtmlTags = (html: string): string => {
      if (!html) return '';
      return html.replace(/<[^>]+>/g, '');
    };

    const sanitizeImageUrl = (url: string): string => {
      if (!url) return '';
      try {
        const cleanUrl = url
          .replace(/\s+/g, '%20')
          .replace(/[^\w\-._~:/?#[\]@!$&'()*+,;=%]/g, (match) =>
            encodeURIComponent(match)
          );
        return cleanUrl;
      } catch (error) {
        console.error('Error sanitizing image URL:', error);
        return (
          this.urlService.urlWithoutLang +
          'assets/images/default_meta_image.png'
        );
      }
    };

    const seoImg =
      this.eventData.img != null
        ? this.eventData.img
        : '../../../../assets/images/events-calendar/default-img.png';

    const imageUrl = seoImg
      ? sanitizeImageUrl(seoImg)
      : this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    const rawTitle =
      this.en === 'en'
        ? stripHtmlTags(
            this.eventData?.title?.en ||
              ' ( No English )' + this.eventData?.title?.ar
          )
        : stripHtmlTags(this.eventData?.title?.ar || '');

    const id = this.eventData?.id || '0';

    const title = truncateWithId(rawTitle, id, 60);

    const descriptionRaw =
      this.en === 'en'
        ? stripHtmlTags(this.eventData?.description?.en || '')
        : stripHtmlTags(this.eventData?.description?.ar || '');

    const description = truncateWithId(descriptionRaw, id, 160);

    const keywords =
      this.en === 'en'
        ? 'events, calendar, activities, workshops, conferences, occasions, schedule'
        : 'فعاليات, روزنامة, أنشطة, ورش عمل, مؤتمرات, مناسبات, جدول';

    this.titleService.setTitle(title);
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'keywords', content: keywords });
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
    this.metaService.updateTag({ property: 'og:image', content: imageUrl });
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
    this.metaService.updateTag({ name: 'twitter:image', content: imageUrl });
  }

  /** Google Calendar URL */
  toGoogleCalendarUrl(ev: any): string {
    return this.eventsCalendarService.toGoogleCalendarUrl(ev);
  }

  /** إنشاء وتحميل ملف ICS (Outlook/Apple/…) */
  downloadIcs(ev: any): void {
    this.eventsCalendarService.downloadIcs(ev);
  }
}
