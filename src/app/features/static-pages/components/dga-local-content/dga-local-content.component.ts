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
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { DgaCardInfoComponent } from "../../../../_shared/dga-components/dga-card-info/dga-card-info.component";
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-dga-local-content',
  templateUrl: './dga-local-content.component.html',
  styleUrls: ['./dga-local-content.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent, DgaCardInfoComponent]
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
        en: 'Diversifying investment opportunities in the home economy and not being completely dependent on oil',
        ar: 'تنويع الفرص الاستثمارية في اقتصاد الوطن وعدم الاعتماد الكلي على النفط',
      },
      img: '../../assets/images/local-content-icon/icon1.svg'
    },
    {
      title: {
        en: 'Overall development, growth, and economic sustainability.',
        ar: 'التطور والنمو بشكل عام والاستدامة الاقتصادية',
      },
      img: '../../assets/images/local-content-icon/icon2.svg'
    },
    {
      title: {
        en: 'Increasing export opportunities and global competitiveness.',
        ar: 'زيادة فرص التصدير للخارج والمنافسة عالمياً',
      },
      img: '../../assets/images/local-content-icon/icon3.svg'
    },
    {
      title: {
        en: 'Advancing in research, development, and training.',
        ar: 'التقدم في مجالات الأبحاث والتطوير والتدريب',
      },
      img: '../../assets/images/local-content-icon/icon4.svg'
    },
    {
      title: {
        en: 'Reinvesting in the national economy and increasing local results.',
        ar: 'إعادة الاستثمار في الاقتصاد الوطني وزيادة الناتج المحلي',
      },
      img: '../../assets/images/local-content-icon/icon5.svg'
    },
    {
      title: {
        en: 'Enhancing job opportunities.',
        ar: 'زيادة فرص العمل',
      },
      img: '../../assets/images/local-content-icon/icon6.svg'
    },
    {
      title: {
        en: 'Utilizing available raw materials locally in the industry.',
        ar: 'استغلال الثروات والمواد الأولية المتوفرة محلياً في الصناعة',
      },
      img: '../../assets/images/local-content-icon/icon7.svg'
    },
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
    }, {
      en: 'Building human capabilities',
      ar: 'بنـــاء القدرات البشرية',
      img: '../../assets/images/dga-icons/plant-03.svg',
    },
    {
      en: 'Building strategic partnerships',
      ar: 'بنـــاء الشراكــات الاستراتيجــة',
      img: '../../assets/images/dga-icons/peer-to-peer-02.svg',

    }
  ];

  sectorInitiativesData = [
    {
      en: 'Policies, rules and regulations',
      ar: 'السيــاســات والأنظمة واللوائح',
      img: '../../assets/images/dga-icons/structure-04.svg'
    },
    {
      en: 'The research and training arm',
      ar: 'الــذراع البحثي والتدريبي',
      img: '../../assets/images/dga-icons/co-present.svg'
    },
    {
      en: 'Purchasing power of the water sector',
      ar: 'القـــــوة الشرائية لقطاع المياه',
      img: '../../assets/images/dga-icons/payment-02 2.svg'
    },
    {
      en: 'Digital and technical infrastructure',
      ar: 'البنيــــة الرقمية والتقنية',
      img: '../../assets/images/dga-icons/molecules 2.svg'
    },
    {
      en: 'Experience and efficiency of human capital',
      ar: 'الخبــــــرات وكفاءة رأس المال البشري',
      img: '../../assets/images/dga-icons/user-list (1) 2.svg'
    }
  ];


  workforceData = [
    {
      en: 'Workforce',
      ar: 'القــوى العاملــة',
      img: '../../assets/images/dga-icons/user-group (1).svg'
    },
    {
      en: 'Goods and services',
      ar: 'السلــع والخدمــات',
      img: '../../assets/images/dga-icons/tags.svg'
    },
    {
      en: 'Capacity building',
      ar: 'بنــاء القـدرات',
      img: '../../assets/images/dga-icons/give-star (1).svg'
    },
    {
      en: 'Asset depreciation',
      ar: 'إهـلاك الأصول',
      img: '../../assets/images/dga-icons/waterfall-down-01.svg'
    }
  ];




  pageName: ILocalizedItem = { en: 'Local Content and Strategic Partnerships Deputyship', ar: 'المحتوى المحلي' };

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
