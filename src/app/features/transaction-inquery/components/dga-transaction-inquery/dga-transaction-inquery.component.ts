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
  selector: 'app-dga-transaction-inquery',
  standalone: true,
  imports: [CommonModule, DgaLoaderComponent, RouterModule, SkeletonComponent, DgaBreadcrumbComponent, DgaButtonComponent, ServiceBoxDetailComponent, DgaSuggestionsComponent],
  templateUrl: './dga-transaction-inquery.component.html',
  styleUrl: './dga-transaction-inquery.component.scss'
})
export class DgaTransactionInqueryComponent {

  language: string = $localize`:@@en:en`;
  isBrowser: boolean;
  showLogo: boolean = true;
  serviceData: any



  // Start Meta Data
  description: ILocalizedItem = {
    en: 'The Document Status Inquiry Service in the Water Sector empowers individuals and organizations to seamlessly track the status of their transactions with transparency and ease. The service provides comprehensive insights into the various stages of the process, along with detailed information designed to enhance response efficiency and drive greater operational effectiveness.',
    ar: 'تتيح خدمة الاستعلام عن المعاملات بقطاع المياه للأفراد والمؤسسات متابعة حالة معاملاتهم بكل سهولة وشفافية، بما في ذلك تفاصيل المراحل التي مرت بها ومعلومات إضافية تسهم في تسريع عملية الاستجابة وتحقيق الكفاءة.',
  };
  keywords: ILocalizedItem = {
    en: 'Track transactions, monitor water sector processes, follow up on service requests, transparency in transaction stages, improve response efficiency',
    ar: 'متابعة المعاملات، مراقبة عمليات قطاع المياه، تتبع طلبات الخدمة، شفافية في مراحل المعاملات، تحسين كفاءة الاستجابة'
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
    en: 'Document Status Inquiry',
    ar: 'الاستعلام عن المعاملات',
  };


  required = [

    {
      en: 'Enter your National ID or Iqama number (10 digits) and verify through Nafath',
      ar: 'أدخل رقم الهوية / الإقامة (10 أرقام) وقم بالتسجيل عبر نفاذ'
    },
    {
      en: 'Enter the document number',
      ar: 'أدخل رقم الوارد'
    },
    {
      en: 'Provide the document created year (e.g., 2023 or 1445)',
      ar: 'قم بإدخال تاريخ المعاملة (مثل: 2023 أو 1445)'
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
    console.log({
      title: this.pageName,
      description: this.description,
      keywords: this.keywords,
      language: this.language
    })
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  loadInitialData() {
    this.eService.getEservice().subscribe((data: any) => {
      this.serviceData = data.filter((service: any) => service.id === '19')[0];
      this.serviceData.durationAr = 'استعلام فوري'
      this.serviceData.beneficiariesAr = ['الأفراد', 'القطاع الخاص و القطاع العام'],
        this.serviceData.beneficiaries = ['Individual', 'Public sector and private sector'],
        this.serviceData.duration = 'Immediate Inquiry'
      this.serviceData.serviceDescriptionAr = 'تتيح خدمة الاستعلام عن المعاملات بقطاع المياه للأفراد والمؤسسات متابعة حالة معاملاتهم بكل سهولة وشفافية، بما في ذلك تفاصيل المراحل التي مرت بها ومعلومات إضافية تسهم في تسريع عملية الاستجابة وتحقيق الكفاءة.'
      this.serviceData.serviceDescription = 'The Document Status Inquiry Service in the Water Sector empowers individuals and organizations to seamlessly track the status of their transactions with transparency and ease. The service provides comprehensive insights into the various stages of the process, along with detailed information designed to enhance response efficiency and drive greater operational effectiveness.'
      console.log(this.serviceData);

      this.showLogo = false
    });
  }


  tabs = [

    { titleAr: 'المعلومات المطلوبة', titleEn: 'Required Information', isActive: true, value: "required-information" },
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
