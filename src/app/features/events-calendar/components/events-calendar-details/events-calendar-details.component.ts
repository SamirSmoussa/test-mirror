import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  PLATFORM_ID,
  signal,
  ViewChild,
} from '@angular/core';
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
import { EventDto } from '../../model/event-calendar.model';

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

  eventData: EventDto | null = null;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Media Center', ar: 'المركز الإعلامي' } },
    {
      title: { en: 'Events Calendar', ar: 'روزنامة الفعاليات' },
      link: { path: '/events' },
    },
  ];

  pageName: ILocalizedItem = { en: '', ar: '' };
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

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (!slug) {
      this.router.navigate(['/404']);
      return;
    }

    this.eventsCalendarService.getEventBySlug(slug).subscribe({
      next: (item) => {
        if (!item) {
          this.router.navigate(['/404']);
          return;
        }
        this.eventData = item;

        // Page name from DTO (no .title.en/ar anymore)
        this.pageName.en = item.titleEn || '';
        this.pageName.ar = item.titleAr || '';

        this.setMetaTagsEvent();
        this.showLogo = false;
      },
      error: () => this.router.navigate(['/404']),
    });
  }

  private setMetaTagsEvent(): void {
    if (!this.eventData) return;

    const stripHtmlTags = (html: string): string =>
      (html || '').replace(/<[^>]+>/g, '');

    const truncate = (value: string, limit: number): string =>
      !value
        ? ''
        : value.length > limit
        ? value.substring(0, limit).trim() + '…'
        : value;

    const sanitizeImageUrl = (url: string): string => {
      if (!url) return '';
      try {
        return url
          .replace(/\s+/g, '%20')
          .replace(/[^\w\-._~:/?#[\]@!$&'()*+,;=%]/g, (m) =>
            encodeURIComponent(m)
          );
      } catch {
        return (
          this.urlService.urlWithoutLang +
          'assets/images/default_meta_image.png'
        );
      }
    };

    const langIsEn = this.en === 'en';
    const titleRaw = langIsEn ? this.eventData.titleEn : this.eventData.titleAr;
    const descRaw = langIsEn
      ? this.eventData.descriptionEn
      : this.eventData.descriptionAr;

    const title = truncate(stripHtmlTags(titleRaw || ''), 60);
    const description = truncate(stripHtmlTags(descRaw || ''), 160);

    const seoImg =
      this.eventData.mainImage ??
      '../../../../assets/images/events-calendar/default-img.png';
    const imageUrl = seoImg
      ? sanitizeImageUrl(seoImg)
      : this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    const keywords = langIsEn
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

  /** Google Calendar URL (DTO) */
  toGoogleCalendarUrl(ev: EventDto): string {
    return this.eventsCalendarService.toGoogleCalendarUrl(ev);
  }

  /** إنشاء وتحميل ملف ICS (Outlook/Apple/…) (DTO) */
  downloadIcs(ev: EventDto): void {
    this.eventsCalendarService.downloadIcs(ev);
  }

  getImageUrl(event: EventDto): string {
    return this.eventsCalendarService.getImageUrl(event);
  }

  onImageError(event: any) {
    return this.eventsCalendarService.onImageError(event);
  }

  /** ===== منيو التصدير ===== */
  menuOpen = signal(false);

  @ViewChild('menuRoot') menuRoot?: ElementRef<HTMLElement>;

  toggleMenu(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(ev: Event): void {
    if (!this.isBrowser) return;
    if (
      this.menuOpen() &&
      this.menuRoot &&
      !this.menuRoot.nativeElement.contains(ev.target as Node)
    ) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEsc(): void {
    this.closeMenu();
  }
}
