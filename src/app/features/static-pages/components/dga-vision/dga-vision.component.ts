import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { Vision2030 } from '../../../../_shared/_models/vision2030';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-dga-vision',
  templateUrl: './dga-vision.component.html',
  styleUrls: ['./dga-vision.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    ContentComponent,
  ],
})
export class DgaVisionComponent implements OnInit, AfterViewInit {
  en = $localize`:@@en:en`;
  pageName: ILocalizedItem = {
    en: 'Saudi Water Authority & Saudi Vision 2030',
    ar: 'الهيئة السعودية للمياه ورؤية 2030',
  };

  vision: string =
    this.en == 'en'
      ? 'Water security is one of the most critical priorities addressed by national policies, aiming to safeguard it against future challenges arising from today’s rapidly changing world.Under the leadership of the Custodian of the Two Holy Mosques — may God protect him — and through Saudi Vision 2030, the Kingdom has placed water security at the heart of its strategic priorities, recognizing it as an integral part of national security. This commitment is reflected in the establishment of clear indicators and measurable targets within appropriate frameworks designed to ensure the protection, sustainability, and safe and potable water for future generations. In this context, the Authority plays a leading role in strengthening the Kingdom’s water security through regulatory oversight and supervision, sustainable water management, service quality enhancement, capacity building and economic growth, as well as the promotion of innovation, technology, and environmental protection — all while remaining fully committed to its transitional responsibilities during the national transformation phase. '
      : 'يعد الأمن المائي للدول من أهم ما تعمل عليه السياسات المتنوعة للاعتناء به وصونه من أي تحديات مستقبلية نتيجة المتغيرات في عالمنا اليوم؛ وقد أولت حكومة خادم الحرمين الشريفين - حفظه الله ورعاه - عبر رؤية 2030 كامل الرعاية والاهتمام لأمن المملكة المائي، والذي يعتبر جزءًا لا يتجزأ من أمنها ككل؛ وذلك عبر وضع المؤشرات والمستهدفات ضمن آليات ملائمة لها؛ لتحقيق كل ما يضمن حماية الموارد المائية واستدامتها، وضمان صلاحيتها للشرب للأجيال القادمة، ومن هنا جاء دور الهيئة الريادي لأمن المملكة في واجبها الذي تقوم به من خلال الرقابة التنظيمية والإشراف، وإدارة المياه المستدامة، وتحسين جودة الخدمات، وتعزيز القدرات والنمو الاقتصادي، والابتكار والتكنولوجيا، وحماية البيئة مع الحفاظ على التزامنا بالمسؤوليات المرحلية خلال مرحلة التحول.';

  @ViewChild('swiperRef') swiper!: any;
  currentSlideIndex = 1;
  totalSlides: number = 0;
  isBrowser: boolean;
  swiperId: number = 1;

