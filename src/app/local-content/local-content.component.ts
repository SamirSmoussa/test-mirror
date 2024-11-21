import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../src/services/url.service';
import Swiper from 'swiper';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { RouterModule } from '@angular/router';
import { PageContainerComponent } from "../_shared/components/page-container/page-container.component";
import { ContentComponent } from "../components-list/content/content.component";

@Component({
  selector: 'app-local-content',
  templateUrl: './local-content.component.html',
  styleUrls: ['./local-content.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent, ContentComponent]
})
export class LocalContentComponent {
  en = $localize`:@@en:en`;

  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About the Authority', ar: 'عن الهيئة' },
    },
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
      console.log('ngAfterViewInit');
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
