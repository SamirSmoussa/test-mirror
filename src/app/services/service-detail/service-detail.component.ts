import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import { Meta, Title as TitleService } from '@angular/platform-browser';
import {
  ActivatedRoute,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  Router,
  RouterModule,
} from '@angular/router';
import { EServicesService } from '../../../../src/app/_shared/EServices.service';
import { Service } from '../../../../src/app/_shared/_models/service';
import { UrlService } from '../../../../src/services/url.service';
import {
  ILink,
  IPreviousRoutes,
} from '../../../../src/app/_shared/components/page-container/IPreviousRoutes.interface';

@Component({
  selector: 'app-service-detail',
  templateUrl: './service-detail.component.html',
  styleUrls: ['./service-detail.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule],
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class ServiceDetailComponent implements OnInit {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;
  service: Service = {} as Service;
  title: string = '';
  showLogo = true;
  serviceData: any[] = [];
  filteredService: any[] = [];

  isBodyOverlapped: boolean = true;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    // { title: { en: 'Contact Us', ar: ' تواصل معنا' } },
    // doesn't show if services/visit-eservice only
    // {
    //   title: { en: 'Services', ar: ' الخدمات الإلكترونية' },
    //   link: { path: '/services' },
    // },
  ];
  language: string = $localize`:@@en:en`;

  menuTab = [
    {
      title: 'All',
      titleAr: 'الكل',
      imagePath: '../../../assets/images/list_all.png',
      alt: 'All',
    },
    {
      title: 'Business',
      titleAr: 'المنشآت',
      imagePath: '../../../assets/images/building-bank.svg',
      alt: 'Business',
    },
    {
      title: 'Individuals',
      titleAr: 'الأفراد',
      imagePath: '../../../assets/images/user.svg',
      alt: 'Indivdalules',
    },
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private eService: EServicesService,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private metaService: Meta,
    private titleService: TitleService,
    private urlService: UrlService,
    private renderer: Renderer2
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.updatePreviousRoutes();

      this.route.paramMap.subscribe((params) => {
        const slug = params.get('slug');
        this.loadInitialData(slug);
      });
      this.loadInitialDataLicense();
      setTimeout(() => {
        this.showLogo = false;
      }, 2000);
    }
  }

  private updatePreviousRoutes() {
    const currentUrl = this.router.url;
    if (!currentUrl.includes('services/visit-eservice')) {
      this.previousRoutes.push({
        title: { en: 'Services', ar: ' الخدمات الإلكترونية' },
        link: { path: '/services' },
      });
    }
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width < 768;
  }

  ngAfterContentInit() {
    if (this.isBrowser) {
      this.renderer.addClass(document.body, 'service-detail-active');
    }
  }

  ngOnDestroy() {
    if (this.isBrowser) {
      this.renderer.removeClass(document.body, 'service-detail-active');
    }
  }
  loadInitialDataOld(slug: string | null) {
    if (slug && slug !== 'null') {
      this.eService.getEserviceBySlug(slug).subscribe((data: any) => {
        this.updateServiceData(data);
      });
    } else {
      this.eService.getEservice().subscribe((data: any) => {
        this.updateServiceData(data[0]);
      });
    }
  }

  loadInitialData(slug: string | null) {
    if (slug && slug !== 'null') {
      this.eService.getEserviceBySlug(slug).subscribe({
        next: (data: any) => {
          if (data) {
            this.updateServiceData(data);
          } else {
            // Redirect to 404 if no data found
            this.router.navigate(['/404']);
          }
        },
        error: (error) => {
          // Redirect to 404 on error
          this.router.navigate(['/404']);
        },
      });
    } else {
      this.eService.getEservice().subscribe((data: any) => {
        if (data && data.length > 0) {
          this.updateServiceData(data[0]);
        } else {
          this.router.navigate(['/404']);
        }
      });
    }
  }

  loadInitialDataLicense() {
    this.eService.getEservice().subscribe((data: any) => {
      this.serviceData = data;
      this.filterServiceData();
      // this.makeRealHttpCall(); // Make the fake HTTP call
    });
  }

  // onCategoryChangeOld(event: any) {
  //   const selectedSlug = event.target.value;
  //   this.router.navigate(['/services/', selectedSlug]);
  //   setTimeout(() => {
  //     this.showLogo = false;
  //     this.loadInitialData();
  //   }, 10);
  // }
  updateServiceData(data: any) {
    this.service = data;
    this.service.serviceLink = this.transformServiceLink(
      this.service.serviceLink
    );
    this.title =
      this.en === 'en'
        ? `${this.service.serviceTitle}`
        : `${this.service.serviceTitleAr}`;
    this.setMetaTags();
  }

  onCategoryChange(event: any) {
    const selectedSlug = event.target.value;
    if (this.router.url.includes('services/desalinated-water-eservice')) {
      this.updateServiceDataWithoutRouting(selectedSlug);
    } else {
      this.router.navigate(['/services/', selectedSlug]);
    }
  }

  updateServiceDataWithoutRouting(slug: string) {
    this.showLogo = true;
    this.eService.getEserviceBySlug(slug).subscribe((data: any) => {
      this.updateServiceData(data);
      this.showLogo = false;
    });
  }

  filterServiceData() {
    this.filteredService = this.serviceData.filter(
      (service: any) => service.category
    );
  }

  // onCategoryChangeOld(event: any) {
  //   const selectedSlug = event.target.value;
  //   this.router.navigate(['/services/', selectedSlug]);
  //   setTimeout(() => {
  //     this.showLogo = false;
  //     this.loadInitialData();
  //   }, 10);
  // }

  toAbsoluteUrl(relativePath: string): string {
    try {
      const baseUrl = this.urlService.urlWithoutLang;
      var url = new URL(relativePath, baseUrl).href;
      return url;
    } catch (error) {
      console.error('Failed to construct URL:', error);
      return '';
    }
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? `Saudi Water Authority | ${this.service.serviceTitle}`
        : `الهيئة السعودية للمياه | ${this.service.serviceTitleAr}`;
    const description =
      this.en === 'en'
        ? this.service.serviceDescription
        : this.service.serviceDescriptionAr;
    // const imageUrl = this.service.imgSrc;
    // const imageUrl = this.service.imgSrc ? this.toAbsoluteUrl(this.service.imgSrc)
    // : this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';
    const imageUrl =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png'; //temp

    // Set the page title
    this.titleService.setTitle(title);

    // Set basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, ' + this.service.serviceTitle
          : 'الهيئة السعودية للمياه, SWA,  ' + this.service.serviceTitleAr,
    });
    this.metaService.updateTag({
      name: 'description',
      content: description,
    });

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
    this.metaService.updateTag({ property: 'og:image', content: imageUrl });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({ name: 'twitter:image', content: imageUrl });
  }

  transformServiceLink(link: string): string {
    if (this.isBrowser && link === 'https://e-services.swa.gov.sa/') {
      const currentHost = window.location.host;

      if (currentHost.includes('tst.swa.gov.sa')) {
        return 'https://e-services-tst.swa.gov.sa/';
      } else if (currentHost.includes('swa.atit.sa')) {
        return 'https://e-service-swa.atit.sa/';
      }
    }
    return link;
  }

  getRouterLink(slug: string): string[] {
    const routeMap: { [key: string]: string[] } = {
      'visit-eservice': ['/services/visit-eservice/visit-president/'],
      'water-bill-calculator-details': [
        '/services/water-bill-calculator-details/water-bill-calculator',
      ],
    };

    return routeMap[slug] || ['/', 'services', slug];
  }
}
