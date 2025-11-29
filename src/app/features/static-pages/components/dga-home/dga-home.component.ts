import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UrlService } from '../../../../core/services/url.service';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { ICardWithContent } from '../../../../_shared/_models/ICard.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { NewsItem, NewsService } from '../../../news/services/news.service';
import { EventPopupComponent } from "../../../../_shared/dga-components/event-popup/event-popup.component";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaCardInfoComponent } from "../../../../_shared/dga-components/dga-card-info/dga-card-info.component";
import { DgaLatestNewsComponent } from "../../../news/components/dga-latest-news/dga-latest-news.component";
import { EventSectionComponent } from "../../../../_shared/dga-components/event-section/event-section.component";
import { DgaSlideServicesComponent } from "../../../../_shared/dga-components/dga-slide-services/dga-slide-services.component";
import { DgaSlideServicesNationalDay95Component } from "../../../../_shared/dga-components/dga-slide-services-national-day-95/dga-slide-services-national-day-95.component";

@Component({
  selector: 'app-dga-home',
  // app-dga-home
  // National Day 95 changes - start
  // templateUrl: './dga-home-national-day-95.component.html',
  // templateUrl: './dga-home-water-banner.component.html',
  templateUrl: './dga-home-innovation.component.html',
  // ./dga-home.component.html
  // National day 95 changes - end
  styleUrls: ['./dga-home.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, EventPopupComponent, DgaButtonComponent, DgaCardInfoComponent, DgaLatestNewsComponent, EventSectionComponent, DgaSlideServicesComponent, DgaSlideServicesNationalDay95Component]
})
export class DgaHomeComponent implements OnInit {
  currentLang: string;
  delayHideFullText: boolean = false;
  isBrowser: boolean;
  language = $localize`:@@en:en`;
  en: string = $localize`:@@en:en`;
  isSmallScreen = false;
  isTabletScreen = false;
  is2kScreen = false;
  is4kScreen = false;

  fullUrlWithoutPath = '';
  showContent = false;

  pageName: ILocalizedItem = { en: 'Home Page', ar: 'الصفحة الرئيسية' };
  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Main Home Page',
    ar: 'الهيئة السعودية للمياه, SWA, الصفحة الرئيسية الأساسية',
  };
  description: ILocalizedItem = {
    en: 'Home Page | Saudi Water Authority',
    ar: 'الصفحة الرئيسية | الهيئة السعودية للمياه',
  };

  // About Authority Section data
  aboutAuthority: ILocalizedItem = {
    en: 'About SWA',
    ar: 'عـن الهيئة',
  };

  aboutAuthorityArticle: ILocalizedItem = {
    en: 'The Saudi Water Authority regulate activities and services related to water operations, oversees them, and develops methodologies that contribute to achieving the objectives of the National Water Strategy in line with the aspirations of Saudi Vision 2030.',
    ar: 'تنظم الهيئة السعودية للميـــاه الأعمال والخدمات المتعلقة بأنشطة المياه، والرقابة عليها، وتطوير أساليبها، بما يسهم في تحقيق أهداف الإستراتيجية الوطنية للمياه وفقًا لتطلعات رؤية السعودية 2030م.',
  };

  // Roles Section Data
  authorityRoles: ILocalizedItem = {
    en: 'SWA Roles',
    ar: 'أدوار الهيئة',
  };
  authorityRolesArticle: ILocalizedItem = {
    en: 'The Saudi Water Authority has a mandate to promote water conservation and ensure that water is available to all. The SWA roles are:',
    ar: 'تهدف أدوار الهيئة إلى تعزيز استدامة قطاع المياه وتقوم بعدة أدوار وهي:',
  }
  cardsData: ICardWithContent[] = [
    {
      title: {
        en: 'Beneficiaries Protection',
        ar: 'حماية المستفيدين',
      },
      content: {
        en: 'Protect beneficiaries by regulating water resources and ensuring their sustainable use, while monitoring the quality of services provided. It also works to raise community awareness about the importance of water conservation and offers various communication channels for receiving complaints and feedback.',
        ar: 'حماية المستفيدين من خلال تنظيم الموارد المائية وضمان استخدامها المستدام، ومراقبة جودة الخدمات المقدمة. كما تعمل على توعية المجتمع بأهمية المحافظة على المياه وتتيح قنوات التواصل المختلفة لاستقبال الشكاوى والملاحظات.',
      },
      img: '../../assets/images/dga-icons/user-shield-01.svg',
    },
    {
      title: {
        en: 'Supervising the Implementation of Strategic Directions',
        ar: 'الإشراف على تنفيذ التوجهات الإستراتيجية',
      },
      content: {
        en: 'Integration with national strategies, programmes to localise the water sector industry and raise the percentage of local content, programmes to apply environmental, social and quality of life standards, and programmes to enhance research, innovation and international cooperation for water solutions.',
        ar: 'التكامل مع الاستراتيجيات الوطنية، وبرامج توطين صناعة قطاع المياه ورفع نسبة المحتوى المحلي، وبرامج تطبيق المعاير البيئية والاجتماعية وجودة الحياة، وبرامج تعزيز البحث والابتكار والتعاون الدولي لحلول المياه.',
      },
      img: '../../assets/images/dga-icons/time-management.svg',
    },
    {
      title: { en: 'Water Sector Regulation', ar: 'تنظيم قطاع المياه' },
      content: {
        en: 'Issuing licenses, permits, and guidelines related to entities and operational assets, defining specifications and quality standards for water and related services.',
        ar: 'إصدار التراخيص والتصاريح والأدلة المرتبطة بالجهات والأصول التشغيلية، وتحديد مواصفات وضوابط جودة المياه والخدمات المرتبطة بها، وتنظيم الاتفاقيات التجارية في قطاع المياه.',
      },
      img: '../../assets/images/dga-icons/checkmark-circle-02.svg',
    },
    {
      title: {
        en: 'Water Security Planning and Management',
        ar: 'تخطيط وإدارة الأمن المائي',
      },
      content: {
        en: 'Integrating water supply chain projects and services and maximizing benefits, ensuring the availability of water security requirements and developing the necessary plans and programs for that, monitoring and analyzing data and measuring the performance of services and projects.',
        ar: 'تكامل مشاريع وخدمات سلسلة الإمداد المائي وتعظيم المنافع، وضمان توفر متطلبات الأمن المائي ووضع الخطط والبرامج اللازمة لذلك، ومراقبة وتحليل البيانات وقياس أداء الخدمات والمشاريع.',
      },
      img: '../../assets/images/dga-icons/droplet.svg',
    }
  ];

  // Services Section Data
  servicesTitle: ILocalizedItem = { en: 'Services', ar: 'أبرز الخدمات' };
  news: NewsItem[] = [];

  a1: ILocalizedItem = { en: '', ar: '' };
  s2: ILocalizedItem = { en: '', ar: '' };


  partner = [

    'assets/images/water-sector-governance/logos/3.svg',
    // 'assets/images/water-sector-governance/logos/8.svg',
    'assets/images/water-sector-governance/logos/1.svg',
    'assets/images/water-sector-governance/logos/2.svg',
    'assets/images/water-sector-governance/logos/5.svg',
    'assets/images/water-sector-governance/logos/6.svg'
    ,
    'assets/images/water-sector-governance/logos/7.svg'
    ,
  ];

  constructor(
    private urlService: UrlService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private router: Router,
    private newsService: NewsService,
    private el: ElementRef,
    private route: ActivatedRoute,
  ) {
    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;
    let lang =
      this.el.nativeElement.ownerDocument.documentElement.getAttribute('lang');
    this.currentLang = lang;

    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }
  getLatestNews() {
    this.newsService.getLatestNews(6).subscribe((news) => {
      this.news = news;
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize(event.target.innerWidth);
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width < 768;
    this.isTabletScreen = width >= 768 && width <= 1192;
    this.is2kScreen = width >= 1920 && width < 2740;
    this.is4kScreen = width >= 2740;
  }
  isBot: boolean = false;
  isNormalUser: boolean = false;

  ngOnInit() {
    //Unnecessary API Call
    // this.getLatestNews();


    const currentPath = this.router.url;
    if (currentPath.includes('/home')) {
      this.metaService.setMetaTags(
        { en: 'Main Home Page Portal', ar: 'البوابة الرئيسية للصفحة الرئيسية' },
        {
          en: 'Home Page Portal | Saudi Water Authority',
          ar: 'بوابة الصفحة الرئيسية | الهيئة السعودية للمياه',
        },
        {
          en: 'Saudi Water Authority, SWA, Main Home Page, Main Home Page Portal',
          ar: 'الهيئة السعودية للمياه, SWA, الصفحة الرئيسية الأساسية, بوابة الصفحة الرئيسية',
        },
        this.language
      );
    } else {
      this.metaService.setMetaTags(
        this.pageName,
        this.description,
        this.keywords,
        this.language
      );
    }

    if (this.isBrowser) {
      setTimeout(() => {
        this.showContent = true;
      }, 100); // 1000ms = 1 second
    }

  }

  scrollToSection(sectionId: string, offset = 100) {
    // Default offset is 100px
    this.router.navigateByUrl('/home').then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetPosition = element.offsetTop - offset; // Use the provided offset
          if (this.isBrowser) {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            });
          }
        }
      }, 0);
    });
  }

  @ViewChild('swiperRef') swiper!: any;
  @ViewChild('swiperRef2') swiper2!: any;
  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;

  cards: any[] = [
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Forward osmosis',
      titleAr: 'التناضح الأمامي',
      descriptionAr:
        'إثبات المبدأ وإدخال الابتكار لربط التناضح بالطاقة الشمسية في المحطات التجريبية لتقليل التكاليف التشغيلية والرأسمالية بنسبة تصل إلى 50%.',
      descriptionEn:
        'Proof of principle and introduction of innovation to connect osmosis to solar energy in pilot plants to reduce operational and capital costs by up to 50%.'
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Bromine and magnesium mineral gas in experimental stations',
      titleAr: 'غاز البروم والمغنيسيوم المعدني في المحطات التجريبية',
      descriptionAr: 'تطبيق البحث والتكنولوجيا الابتكارية لاستعادة معدن المغنيسيوم وغاز البروم بدرجات نقاء عالية.',
      descriptionEn: 'Apply innovative research and technology to recover magnesium metal and bromine gas with high purity.'
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Capture carbon dioxide',
      titleAr: 'التقاط ثاني أكسيد الكربون',
      descriptionAr: 'تطبيق البحوث والدراسات الاقتصادية لتقنية التقاط ثاني أكسيد الكربون لإنتاج 200 طن يوميًا بنقاوة عالية لثاني أكسيد الكربون السائل.',
      descriptionEn:
        'Applying economic research and studies to carbon dioxide capture technology to produce 200 tons per day of high purity liquid carbon dioxide.'
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Innovative membrane coating',
      titleAr: 'طلاء الأغشية المبتكر',
      descriptionAr: 'استخدام مواد طلاء مبتكرة لتقليل احتمال التلوث وزيادة انتقائية الأغشية ذات أحجام المسام المختلفة، بدءًا من الترشيح الفائق إلى التحلية باستخدام التناضح العكسي.',
      descriptionEn:
        'Use of innovative coating materials to reduce the potential for contamination and increase the selectivity of membranes with different pore sizes, from ultrafiltration to reverse osmosis desalination.'
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Cultivation of microalgae using brine water from reverse osmosis desalination',
      titleAr: 'مزراعة الطحالب الدقيقة باستخدام مياه محلول ملحي من التحلية باستخدام التناضح العكسي',
      descriptionAr:
        'عرض تجريبي لزراعة الطحالب الدقيقة المتحملة للملوحة (Dunaliella Salina) باستخدام المحلول الملحي الناتج عن التحلية بالتناضح العكسي (SWRO) واستكشاف استخراج المنتجات القيمة المحتملة مثل البيتا كاروتين والدهون من الكتلة الحيوية للطحالب الدقيقة.',
      descriptionEn:
        'Demonstration of the cultivation of salt-tolerant microalgae (Dunaliella Salina) using brine generated by desalination reverse osmosis (SWRO) and exploring the extraction of potential valuable products such as beta-carotene and lipids from microalgal biomass.'
    },

  ];

  statics = [
    {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Water quality monitoring',
      value: 300,
    }, {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Water quality monitoring',
      value: 300,
    }, {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Water quality monitoring',
      value: 300,
    }, {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Water quality monitoring',
      value: 300,
    },
  ]

  ngAfterViewInit(): void {
    // Initialize Swiper instances
    if (this.isBrowser) {
      this.initializeSwipers();

      // Select the section to observe
      const section = document.querySelector('#swiper-partner');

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
    const section = document.querySelector('#swiper-news');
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
  scrollLeft() {
    // if (this.currentSlideIndex > 0) {
    //     this.currentSlideIndex--;
    //     this.swiper.nativeElement?.swiper.slideNext();
    //     this.updateProgressBar();
    // }
    this.clickCount++;
    if (this.clickCount >= this.cards.length - this.getColumn()) {
      this.isMoreNext = false;
    } else {
      this.isMorePrevious = true;
    }
    this.swiper.nativeElement?.swiper.slideNext();
  }

  scrollRight() {
    // if (this.currentSlideIndex < this.totalSlides) {
    //     this.currentSlideIndex++;
    //     this.swiper.nativeElement?.swiper.slidePrev();
    //     this.updateProgressBar();
    // }
    this.clickCount--;
    if (this.clickCount <= 0) {
      this.isMorePrevious = false;
    } else {
      this.isMoreNext = true;
    }
    this.swiper.nativeElement?.swiper.slidePrev();
  }
  updateProgressBar() {
    // const progressBar: any = document.getElementById('progress-bar');
    //const progressPercentage = (this.currentSlideIndex / this.totalSlides) * 100;
    // progressBar.style.width = `${progressPercentage}%`;
    //rogressBar.style.width = 100 / this.totalSlides + '%';
  }
  getColumn() {
    const screenWidth = window.innerWidth;
    if (screenWidth >= 768) {
      return 3;
    } else if (screenWidth >= 640) {
      return 2;
    } else {
      return 1;
    }
  }


}
