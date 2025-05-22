import { trigger, state, style, transition, animate } from "@angular/animations";
import { CommonModule, isPlatformBrowser } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, OnInit, Inject, PLATFORM_ID, Renderer2 } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { Meta, Title as TitleService } from '@angular/platform-browser';
import { RouterModule, ActivatedRoute } from "@angular/router";
import { Router } from "@angular/router";
import { ILocalizedItem } from "../../../../../_shared/_models/ILocalizedItem.interface";
import { Service } from "../../../../../_shared/_models/service";
import { IPreviousRoutes, ILink } from "../../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaBreadcrumbComponent } from "../../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component";
import { DgaButtonComponent } from "../../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaLoaderComponent } from "../../../../../_shared/dga-components/dga-loader/dga-loader.component";
import { DgaSuggestionsComponent } from "../../../../../_shared/dga-components/dga-suggestions/dga-suggestions.component";
import { ServiceBoxDetailComponent } from "../../../../../_shared/dga-components/service-box-detail/service-box-detail.component";
import { SkeletonComponent } from "../../../../../_shared/dga-components/skeleton/skeleton.component";
import { EServicesService } from "../../../../../core/services/EServices.service";
import { UrlService } from "../../../../../core/services/url.service";
import { environment } from '../../../../../../environments/environment';
import { finalize } from "rxjs";

