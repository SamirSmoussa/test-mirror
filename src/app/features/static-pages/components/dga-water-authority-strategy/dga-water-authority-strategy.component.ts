import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { ICard } from '../../../../_shared/components/cards-slider/ICard.interface';
import { TroubleshootingPageComponent } from '../../../../troubleshooting-page/troubleshooting-page.component';
import { RouterModule } from '@angular/router';
import { register } from 'swiper/element/bundle';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaCardInfoComponent } from '../../../../_shared/dga-components/dga-card-info/dga-card-info.component';

// Register Swiper custom elements
register();

@Component({
  selector: 'app-dga-water-authority-strategy',
  templateUrl: './dga-water-authority-strategy.component.html',
  styleUrls: ['./dga-water-authority-strategy.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaCardInfoComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DgaWaterAuthorityStrategyComponent implements OnInit {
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
    en: 'Saudi Water Authority Strategy',
    ar: 'استراتيجية الهيئة السعودية للمياه',
  };
  // section 1 data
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
    ar: 'تحقيق التميز في قطاع المياه من خلال الرقابة التنظيمية والإشراف، وإدارة المياه المستدامة وتحسين جودة الخدمات، وتعزيز القدرات والنمو الاقتصادي، والابتكار والتكنولوجيا، وحماية البيئة مع الحفاظ على التزامنا بالمسؤوليات المرحلية خلال أعمال التحول.',
  };
  // Section 2 sata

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

    // {
    //   en: 'Initiative',
    //   ar: 'المبادرة',
    //   icon: '../../assets/images/dga-icons/give-blood.svg',

    // },

    {
      en: 'Innovation',
      ar: 'الابتكار',
      icon: '../../assets/images/dga-icons/give-star.svg',

    },

    // {
    //   en: 'Governance',
    //   ar: 'الحوكمة',
    //   icon: '../../assets/images/dga-icons/policy.svg',

    // },

  ];

  // Section 3 data
  strategicDirectionsTitle: ILocalizedItem = {
    en: 'Strategic Directions',
    ar: 'التوجهــات الاستراتيجية',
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

  //3.5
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
        en: 'Supply security and sustainable water management',
        ar: 'أمن الإمدادات وإدارة مستدامة للمياه',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'

    },
    {
      title: {
        en: 'Beneficiaries’ interests',
        ar: 'مصالح المستفيدين',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'

    },
    {
      title: {
        en: 'Compliance and adherence',
        ar: 'الالتزام والامتثال',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'

    },
    {
      title: {
        en: 'Capacity building',
        ar: 'بناء القدرات',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'

    },
    {
      title: {
        en: 'Economic development enablement',
        ar: 'تمكين التنمية الاقتصادية',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'

    },
    {
      title: {
        en: 'Digitization, innovation, and empowerment of emerging technologies',
        ar: 'الرقمنة والابتكار وتمكين التقنيات الواعدة',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'

    },
  ];
  // Section 4 data
  strategicObjectivesTitle: ILocalizedItem = {
    en: 'Strategic objectives ',
    ar: ' الأهداف الاستراتيجيـة',
  };

  cards: ICard[] = [
    {
      title: {
        en: 'Build capabilities to enhance efficiency in the water ecosystem',
        ar: 'تطوير وتعزيز القدرات لرفع الكفاءة',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card1.webp',
    },
    {
      title: {
        en: 'Enable water sector contribution to economic development and local content',
        ar: 'المساهمة في التنمية الاقتصادية وتمكين المحتوى المحلي في قطاع المياه',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/card-2.PNG',
    },
    {
      title: {
        en: 'Promote innovation, digitalization, and tech enablement within the water ecosystem',
        ar: 'تعزيز الابتكار والرقمنة وتمكين التكنولوجيا داخل منظومة المياه',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/تعزيز الابتكار والرقمنة.jpg',
    },
    {
      title: {
        en: 'Provide integrated water management and enable sustainable supply for all consumers',
        ar: 'توفير إدارة متكاملة للمياه وتمكين الإمدادات المستدامة لجميع المستهلكين',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card4.webp',
    },
    {
      title: {
        en: 'Safeguard beneficiaries interests in the water ecosystem',
        ar: 'حماية مصالح المستفيدين في منظومة المياه',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/حمايةمصالح المستفيدين.png',
    },
    {
      title: {
        en: 'Monitor water ecosystem and ensure compliance with regulations',
        ar: 'مراقبة منظومة المياه وجودة البيانات وضمان الامتثال',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/about-authority/مراقبة منظومة المياه.jpg',
    },
    {
      title: {
        en: 'Support development of policies and develop and activate regulations and procedures across the water ecosystem',
        ar: 'دعم تطوير السياسات وتطوير وتفعيل اللوائح والإجراءات داخل قطاع المياه',
      },
      content: {
        en: '',
        ar: '',
      },
      imageUrl: 'assets/images/swa-strategy/card2.webp',
    },
  ];

  description: ILocalizedItem = {
    en: 'This page outlines the strategic vision and mission of the Saudi Water Authority. It highlights our commitment to sustainable water management, innovation, regulatory oversight, and the continuous improvement of service quality, aiming to set a global standard in the water sector.',
    ar: 'تستعرض هذه الصفحة الرؤية والرسالة الاستراتيجية لهيئة المياه السعودية. وتبرز التزامنا بالإدارة المستدامة للمياه، والابتكار، والرقابة التنظيمية، والتحسين المستمر لجودة الخدمات، بهدف وضع معيار عالمي في قطاع المياه.',
  };
  keywords: ILocalizedItem = {
    en: 'water strategy, sustainable management, innovation, regulatory oversight, service quality, global standard',
    ar: 'استراتيجية المياه، الإدارة المستدامة، الابتكار، الرقابة التنظيمية، جودة الخدمات، معيار عالمي',
  };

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


}
