import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { EServicesService } from '../core/services/EServices.service';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../src/services/url.service';
import { of, delay } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../src/environments/environment';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { ILink, IPreviousRoutes } from '../../../src/app/_shared/components/page-container/IPreviousRoutes.interface';

import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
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
export class ServicesComponent implements OnInit {
  en = $localize`:@@en:en`;
  serviceData: any[] = [];
  filterdService: any[] = [];
  selctedType = 'All';
  searchQuery: string = '';
  isSmallScreen = false;
  isBrowser?: boolean;
  showLogo = true;

  isBodyOverlapped: boolean = true;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];
  language: string = $localize`:@@en:en`;
  pageName: ILocalizedItem = { en: 'Electronic Services', ar: 'الخدمات الإلكترونية' };

  environment = environment;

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
    private router: Router,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private http: HttpClient, // Inject HttpClient
    private renderer: Renderer2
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
    this.loadInitialData();

    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      setTimeout(() => {
        this.showLogo = false;
      }, 2000); // 2000ms = 2 seconds
    }

    this.setMetaTags();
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
    this.eService.getEservice().subscribe((data: any) => {
      this.serviceData = data.filter((item: { slug: string; }) => item.slug !== 'escalating-complaints-eservice');
      this.filterServiceData('All');
      // this.makeRealHttpCall(); // Make the fake HTTP call
    });
  }

  filterServiceData(type: string) {
    this.selctedType = type;
    this.filterdService = this.serviceData.filter((service: any) => {
      // First, exclude any service that has a category
      if (service.category) return false;

      // Then apply the type-based filtering
      return (
        type === 'All' ||
        service.beneficiaries.includes(type) ||
        service.beneficiariesAr.includes(type)
      );
    });

    // Sort the filtered results
    this.filterdService.sort((a: any, b: any) => {
      if (a.imgSrc.includes('swa-logo-plain.svg')) return -1;
      if (b.imgSrc.includes('swa-logo-plain.svg')) return 1;
      return 0;
    });
  }

  navigateToServiceDetails(slug: string) {
    this.router.navigate(['/services/' + slug]);
  }

  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value.toLowerCase();

    this.filterdService = this.serviceData.filter((service: any) => {
      // Exclude services with a category
      if (service.category) return false;

      // Apply type-based filtering
      const typeMatch =
        this.selctedType === 'All' ||
        service.beneficiaries.includes(this.selctedType) ||
        service.beneficiariesAr.includes(this.selctedType);

      // If there's no search query, only apply type filtering
      if (!this.searchQuery) return typeMatch;

      // If there's a search query, apply both type and search filtering
      const searchMatch =
        service.serviceType.toLowerCase().includes(this.searchQuery) ||
        service.serviceTitle.toLowerCase().includes(this.searchQuery) ||
        service.beneficiaries.some((beneficiary: string) =>
          beneficiary.toLowerCase().includes(this.searchQuery)
        ) ||
        service.serviceTypeAr.includes(this.searchQuery) ||
        service.serviceTitleAr.includes(this.searchQuery) ||
        service.beneficiariesAr.some((beneficiaryAr: string) =>
          beneficiaryAr.includes(this.searchQuery)
        );

      return typeMatch && searchMatch;
    });

    // Sort the filtered results to prioritize 'swa-logo-plain.svg'
    this.filterdService.sort((a: any, b: any) => {
      if (a.imgSrc.includes('swa-logo-plain.svg')) return -1;
      if (b.imgSrc.includes('swa-logo-plain.svg')) return 1;
      return 0;
    });
  }

  onSearchOld(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value.toLowerCase();

    if (this.searchQuery) {
      this.filterdService = this.serviceData.filter(
        (service: any) =>
          service.serviceType.toLowerCase().includes(this.searchQuery) ||
          service.serviceTitle.toLowerCase().includes(this.searchQuery) ||
          service.beneficiaries.some((beneficiary: string) =>
            beneficiary.toLowerCase().includes(this.searchQuery)
          ) ||
          service.serviceDescription.toLowerCase().includes(this.searchQuery) ||
          service.serviceTypeAr.includes(this.searchQuery) ||
          service.serviceTitleAr.includes(this.searchQuery) ||
          service.serviceDescriptionAr.includes(this.searchQuery) ||
          service.beneficiariesAr.some((beneficiaryAr: string) =>
            beneficiaryAr.includes(this.searchQuery)
          ) ||
          service.requirements.some(
            (requirement: any) =>
              requirement.requirement
                .toLowerCase()
                .includes(this.searchQuery) ||
              requirement.requirementAr.includes(this.searchQuery)
          )
      );
    } else {
      this.filterdService = this.serviceData;
    }
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Services'
        : 'الهيئة السعودية للمياه | بوابة الخدمات';
    const description =
      this.en === 'en' ? 'Electronic Services' : 'الخدمات الإلكترونية';
    // const imageUrl = 'assets/images/swa logo.png';
    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Set basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Services'
          : 'الهيئة السعودية للمياه, SWA, بوابة الخدمات',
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
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });
  }
}
