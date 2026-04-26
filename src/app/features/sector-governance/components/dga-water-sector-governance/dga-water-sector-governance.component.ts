import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, OnInit, Inject, PLATFORM_ID, ElementRef, ViewChild, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaCardInfoComponent } from "../../../../_shared/dga-components/dga-card-info/dga-card-info.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { IOperations } from "./IOperations.interface";
import { register } from 'swiper/element/bundle';

if (typeof window !== 'undefined') {
  register();
}
@Component({
  selector: 'app-dga-water-sector-governance',
  templateUrl: './dga-water-sector-governance.component.html',
  styleUrls: ['./dga-water-sector-governance.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaCardInfoComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]

})
export class DgaWaterSectorGovernanceComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Water system', ar: 'منظومة المياه' },
    },
  ];


  pageName: ILocalizedItem = {
    en: 'Water System Governance',
    ar: 'حوكمة منظومة المياه',
  };

  description: ILocalizedItem = {
    en: 'This page outlines the governance structure of the water sector, detailing the framework and policies that ensure sustainable management, regulatory oversight, and accountability within the Saudi Water Authority.',
    ar: 'تستعرض هذه الصفحة هيكل الحوكمة في قطاع المياه، موضحة الإطار والسياسات التي تضمن الإدارة المستدامة، والرقابة التنظيمية، والمساءلة داخل هيئة المياه السعودية.',
  };
  keywords: ILocalizedItem = {
    en: 'water governance, regulatory oversight, accountability, sustainable management, water authority',
    ar: 'حوكمة المياه، الرقابة التنظيمية، المساءلة، الإدارة المستدامة، هيئة المياه',
  };

  // Strategy and Policies
  strategyAndPoliciesTitle: ILocalizedItem = {
    en: 'Strategy and Policies',
    ar: 'الإستراتيجية والسياسات ',

  };
  strategyAndPolicies = [
    {
      title: {
        en: 'National Water Strategy',
        ar: 'إستراتيجية المياه الوطنية',
      },
      img: '../../assets/images/dga-icons/give-blood.svg'
    },
    {
      title: {
        en: 'Long-term Supply and Demand Plan',
        ar: 'خطة العرض والطلب طويلة المدى',
      },
      img: '../../assets/images/dga-icons/computer-programming-02.svg'
    },
    {
      title: {
        en: 'Water Mix',
        ar: 'مزيج المياه',
      },
      img: '../../assets/images/dga-icons/water-energy.svg'
    },
    {
      title: {
        en: 'Water Sector Policies',
        ar: 'سياسات قطاع المياه',
      },
      img: '../../assets/images/dga-icons/check-list.svg'
    },
    {
      title: {
        en: 'Water Sector Balance Sheet',
        ar: 'حساب موازنة قطاع المياه',
      },
      img: '../../assets/images/dga-icons/payment-02 2.svg'
    }
  ];


  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;
  run_slide = false;

  // Regulatory and Planning Oversight
  regulatoryAndPlanningOversightTitle: ILocalizedItem = {
    en: 'Regulatory and Planning Oversight',
    ar: 'الإشراف التنظيمي والتخطيطي',
  };

  regulatoryAndPlanningOversight1 = [
    {
      title: {
        en: 'Guidelines and Regulations',
        ar: 'الأدلة واللوائح التنظيمية',
      },
      img: '../../assets/images/dga-icons/document-validation.svg'
    },
    {
      title: {
        en: 'Licenses and Permits',
        ar: 'التراخيص والتصاريح',
      },
      img: '../../assets/images/dga-icons/certificate-01.svg'
    },
    {
      title: {
        en: 'Water Projects Portfolio Management',
        ar: 'إدارة محافظ مشاريع المياه',
      },
      img: '../../assets/images/dga-icons/water-energy.svg'
    },
    {
      title: {
        en: 'Technical Standards and Operating Codes',
        ar: 'المعايير الفنية والأكواد التشغيلية',
      },
      img: '../../assets/images/dga-icons/check-list.svg'
    },
    {
      title: {
        en: 'Research, Development, and Applied Solutions Support',
        ar: 'دعم البحث والتطوير والحلول التطبيقية',
      },
      img: '../../assets/images/dga-icons/file-search.svg'
    },
    {
      title: {
        en: 'Compliance and Water Quality Monitoring',
        ar: 'مراقبة الامتثال وجودة المياه',
      },
      img: '../../assets/images/dga-icons/chart-breakout-square.svg'
    },
    {
      title: {
        en: 'Revenue and Definitions Requirements',
        ar: 'متطلبات الإيرادات والتعريفات',
      },
      img: '../../assets/images/dga-icons/give-blood.svg'
    },
    {
      title: {
        en: 'Strengthening sector capabilities',
        ar: 'تعزيز قدرات القطاع',
      },
      img: '../../assets/images/dga-icons/nano-technology.svg'
    },
    {
      title: {
        en: 'Consumer Protection and Licensees',
        ar: 'حماية المستهلك والمرخص لهم',
      },
      img: '../../assets/images/dga-icons/user-shield-01.svg'
    },
    {
      title: {
        en: 'Water Security Management',
        ar: 'إدارة الأمن المائي',
      },
      img: '../../assets/images/dga-icons/water-energy.svg'
    },
    {
      title: {
        en: 'Support for Localization and Economic Development',
        ar: 'دعم التوطين والتنمية الإقتصادية',
      },
      img: '../../assets/images/dga-icons/chart-line-data-02.svg'
    },
    {
      title: {
        en: 'Integrated Planning for Infrastructure',
        ar: 'التخطيط التكاملي للبنية التحتية',
      },
      img: '../../assets/images/dga-icons/nano-technology.svg'
    },
    {
      title: {
        en: 'Monitoring Performance Indicators and Financial Sustainability of the Sector',
        ar: 'مراقبة مؤشرات الأداء والاستدامة الماليه للقطاع',
      },
      img: '../../assets/images/dga-icons/presentation-online.svg'
    },
    {
      title: {
        en: 'Management and Automation of Water System Data',
        ar: 'إدارة وأتمتة بيانات منظومة المياه',
      },
      img: '../../assets/images/dga-icons/support.svg'
    },
    {
      title: {
        en: 'Environmental, Social, and Governance Practices',
        ar: 'الممارسات البيئية والاجتماعية والحكومة',
      },
      img: '../../assets/images/dga-icons/green.svg'
    },
  ];


  // Operations
  operationsTitle: ILocalizedItem = {
    en: 'Operations',
    ar: 'العمليات',
  };
  operations: IOperations[] = [
    {
      title: { en: 'Production', ar: 'الإنتاج' },
      logos: [
        // 'assets/images/water-sector-governance/logos/3.svg',
        // 'assets/images/water-sector-governance/logos/8.svg',
        'assets/images/water-sector-governance/logos/swcc.svg',
        // 'assets/images/water-academy/1-4.png',



      ],
    },
    {
      title: { en: 'Production', ar: 'الإنتاج' },
      logos: [
        // 'assets/images/water-sector-governance/logos/3.svg',
        // 'assets/images/water-sector-governance/logos/8.svg',
        'assets/images/dga-icons/SaudiwaterPartnershipCompany1.svg',
        // 'assets/images/water-academy/1-4.png',



      ],
    },
    {
      title: { en: 'Transmission and Storage', ar: 'النقل والتخزين' },
      logos: ['assets/images/water-sector-governance/logos/WTCO_Logo_CMYK.svg'],
    },
    {
      title: {
        en: 'Distribution & Wastewater Treatment',
        ar: 'التوزيع و معالجة مياه الصرف الصحي',
      },
      logos: ['assets/images/water-sector-governance/logos/nwc.png'],
    },
    {
      title: { en: 'Water Reuse', ar: 'إعادة استخدام المياه' },
      logos: ['assets/images/water-sector-governance/logos/sio.png'],
    },
    {
      title: { en: 'Threshing', ar: 'الترشيد' },
      logos: ['assets/images/water-sector-governance/logos/maee.png'],
    },
  ];

  @ViewChild('swiperRef') swiper!: ElementRef;
  // SSR-safe properties
  private observer?: IntersectionObserver;
  private swiperInitialized = false;
  private isVisible = false;
  private retryAttempts = 0;
  private readonly maxRetryAttempts = 5;
  private retryTimeout?: any;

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

  ngAfterViewInit(): void {
    // Only run browser-specific code in browser environment
    if (this.isBrowser) {
      // Use setTimeout to ensure DOM is fully rendered
      setTimeout(() => {
        this.initializeSwipers();
      }, 100);
    }
  }

  ngOnDestroy(): void {
    // Clean up browser-specific resources
    if (this.isBrowser) {
      if (this.observer) {
        this.observer.disconnect();
      }
      if (this.retryTimeout) {
        clearTimeout(this.retryTimeout);
      }
    }
  }

  // SSR-safe swiper initialization
  private initializeSwipers(): void {
    if (!this.isBrowser) return;

    try {
      this.initializeMainSwiper();
    } catch (error) {
      console.warn('Swiper initialization failed, retrying...', error);
      this.retryInitialization();
    }
  }

  private initializeMainSwiper(): void {
    if (this.swiper?.nativeElement) {
      // Check if swiper is already initialized
      if (!this.swiper.nativeElement.swiper) {
        this.swiper.nativeElement.initialize();
      }

      // Wait for swiper to be ready
      this.waitForSwiperReady(() => {
        if (this.swiper.nativeElement.swiper) {
          // Stop autoplay initially
          this.swiper.nativeElement.swiper.autoplay?.stop();
          this.swiperInitialized = true;

          // Setup intersection observer after swiper is ready
          this.setupIntersectionObserver();
        }
      });
    }
  }



  private waitForSwiperReady(callback: () => void): void {
    if (this.swiper?.nativeElement?.swiper) {
      callback();
    } else {
      setTimeout(() => {
        if (this.retryAttempts < this.maxRetryAttempts) {
          this.retryAttempts++;
          this.waitForSwiperReady(callback);
        } else {
          console.warn('Swiper failed to initialize after maximum retry attempts');
        }
      }, 100);
    }
  }

  private retryInitialization(): void {
    if (this.retryAttempts < this.maxRetryAttempts) {
      this.retryTimeout = setTimeout(() => {
        this.retryAttempts++;
        this.initializeSwipers();
      }, 500);
    }
  }

  // SSR-safe intersection observer setup
  private setupIntersectionObserver(): void {
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') {
      return;
    }

    try {
      const options: IntersectionObserverInit = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3 // Trigger when 30% is visible for better UX
      };

      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          this.isVisible = entry.isIntersecting;

          if (this.isVisible && this.swiperInitialized) {
            this.startAutoplay();
          } else if (!this.isVisible && this.swiperInitialized) {
            this.stopAutoplay();
          }
        });
      }, options);

      // Observe the swiper container
      if (this.swiper?.nativeElement) {
        this.observer.observe(this.swiper.nativeElement);
      }
    } catch (error) {
      console.warn('IntersectionObserver setup failed:', error);
      // Fallback: start autoplay immediately
      this.startAutoplay();
    }
  }

  // Safe autoplay control methods
  private startAutoplay(): void {
    if (!this.isBrowser || !this.swiperInitialized) return;

    try {
      if (this.swiper?.nativeElement?.swiper?.autoplay) {
        this.swiper.nativeElement.swiper.autoplay.start();
      }
    } catch (error) {
      console.warn('Failed to start autoplay:', error);
    }
  }

  private stopAutoplay(): void {
    if (!this.isBrowser || !this.swiperInitialized) return;

    try {
      if (this.swiper?.nativeElement?.swiper?.autoplay) {
        this.swiper.nativeElement.swiper.autoplay.stop();
      }
    } catch (error) {
      console.warn('Failed to stop autoplay:', error);
    }
  }

  // Public method for manual control (if needed)
  public toggleAutoplay(): void {
    if (this.isVisible) {
      this.stopAutoplay();
    } else {
      this.startAutoplay();
    }
  }
}
