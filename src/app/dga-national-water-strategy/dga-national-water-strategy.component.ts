import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from "../_shared/dga-components/dga-page-container/dga-page-container.component";
import { ContentComponent } from "../components-list/content/content.component";
import { register } from 'swiper/element/bundle';

// Register Swiper custom elements
register();

@Component({
  selector: 'app-dga-national-water-strategy',
  templateUrl: './dga-national-water-strategy.component.html',
  styleUrls: ['./dga-national-water-strategy.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DgaNationalWaterStrategyComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
      // link: { path: '/home', fragment: 'aboutSWASection' },
    },
  ];
  pageName: ILocalizedItem = {
    en: 'National Water Strategy',
    ar: 'الاستراتيجية الوطنية للمياه',
  };
  // Message data
  message: ILocalizedItem = {
    en: 'Vision',
    ar: 'الرؤية',
  };
  messageArticle: ILocalizedItem = {
    en: 'A sustainable water sector that develops and maintains financial resources, protects the environment, and provides a secure supply, high-quality services, and efficiency that contributes to economic and social development.',
    ar: 'قطاع مياه مستدام ينمي الموارد المالية ويحافظ عليها، ويصون البيئة، ويوفر إمداداً آمناً، وخدمات عالية الجودة، وكفاءة تسهم في التنمية الاقتصادية والاجتماعية.',
  };
  // Strategic Objectives data

  strategicObjectivesTitle: ILocalizedItem = {
    en: 'Strategic Objectives',
    ar: 'الأهداف الاستراتيجية',
  };
  strategicObjectives = [
    {
      en: 'Ensure continuous access to adequate quantities of safe water in normal and emergency situations.',
      ar: 'ضمان الوصول المستمر إلى كميات كافـية من المياه المؤمنـة في الحـالات العادية، وفي حالات الطوارئ',
      img: '../../assets/images/dga-image/tanker.webp',
    },
    {
      en: 'Improve water demand management across all uses.',
      ar: 'تحسين إدارة الطلب على المياه في جميع الاستخدامات',
      img: '../../assets/images/dga-image/dga-water-strategy-2.webp',
    },
    {
      en: 'Provide high-quality, cost-effective water and sanitation services to ensure affordable prices.',
      ar: 'تقديم خدمات مياه وصرف صحي عالية الجودة موفِّرة للتكلفة لضمان أسعار مقبولة',
      img: '../../assets/images/dga-image/dga-water-strategy-3.webp',
    },
    {
      en: 'Preserve water resources and improve their utilization, while maintaining the local environment for the benefit of the Saudi community both now and in the future.',
      ar: 'المحافظـــة على موارد الميـــاه وتحسين استخدامها، مع المحافظة على البيئة المحـليــــــــة لمـا فيـه مصــلحـــة المجـتمــــع السعودي حالياً ومستقبلاً',
      img: '../../assets/images/dga-image/dga-water-strategy-4.webp',
    },
    {
      en: 'Ensure the competitiveness of the water sector and its positive contribution to the national economy through effective governance, private sector participation, and localization of innovations and capabilities.',
      ar: 'ضمان تنافسية قطاع المياه، ومساهمته الإيجابية في الاقتصاد الوطني من خلال الحوكمة الفعالة، مشاركة القطاع الخاص، وتوطين الابتكارات والقدرات',
      img: '../../assets/images/dga-image/dga-water-strategy-5.webp',
    },
  ];
  description: ILocalizedItem = {
    en: 'This page previews the strategic goals of the Saudi Water Authority, which aim to enhance water resources management, improve water services, and ensure sustainability for future generations.',
    ar: 'تستعرض هذه الصفحة الأهداف الاستراتيجية لهيئة المياه السعودية، والتي تهدف إلى تعزيز إدارة الموارد المائية، وتحسين خدمات المياه، وضمان الاستدامة للأجيال القادمة.',
    img: '../../assets/images/dga-image/dga-water-strategy-6.webp',
  };
  keywords: ILocalizedItem = {
    en: 'water management, water services, strategic goals, Saudi Water Authority',
    ar: 'إدارة المياه،  خدمات المياه، الأهداف الاستراتيجية، هيئة المياه السعودية',
    img: 'assets/images/dga/strategic-goals.webp',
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

  @ViewChild('swiperRef') swiper!: any;
  @ViewChild('swiperRef2') swiper2!: any;
  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;
  run_slide = false;

  ngAfterViewInit(): void {
    // Initialize Swiper instances
    this.initializeSwipers();

  }
  // Function to initialize Swiper instances
  initializeSwipers(): void {
    this.swiper?.nativeElement?.initialize();
    this.swiper2?.nativeElement?.initialize();
  }

}
