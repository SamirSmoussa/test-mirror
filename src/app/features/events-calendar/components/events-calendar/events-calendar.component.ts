import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subscription } from 'rxjs';

import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';

import { DgaEventsCalendarCardComponent } from '../dga-events-calendar-card/dga-events-calendar-card.component';
import { PaginationComponent } from '../../../../_shared/dga-components/components-list/pagination/pagination.component';
import {
  PaginationConfig,
  PaginationEvent,
  UnifiedPaginationComponent,
} from '../../../../_shared/dga-components/unified-pagination/unified-pagination.component';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';

import {
  EventsCalendarService,
  ViewMode,
} from '../../services/events-calendar.service';
import { EventDto } from '../../model/event-calendar.model';
import { CalendarViewComponent } from '../dga-calendar/dga-calendar.component';

@Component({
  selector: 'app-events-calendar',
  standalone: true,
  imports: [
    DgaPageContainerComponent,
    DgaEventsCalendarCardComponent,
    PaginationComponent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SearchInputComponent,
    DropdownInputComponent,
    RouterModule,
    UnifiedPaginationComponent,
    DgaButtonComponent,
    CalendarViewComponent,
  ],
  templateUrl: './events-calendar.component.html',
  styleUrls: ['./events-calendar.component.scss'], // ← fix
})
export class EventsCalendarComponent implements OnInit, OnDestroy {
  // Language settings
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

  // Loading state
  isLoading = false;

  // ssr
  isBrowser: boolean;
  dateSwitcher = this.eventService.viewMode();

