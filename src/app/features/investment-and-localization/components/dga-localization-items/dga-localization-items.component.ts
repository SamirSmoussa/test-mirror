import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Inject, PLATFORM_ID, ElementRef, ViewChild } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { register } from 'swiper/element/bundle';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { Localizationitem, LocalizationItemService } from '../../../../core/services/localizationItem.service';
import { UrlService } from '../../../../core/services/url.service';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

// Register Swiper custom elements
register();

@Component({
  selector: 'app-dga-localization-items',
  standalone: true,
  templateUrl: './dga-localization-items.component.html',
  styleUrl: './dga-localization-items.component.scss',
  imports: [CommonModule, RouterModule, ContentComponent, DgaPageContainerComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})


export class DgalocalizationItemsComponent {
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  en = $localize`:@@en:en`;

  fullUrlWithoutPath = '';
  lang: any;

  itemId: string | null = null;

  model: Localizationitem | undefined;


  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Investment opportunities', ar: 'الفرص الإستثمارية' }, link: { path: '/investment-chances' }
    },
    {
      title: { en: 'Localization', ar: ' مجال التوطين' }, link: { path: '/localization-field' }
    },
  ];


  pageName: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef,
    private metaService: Meta,
    private titleService: Title,
    private route: ActivatedRoute,
    private localizationService: LocalizationItemService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';
  }

  ngOnInit() {

    this.route.paramMap.subscribe((params) => {
      this.itemId = params.get('id');
      if (this.itemId) {
        const id = parseInt(this.itemId, 10);
        this.localizationService.getLocalizationitemById(id).subscribe({
          next: (item) => {
            if (item) {
              this.model = item;
              this.pageName = item?.title;
              this.setMetaTags();

            }
            else {
              this.router.navigate(['/404']);
            }

          },
          error: () => {
            this.router.navigate(['/404']);
          },
        });
      }
    });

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
    const title = (this.en === 'en' ? 'Saudi Water Authority | Investment opportunities' : 'الهيئة السعودية للمياه |  نبذة عن الفرص الإستثمارية');
    const description = (this.en === 'en' ? 'Investment opportunities Page | Saudi Water Authority' : 'الصفحة الفرص الإستثمارية | الهيئة السعودية للمياه');
    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);
    this.metaService.updateTag({ rel: 'canonical', href: this.urlService.fullUrl });

    this.metaService.updateTag({ name: 'keywords', content: (this.en === 'en' ? 'Saudi Water Authority, SWA, Investment opportunities' : 'الهيئة السعودية للمياه, SWA, الفرص الإستثمارية ') });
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
