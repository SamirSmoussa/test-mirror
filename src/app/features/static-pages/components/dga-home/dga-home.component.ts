import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UrlService } from '../../../../core/services/url.service';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { ICardWithContent, ICardWithImageOnly, ICardWithTextContentOnly } from '../../../../_shared/_models/ICard.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { NewsItem, NewsService } from '../../../news/services/news.service';
import { EventPopupComponent } from "../../../../_shared/dga-components/event-popup/event-popup.component";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaCardInfoComponent } from "../../../../_shared/dga-components/dga-card-info/dga-card-info.component";
import { DgaLatestNewsComponent } from "../../../news/components/dga-latest-news/dga-latest-news.component";
import { EventSectionComponent } from "../../../../_shared/dga-components/event-section/event-section.component";
import { DgaSlideServicesComponent } from "../../../../_shared/dga-components/dga-slide-services/dga-slide-services.component";
import { DgaSlideServicesNationalDay95Component } from "../../../../_shared/dga-components/dga-slide-services-national-day-95/dga-slide-services-national-day-95.component";
import { DgaSlideServicesRedesignDec2025Component } from '../../../../_shared/dga-components/dga-slide-services-redesign-dec-2025/dga-slide-services-redesign-dec-2025.component';
import { register } from 'swiper/element/bundle';
import { DgaCardInfoImageComponent } from '../../../../_shared/dga-components/dga-card-info-image/dga-card-info-image.component';
import { DgaCardInfoTextComponent } from '../../../../_shared/dga-components/dga-card-info-text/dga-card-info-text.component';

// Register Swiper custom elements
register();

