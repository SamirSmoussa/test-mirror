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
  RouterLink,
} from '@angular/router';
import { UrlService } from '../../../services/url.service';
import { Service } from '../../_shared/_models/service';
import { EServicesService } from '../../_shared/EServices.service';
import { VideoBannerComponent } from '../../_shared/components/video-banner/video-banner.component';

@Component({
  standalone: true,
  imports: [VideoBannerComponent, CommonModule, RouterLink],
  selector: 'app-service-detail',
  templateUrl: './service-detail.component.html',
  styleUrls: ['./service-detail.component.scss'],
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
  isBrowser: boolean = false;
  service: Service = {} as Service;
  title: string = this.en === 'en' ? '' : '';
  showLogo = true;
  serviceData: any[] = [];
  filterdService: any[] = [];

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
    private activeRoute: ActivatedRoute,
    private metaService: Meta,
    private titleService: TitleService,
    private urlService: UrlService,
    private renderer: Renderer2,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width < 768;
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.loadInitialData();
      this.loadInitialDataLicense();
      setTimeout(() => {
        this.showLogo = false;
      }, 2000); // 2000ms = 2 seconds
    }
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
  loadInitialData() {
    let slug = this.activeRoute.snapshot.paramMap.get('slug');

    if (slug && slug !== 'null') {
      this.eService.getEserviceBySlug(slug).subscribe((data: any) => {
        this.service = data;
        // Replace the service link with the correct one based on the environment
        this.service.serviceLink = this.transformServiceLink(
          this.service.serviceLink
        );

        this.title =
          this.en === 'en'
            ? `${this.service.serviceTitle}`
            : `${this.service.serviceTitleAr}`;
        this.setMetaTags();
      });
    } else {
      this.eService.getEservice().subscribe((data: any) => {
        this.service = data[0];
        // Replace the service link with the correct one based on the environment
        this.service.serviceLink = this.transformServiceLink(
          this.service.serviceLink
        );

        this.title =
          this.en === 'en'
            ? `${this.service.serviceTitle} Service`
            : `خدمة ${this.service.serviceTitleAr}`;
        this.setMetaTags();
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

  filterServiceData() {
    this.filterdService = this.serviceData.filter(
      (service: any) => service.category
    );
  }

  onCategoryChange(event: any) {
    const selectedSlug = event.target.value;
    this.router.navigate(['/services/', selectedSlug]);
    setTimeout(() => {
      this.showLogo = false;
      this.loadInitialData();
    }, 10);
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? this.service.serviceTitle
        : this.service.serviceTitleAr;
    const description =
      this.en === 'en'
        ? this.service.serviceDescription
        : this.service.serviceDescriptionAr;
    const imageUrl = this.service.imgSrc;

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
}
