import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Inject, OnInit, PLATFORM_ID, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { ICard } from '../../../../_shared/components/cards-slider/ICard.interface';
import { RouterModule } from '@angular/router';
import { register } from 'swiper/element/bundle';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaCardInfoComponent } from '../../../../_shared/dga-components/dga-card-info/dga-card-info.component';

// Register Swiper custom elements only in browser
if (typeof window !== 'undefined') {
  register();
}

@Component({
  selector: 'app-dga-water-authority-strategy',
  templateUrl: './dga-water-authority-strategy.component.html',
  styleUrls: ['./dga-water-authority-strategy.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaCardInfoComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DgaWaterAuthorityStrategyComponent implements OnInit, AfterViewInit, OnDestroy {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  // SSR-safe properties
  private observer?: IntersectionObserver;
  private swiperInitialized = false;
  private isVisible = false;
  private retryAttempts = 0;
  private readonly maxRetryAttempts = 5;
  private retryTimeout?: any;

  // Data properties remain the same...
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Saudi Water Authority Strategy',
    ar: 'إستراتيجية الهيئة السعودية للمياه',
  };

  vision: ILocalizedItem = {
    en: 'Vision',
    ar: 'الرؤية',
  };

  visionArticle: ILocalizedItem = {
    en: 'A globally distinguished model for sustainable management of water services and enabling innovation.',
    ar: 'نموذج عالمي متميز للإدارة المستدامة لخدمات المياه وتمكين الابتكار.',
  };

  message: ILocalizedItem = {
    en: 'Mission',
    ar: 'الرسالة',
  };

  messageArticle: ILocalizedItem = {
    en: 'Drive excellence in the water ecosystem through regulatory oversight and stewardship, sustainable water management, improved service quality, capability and economic enhancement, fostering innovation and technology, protecting the environment while maintaining our commitment to the phased responsibilities during the transformation process.',
    ar: 'تحقيق التميز في قطاع المياه من خلال الرقابة التنظيمية والإشراف، وإدارة المياه المستدامة، وتحسين جودة الخدمات، وتعزيز القدرات والنمو الاقتصادي، والابتكار والتكنولوجيا، وحماية البيئة مع الحفاظ على التزامنا بالمسؤوليات المرحلية خلال أعمال التحول.',
  };

  valuesTitle: ILocalizedItem = {
    en: 'Values',
    ar: 'القيـم',
  };

  values = [
    {
      en: 'Responsibility',
      ar: 'المسؤولية',
      icon: '../../assets/images/dga-icons/user-star-01.svg',
    },
    {
      en: 'Sustainability',
      ar: 'الاستدامة',
      icon: '../../assets/images/dga-icons/plant-03.svg',
    },
    {
      en: 'Integration and Communication',
      ar: 'التكامل و التواصل',
      icon: '../../assets/images/dga-icons/user-group.svg'
    },
    {
      en: 'Innovation',
      ar: 'الابتكار',
      icon: '../../assets/images/dga-icons/give-star.svg',
    },
  ];

  strategicDirectionsTitle: ILocalizedItem = {
    en: 'Strategic Directions',
    ar: 'التوجهــات الإستراتيجية',
  };

  strategicDirections = [
    {
      en: 'Regulation',
      ar: 'التنظيـــم',
      icon: '../../assets/images/dga-icons/structure-04.svg',
    },
    {
      en: 'Beneficiaries',
      ar: 'المستفيـــدون',
      icon: '../../assets/images/dga-icons/user-group.svg',
    },
    {
      en: 'Efficiency',
      ar: 'الكــفـاءة',
      icon: '../../assets/images/dga-icons/star-circle.svg',
    },
    {
      en: 'Economy',
      ar: 'الاقتـصـــاد',
      icon: '../../assets/images/dga-icons/briefcase-01.svg',
    },
    {
      en: 'Transformation',
      ar: 'التحــــول',
      icon: '../../assets/images/dga-icons/arrow-reload-vertical.svg',
    },
  ];

  pillarTitle: ILocalizedItem = {
    en: 'Pillars',
    ar: 'المحاور',
  };

  pillars = [
    {
      title: {
        en: 'Regulatory oversight',
        ar: 'الإشراف التنظيمي',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Security of supply & sustainable water management',
        ar: 'أمن الإمدادات وإدارة مستدامة للمياه',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Beneficiaries interests',
        ar: 'مصالح المستفيدين',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Compliance',
        ar: 'الالتزام والامتثال',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Capabilities building',
        ar: 'بناء القدرات',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Enablement of economic development',
        ar: 'تمكين التنمية الاقتصادية',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Innovation, digitalization & tech enablement',
        ar: 'الرقمنة والابتكار وتمكين التقنيات الواعدة',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
  ];

  strategicObjectivesTitle: ILocalizedItem = {
    en: 'Strategic objectives ',
    ar: ' الأهداف الإستراتيجية',
  };

  cards: ICard[] = [
    {
      title: {
        en: 'Support development of policies and develop and activate regulations and procedures across the water ecosystem.',
        ar: 'دعم تطوير السياسات، وتحديث اللوائح والإجراءات، وتفعيلها داخل قطاع المياه.',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card2.webp',
    },
    {
      title: {
        en: 'Provide integrated water management and enable sustainable supply for all consumers.',
        ar: 'توفير إدارة متكاملة للمياه، وتمكين الإمدادات المستدامة لجميع المستهلكين.​',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card4.webp',
    },
    {
      title: {
        en: 'Safeguard beneficiaries interests in the water ecosystem.',
        ar: 'حماية مصالح المستفيدين في منظومة المياه.​',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/حمايةمصالح المستفيدين.png',
    },
    {
      title: {
        en: 'Monitor water ecosystem and ensure compliance with regulations.',
        ar: 'مراقبة منظومة المياه، وضمان جودة البيانات، والامتثال​.',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/مراقبة منظومة المياه.jpg',
    },
    {
      title: {
        en: 'Build capabilities to enhance efficiency in the water ecosystem.',
        ar: 'تطوير القدرات وتعزيزها؛ لرفع الكفاءة.​',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card1.webp',
    },
    {
      title: {
        en: 'Enable water sector contribution to economic development and local content.',
        ar: 'الإسهام في التنمية الاقتصادية، وتمكين المحتوى المحلي في قطاع المياه.​',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/card-2.PNG',
    },
    {
      title: {
        en: 'Promote innovation, digitalization, and tech enablement within the water ecosystem.',
        ar: 'تعزيز الابتكار، والرقمنة، وتمكين التقنية داخل منظومة المياه​.',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/تعزيز الابتكار والرقمنة.jpg',
    },
  ];

  description: ILocalizedItem = {
    en: 'This page outlines the strategic vision and mission of the Saudi Water Authority. It highlights our commitment to sustainable water management, innovation, regulatory oversight, and the continuous improvement of service quality, aiming to set a global standard in the water sector.',
    ar: 'تستعرض هذه الصفحة الرؤية والرسالة الإستراتيجية لهيئة المياه السعودية. وتبرز التزامنا بالإدارة المستدامة للمياه، والابتكار، والرقابة التنظيمية، والتحسين المستمر لجودة الخدمات، بهدف وضع معيار عالمي في قطاع المياه.',
  };

  keywords: ILocalizedItem = {
    en: 'water strategy, sustainable management, innovation, regulatory oversight, service quality, global standard',
    ar: 'إستراتيجية المياه، الإدارة المستدامة، الابتكار، الرقابة التنظيمية، جودة الخدمات، معيار عالمي',
  };

  @ViewChild('swiperRef') swiper!: ElementRef;
  @ViewChild('swiperRef2') swiper2!: ElementRef;

  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;
  run_slide = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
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
      this.initializeSecondarySwiper();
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

  private initializeSecondarySwiper(): void {
    if (this.swiper2?.nativeElement && !this.swiper2.nativeElement.swiper) {
      this.swiper2.nativeElement.initialize();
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