@Component({
  selector: 'app-dga-home',
  // app-dga-home
  // National Day 95 changes - start
  // templateUrl: './dga-home.component.html',
  templateUrl: './dga-home-design-alhajj.component.html',
  // templateUrl: './dga-home-national-day-95.component.html',
  // templateUrl: './dga-home-water-banner.component.html',
  // templateUrl: './dga-home-innovation.component.html',
  // templateUrl: './dga-home-redesign-dec-2025.component.html',
  // templateUrl: './dga-home-redesign-april-2026.component.html',
  // templateUrl: './dga-home-foundation-day.component.html',
  // National day 95 changes - end
  styleUrls: ['./dga-home.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    EventPopupComponent,
    DgaButtonComponent,
    DgaCardInfoComponent,
    DgaCardInfoImageComponent,
    DgaCardInfoTextComponent,
    DgaLatestNewsComponent,
    EventSectionComponent,
    DgaSlideServicesComponent,
    DgaSlideServicesRedesignDec2025Component,
    DgaSlideServicesNationalDay95Component,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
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
  isMobileDivider = false;

  fullUrlWithoutPath = '';
  showContent = false;

  @ViewChild('swiperRef') swiper!: any;
  @ViewChild('swiperRef2') swiper2!: any;
  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;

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
    en: 'The Saudi Water Authority regulates the activities and services related to water in the Kingdom, oversees sector development, and monitors its performance, thereby contributing to the achievement of the objectives of the National Water Strategy and enhancing water sustainability in line with the goals of Saudi Vision 2030.',
    ar: 'تنظم الهيئة لسعودية للمياه الأعمال و الخدمات المرتبطة بأنشطة المياه في المملكة و تشرف على تطوير القطاع و الرقابة على أدائه بما يسهم في تحقيق أهداف الاستراتيجية الوطنية للمياه و تعزيز الاستدامة المائية وفق مستهدفات رؤية السعودية ٢٠٣٠ .',
  };
  aboutAuthorityArticleRedesignDec2025: ILocalizedItem = {
    en: 'The Saudi Water Authority (SWA) oversees and regulates all water-sector activities, ensuring strong governance, high service standards, and continuous improvement in water management practices.Through its mandate, SWA plays a central role in advancing the National Water Strategy and supporting the broader objectives of Saudi Vision 2030.',
    ar: 'تنظم الهيئة السعودية للميـــاه الأعمال والخدمات المتعلقة بأنشطة المياه، والرقابة عليها، وتطوير أساليبها، بما يسهم في تحقيق أهداف الاستراتيجية الوطنية للمياه وفقًا لتطلعات رؤية السعودية 2030م.',
  };

  // Roles Section Data
  authorityRoles: ILocalizedItem = {
    en: 'SWA Roles',
    ar: 'أدوار الهيئة',
  };
  authorityRolesRedesignDec2025: ILocalizedItem = {
    en: 'Strategic Focus Areas',
    ar: 'محاور التركيز الاستراتيجية',
  };
  authorityRolesArticleRedesignDec2025: ILocalizedItem = {
    en: "The Authority's mandate is centered on clearly defined strategic pillars that enhance the efficiency and sustainability of the water sector.",
    ar: 'ترتكز مهام الهيئة على محاور استراتيجية واضحة تسهم في تعزيز كفاءة القطاع واستدامته:',
  };
  authorityRolesArticleRedesignApril2026: ILocalizedItem = {
    en: "The Authority’s work is based on a set of strategic pillars that contribute to developing the water sector and enhancing its efficiency and sustainability, including:",
    ar: 'ترتكز أعمال الهيئة على مجموعة من المحاور الاستراتيجية التي تسهم في تطوير قطاع المياه و تعزيز كفاءته و استدامته و تشمل :',
  };
  authorityRolesArticle: ILocalizedItem = {
    en: 'The Saudi Water Authority has a mandate to promote water conservation and ensure that water is available to all. The SWA roles are:',
    ar: 'تهدف أدوار الهيئة إلى تعزيز استدامة قطاع المياه وتقوم بعدة أدوار وهي:',
  };
  cardsDataRedesignDec2025: ICardWithContent[] = [
    {
      title: {
        en: 'Regulatory Oversight',
        ar: 'الإشراف التنظيمي',
      },
      content: {
        en: 'Enhancing the regulatory and supervisory framework for the water sector by developing policies, standards, regulations, and licensing mechanisms, while continuously working to improve service quality and operational efficiency.',
        ar: 'تعزيز الإطار التنظيمي والإشرافي  لمنظومة المياه من خلال تطوير السياسات واللوائح والمعايير والاشتراطات وإصدار التراخيص والعمل على تحسين الخدمات ورفع الكفاءة التشغيلية.',
      },
      img: '../../assets/images/dga-icons/regulatory-oversight.svg',
    },
    {
      title: {
        en: 'Water Security & Sustainable Supply Management',
        ar: 'أمن الإمدادات وإدارة مستدامة للمياه',
      },
      content: {
        en: 'Implementing integrated planning for the water supply chain to ensure reliable, high-quality water services while strengthening infrastructure readiness to handle emergencies and potential risks.',
        ar: 'التخطيط التكاملي لسلسة الإمداد والتأكد من توفير إمدادات  مؤمنة وموثوقة بما يضمن استدامتها للمستفيدين، مع رفع جاهزية البنية التحتية لمواجهة المخاطر والطوارئ.',
      },
      img: '../../assets/images/dga-icons/enhancing-framework.svg',
    },
    {
      title: {
        en: 'Compliance & Regulatory Assurance',
        ar: 'الالتزام والامتثال',
      },
      content: {
        en: 'Reinforcing oversight and ensuring compliance by monitoring water resource applications, validating operational data used for decision-making, and applying continuous compliance methods that support sustainable service delivery.',
        ar: 'تعزيز الرقابة والامتثال من خلال مراقبة تطبيق معايير جودة المياه و الاستدامة البيئة والاجتماعية والحوكمة في منظومة المياه مع التحقق من جودة البيانات واتخاذ الإجراءات التصحيحية اللازمة لضمان الامتثال المستمر.',
      },
      img: '../../assets/images/dga-icons/compliance.svg',
    },
    {
      title: { en: 'Beneficiary Experience', ar: 'مصالح المستفيدين' },
      content: {
        en: 'Enhancing service quality and improving the beneficiary journey by protecting their rights and adopting effective mechanisms for handling complaints, thereby building trust and increasing satisfaction across the water sector.',
        ar: 'الارتقاء بجودة الخدمات وتطوير تجربة المستفيدين وحماية حقوقهم من خلال تطبيق آليات فعّالة لمعالجة الشكاوى، بما يعزز الثقة ويرفع مستوى رضا المستفيدين في قطاع المياه.',
      },
      img: '../../assets/images/dga-icons/beneficiary-experience.svg',
    },
    {
      title: {
        en: 'Enabling Economic Development',
        ar: 'تمكين التنمية الاقتصادية',
      },
      content: {
        en: 'Strengthening economic growth and localizing water-related industries by increasing local content, empowering all operational levels, and enhancing sector readiness—supporting its contribution to the national economy.',
        ar: 'تعزيز النمو الاقتصادي وتوطين الصناعات المرتبطة بالمياه ورفع نسبة المحتوى المحلي، مع تمكين الاستثمارات وبناء الشراكات والإسهام في تحقيق كفاءة الإنفاق، بما يدعم الاستدامة المالية والتشغيلية للقطاع ويعزز مساهمته في الاقتصاد الوطني.',
      },
      img: '../../assets/images/dga-icons/economic-development.svg',
    },
    {
      title: {
        en: 'Capacity Building',
        ar: 'بناء القدرات',
      },
      content: {
        en: 'Developing human capital across the water ecosystem and strengthening national technical and operational competencies through training and upskilling programs to ensure sector sustainability and innovation.',
        ar: 'تطوير القدرات البشرية في منظومة المياه ، ورفع جاهزية الكفاءات الوطنية في الجوانب الفنية والتنظيمية والتشغيلية عبر التدريب والتأهيل لدعم استدامة القطاع وابتكاره.',
      },
      img: '../../assets/images/dga-icons/human-capital.svg',
    },
    {
      title: {
        en: 'Digital Transformation, Innovation & Emerging Technologies',
        ar: 'الرقمنة والابتكار وتمكين التقنيات الواعدة ',
      },
      content: {
        en: 'Advancing digital technologies and adopting emerging water-sector solutions by developing unified data systems that enhance operational accuracy and improve overall efficiency.',
        ar: 'تمكين التكنولوجية و حلول التقنيات الواعدة في قطاع المياه، مع تعزيز الرقمنة وبناء منظومة بيانات موحدة، تسهم في رفع دقة التنبؤ وتحسين الكفاءة التشغيلية.',
      },
      img: '../../assets/images/dga-icons/digital-transformation.svg',
    },
  ];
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
        ar: 'الإشراف على تنفيذ التوجهات الاستراتيجية',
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
    },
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
    'assets/images/water-sector-governance/logos/6.svg',
    'assets/images/water-sector-governance/logos/7.svg',
  ];

  //SWA by Numbers section data
  swaByNumbers: ILocalizedItem = {
    en: 'SWA by the Numbers',
    ar: 'أبرز أرقام الهيئة',
  };

  swaByNumbersCardsData: ICardWithTextContentOnly[] = [
    {
      icon: '../../assets/images/dga-icons/swa_numbers/search.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '+59.000', ar: '+59.000' },
      content: { en: 'Regulatory Inspection Visits', ar: ' زيارة رقابية' },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/calls.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '+67.000', ar: '+67.000' },
      content: {
        en: 'Received Calls',
        ar: 'مكالمة مستلمة',
      },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/reports.svg',
      iconBgColor: '#F3FCF6',
      title: { en: '+330', ar: '+330' },
      content: {
        en: 'Published Research Papers and Reports',
        ar: 'تقرير ومنشور علمي',
      },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/award.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '76', ar: '76' },
      content: { en: 'Registered Patents', ar: 'براءة اختراع مسجلة' },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/group.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '+12.285', ar: '+12.285' },
      content: { en: 'Beneficiaries of Capacity Building Programs', ar: 'مستفيداً من برامج بناء القدرات'},
    },
  ];

  //Water Sector Numbers section data
  waterSectorInNumbers: ILocalizedItem = {
    en: 'Water Sector in Numbers',
    ar: 'أبرز أرقام قطاع المياه',
  };

  waterSectorInNumbersCardsData: ICardWithTextContentOnly[] = [
    {
      icon: '../../assets/images/dga-icons/swa_numbers/water-drop-green.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '+16 million m³/day', ar: '+16.14 مليون م³ يومياً' },
      content: { en: 'Total Production Capacity of Water in the Kingdom', ar: 'القدرة الإنتاجية الإجمالية للمياه في المملكة' },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/cpu-green.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '+18K.5 km', ar: '+18.5 ألف كم' },
      content: { en: 'Total Length of Transmission Networks', ar: 'إجمالي أطوال شبكات النقل' },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/camera-lens-green.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '+135K km', ar: '+135 ألف كم' },
      content: {
        en: 'Distribution Networks Length',
        ar: 'أطوال شبكات التوزيع ',
      },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/pie-chart-green.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '65.5%', ar: '65.5%' },
      content: { en: 'Local Content Ratio', ar: ' نسبة المحتوى المحلي' },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/refresh-green.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '+33%', ar: '+33%' },
      content: { en: 'Ratio of Treated Water Reuse', ar: 'نسبة إعادة استخدام المياه المعالجة' },
    },
    {
      icon: '../../assets/images/dga-icons/swa_numbers/user-green.svg',
      iconBgColor: 'var(--dga-green-light-bg-color)',
      title: { en: '286.71 liters/day', ar: '286.71 لتر يوميا' },
      content: { en: 'Average per capita water consumption in the Kingdom', ar: 'متوسط استهلاك الفرد من المياه في المملكة' },
    },
  ];

  //Affilliated Entities section data
  affiliatedEntities: ILocalizedItem = {
    en: 'SWA Affiliated Entitites',
    ar: 'الجهات التابعة للهيئة',
  };

  affiliatedEntitiesCardsData: ICardWithImageOnly[] = [
    {
      img: '../../assets/images/dga-icons/SalineWater.svg',
      urlEn: 'https://www.swcc.gov.sa/en',
      urlAr: 'https://www.swcc.gov.sa/ar/',
    },
    {
      img: '../../assets/images/dga-icons/Wtiira.svg',
      urlEn: 'https://www.swa.gov.sa/en/wtiira',
      urlAr: 'https://www.swa.gov.sa/ar/wtiira',
    },
    {
      img: '../../assets/images/dga-icons/WaterAcademy.svg',
      urlEn: 'https://watercademy.com/en/',
      urlAr: 'https://watercademy.com/ar/',
    },
    {
      img: '../../assets/images/dga-icons/SaudiWaterInnvationCenter.svg',
      urlEn: 'https://www.swic.sa/',
      urlAr: 'https://www.swic.sa/',
    },
  ];

  //Water Sector section data
  waterSector: ILocalizedItem = {
    en: 'The Water Sector',
    ar: 'منظومة المياه',
  };

  waterSectorCardsData: ICardWithImageOnly[] = [
    {
      img: '../../assets/images/dga-icons/MEWA.svg',
      urlEn: 'https://www.mewa.gov.sa/en/pages/default.aspx',
      urlAr: 'https://www.mewa.gov.sa/ar/pages/default.aspx',
    },
    {
      img: '../../assets/images/dga-icons/NationalWatercompany.svg',
      urlEn: 'https://www.nwc.com.sa/en/pages/default.aspx',
      urlAr: 'https://www.nwc.com.sa/ar/pages/default.aspx',
    },
    {
      img: '../../assets/images/dga-icons/WaterTransmissionCompany.svg',
      urlEn: 'https://www.wttco.com',
      urlAr: 'https://www.wttco.com/ar/',
    },
    {
      img: '../../assets/images/dga-icons/SaudiIrrigationOrg.svg',
      urlEn: 'https://www.sio.gov.sa/Home/Home_en',
      urlAr: 'https://www.sio.gov.sa/',
    },
    {
      img: '../../assets/images/dga-icons/SaudiwaterPartnershipCompany1.svg',
      urlEn: 'https://www.sharakat.com.sa/en',
      urlAr: 'https://www.sharakat.com.sa',
    },
    {
      img: '../../assets/images/dga-icons/MaeeCenter.svg',
      urlEn: 'https://maee.gov.sa/sites/en/pages/home.aspx',
      urlAr: 'https://maee.gov.sa/sites/ar/Pages/Home.aspx',
    },
  ];

  constructor(
    private urlService: UrlService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private router: Router,
    private newsService: NewsService,
    private el: ElementRef,
    private route: ActivatedRoute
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
    this.isMobileDivider = width <= 440;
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

  // show live stream button
  isWorkingHours() {
    const now = new Date();
    const hour = now.getHours();

    return hour >= 8 && hour < 17;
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

  cards: any[] = [
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Forward osmosis',
      titleAr: 'التناضح الأمامي',
      descriptionAr:
        'إثبات المبدأ وإدخال الابتكار لربط التناضح بالطاقة الشمسية في المحطات التجريبية لتقليل التكاليف التشغيلية والرأسمالية بنسبة تصل إلى 50%.',
      descriptionEn:
        'Proof of principle and introduction of innovation to connect osmosis to solar energy in pilot plants to reduce operational and capital costs by up to 50%.',
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Bromine and magnesium mineral gas in experimental stations',
      titleAr: 'غاز البروم والمغنيسيوم المعدني في المحطات التجريبية',
      descriptionAr:
        'تطبيق البحث والتكنولوجيا الابتكارية لاستعادة معدن المغنيسيوم وغاز البروم بدرجات نقاء عالية.',
      descriptionEn:
        'Apply innovative research and technology to recover magnesium metal and bromine gas with high purity.',
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Capture carbon dioxide',
      titleAr: 'التقاط ثاني أكسيد الكربون',
      descriptionAr:
        'تطبيق البحوث والدراسات الاقتصادية لتقنية التقاط ثاني أكسيد الكربون لإنتاج 200 طن يوميًا بنقاوة عالية لثاني أكسيد الكربون السائل.',
      descriptionEn:
        'Applying economic research and studies to carbon dioxide capture technology to produce 200 tons per day of high purity liquid carbon dioxide.',
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Innovative membrane coating',
      titleAr: 'طلاء الأغشية المبتكر',
      descriptionAr:
        'استخدام مواد طلاء مبتكرة لتقليل احتمال التلوث وزيادة انتقائية الأغشية ذات أحجام المسام المختلفة، بدءًا من الترشيح الفائق إلى التحلية باستخدام التناضح العكسي.',
      descriptionEn:
        'Use of innovative coating materials to reduce the potential for contamination and increase the selectivity of membranes with different pore sizes, from ultrafiltration to reverse osmosis desalination.',
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title:
        'Cultivation of microalgae using brine water from reverse osmosis desalination',
      titleAr:
        'مزراعة الطحالب الدقيقة باستخدام مياه محلول ملحي من التحلية باستخدام التناضح العكسي',
      descriptionAr:
        'عرض تجريبي لزراعة الطحالب الدقيقة المتحملة للملوحة (Dunaliella Salina) باستخدام المحلول الملحي الناتج عن التحلية بالتناضح العكسي (SWRO) واستكشاف استخراج المنتجات القيمة المحتملة مثل البيتا كاروتين والدهون من الكتلة الحيوية للطحالب الدقيقة.',
      descriptionEn:
        'Demonstration of the cultivation of salt-tolerant microalgae (Dunaliella Salina) using brine generated by desalination reverse osmosis (SWRO) and exploring the extraction of potential valuable products such as beta-carotene and lipids from microalgal biomass.',
    },
  ];

  statics = [
    {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Water quality monitoring',
      value: 300,
    },
    {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Water quality monitoring',
      value: 300,
    },
    {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Water quality monitoring',
      value: 300,
    },
    {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Water quality monitoring',
      value: 300,
    },
  ];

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
          threshold: 0.5, // Start autoplay when 50% of the section is visible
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
        threshold: 0.5, // Start autoplay when 50% of the section is visible
      }
    );
    if (section) {
      observer.disconnect();
    }
  }

  goNext() {
    this.swiper.nativeElement.swiper.slideNext();
    // Navigate to next slide
  }

  goPrev() {
    this.swiper.nativeElement.swiper.slidePrev();
    // Navigate to previous slide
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