  cards: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About the Authority', ar: 'عن الهيئة' },
    },
    // {
    //   title: { en: 'Water sector strategies', ar: 'استراتيجيات قطاع المياه' },
    // },
  ];

  title: ILocalizedItem = {
    en: ' Water Authority and Vision 2030',
    ar: ' الهيئة السعودية للمياه ورؤية 2030',
  };
  description: ILocalizedItem = {
    en: 'Water Authority and Vision 2030',
    ar: 'الهيئة السعودية للمياه ورؤية 2030',
  };
  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Vision, 2030',
    ar: 'الهيئة السعودية للمياه, SWA, الرؤية, 2030',
  };

  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;

  clickCount: number = 0;

  ngAfterViewInit(): void {
    this.swiper?.nativeElement?.initialize();
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.title,
      this.description,
      this.keywords,
      this.language
    );

    this.cards = [
      {
        title: {
          ar: 'برنامج التحول الوطني',
          en: 'National Transformation Program',
        },
        content: {
          ar: `تساهم الهيئة من خلال إدارة الأمن المائي والتخطيط التكاملي للبنية التحتية لإمدادات المياه لضمان استدامة الموارد المائية وتحسين كفاءة إدارة الطلب على المياه. كما تدعم الهيئة التحول الرقمي عن طريق إدارة وأتمتة بيانات منظومة المياه.

وفي إطار هذه المساهمة، بلغت القدرة الإنتاجية لمنظومة المياه أكثر من 16.14 مليون م³ يومياً، كما تم تطوير أنظمة النقل بأطوال بلغت 18.5 ألف كم، ورفع قدرات نقل الشبكات وخطوط الأنابيب إلى 17.2 مليون م³ يومياً، إضافة إلى تطوير سعات تخزين المياه لتتجاوز 30 مليون م³، والتوسع في خدمات المياه الشبكية لتصل إلى 84.4%، وتحسين مدة إيصال خدمات المياه بنسبة 24%.`,
          en: `The Authority contributes through water security management and integrated infrastructure planning for water supply systems to ensure the sustainability of water resources and improve water demand management efficiency. The Authority also supports digital transformation through the management and automation of water system data.

As part of this contribution, the production capacity of the water system has exceeded 16.14 million m³ per day. Transmission systems have also been developed, reaching 18.5 thousand km in length, while network and pipeline transmission capacity has increased to 17.2 million m³ per day. In addition, water storage capacity has been expanded to exceed 30 million m³, networked water services have expanded to reach 84.4%, and the time required to deliver water services has improved by 24%.
`,
        },
        img: this.en == 'en' ? 'assets/images/vision/v1_en.png' : 'assets/images/vision/v1.png',
      },
      {
        title: {
          ar: 'برنامج تطوير الصناعات الوطنية والخدمات اللوجستية ',
          en: 'National Industrial Development and Logistics Program',
        },
        content: {
          ar: `تدعم الهيئة التنمية الاقتصادية عبر تمكين المحتوى المحلي بقطاع المياه بطرح فرص وتوطين صناعة المياه، ودعم تطوير تقنيات متقدمة لمعالجة مياه الصرف الصحي ورفع نسبة إعادة استخدام المياه المعالجة للأغراض الصناعية، وذلك لتلبية احتياجات المناطق الاقتصادية والمدن الصناعية.

وتعزيزاً لهذا الدور، أسهمت الهيئة في رفع نسبة المحتوى المحلي إلى 66.1%، بإجمالي إنفاق محلي بلغ 23.4 مليار ريال، وبقيمة تكلفة تصل إلى 36 مليار ريال، كما تم رفع سعة محطات معالجة مياه الصرف الصحي المرخصة للقطاعين العام والخاص إلى أكثر من 7.81 مليون م³ يومياً، بما يدعم إعادة استخدام المياه المعالجة للأغراض الصناعية.
`,
          en: `The Authority supports economic development by enabling local content in the water sector, offering opportunities, localizing the water industry, supporting the development of advanced wastewater treatment technologies, and increasing the reuse of treated water for industrial purposes to meet the needs of economic zones and industrial cities.

In support of this role, the Authority contributed to increasing the local content rate to 66.1%, with total local spending of SAR 23.4 billion and initiatives with a total cost of up to SAR 36 billion. The licensed capacity of wastewater treatment plants for the public and private sectors has also increased to more than 7.81 million m³ per day, supporting the reuse of treated water for industrial purposes.
`,
        },
        img: this.en == 'en' ? 'assets/images/vision/v2_en.png' : 'assets/images/vision/v2.png',
      },
      {
        title: {
          ar: 'برنامج تنمية القدرات البشرية',
          en: 'Human Capability Development Program',
        },
        content: {
          ar: `تساهم الهيئة من خلال تقديم برامج تدريبية متخصصة وشهادات مهنية احترافية لتطوير الكوادر الوطنية في قطاع المياه وتلبية احتياج سوق العمل الحالي والمستقبلي، وتعزيز الابتكار والبحث العلمي في مجال إدارة الموارد المائية.

وفي هذا السياق، عززت الهيئة دورها في بناء القدرات الوطنية من خلال أكاديمية المياه، التي قدمت خدمات تدريبية لأكثر من 15 ألف متدرب ومتدربة، عبر برامج تدريبية متخصصة وشهادات مهنية احترافية تسهم في تأهيل الكوادر الوطنية المتخصصة في قطاع المياه.
`,
          en: `The Authority contributes by providing specialized training programs and professional certifications to develop national talent in the water sector, meet current and future labor market needs, and promote innovation and scientific research in water resources management.

In this context, the Authority has strengthened its role in building national capabilities through the Water Academy, which provided training services to more than 15,000 male and female trainees through specialized training programs and professional certifications that contribute to qualifying national talent specialized in the water sector.
`,
        },
        img: this.en == 'en' ? 'assets/images/vision/v3_en.png' : 'assets/images/vision/v3.png',
      },
      {
        title: {
          ar: 'برنامج جودة الحياة',
          en: 'Quality of Life Program',
        },
        content: {
          ar: `تعمل الهيئة على تحسين جودة الحياة من خلال ضبط جودة المياه، بمراقبة الالتزام والامتثال ورفع كفاءة خدمات المياه والصرف الصحي، وضمان استدامة الإمدادات المائية، وتحسين البيئة المحلية والصحة العامة عن طريق مراقبة الالتزام والامتثال للمعايير التشغيلية البيئية.

وتتجسد هذه المساهمة في استمرار جهود الهيئة لرفع موثوقية الخدمات المقدمة للمستفيدين، وتعزيز كفاءة خدمات المياه والصرف الصحي، ودعم استدامة الإمدادات المائية، بما يسهم في تحسين البيئة المحلية والصحة العامة.
`,
          en: `The Authority works to improve quality of life by controlling water quality, monitoring compliance and Commitment, improving the efficiency of water and wastewater services, ensuring the sustainability of water supplies, and improving the local environment and public health through monitoring compliance with operational and environmental standards.

This contribution is reflected in the Authority’s continued efforts to enhance the reliability of services provided to beneficiaries, improve the efficiency of water and wastewater services, and support the sustainability of water supplies, contributing to the improvement of the local environment and public health.
`,
        },
        img: this.en == 'en' ? 'assets/images/vision/v4_en.png' : 'assets/images/vision/v4.png',
      },
      {
        title: {
          ar: 'برنامج تحول القطاع الصحي',
          en: 'Health Sector Transformation Program',
        },
        content: {
          ar: `تدعم الهيئة جهود القطاع الصحي من خلال توفير مياه نظيفة وصحية للمستشفيات والمرافق الصحية. كما تعمل على تطوير تقنيات لمعالجة مياه الصرف الصحي بشكل آمن وصديق للبيئة، مما يساهم في الحفاظ على الصحة العامة.

واستكمالاً لهذا الدور، تسهم الهيئة في تعزيز موثوقية خدمات المياه للمرافق الصحية، ودعم الحلول الآمنة لمعالجة مياه الصرف الصحي، بما يرفع جودة الخدمات المرتبطة بالمياه ويدعم حماية الصحة العامة.
`,
          en: `The Authority supports the efforts of the health sector by providing clean and healthy water to hospitals and healthcare facilities. It also works to develop technologies for treating wastewater in a safe and environmentally friendly manner, contributing to the protection of public health.

In continuation of this role, the Authority contributes to enhancing the reliability of water services for healthcare facilities and supporting safe wastewater treatment solutions, thereby improving the quality of water-related services and supporting the protection of public health.
`,
        },
        img: this.en == 'en' ? 'assets/images/vision/v5_en.png' : 'assets/images/vision/v5.png',
      },
      {
        title: {
          ar: 'برنامج خدمة ضيوف الرحمن ',
          en: 'Pilgrim Experience Program',
        },
        content: {
          ar: `بضمان جودة المياه وتلبية احتياج منطقتي مكة المكرمة والمدينة المنورة من المياه خلال موسم الحج، مما يساهم في إثراء تجربة ضيوف الرحمن وضمان راحتهم وسلامتهم.

وتعزيزاً لجاهزية منظومة المياه خلال موسم حج 1446هـ، وفرت الهيئة قدرة إنتاجية يومية للمياه المحلاة تزيد على 1.2 مليون م³ يومياً، وضخت أكثر من 10 ملايين م³ من المياه، عبر شبكات رئيسية تمتد إلى 1,316 كم، إلى جانب تنفيذ أكثر من 6,500 جولة متابعة ميدانية لضمان جودة الخدمة واستمرارية الإمداد خلال الموسم.
`,
          en: `By ensuring water quality and meeting the water needs of Makkah Al-Mukarramah and Madinah Al-Munawwarah during the Hajj season, the Authority contributes to enriching the experience of pilgrims and ensuring their comfort and safety.

To enhance the readiness of the water system during the 1446 AH Hajj season, the Authority provided daily desalinated water production capacity exceeding 1.2 million m³ per day and pumped more than 10 million m³ of water through main networks extending 1,316 km. In addition, more than 6,500 field monitoring rounds were conducted to ensure service quality and supply continuity throughout the season.`,
        },
        img: this.en == 'en' ? 'assets/images/vision/v6_en.png' : 'assets/images/vision/v6.png',
      },
    ];

  }
}