  // Navigation breadcrumbs
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Media Center', ar: 'المركز الإعلامي' } },
  ];

  // Page title & meta
  pageName: ILocalizedItem = {
    en: 'Events Calendar',
    ar: 'روزنامة الفعاليات',
  };

  description: ILocalizedItem = {
    en: 'Stay updated with the latest events, workshops, and activities happening around you. Browse our calendar to explore upcoming occasions and never miss out.',
    ar: 'تابع أحدث الفعاليات وورش العمل والأنشطة من حولك. تصفح الروزنامة لاكتشاف المناسبات القادمة ولا تفوّت أي حدث.',
  };

  keywords: ILocalizedItem = {
    en: 'events, calendar, activities, workshops, conferences, occasions, schedule',
    ar: 'فعاليات, روزنامة, أنشطة, ورش عمل, مؤتمرات, مناسبات, جدول',
  };

  // Data
  allEvents: EventDto[] = [];
  events: EventDto[] = []; // filtered (before pagination)
  paginatedCards: EventDto[] = []; // current page items

  // Pagination
  readonly itemsPerPage = 9;
  paginationConfig: PaginationConfig = {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    itemsPerPage: this.itemsPerPage,
    hasNext: false,
    hasPrevious: false,
    language: 'en',
    showPageInfo: true,
    maxVisiblePages: 5,
  };

  // Forms
  form = this.fb.group({
    search: [''],
  });

  filter = this.fb.group({
    status: [''], // "0" | "1" | "2" | "3" (strings)
    type: [''], // value = typeEn
    location: [''], // value = locationEn
    dateType: [],
  });

  // Filter options
  status: Array<{ value: string; label: string }> = [];
  type: Array<{ value: string; label: string }> = [];
  location: Array<{ value: string; label: string }> = [];
  dateType: Array<{ value: string; label: string }> = [];

  // المتغير يحدد العرض الحالي
  viewMode: 'card' | 'calendar' = 'card';

  private subs = new Subscription();

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private eventService: EventsCalendarService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadEvents();

    // لغة الترقيم
    this.paginationConfig.language = this.language === 'ar' ? 'ar' : 'en';

    // البحث مع debounce
    this.subs.add(
      this.form
        .get('search')!
        .valueChanges.pipe(debounceTime(250), distinctUntilChanged())
        .subscribe(() => this.applyFilters())
    );

    // تغيرات الفلاتر
    this.subs.add(
      this.filter.valueChanges.subscribe(() => this.applyFilters())
    );

    // ميتا تاجز
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
 //E-service Needs to avoid accepting duplicate title Event Values - Directly Affects the Semrush Score
  private loadEvents(): void {
    this.eventService.getAllEvents().subscribe({
      next: (events: any) => {
        // حاول تحويل النتيجة لمصفوفة EventDto بأكبر قدر ممكن من الأمان
        const list = Array.isArray(events) ? (events as EventDto[]) : [];
        this.allEvents = list.filter(Boolean);
        this.events = [...this.allEvents];

        this.initFilter(this.allEvents);

        this.paginationConfig.currentPage = 1;
        this.updatePaginationConfig();
        this.updateDisplayedCards();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  /** تطبيق البحث + الفلاتر ثم إعادة ضبط الترقيم */
  applyFilters(): void {
    const term = (this.form.get('search')?.value || '')
      .toString()
      .trim()
      .toLowerCase();
    const { status, type, location } = this.filter.value;

    let result = [...this.allEvents];

    // فلترة بالحالة (eventLiveStatus: number) — قيمة الفلتر نصّية "0..3"
    if (status) {
      const code = Number(status);
      result = result.filter((e) => Number(e?.eventLiveStatus) === code);
    }

    // فلترة بالنوع (typeEn)
    if (type) {
      result = result.filter(
        (e) =>
          (this.en === 'en' ? e?.typeEn || '' : e?.typeAr || '')
            .toString()
            .trim() === type
      );
    }

    // فلترة بالموقع (locationEn)
    if (location) {
      console.log('location', location);
      result = result.filter(
        (e) =>
          (this.en === 'en' ? e?.locationEn ?? '' : e?.locationAr ?? '')
            .toString()
            .trim() === location
      );
    }

    // البحث في العنوان + الوصف (ar/en)
    if (term) {
      result = result.filter((e) => {
        const fields = [
          e?.titleEn,
          e?.titleAr,
          e?.descriptionEn,
          e?.descriptionAr,
        ];
        return fields.some((v) =>
          (v || '').toString().toLowerCase().includes(term)
        );
      });
    }

    this.events = result;

    // إعادة ضبط الترقيم كلما تغيرت النتائج
    this.paginationConfig.currentPage = 1;
    this.updatePaginationConfig();
    this.updateDisplayedCards();
  }

  /** بناء خيارات الفلاتر */
  initFilter(source: EventDto[] = this.allEvents ?? []): void {
    // ===== STATUS (ثابت لا يعتمد على الداتا) =====
    const liveKeyByCode: Record<
      number,
      'notLive' | 'upcoming' | 'ongoing' | 'completed'
    > = {
      0: 'notLive',
      1: 'upcoming',
      2: 'ongoing',
      3: 'completed',
    } as const;

    const statusI18n: Record<
      'notLive' | 'upcoming' | 'ongoing' | 'completed',
      { ar: string; en: string }
    > = {
      notLive: { en: 'Not Live', ar: 'غير مباشر' },
      upcoming: { en: 'Upcoming', ar: 'قادم' },
      ongoing: { en: 'Ongoing', ar: 'جاري' },
      completed: { en: 'Completed', ar: 'منتهي' },
    };

    // استبعد NotLive (0)
    const ALL_STATUS_CODES: number[] = [1, 2, 3]; // Upcoming, Ongoing, Completed فقط

    this.status = ALL_STATUS_CODES.map((code) => {
      const key = liveKeyByCode[code];
      const i18n = statusI18n[key];
      return {
        value: String(code), // تبقى String لتتوافق مع نوع الـ dropdown
        label: this.en === 'ar' ? i18n.ar : i18n.en,
      };
    });

    // ===== TYPE (من typeEn -> typeAr) =====
    const typeMap = new Map<string, string | undefined>();
    for (const e of source) {
      const en = (e?.typeEn || '').toString().trim();
      const ar = (e?.typeAr || '').toString().trim();
      if (en) typeMap.set(en, ar || undefined);
    }
    this.type = Array.from(typeMap.entries()).map(([enVal, arVal]) => ({
      value: this.en === 'ar' ? arVal || enVal : enVal,
      label: this.en === 'ar' ? arVal || enVal : enVal,
    }));

    // ===== LOCATION (من locationEn -> locationAr) =====
    const locationMap = new Map<string, string | undefined>();
    for (const e of source) {
      const en = (e?.locationEn || '').toString().trim();
      const ar = (e?.locationAr || '').toString().trim();
      if (en) locationMap.set(en, ar || undefined);
    }
    this.location = Array.from(locationMap.entries()).map(([enVal, arVal]) => ({
      value: this.en === 'ar' ? arVal || enVal : enVal,
      label: this.en === 'ar' ? arVal || enVal : enVal,
    }));

    // (اختياري) dateType جاهزة مستقبلًا
    this.dateType = [
      { value: 'year', label: this.en === 'ar' ? 'سنوي' : 'Year' },
      { value: 'month', label: this.en === 'ar' ? 'شهري' : 'Monthly' },
    ];
  }

  trackByFn(index: number, item: EventDto): number {
    return item?.id ?? index;
  }

  private updatePaginationConfig(): void {
    const totalPages = Math.ceil(this.events.length / this.itemsPerPage) || 0;

    // ضبط currentPage ضمن الحدود
    if (totalPages === 0) {
      this.paginationConfig.currentPage = 1;
    } else if (this.paginationConfig.currentPage > totalPages) {
      this.paginationConfig.currentPage = totalPages;
    } else if (this.paginationConfig.currentPage < 1) {
      this.paginationConfig.currentPage = 1;
    }

    this.paginationConfig = {
      ...this.paginationConfig,
      language: this.language === 'ar' ? 'ar' : 'en',
      totalPages,
      totalCount: this.events.length,
      hasNext: totalPages > 0 && this.paginationConfig.currentPage < totalPages,
      hasPrevious: totalPages > 0 && this.paginationConfig.currentPage > 1,
    };
  }

  updateDisplayedCards(): void {
    const start = (this.paginationConfig.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedCards = this.events.slice(start, end);
  }

  onPageChange(event: PaginationEvent): void {
    switch (event.action) {
      case 'next':
        this.handleNextPage();
        break;
      case 'previous':
        this.handlePreviousPage();
        break;
      case 'goto':
        this.handleGoToPage(event.page);
        break;
    }
  }

  private handleNextPage(): void {
    if (this.paginationConfig.hasNext) {
      this.paginationConfig.currentPage++;
      this.updatePaginationConfig();
      this.updateDisplayedCards();
    }
  }

  private handlePreviousPage(): void {
    if (this.paginationConfig.hasPrevious) {
      this.paginationConfig.currentPage--;
      this.updatePaginationConfig();
      this.updateDisplayedCards();
    }
  }

  private handleGoToPage(page: number): void {
    if (
      page !== this.paginationConfig.currentPage &&
      page >= 1 &&
      page <= this.paginationConfig.totalPages
    ) {
      this.paginationConfig.currentPage = page;
      this.updatePaginationConfig();
      this.updateDisplayedCards();
    }
  }

  // الدالة لتغيير العرض
  switchView(mode: 'card' | 'calendar') {
    this.viewMode = mode;
    this.filter.get('dateType')?.setValue(null);
  }

  openEvent(event: EventDto) {
    this.router.navigate([`/events/${event.slug}`]);
  }

  switchDateType(): void {
    console.log(this.eventService.viewMode());
    const current = this.filter.get('dateType')?.value;
    this.eventService.viewMode.set(current ?? this.eventService.viewMode());
  }
}
