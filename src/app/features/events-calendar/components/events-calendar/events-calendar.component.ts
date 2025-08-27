import { EventService } from './../../../../_shared/_services/event-service.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { PaginationComponent } from '../../../../_shared/dga-components/components-list/pagination/pagination.component';
import { DgaNewsCardComponent } from '../../../../_shared/dga-components/dga-news-card/dga-news-card.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import {
  PaginationConfig,
  PaginationEvent,
  UnifiedPaginationComponent,
} from '../../../../_shared/dga-components/unified-pagination/unified-pagination.component';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { DgaEventsCalendarCardComponent } from '../../../../_shared/dga-components/dga-events-calendar-card/dga-events-calendar-card.component';
import { EventsCalendarService } from '../../services/events-calendar.service';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { debounceTime, distinctUntilChanged } from 'rxjs';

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
  ],
  templateUrl: './events-calendar.component.html',
  styleUrl: './events-calendar.component.scss',
})
export class EventsCalendarComponent {
  // Language settings
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

  // Loading state
  isLoading: boolean = false;

  // ssr
  isBrowser: boolean;

  // Navigation breadcrumbs
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Media Center', ar: 'المركز الإعلامي' } },
  ];

  // Page title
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

  // Events data
  allEvents: any[] = []; // المصدر الأصلي
  events: any[] = []; // النتائج بعد الفلترة (قبل القصّ للصفحة)
  paginatedCards: any[] = []; // النتائج المعرُوضة في الصفحة الحالية

  // Pagination configuration for UnifiedPaginationComponent
  itemsPerPage: number = 9;
  paginationConfig: PaginationConfig = {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    itemsPerPage: this.itemsPerPage,
    hasNext: false,
    hasPrevious: false,
    language: 'en', // يتم ضبطها حسب اللغة الحالية
    showPageInfo: true,
    maxVisiblePages: 5,
  };

  // Forms
  form = this.fb.group({
    search: [''],
  });

  filter = this.fb.group({
    status: [''],
    type: [''],
    location: [''],
    dateType: [''],
  });

  // Filter options
  status: Array<{ value: string; label: string }> = [];
  type: Array<{ value: string; label: string }> = [];
  location: Array<{ value: string; label: string }> = [];
  dateType: Array<{ value: string; label: string }> = []; // احتياطي لو أضفت فلترة بالتاريخ لاحقًا

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private eventService: EventsCalendarService,
    private fb: FormBuilder
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.loadEvents();
    // لغة الترقيم
    this.paginationConfig.language = this.language === 'ar' ? 'ar' : 'en';

    // البحث مع debounce (مهم لو شلت (input) من التمبلت)
    this.form
      .get('search')
      ?.valueChanges.pipe(debounceTime(250), distinctUntilChanged())
      .subscribe(() => this.applyFilters());

    // تغيرات الفلاتر
    this.filter.valueChanges.subscribe(() => this.applyFilters());
    // تهيئة الترقيم والعرض
    this.updatePaginationConfig();
    this.updateDisplayedCards();

    // ميتا تاجز
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  private loadEvents(): void {
    this.isLoading = true;

    // إذا كنت تريد محاكاة شبكة بطيئة اترك setTimeout
    setTimeout(() => {
      const data = this.eventService.events() || [];

      // حدّث المصدر والنتائج
      this.allEvents = data;
      this.events = [...this.allEvents];

      // ابنِ خيارات الفلاتر على كامل البيانات الأصلية
      this.initFilter(this.allEvents);

      // ابدأ الصفحة من 1 وأعد الحساب
      this.paginationConfig.currentPage = 1;
      this.updatePaginationConfig();
      this.updateDisplayedCards();

      this.isLoading = false;
    }, 5000); // 500ms كافية لعرض الـ spinner بدون انتظار طويل؛ غيّرها كما تريد
  }

  /** دالة موحدة تطبق البحث + الفلاتر ثم تعيد ضبط الترقيم */
  applyFilters() {
    const term = (this.form.get('search')?.value || '').trim().toLowerCase();
    const { status, type, location } = this.filter.value;

    let result = [...this.allEvents];

    // فلترة بالحالة
    if (status) {
      result = result.filter((e) => e?.eventStatus === status);
    }

    // فلترة بالنوع (القيمة محفوظة بالإنجليزي)
    if (type) {
      result = result.filter((e) => e?.eventType?.en === type);
    }

    // فلترة بالموقع (القيمة محفوظة بالإنجليزي)
    if (location) {
      result = result.filter((e) => e?.address?.en === location);
    }

    // البحث (باللغتين في العنوان + الوصف)
    if (term) {
      result = result.filter((e) => {
        const fields = [
          e?.title?.en,
          e?.title?.ar,
          e?.description?.en,
          e?.description?.ar,
        ];
        return fields.some((v) => (v || '').toLowerCase().includes(term));
      });
    }

    this.events = result;

    // إعادة ضبط الترقيم كلما تغيرت النتائج
    this.paginationConfig.currentPage = 1;
    this.updatePaginationConfig();
    this.updateDisplayedCards();
  }

  /** بناء خيارات الفلاتر (status/type/location) مع دعم اللغة وإزالة التكرار */
  initFilter(source: any[] = this.allEvents) {
    const lang = this.language === 'ar' ? 'ar' : 'en';
    const uniq = <T>(arr: (T | null | undefined)[]) =>
      Array.from(new Set(arr.filter(Boolean) as T[]));

    const statusI18n: Record<string, { ar: string; en: string }> = {
      finished: { en: 'Finished', ar: 'منتهي' },
      ongoing: { en: 'Ongoing', ar: 'جاري' },
      upcoming: { en: 'Upcoming', ar: 'قادم' },
    };

    // STATUS
    const statuses = uniq(
      source.map((e) => (e?.eventStatus || '').toString().trim())
    );
    this.status = statuses.map((status) => {
      const fallback = status
        ? status.charAt(0).toUpperCase() + status.slice(1)
        : '';
      const i18n = statusI18n[status] || { en: fallback, ar: fallback };
      return { value: status, label: lang === 'ar' ? i18n.ar : i18n.en };
    });

    // TYPE (EN -> AR)
    const typeMap = new Map<string, string | undefined>();
    for (const e of source) {
      const en = e?.eventType?.en?.toString().trim();
      const ar = e?.eventType?.ar?.toString().trim();
      if (en) typeMap.set(en, ar);
    }
    this.type = Array.from(typeMap.entries()).map(([enVal, arVal]) => ({
      value: enVal,
      label: lang === 'ar' ? arVal || enVal : enVal,
    }));

    // LOCATION (EN -> AR)
    const locationMap = new Map<string, string | undefined>();
    for (const e of source) {
      const en = e?.address?.en?.toString().trim();
      const ar = e?.address?.ar?.toString().trim();
      if (en) locationMap.set(en, ar);
    }
    this.location = Array.from(locationMap.entries()).map(([enVal, arVal]) => ({
      value: enVal,
      label: lang === 'ar' ? arVal || enVal : enVal,
    }));
  }

  /** trackBy للأداء */
  trackByFn(index: number, item: any) {
    return item?.id ?? index;
  }

  /** إعادة حساب إعدادات الترقيم */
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

  /** قصّ النتائج لبطاقات الصفحة الحالية */
  updateDisplayedCards(): void {
    const start = (this.paginationConfig.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedCards = this.events.slice(start, end);
  }

  /** استقبال أحداث الترقيم من UnifiedPaginationComponent */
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

  /** التالي */
  private handleNextPage(): void {
    if (this.paginationConfig.hasNext) {
      this.paginationConfig.currentPage++;
      this.updatePaginationConfig();
      this.updateDisplayedCards();
    }
  }

  /** السابق */
  private handlePreviousPage(): void {
    if (this.paginationConfig.hasPrevious) {
      this.paginationConfig.currentPage--;
      this.updatePaginationConfig();
      this.updateDisplayedCards();
    }
  }

  /** الذهاب لصفحة محددة */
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
}