//   this.updateProgressBar();
// }

// scrollLeft() {
//   // if (this.currentSlideIndex > 0) {
//   //     this.currentSlideIndex--;
//   //     this.swiper.nativeElement?.swiper.slideNext();
//   //     this.updateProgressBar();
//   // }
//   this.clickCount++;
//   if (this.clickCount >= this.cards.length - this.getColumn()) {
//     this.isMoreNext = false;
//   } else {
//     this.isMorePrevious = true;
//   }
//   this.swiper.nativeElement?.swiper.slideNext();
// }

// scrollRight() {
//   // if (this.currentSlideIndex < this.totalSlides) {
//   //     this.currentSlideIndex++;
//   //     this.swiper.nativeElement?.swiper.slidePrev();
//   //     this.updateProgressBar();
//   // }
//   this.clickCount--;
//   if (this.clickCount <= 0) {
//     this.isMorePrevious = false;
//   } else {
//     this.isMoreNext = true;
//   }
//   this.swiper.nativeElement?.swiper.slidePrev();
// }

// updateProgressBar() {
//   // const progressBar: any = document.getElementById('progress-bar');
//   //const progressPercentage = (this.currentSlideIndex / this.totalSlides) * 100;
//   // progressBar.style.width = `${progressPercentage}%`;
//   //rogressBar.style.width = 100 / this.totalSlides + '%';
// }

