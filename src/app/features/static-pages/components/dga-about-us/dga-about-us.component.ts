import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, Inject, PLATFORM_ID, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { UrlService } from '../../../../core/services/url.service';
import { Meta } from '@angular/platform-browser';
import { Title } from '@angular/platform-browser';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { ICard } from '../../../../_shared/components/cards-slider/ICard.interface';
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { register } from 'swiper/element/bundle';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

// Register Swiper custom elements
register();

@Component({
  selector: 'app-dga-about-us',
  templateUrl: './dga-about-us.component.html',
  styleUrls: ['./dga-about-us.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, ContentComponent, DgaPageContainerComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DgaAboutUsComponent {
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  en = $localize`:@@en:en`;

  fullUrlWithoutPath = '';
  lang: any;

  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
    },
  ];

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
  pageName: ILocalizedItem = { en: 'Overview and Establishment of the Authority', ar: 'نبذة عن الهيئة والتأسيس' };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef,
    private metaService: Meta,
    private titleService: Title,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    if(this.isBrowser){
    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';
  }
}

  ngOnInit() {
    this.setMetaTags();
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
    if(this.isBrowser){
    // Initialize Swiper instances
    this.initializeSwipers();

    // Select the section to observe
    const section = document.querySelector('#swiper-section');

    // Create an IntersectionObserver to detect when the section is in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Section is in view, start Swiper autoplay
            this.startSwiperAutoplay();
          } else {
            // Section is out of view, stop Swiper autoplay
            this.stopSwiperAutoplay();
          }
        });
      },
      {
        threshold: 0.5 // Start autoplay when 50% of the section is visible
      }
    );

    // Observe the Swiper section
    if (section) {
      observer.observe(section);
    }
  }
  }

  // Function to initialize Swiper instances
  initializeSwipers(): void {
    this.swiper?.nativeElement?.initialize();
    this.swiper2?.nativeElement?.initialize();
  }

  // Function to start Swiper autoplay
  startSwiperAutoplay(): void {
    if (this.swiper?.nativeElement?.passedParams?.autoplay) {
      this.swiper.nativeElement.passedParams.autoplay.enabled = true;
      this.swiper.nativeElement.swiper.autoplay.start(); // Start autoplay
    }
  }

  // Function to stop Swiper autoplay
  stopSwiperAutoplay(): void {
    if (this.swiper?.nativeElement?.passedParams?.autoplay) {
      this.swiper.nativeElement.passedParams.autoplay.enabled = false;
      this.swiper.nativeElement.swiper.autoplay.stop(); // Stop autoplay
    }
  }
  OnDestroy(): void {
    // Stop Swiper autoplay
    this.stopSwiperAutoplay();

    // Disconnect the IntersectionObserver
    const section = document.querySelector('#swiper-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.startSwiperAutoplay();
          } else {
            this.stopSwiperAutoplay();
          }
        });
      },
      {
        threshold: 0.5 // Start autoplay when 50% of the section is visible
      }
    );
    if (section) {
      observer.disconnect();
    }
  }

  setMetaTags() {
    const title = (this.en === 'en' ? 'Saudi Water Authority | About Us' : 'الهيئة السعودية للمياه |  نبذة عن الهيئة والتأسيس');
    const description = (this.en === 'en' ? 'About Us Page | Saudi Water Authority' : 'الصفحة معلومات عنا | الهيئة السعودية للمياه');
    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);
    this.metaService.updateTag({ rel: 'canonical', href: this.urlService.fullUrl });

    this.metaService.updateTag({ name: 'keywords', content: (this.en === 'en' ? 'Saudi Water Authority, SWA, About Us' : 'الهيئة السعودية للمياه, SWA, معلومات عنا') });
    this.metaService.updateTag({ name: 'description', content: description });

    this.metaService.updateTag({ property: 'twitter:card', content: description });

    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });

  }
}