@Component({
  selector: 'app-dga-service-detail',
  templateUrl: './dga-service-detail.component.html',
  styleUrls: ['./dga-service-detail.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SkeletonComponent,
    DgaBreadcrumbComponent,
    DgaButtonComponent,
    ServiceBoxDetailComponent,
    DgaSuggestionsComponent,
    DgaLoaderComponent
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
export class DgaServiceDetailComponent implements OnInit {
  en = $localize`:@@en:en`;

  cdn = environment.cdnUrl

  isSmallScreen = false;
  isBrowser?: boolean;
  service: Service = {} as Service;
  title: ILocalizedItem = { en: '', ar: '' };
  showLogo = true;
  serviceData: any[] = [];
  filteredService: any[] = [];

  isBodyOverlapped: boolean = true;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  headerContent = {
    en: '',
    ar: '',
  };

  pageName: ILocalizedItem = { en: '', ar: '' };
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

  form = this.fb.group({
    serviceType: ['desalinated-water-eservice'],
  });
  selectType = '';

  serviceType: { value: string; label: string }[] = [];

  stepsLicense = [
    {
      id: 1,
      descriptionEn: 'Determine the type of license required based on the activity (e.g., groundwater extraction or wastewater treatment).',
      descriptionAr: 'تحديد نوع الترخيص المطلوب بناءً على النشاط (مثل استخراج مياه جوفية أو معالجة مياه الصرف).'
    },
    {
      id: 2,
      descriptionEn: "Verify the requirements by reviewing the responsible authority's conditions.",
      descriptionAr: 'التأكد من الشروط عبر مراجعة متطلبات الهيئة المسؤولة.'
    },
    {
      id: 3,
      descriptionEn: 'Prepare the documents, such as applicant data, project details, and environmental studies (if applicable).',
      descriptionAr: 'تجهيز الوثائق مثل بيانات مقدم الطلب، تفاصيل المشروع، والدراسات البيئية (إن وجدت).'
    },
    {
      id: 4,
      descriptionEn: 'Submit the application through the official website or designated offices.',
      descriptionAr: 'تقديم الطلب عبر الموقع الإلكتروني أو المكاتب الرسمية.'
    },
    {
      id: 5,
      descriptionEn: 'Pay the fees, if applicable.',
      descriptionAr: 'دفع الرسوم إن وُجدت.'
    },
    {
      id: 6,
      descriptionEn: 'Follow up on the application with the relevant authority to ensure all requirements are met.',
      descriptionAr: 'متابعة الطلب مع الجهة المختصة للتأكد من اكتمال المتطلبات.'
    },
    {
      id: 7,
      descriptionEn: 'Receive the license and comply with the specified conditions.',
      descriptionAr: 'استلام الترخيص والالتزام بالشروط المحددة.'
    }
  ]

  steepNotLicense = [
    {
      en: 'Access the official website of the Saudi Water Authority',
      ar: 'الدخول إلى الموقع الرسمي للهيئة السعودية للمياه',
    },
    {
      en: 'Select the "Escalate Complaint" service',
      ar: 'اختيار خدمة "طلب تصعيد الشكوى"',
    },
    {
      en: 'Enter the details of the original complaint and reason for escalation',
      ar: 'إدخال تفاصيل الشكوى الأصلية وسبب التصعيد',
    },
    {
      en: 'Enter the complaint number that is not closed for more than 30 days',
      ar: 'إدخال رقم الشكوى غير المغلقة لأكثر من 30 يوماً',
    },
    {
      en: 'Attach any supporting documents if needed',
      ar: 'إرفاق المستندات الداعمة إذا لزم الأمر',
    },
    {
      en: "Must acknowledge the accuracy of the provided information.",
      ar: "يجب الإقرار على صحة البيانات."
    },
    { en: 'Submit the escalation request', ar: 'إرسال طلب التصعيد' },
    {
      en: 'Follow up on the escalation request through the provided channels',
      ar: 'متابعة طلب التصعيد عبر القنوات المتاحة',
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
    private renderer: Renderer2,
    private fb: FormBuilder
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }

  }


  ngOnInit() {
    // if (this.isBrowser) {
    this.updatePreviousRoutes();
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.loadInitialData(slug);
      this.loadInitialDataLicense();




    });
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

  ngAfterContentInit() { }

  ngOnDestroy() {

  }

  checker: any = null

  checkRoute() {
    console.log("checker", this.checker);
    if (this.checker === undefined) {
      this.router.navigateByUrl('/404', { skipLocationChange: false });
      return
    }
    this.showLogo = false;


  }

  filterdService: any
  loadAllServices(): void {
    this.eService.loadAllServices().subscribe({
      next: (data: any) => {
        this.filterdService = data;
        this.checker = this.filterdService.find((item: any) => item.slug == this.service.slug);

      },
      error: (err) => {
        console.error("Error loading services:", err);
      },
      complete: () => {
        this.checkRoute();


        // The finalize operator ensures checkRoute is called even in case of error
      }
    });
  }



  loadInitialData(slug: string | null) {
    if (slug && slug !== null) {
      this.eService.getEserviceBySlug(slug).subscribe((data: any) => {

        this.updateServiceData(data);
        this.loadAllServices();

      },
        (error: any) => {
          this.router.navigate(['/404']);
        });
    } else {
      this.eService.getEservice().subscribe((data: any) => {
        this.updateServiceData(data[0]);
        this.loadAllServices();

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

  updateServiceData(data: any) {
    this.service = data;
    if (this.service.steps != null || this.service.steps != undefined) {

      this.stepsLicense = this.service.steps;


    }
    else {
      this.stepsLicense = this.stepsLicense;
    }
    this.service.serviceLink = this.transformServiceLink(
      this.service.serviceLink
    );
    this.title = {
      en: `${this.service.serviceTitle}`,
      ar: `${this.service.serviceTitleAr}`,
    };

    this.pageName = {
      en: `${this.service.serviceTitle}`,
      ar: `${this.service.serviceTitleAr}`,
    };
    this.setMetaTags();

  }

  onCategoryChange(event: any) {
    if (this.selectType !== this.form?.value?.serviceType) {
      this.selectType = this.form?.value?.serviceType || '';
      const selectedSlug = this.form?.value?.serviceType || '';
      if (selectedSlug == '') {
        this.showLogo = false;
        return;
      }
      if (this.router.url.includes('services/desalinated-water-eservice')) {
        this.updateServiceDataWithoutRouting(selectedSlug);
      } else {
        this.router.navigate(['/services/', selectedSlug]);
      }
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

    this.serviceType = this.filteredService.map((catgory) => ({
      value: catgory.slug,
      label: this.en === 'en' ? catgory.serviceTitle : catgory.serviceTitleAr,
    }));
  }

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
        ? this.service.serviceTitle
        : this.service.serviceTitleAr;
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

  tabsLicense = [
    { titleAr: 'الخطوات', titleEn: 'Steps', isActive: true, value: 'steps' },
    // { titleAr: 'الأهلية', titleEn: 'Eligibility', isActive: false, value: "eligibility" },
    {
      titleAr: 'المعلومات المطلوبة',
      titleEn: 'Required Information',
      isActive: false,
      value: 'required-information',
    },
  ];

  tabsNotLicense = [
    { titleAr: 'الخطوات', titleEn: 'Steps', isActive: true, value: 'steps' },
    {
      titleAr: 'سياسة التعامل مع الشكوى',
      titleEn: 'Complaint handling policy',
      isActive: false,
      value: 'policy',
    },
    {
      titleAr: 'المتطلبات والضوابط',
      titleEn: 'Required Information',
      isActive: false,
      value: 'required-information',
    },
  ];

  tabsNotLicenseId22 = [
    { titleAr: 'الخطوات', titleEn: 'Steps', isActive: true, value: 'steps' },
  ];

  // Method to handle tab change
  currentTab = 0;
  // Method to handle tab change
  changeTab(index: number, tabs: any) {
    tabs.forEach((tab: any, i: number) => {
      tab.isActive = i === index; // Set active tab
      this.currentTab = index;
    });
  }
}