// getColumn() {
//   const screenWidth = window.innerWidth;
//   if (screenWidth >= 768) {
//     return 3;
//   } else if (screenWidth >= 640) {
//     return 2;
//   } else {
//     return 1;
//   }
// }

// cards: any[] = [
//   {
//     image: '../../assets/images/vision/2.jpg',
//     title: 'National Transformation Program',
//     titleAr: 'برنامج التحول الوطني',
//     descriptionAr:
//       'تحقيق الاستدامة البيئية والمائية بمراقبة تطبيق معايير الاستدامة البيئية والحوكمة في قطاع المياه',
//     descriptionEn:
//       'Achieving environmental and water sustainability by monitoring the application of environmental sustainability and governance standards in the water sector',
//   },
//   {
//     image: '../../assets/images/vision/2.jpg',
//     title: 'Human Capacity Development Program',
//     titleAr: 'برنامج تنمية القدرات البشرية',
//     descriptionAr: 'بناء القدرات بدعم التدريب والتأهيل في قطاع المياه',
//     descriptionEn:
//       'Building capacities by supporting training and qualification in the water sector',
//   },
//   {
//     image: '../../assets/images/vision/3.jpeg',
//     title: 'National Industry Development and Logistics Program',
//     titleAr: 'برنامج تطوير الصناعة الوطنية والخدمات اللوجستية',
//     descriptionAr: 'رفع نسبة المحتوى المحلي في قطاع المياه',
//     descriptionEn:
//       'Increasing the local content percentage in the water sector',
//   },
//   {
//     image: '../../assets/images/vision/4.jpeg',
//     title: 'Financial Sustainability Program',
//     titleAr: 'برنامج الاستدامة المالية',
//     descriptionAr:
//       'بإدارة عملية تخطيط المحافظ الرأسمالية لسلسلة إمداد المياه في المملكة',
//     descriptionEn:
//       'Managing the capital portfolio planning process for the water supply chain in the Kingdom',
//   },
//   {
//     image: '../../assets/images/vision/4.jpeg',
//     title: 'Quality of Life Program',
//     titleAr: 'برنامج جودة الحياة',
//     descriptionAr: 'بالتأكد من توفر إمدادات مأمونة وموثوقة وذات كفاءة عالية',
//     descriptionEn:
//       'Ensuring the availability of safe, reliable, and highly efficient supplies',
//   },
// ];
