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
    ar: 'الهيئة السعودية للمياه ورؤية السعودية 2030',
  };

  vision: string =
    this.en == 'en'
      ? 'Under Saudi Vision 2030, the Government of the Custodian of the Two Holy Mosques has given full attention and care to the Kingdom’s water security, recognizing it as an integral part of national security. This commitment is reflected through well-defined indicators and targets supported by appropriate mechanisms to ensure the protection and sustainability of water resources, while safeguarding their potability for future generations.The strategic direction of the water sector is unified through the integration of Vision 2030 initiatives with those of the National Water Strategy. The Saudi Water Authority plays a leading role in safeguarding the Kingdom’s water security through its core mandates which include regulatory oversight and supervision, sustainable water management, enhancement of service quality, capacity building, support for economic growth, innovation and technology adoption, and environmental protection. These efforts are carried out with a firm commitment to fulfilling transitional responsibilities during the sector’s transformation journey.​'
      : 'أولت حكومة خادم الحرمين الشريفين - حفظه الله ورعاه - عبر رؤية 2030 كامل الرعاية والاهتمام لأمن المملكة المائي، والذي يعتبر جزءًا لا يتجزأ من أمنها ككل؛ وذلك عبر وضع المؤشرات والمستهدفات ضمن آليات ملائمة لها؛ لتحقيق كل ما يضمن حماية الموارد المائية واستدامتها، وضمان صلاحيتها للشرب للأجيال القادمة، ويتم توحيد التوجه الاستراتيجي للقطاع وتحقيق الأهداف الاستراتيجية من خلال تكامل مبادرات برامج الرؤية مع مبادرات الاستراتيجية الوطنية للمياه، ويأتي دور الهيئة الريادي لأمن المملكة في واجبها الذي تقوم به من خلال الرقابة التنظيمية والإشراف، وإدارة المياه المستدامة، وتحسين جودة الخدمات، وتعزيز القدرات والنمو الاقتصادي، والابتكار والتكنولوجيا، وحماية البيئة مع الحفاظ على التزامنا بالمسؤوليات المرحلية خلال مرحلة التحول.​ ';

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
          ar: 'برنامج تطوير الصناعة الوطنية والخدمات اللوجستية',
          en: 'National Industrial Development and Logistics Program',
        },
        content: {
          ar: 'رفع نسبة المحتوى المحلي في قطاع المياه',
          en: 'Increasing local content in the water sector',
        },
        img: 'assets/images/vision/تطوير الصناعة.svg',
      },
      {
        title: {
          ar: 'برنامج تنمية القدرات البشرية',
          en: 'Human Capability Development Program',
        },
        content: {
          ar: 'بناء القدرات بدعم التدريب والتأهيل في قطاع المياه',
          en: 'Building capacities by supporting training and qualification in the water sector',
        },
        img: 'assets/images/vision/تنمية القدرات.svg',
      },
      {
        title: {
          ar: 'برنامج التحول الوطني',
          en: 'National Transformation Program',
        },
        content: {
          ar: 'تحقيق الاستدامة البيئية والمائية بمراقبة تطبيق معايير الاستدامة البيئية والحوكمة في قطاع المياه',
          en: 'Achieving environmental and water sustainability by monitoring the application of environmental sustainability and governance standards in the water sector',
        },
        img: 'assets/images/vision/التحول الوطني.svg',
      },
      {
        title: {
          ar: 'برنامج جودة الحياة',
          en: 'Quality of Life Program',
        },
        content: {
          ar: 'بالتأكد من توفر إمدادات مأمونة وموثوقة وذات كفاءة عالية',
          en: 'Ensuring safe, reliable, and highly efficient water supplies',
        },
        img: 'assets/images/vision/Group.svg',
      },
      {
        title: {
          ar: 'برنامج الاستدامة المالية',
          en: 'Fiscal Sustainability Program',
        },
        content: {
          ar: 'بإدارة عملية تخطيط المحافظ الرأسمالية لسلسلة إمداد المياه في المملكة',
          en: 'Managing the capital portfolio planning process for the water supply chain in the Kingdom',
        },
        img: 'assets/images/vision/المالية.svg',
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
