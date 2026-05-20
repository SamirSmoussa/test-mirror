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

  authorityMandatesTitle: ILocalizedItem = {
    en: 'Authority Mandate',
    ar: 'مهام الهيئة',
  };

  authorityMandates: ILocalizedItem[] = [
    {
      ar: 'وضع المعايير والإجراءات والنماذج ذات الصلة بمجالات اختصاصها.',
      en: 'Establishing standards, procedures, and forms relevant to its areas of competence.',
    },
    {
      ar: 'وضع وتطوير السياسات والخطط والبرامج والمبادرات ذات الصلة بقطاع المياه، والرفع عمّا يتطلب استكمال إجراءات نظامية في شأنه.',
      en: 'Formulating and developing policies, plans, programs, and initiatives related to the water sector, and referring matters that require the completion of statutory procedures.',
    },
    {
      ar: 'وضع الضوابط والاشتراطات اللازمة لما تصدره من تراخيص ذات صلة بالأنشطة المرتبطة بمجالات اختصاصها.',
      en: 'Establishing the necessary controls and requirements for licenses issued in relation to activities within its areas of competence.',
    },
    {
      ar: 'تطوير وتوحيد المعايير الفنية والهندسية المتعلقة بالأنشطة المرتبطة بمجالات اختصاصها، والتحقق من مواءمتها مع معايير ومواصفات المحتوى المحلي ومعايير الاستدامة.',
      en: 'Developing and unifying technical and engineering standards related to activities within its areas of competence, and verifying their alignment with local content standards and specifications, as well as sustainability standards.',
    },
    {
      ar: 'اقتراح مشروعات الأنظمة ذات الصلة بمجالات اختصاص الهيئة، واقتراح تعديل المعمول به منها، والرفع عن ذلك وفقاً للإجراءات النظامية المتبعة.',
      en: 'Proposing draft regulations related to the Authority’s areas of competence, proposing amendments to existing ones, and submitting them in accordance with the applicable statutory procedures.',
    },
    {
      ar: 'إدارة وتخطيط متطلبات البنية التحتية لمشروعات قطاع المياه.',
      en: 'Managing and planning infrastructure requirements for water sector projects.',
    },
    {
      ar: 'إدارة عملية تخطيط المحافظ الرأسمالية لسلسلة إمداد المياه في المملكة، ورفع التقارير والتوصيات والحلول الاستراتيجية والفنية للأداء العام لقطاع المياه.',
      en: 'Managing the capital investment portfolio planning process for the water supply chain in the Kingdom, and submitting reports, recommendations, and strategic and technical solutions related to the overall performance of the water sector.',
    },
    {
      ar: 'احتساب مقدار العجز الناتج عن الفرق بين الدخل المفترض للخدمات -الذي تقدره بناءً على أسس تجارية- والدخل الحقيقي المتحقق من التعريفة المعتمدة للسنة المعنية، وتقوم وزارة المالية بسداد ذلك العجز بالاتفاق مع المجلس ووفق النموذج المعتمد في هذا الشأن.',
      en: 'Calculating the deficit resulting from the difference between the assumed service revenue — estimated on a commercial basis — and the actual revenue realized from the approved tariff for the relevant year, with the Ministry of Finance settling such deficit in agreement with the Board and in accordance with the approved model.',
    },
    {
      ar: 'توطين الصناعة والخدمات المتصلة بالأنشطة المرتبطة بمجالات اختصاصها، ورفع نسبة المحتوى المحلي فيها.',
      en: 'Localizing industries and services connected to activities within its areas of competence, and increasing the local content percentage therein.',
    },
    {
      ar: 'تنظيم ورقابة قطاع المياه، من خلال دراسة وإقرار التكاليف والأسعار البينية المرتبطة بتقديم خدمات المياه في المملكة.',
      en: 'Regulating and overseeing the water sector by studying and approving the costs and transfer prices associated with the provision of water services in the Kingdom.',
    },
    {
      ar: 'تنظيم الاتفاقيات التجارية مع الجهات ذات العلاقة بقطاع المياه.',
      en: 'Regulating commercial agreements with entities related to the water sector.',
    },
    {
      ar: 'وضع إطار تنظيمي لخدمات المياه بالتنسيق مع المؤسسات والجهات ذات العلاقة والمرخص لهم؛ لوضع الإطار التنظيمي والإجرائي اللازم لضمان مزاولة جميع أنشطة خدمات المياه -بصفة عامة- سواء للاستخدام العام أو الخاص عند مستويات ذات جودة وموثوقية عالية، وتوفير هذه الخدمات للمستهلك بأسعار وتعريفات مناسبة ومساندة للتنمية المستدامة.',
      en: 'Establishing a regulatory framework for water services in coordination with relevant institutions, entities, and licensees, to develop the necessary regulatory and procedural framework to ensure that all water service activities are carried out — whether for public or private use — at high levels of quality and reliability, and that such services are provided to consumers at appropriate prices and tariffs that support sustainable development.',
    },
    {
      ar: 'الإشراف والرقابة على تطبيق مواصفات وضوابط جودة المياه والأصول التشغيلية والخدمات المرتبطة بهذه الأصول.',
      en: 'Supervising and monitoring the application of specifications and controls related to water quality, operational assets, and services associated with such assets.',
    },
    {
      ar: 'اعتماد المواصفات الفنية والهندسية للأصول التشغيلية لمزودي الخدمة على جميع سلاسل إمداد المياه.',
      en: 'Approving the technical and engineering specifications for the operational assets of service providers across all water supply chains.',
    },
    {
      ar: 'إبرام الاتفاقيات ومذكرات التفاهم ذات الصلة بقطاع المياه مع الجهات المعنية داخل المملكة وخارجها، وفقاً للإجراءات النظامية المتبعة.',
      en: 'Concluding agreements and memoranda of understanding related to the water sector with relevant entities inside and outside the Kingdom, in accordance with the applicable statutory procedures.',
    },
    {
      ar: 'عقد المؤتمرات والندوات وجلسات العمل والفعاليات ذات الصلة بنشاط الهيئة داخل المملكة وخارجها، والاشتراك فيها، وفقاً للإجراءات النظامية المتبعة.',
      en: 'Organizing and participating in conferences, seminars, workshops, and events related to the Authority’s activities inside and outside the Kingdom, in accordance with the applicable statutory procedures.',
    },
    {
      ar: 'دعم البحوث والدراسات وإجراؤها في مجالات اختصاصها، سواء بشكل منفرد أو بالاشتراك مع الجهات ذات العلاقة.',
      en: 'Supporting and conducting research and studies within its areas of competence, whether independently or in collaboration with relevant entities.',
    },
    {
      ar: 'التعاون مع مراكز البحوث وبيوت الخبرة على المستويين المحلي والدولي عند الحاجة، بما يسهم في تحقيق أهداف الهيئة.',
      en: 'Cooperating with research centers and consultancy firms at the local and international levels when needed, in a manner that contributes to achieving the Authority’s objectives.',
    },
    {
      ar: 'تقديم الخدمات أو الأعمال أو المبادرات ذات الصلة بمجالات اختصاصها.',
      en: 'Providing services, works, or initiatives related to its areas of competence.',
    },
    {
      ar: 'إصدار التراخيص والتصاريح المرتبطة بتقديم الخدمات في قطاع المياه.',
      en: 'Issuing licenses and permits associated with the provision of services in the water sector.',
    },
    {
      ar: 'مراقبة جميع مقدمي الخدمات في قطاع المياه؛ للتأكد من تقيدهم بالأنظمة وتنفيذ شروط وأحكام التراخيص الصادرة لهم.',
      en: 'Monitoring all service providers in the water sector to ensure their compliance with applicable laws and regulations, and their implementation of the terms and conditions of licenses issued to them.',
    },
    {
      ar: 'مراقبة تطبيق معايير الاستدامة البيئية والاجتماعية والحوكمة في قطاع المياه.',
      en: 'Monitoring the application of environmental, social, and governance sustainability standards in the water sector.',
    },
    {
      ar: 'تلقي الشكاوى ذات الصلة بمجالات اختصاصها، والتحقيق فيها والبت فيها وفقاً لما تقضي به الأنظمة.',
      en: 'Receiving complaints related to its areas of competence, investigating them, and deciding on them in accordance with applicable laws and regulations.',
    },
    {
      ar: 'العمل على توفير البيئة الاستثمارية الملائمة في مجالات اختصاصها، بالتنسيق مع الجهات ذات العلاقة.',
      en: 'Working to provide an appropriate investment environment within its areas of competence, in coordination with relevant entities.',
    },
    {
      ar: 'العمل على زيادة فرص حصول المستهلكين على الإمدادات اللازمة من خدمات المياه، والعمل على التحقق من إيصالها إلى المناطق التي لم تصل إليها.',
      en: 'Working to increase consumers’ access to the necessary water services, and verifying the delivery of such services to areas not yet served.',
    },
    {
      ar: 'التأكد من توفير إمدادات مأمونة وموثوقة من المياه يمكن الاعتماد عليها وذات كفاءة عالية.',
      en: 'Ensuring the provision of safe, reliable, dependable, and highly efficient water supplies.',
    },
    {
      ar: 'حماية حقوق المستهلكين والأشخاص المرخص لهم والمستثمرين في تطوير أنشطة تقديم الخدمة.',
      en: 'Protecting the rights of consumers, licensees, and investors in the development of service provision activities.',
    },
    {
      ar: 'التخطيط التكاملي لجميع مكونات سلسلة إمدادات المياه وفقاً لخطة العرض والطلب المعتمدة من الوزارة وفقاً للأحكام النظامية ذات الصلة، وإدارة الأمن المائي، وإعداد تقييم شامل لجاهزية وموثوقية البنية التحتية، والإشراف على أصول المصادر المكملة لأمن الإمداد المائي من المصادر الطبيعية والخزن الاستراتيجي.',
      en: 'Carrying out integrated planning for all components of the water supply chain in accordance with the supply and demand plan approved by the Ministry pursuant to the relevant statutory provisions, managing water security, preparing a comprehensive assessment of infrastructure readiness and reliability, and overseeing the assets of complementary sources for water supply security, including natural sources and strategic storage.',
    },
    {
      ar: 'مراقبة سلسلة الإمداد، وتحليل ورفع كفاءة البيانات والمعلومات المرتبطة بقطاع المياه، ومراقبة تنفيذ أعمال تطوير البنية التحتية.',
      en: 'Monitoring the supply chain, analyzing and enhancing the efficiency of data and information related to the water sector, and monitoring the implementation of infrastructure development works.',
    },
    {
      ar: 'الإسهام في بناء القدرات لقطاع المياه عبر التدريب والتأهيل، وذلك بالتنسيق مع الجهات التدريبية.',
      en: 'Contributing to capacity building in the water sector through training and qualification, in coordination with training entities.',
    },
    {
      ar: 'تمثيل المملكة في الهيئات والمنظمات الإقليمية والدولية في مجالات اختصاص الهيئة وفقاً للإجراءات النظامية.',
      en: 'Representing the Kingdom in regional and international bodies and organizations within the Authority’s areas of competence, in accordance with statutory procedures.',
    },
  ];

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
