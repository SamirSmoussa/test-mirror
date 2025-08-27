import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { PaginationComponent } from '../../../../_shared/dga-components/components-list/pagination/pagination.component';
import { DgaNewsCardComponent } from '../../../../_shared/dga-components/dga-news-card/dga-news-card.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { UnifiedPaginationComponent } from '../../../../_shared/dga-components/unified-pagination/unified-pagination.component';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';

@Component({
  selector: 'app-events-calendar',
  standalone: true,
  imports: [
    DgaPageContainerComponent,
    DgaNewsCardComponent,
    PaginationComponent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SearchInputComponent,
    DropdownInputComponent,
    RouterModule,
    UnifiedPaginationComponent,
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
    ar: 'رزنامة الفعاليات',
  };

  description: ILocalizedItem = {
    en: 'Stay updated with the latest events, workshops, and activities happening around you. Browse our calendar to explore upcoming occasions and never miss out.',
    ar: 'تابع أحدث الفعاليات وورش العمل والأنشطة من حولك. تصفح الرزنامة لاكتشاف المناسبات القادمة ولا تفوّت أي حدث.',
  };

  keywords: ILocalizedItem = {
    en: 'events, calendar, activities, workshops, conferences, occasions, schedule',
    ar: 'فعاليات, رزنامة, أنشطة, ورش عمل, مؤتمرات, مناسبات, جدول',
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }
}
