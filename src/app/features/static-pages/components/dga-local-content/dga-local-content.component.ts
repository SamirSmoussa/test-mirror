import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../../core/services/url.service';
import Swiper from 'swiper';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaCardInfoComponent } from '../../../../_shared/dga-components/dga-card-info/dga-card-info.component';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-dga-local-content',
  templateUrl: './dga-local-content.component.html',
  styleUrls: ['./dga-local-content.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    ContentComponent,
    DgaCardInfoComponent,
  ],
})
export class DgaLocalContentComponent {
  en = $localize`:@@en:en`;

  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About the Authority', ar: 'عن الهيئة' },
    },
  ];

  investmentData = [
    {
      title: {
        en: 'Diversifying the economy, reducing dependence on oil, and increasing localization levels.',
        ar: 'تنويع الاقتصاد، وتقليل الاعتماد على النفط، وزيادة مستويات التوطين.​',
      },
      img: '../../assets/images/local-content-icon/icon1.svg',
    },
    {
      title: {
        en: 'Enhancing sustainable economic growth.',
        ar: 'تعزيز النمو الاقتصادي المستدام.',
      },
      img: '../../assets/images/local-content-icon/icon2.svg',
    },
    {
      title: {
        en: 'Increasing exports and boosting global competitiveness.',
        ar: 'زيادة الصادرات، وتعزيز المنافسة العالمية.​',
      },
      img: '../../assets/images/local-content-icon/icon3.svg',
    },
    {
      title: {
        en: 'Supporting research, development, training, and fostering innovation.',
        ar: 'دعم البحث، والتطوير والتدريب،​',
      },
      img: '../../assets/images/local-content-icon/icon4.svg',
    },
    {
      title: {
        en: 'Reinvesting profits to increase the Gross Domestic Product (GDP).',
        ar: 'إعادة استثمار الأرباح؛ لزيادة الناتج المحلي.​',
      },
      img: '../../assets/images/local-content-icon/icon5.svg',
    },
    {
      title: {
        en: 'Creating new and high-quality job opportunities.',
        ar: 'خلق فرص عمل جديدة ونوعية.',
      },
      img: '../../assets/images/local-content-icon/icon6.svg',
    },
    {
      title: {
        en: 'Utilizing local resources to achieve self-sufficiency.',
        ar: 'استغلال الموارد المحلية؛ للاكتفاء الذاتي.​',
      },
      img: '../../assets/images/local-content-icon/icon7.svg',
    },
    {
      title: {
        en: 'Increasing the total gross capital formation.',
        ar: 'الزيادة في تكوين رأس المال من خلال نمو الاستثمار في الأصول الإنتاجية في القطاع.​',
      },
      img: '../../assets/images/local-content-icon/icon8.svg',
    },
    // {
    //   title: {
    //     en: 'Growing investment in new productive assets within the water sector.',
    //     ar: 'نمو الاستثمار في الأصول الإنتاجية الجديدة في قطاع المياه.',
    //   },
    //   img: '../../assets/images/local-content-icon/icon2.svg',
    // },
  ];

  waterSectorData = [
    {
      en: 'Developing local content in the water sector',
      ar: 'تنميــــة المحتوى المحلي في قطاع المياه',
      img: '../../assets/images/dga-icons/corporate.svg',
    },
    {
      en: 'Localization of industries in the water sector',
      ar: 'توطيــن الصناعــات في قطـاع الميــاه',
      img: '../../assets/images/dga-icons/give-blood.svg',
    },
    {
      en: 'Enhancing research and innovation',
      ar: 'تعـزيـــز البحـث والابتكــــار',
      img: '../../assets/images/dga-icons/check-list.svg',
    },
    {
      en: 'Building human capabilities',
      ar: 'بنـــاء القدرات البشرية',
      img: '../../assets/images/dga-icons/plant-03.svg',
    },
    {
      en: 'Building strategic partnerships',
      ar: 'بنـــاء الشراكــات الإستراتيجية',
      img: '../../assets/images/dga-icons/peer-to-peer-02.svg',
    },
  ];

  sectorInitiativesData = [
    {
      en: 'Supportive government policies, regulations, and legislations.',
      ar: 'السياسات والأنظمة واللوائح الحكومية الداعمة.',
      img: '../../assets/images/dga-icons/structure-04.svg',
    },
    {
      en: 'Research, training, development, and innovation. ',
      ar: 'البحث، والتدريب، والتطوير، والابتكار. ',
      img: '../../assets/images/dga-icons/co-present.svg',
    },
    {
      en: 'Digital and technological infrastructure..',
      ar: 'البنية الرقمية والتقنية.',
      img: '../../assets/images/dga-icons/molecules 2.svg',
    },
    {
      en: 'Expertise and the efficiency of human capital.',
      ar: 'الخبرات وكفاءة رأس المال البشري. ',
      img: '../../assets/images/dga-icons/user-list (1) 2.svg',
    },
    {
      en: 'Significant government capital expenditure in the water sector.',
      ar: 'الإنفاق الحكومي الرأسمالي الضخم في قطاع المياه.',
      img: '../../assets/images/dga-icons/payment-02 2.svg',
    },
    {
      en: 'Increasing demand for water.',
      ar: 'الطلب المتزايد على المياه.',
      img: '../../assets/images/dga-icons/truck-droplet-solid.svg',
    },
    {
      en: 'Strategic partnerships with local and global private sectors',
      ar: 'الشراكات الإستراتيجية مع القطاع الخاص المحلي والعالمي.',
      img: '../../assets/images/dga-icons/handshake-regular.svg',
    },
  ];

  workforceData = [
    {
      en: 'Workforce',
      ar: 'القــوى العاملــة',
      img: '../../assets/images/dga-icons/user-group (1).svg',
    },
    {
      en: 'Goods and services',
      ar: 'السلــع والخدمــات',
      img: '../../assets/images/dga-icons/tags.svg',
    },
    {
      en: 'Capacity building',
      ar: 'بنــاء القـدرات',
      img: '../../assets/images/dga-icons/give-star (1).svg',
    },
    {
      en: 'Asset depreciation',
      ar: 'إهـلاك الأصول',
      img: '../../assets/images/dga-icons/waterfall-down-01.svg',
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Local Content and Strategic Partnerships Deputyship',
    ar: 'المحتوى المحلي',
  };

  @ViewChild('swiperContainer') swiperContainer!: ElementRef;
  swiperImage: any = [
    {
      imagePath: '../../assets/images/slider-1.jpeg',
      alt: 'slider-1',
    },
    {
      imagePath: '../../assets/images/slider-2.jpeg',
      alt: 'slider-2',
    },
    {
      imagePath: '../../assets/images/slider-3.jpeg',
      alt: 'slider-3',
    },
    {
      imagePath: '../../assets/images/slider-4.jpeg',
      alt: 'slider-4',
    },
  ];

  swiper: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) { }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeSwiper();
    }
  }

  ngOnInit(): void {
    // this.metaService.setMetaTags(
    //   this.pageName,
    //   this.description,
    //   this.keywords,
    //   this.language
    // );
    this.setMetaTags();
  }

  initializeSwiper(): void {
    if (this.swiperContainer && this.swiperContainer.nativeElement) {
      this.swiper = new Swiper(this.swiperContainer.nativeElement, {
        slidesPerView: 1,
        spaceBetween: 24,
        breakpoints: {
          '480': {
            slidesPerView: 1,
          },
          '640': {
            slidesPerView: 2,
          },
          '991': {
            slidesPerView: 3,
          },
        },
        pagination: {
          el: '.swiper-pagination',
          type: 'progressbar',
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });
    }
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Local Content'
        : 'الهيئة السعودية للمياه | المحتوی المحلي';
    const description = this.en === 'en' ? 'Local Content' : 'المحتوی المحلي';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, News Feed'
          : 'الهيئة السعودية للمياه, SWA, تغذية الأخبار',
    });

    this.metaService.updateTag({ name: 'description', content: description });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: description });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }
}
