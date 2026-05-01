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
  OnInit,
  Inject,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { environment } from '../../../../../environments/environment';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaCardServiceComponent } from '../../../../_shared/dga-components/dga-card-service/dga-card-service.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../../../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { SkeletonCardComponent } from '../../../../_shared/dga-components/skeleton-card/skeleton-card.component';
import { EServicesService } from '../../../../core/services/EServices.service';
import { UrlService } from '../../../../core/services/url.service';
import { DgaCardAiServiceComponent } from '../../../../_shared/dga-components/dga-card-ai-service/dga-card-ai-service.component';

@Component({
  selector: 'app-dga-services',
  templateUrl: './dga-services.component.html',
  styleUrls: ['./dga-services.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    DgaToggleButtonGroupComponent,
    SearchInputComponent,
    FormsModule,
    ReactiveFormsModule,
    SkeletonCardComponent,
    DgaCardServiceComponent,
    DgaCardAiServiceComponent,
    DgaLoaderComponent,
  ],
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class DgaServicesComponent implements OnInit {
  en = $localize`:@@en:en`;
  serviceData: any[] = [];
  filterdService: any[] = [];
  selctedType = 'All';
  searchQuery: string = '';
  isSmallScreen = false;
  isBrowser?: boolean;
  showLogo = true;
  isProduction: boolean = environment.production;
  isStaging: boolean = environment.staging;
  isBodyOverlapped: boolean = true;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];
  language: string = $localize`:@@en:en`;
  pageName: ILocalizedItem = {
    en: 'Electronic Services',
    ar: 'الخدمات الإلكترونية',
  };
  // buttonContent: ILocalizedItem = {
  //   en: 'Click here to access the e-services',
  //   ar: 'انقر هنا للوصول الى الخدمات الألكترونية',
  // };

  environment = environment;

  menuTab = [
    {
      value: 'All',
      label: this.en === 'en' ? 'All' : 'الكل',
    },
    {
      value: 'Individual',
      label: this.en === 'en' ? 'Individual' : 'الأفراد',
    },
    {
      value: 'Business',
      label: this.en === 'en' ? 'Business' : 'الأعمال',
    },
    // {
    //   value: 'License',
    //   label: this.en === 'en' ? 'Licenses' : 'التراخيص',
    // },
  ];

  form = this.fb.group({
    search: [''],
  });

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private eService: EServicesService,
    private router: Router,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,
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
    }

    this.setMetaTags();
  }

  loadInitialData() {
    this.eService.getEservice().subscribe((data: any) => {
      // console.log('data', data);
      this.serviceData = data.filter(
        (item: { category: string; id: string }) =>
          item.category == 'License' ||
          ['18', '21', '22', '23', '24'].includes(item.id)
        //18 --> Escalating Complaints Request
        //21 --> Water Bill Calculator
        //22 --> Complaints Inquiry
        //23 --> submit Reports
        //24 --> Reports Inquiry
      );

      // this.filterServiceData('All');

      this.filterdService = this.serviceData;
      this.filterdService.forEach((service: any) => {
        service.icon = '../../assets/images/dga-icons/droplet.svg';

        if (service.id == '21') {
          service.icon = '../../assets/images/dga-icons/calc.svg';
        }

        if (service.id == '4' || service.id == '7') {
          service.icon = '../../assets/images/dga-icons/truck.svg';
        }
        if (service.id == '5') {
          service.icon = '../../assets/images/dga-icons/database-02.svg';
        }

        if (service.id == '6' || service.id == '8' || service.id == '9') {
          service.icon = '../../assets/images/dga-icons/water-energy.svg';
        }
      });
      // add new service
      // استعلام عن رخصة مياه لا شبكية
      this.filterdService.push(
        {
          id: '101',
          serviceTitle: 'Inquiry about a non-network water license',
          serviceTitleAr: 'الاستعلام عن رخص المياه اللاشبكية (صهريج)',
          serviceDescription:
            "This service allows individuals and establishments to easily inquire and verify non-network water licenses (tankers) by searching with the vehicle's serial number or request/license number, displaying the license status.",
          serviceDescriptionAr:
            'تتيح هذه الخدمة للأفراد والمنشآت الاستعلام والتحقق من رخص المياه اللاشبكية (صهريج) بسهولة، عبر البحث الرقم التسلسلي للمركبة أو رقم الطلب/الرخصة، مع عرض حالة الترخيص.',
          beneficiariesAr: ['الأفراد'],
          beneficiaries: ['Individual'],
          icon: '../../assets/images/dga-icons/droplet.svg',
          serviceGuideAr: 'https://swa-cdn.swa.gov.sa/ServiceGuides/ar/Inquiry_Service_for_Non-Network_Water_License_%28Tanker%29_AR.pdf',
          serviceGuideEn: 'https://swa-cdn.swa.gov.sa/ServiceGuides/en/Inquiry_Service_for_Non-Network_Water_License_(Tanker)_EN.pdf',
          slug: 'inquery-service/non-networked-water-license',
        }
        //   // hide coop
      );
      this.filterdService.push(
        {
          id: '99',
          serviceTitle: 'Payment Service',
          serviceTitleAr: 'خدمة الدفع الإلكتروني',
          serviceDescription:
            'This service allows individuals and establishments to make payments for water-related services.',
          serviceDescriptionAr:
            'تتيح هذه الخدمة للأفراد والمنشآت إجراء مدفوعات خدمات المياه.',
          beneficiariesAr: ['الأفراد', 'المنشآت'],
          beneficiaries: ['Individual', 'Establishments'],
          icon: '../../assets/images/dga-icons/calc.svg',
          slug: 'request-service/payment-service',
        },
      );
      // حاسية استهلاك المياه
      this.filterdService.push(
        {
          id: '100',
          serviceTitle: 'Water Consumption Estimation Calculator',
          serviceTitleAr: ' حاسبة تقدير استهلاك المياه',
          serviceDescription:
            'helps you estimate your monthly water consumption based on the number of residents and daily water usage, contributing to improved water-use efficiency.',
          serviceDescriptionAr:
            'حاسبة تقدير استهلاك المياه تساعدك في تقدير استهلاكك الشهري بشكل تقريبي بناءً على عدد الأفراد واستخداماتك اليومية، لتتمكن من تقدير استهلاكك ورفع الكفاءة في استخدام المياه.',
          beneficiariesAr: ['الأفراد'],
          beneficiaries: ['Individual'],
          icon: '../../assets/images/dga-icons/calc.svg',
          serviceGuideAr: 'https://swa-cdn.swa.gov.sa/ServiceGuides/ar/Water_Consumption_Estimation_Calculator_Service_AR.pdf',
          serviceGuideEn: 'https://swa-cdn.swa.gov.sa/ServiceGuides/en/Water_Consumption_Estimation_Calculator_Service_EN.pdf',
          slug: 'service-calculator/water-consumption-calculator',
        }
        //   // hide coop
      );
      this.filterdService.push(
        {
          id: '26',
          serviceTitle: 'Saudi Water Quality Index',
          serviceTitleAr: 'مؤشر جودة المياه السعودي',
          serviceDescription:
            'An advanced tool for assessing and monitoring water quality using scientific methods. It provides insights into safety, risks, and environmental health for informed decision-making.',
          serviceDescriptionAr:
            'أداة متقدمة لتقييم جودة المياه باستخدام منهجيات علمية، حيث توفر رؤى​ حول السلامة، والمخاطر، والصحة البيئية؛​لدعم اتخاذ القرارات المستنيرة.',
          beneficiariesAr: ['الأفراد'],
          beneficiaries: ['Individual'],
          icon: '../../assets/images/dga-icons/calc.svg',
          slug: 'request-saudi-water-quality-index',
        }
        // hide coop
      );
      if (environment.staging) {
        // Active only in staging
        this.filterdService.push(
          {
            id: '255',
            serviceTitle: 'Document Status Inquiry',
            serviceTitleAr: 'الاستعلام عن المعاملات',
            serviceDescription:
              'The Document Status Inquiry Service ensures transparent, efficient tracking of transaction statuses, enhancing operational effectiveness.',
            serviceDescriptionAr:
              'تتيح خدمة الاستعلام عن المعاملات بقطاع المياه الأفراد والمؤسسات من متابعة حالة معاملاتهم بوضوح وسهولة، مما يعزز سرعة الاستجابة والكفاءة.',
            beneficiariesAr: ['الأفراد', 'القطاع الخاص، والقطاع​ العام'],
            beneficiaries: ['Individual', 'Public sector and private sector'],
            icon: '../../assets/images/dga-icons/droplet.svg',
            slug: 'request-transaction-inquiry',
          },
          {
            id: '300',
            serviceTitle: 'AI-Powered Water Incident Reporting (Nahla)',
            serviceTitleAr: 'تقديم بلاغات المياه بالذكاء الاصطناعي (نهلة)',
            serviceDescription:
              'An advanced tool for assessing and monitoring water quality using scientific methods. It provides insights into safety, risks, and environmental health for informed decision-making.',
            serviceDescriptionAr:
              'خدمة ذكية تتيح للمستخدمين الإبلاغ عن تسريبات أو أعطال المياه بسهولة، من خلال تصوير موقع الحادث، وتحليل الصورة باستخدام الذكاء الاصطناعي للتأكد من صحة البلاغ قبل إرساله.',
            beneficiariesAr: ['الأفراد'],
            beneficiaries: ['Individual'],
            icon: '../../assets/images/ai-card-icon.svg',
            slug: 'services/request-service/submit-citizens-violation-report-ai',
            isAi: true,
          }

          // show it
        );
      }
      // this.filterdService.push(
      //   // hide it
      //   {
      //     id: '270',
      //     serviceTitle: 'Co-op Training Program',
      //     serviceTitleAr: 'برنامج التدريب التعاوني',
      //     serviceDescription: 'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.',
      //     serviceDescriptionAr: 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه.',
      //     // serviceTitle: 'King Fahd University of Petroleum and Minerals Career Fair',
      //     // serviceTitleAr: 'معرض التوظيف جامعة الملك فهد للبترول والمعادن',
      //     // serviceDescription: 'This service allows Visitors of the career fair to apply for opportunities and training programs at the Saudi Water Authority.',
      //     // serviceDescriptionAr: 'تتيح هذه الخدمة لزوار المعرض التقديم على الفرص الوظيفية والبرامج التدريبيه لدى الهيئة السعودية للمياه',
      //     beneficiariesAr: ['الأفراد'],
      //     beneficiaries: ['Individual'],
      //     icon: '../../assets/images/dga-icons/droplet.svg',
      //     slug: 'request-coop-training-program',
      //   }
      // )
      this.filterdService.push(
        // hide it

        // {
        //   id: '270',
        //   serviceTitle: 'Co-op Training Program',
        //   serviceTitleAr: 'برنامج التدريب التعاوني',
        //   serviceDescription:
        //     'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.',
        //   serviceDescriptionAr:
        //     'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه.',
        //   // serviceTitle:
        //   //   'King Fahd University of Petroleum and Minerals Career Fair',
        //   // serviceTitleAr: 'معرض التوظيف جامعة الملك فهد للبترول والمعادن',
        //   // serviceDescription:
        //   //   'This service allows Visitors of the career fair to apply for opportunities and training programs at the Saudi Water Authority.',
        //   // serviceDescriptionAr:
        //   //   'تتيح هذه الخدمة لزوار المعرض التقديم على الفرص الوظيفية والبرامج التدريبيه لدى الهيئة السعودية للمياه',
        //   beneficiariesAr: ['الأفراد'],
        //   beneficiaries: ['Individual'],
        //   icon: '../../assets/images/dga-icons/droplet.svg',
        //   slug: 'request-coop-training-program',
        // }
      );

      this.filterdService.sort((a, b) => {
        // Check if service has beneficiaries array
        const hasIndividualA =
          a.beneficiaries && a.beneficiaries.includes('Individual');
        const hasIndividualB =
          b.beneficiaries && b.beneficiaries.includes('Individual');

        // Check if service is AI
        const isAiA = a.isAi === true;
        const isAiB = b.isAi === true;

        // Primary sort: AI services first
        if (isAiA && !isAiB) {
          return -1; // a comes before b
        } else if (!isAiA && isAiB) {
          return 1; // b comes before a
        }

        // Secondary sort: Individual services first (within same AI category)
        if (hasIndividualA && !hasIndividualB) {
          return -1; // a comes before b
        } else if (!hasIndividualA && hasIndividualB) {
          return 1; // b comes before a
        }

        // If both conditions are equal, maintain original order
        return 0;
      });
      // console.log(this.filterdService);
      this.showLogo = false;
      // this.makeRealHttpCall(); // Make the fake HTTP call
    });
  }

  filterServiceData(type: string) {
    this.selctedType = type;
    this.filterdService = this.serviceData.filter((service: any) => {
      if (type === 'All') return true;
      if (type == 'License' && service.id != '25') {
        return service.category == type;
      }
      return (
        service.beneficiaries.includes(type) ||
        service.beneficiariesAr.includes(type)
      );
    });
    // console.log(this.filterdService);

    // Sort the filtered results
  }

  navigateToServiceDetails(slug: string) {
    this.router.navigate(['/services/' + slug]);
  }

  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value?.toLowerCase()?.trim() || '';

    // Reset the filtered service list if the search query is empty
    if (!this.searchQuery) {
      this.filterdService = this.serviceData || [];
      return;
    }

    this.filterdService = (this.serviceData || []).filter((service: any) => {
      if (!service) return false;

      try {
        // Apply type-based filtering
        const typeMatch = this.isTypeMatch(service);

        // Apply search-based filtering
        const searchMatch = this.isSearchMatch(service);

        return typeMatch && searchMatch;
      } catch (error) {
        console.error('Error filtering service:', error, service);
        return false;
      }
    });
  }

  private isTypeMatch(service: any): boolean {
    if (this.selctedType === 'All') return true;

    const selectedType = this.selctedType?.toLowerCase() || '';

    // Safe check for beneficiaries arrays
    const checkBeneficiaries = (arr: any[], isArabic = false) => {
      if (!Array.isArray(arr)) return false;

      return arr.some((item) => {
        if (!item) return false;
        return isArabic
          ? item.includes(this.selctedType)
          : item.toLowerCase() === selectedType;
      });
    };

    return (
      checkBeneficiaries(service.beneficiaries) ||
      checkBeneficiaries(service.beneficiariesAr, true)
    );
  }

  private isSearchMatch(service: any): boolean {
    // Safe string check
    const checkString = (str: any, isArabic = false) => {
      if (!str || typeof str !== 'string') return false;
      return isArabic
        ? str.includes(this.searchQuery)
        : str.toLowerCase().includes(this.searchQuery);
    };

    // Safe array check
    const checkArray = (arr: any[], isArabic = false) => {
      if (!Array.isArray(arr)) return false;
      return arr.some((item) => checkString(item, isArabic));
    };

    return (
      checkString(service.serviceType) ||
      checkString(service.serviceTitle) ||
      checkArray(service.beneficiaries) ||
      checkString(service.serviceTypeAr, true) ||
      checkString(service.serviceTitleAr, true) ||
      checkArray(service.beneficiariesAr, true)
    );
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
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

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
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }
}
