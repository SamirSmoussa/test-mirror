import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, Inject, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaBreadcrumbComponent } from "../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaLoaderComponent } from "../../../../_shared/dga-components/dga-loader/dga-loader.component";
import { DgaSuggestionsComponent } from "../../../../_shared/dga-components/dga-suggestions/dga-suggestions.component";
import { ServiceBoxDetailComponent } from "../../../../_shared/dga-components/service-box-detail/service-box-detail.component";
import { SkeletonComponent } from "../../../../_shared/dga-components/skeleton/skeleton.component";
import { EServicesService } from "../../../../core/services/EServices.service";

@Component({
  selector: 'app-dga-coop-training',
  standalone: true,
  imports: [CommonModule, DgaLoaderComponent, RouterModule, SkeletonComponent, DgaBreadcrumbComponent, DgaButtonComponent, ServiceBoxDetailComponent, DgaSuggestionsComponent],
  templateUrl: './dga-coop-training.component.html',
  styleUrl: './dga-coop-training.component.scss'
})
export class DgaCoopTrainingComponent {

  language: string = $localize`:@@en:en`;
  isBrowser: boolean;
  showLogo: boolean = true;
  serviceData: any



  // Start Meta Data
  description: ILocalizedItem = {
  //   en: 'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.',
  //   ar: 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه.'
  en: 'This service allows Visitors of the career fair to apply for opportunities and training programs at the Saudi Water Authority.',
  ar: 'تتيح هذه الخدمة لزوار المعرض التقديم على الفرص الوظيفية والبرامج التدريبيه لدى الهيئة السعودية للمياه'  
  };

  keywords: ILocalizedItem = {
    en: 'Co-op training, water sector internship, practical skills development, student training program, professional mentorship, industry experience',
    ar: 'التدريب التعاوني، التدريب الداخلي في قطاع المياه، تطوير المهارات العملية، برنامج تدريب الطلاب، الإرشاد المهني، الخبرة في الصناعة'
  };

  // End Meta Data


  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    // en: 'Cooperative Training Request',
    // ar: 'طلب تدريب تعاوني'
    en:'King Fahd University of Petroleum and Minerals Career Fair',
    ar: 'معرض التوظيف جامعة الملك فهد للبترول والمعادن'
  };


  required = [
    {
      // en: 'Must be a Saudi national (male/female)',
      // ar: 'أن يكون المتقدم سعودي/ سعودية الجنسية'
      en:'The applicant must be a Saudi National',
      ar:'ان يكون المتقدم سعودي الجنسية'
    },
    {
      // en: 'Must have a minimum GPA of 3.75 out of 5 or 2.75 out of 4 in Bachelor\'s degree, with priority given to candidates with higher GPAs',
      // ar: 'أن لا يقل المعدل عن 3.75 من 5 أو 2.75 من 4 في درجة البكالوريوس وتمنح الأولوية للمرشحين ذوي المعدلات العالية'
      en:'The applicant must be at least 18 years old',
      ar:'ان لا يقل عمر المتقدم عن ١٨ سنة'
    },
    {
      // en: 'Must complete the entire training period',
      // ar: 'يجب على المتقدم إتمام فترة التدريب كاملة'
      en:'Attach your CV in PDF format',
      ar:' ارفاق السيرة الذاتيه بصيغه PDF'
    },
    {
      // en: 'University must require practical training as a graduation requirement',
      // ar: 'اشتراط الجامعة التدريب العملي كمتطلب للتخرج'
      en:'Data accuracy is a condition for accepting the application',
      ar:'صحة البيانات شرط لقبول الطلب'
    }
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private eService: EServicesService,


  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  ngOnInit(): void {
    this.loadInitialData()
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  loadInitialData() {
    console.log('loadInitialData')
    this.eService.getEservice().subscribe((data: any) => {
      this.serviceData = data.filter((service: any) => service.id === '19')[0];
      this.serviceData.durationAr = '20 يوم'
      this.serviceData.duration = '20 days'
      // this.serviceData.serviceDescriptionAr = 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه.'
      // this.serviceData.serviceDescription = 'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.'
      this.serviceData.serviceDescription= 'This service allows Visitors of the career fair to apply for opportunities and training programs at the Saudi Water Authority.'
      this.serviceData.serviceDescriptionAr= 'تتيح هذه الخدمة لزوار المعرض التقديم على الفرص الوظيفية والبرامج التدريبيه لدى الهيئة السعودية للمياه'            
      this.serviceData.contactEmail = 'coop@swa.gov.sa'
      console.log(this.serviceData);
      this.showLogo = false
    });
  }


  tabs = [
    { titleAr: 'المتطلبات والضوابط', titleEn: 'Required Information', isActive: true, value: "required-information" },
  ];


  // Method to handle tab change
  currentTab = 0;
  // Method to handle tab change
  changeTab(index: number) {
    this.tabs.forEach((tab, i) => {
      tab.isActive = i === index; // Set active tab
      this.currentTab = index;
    });
  }

}
