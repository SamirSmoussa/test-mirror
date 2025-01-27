import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaBreadcrumbComponent } from '../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { DgaButtonComponent } from '../_shared/dga-components/dga-button/dga-button.component';
import { DgaSuggestionsComponent } from '../_shared/dga-components/dga-suggestions/dga-suggestions.component';
import { ServiceBoxDetailComponent } from '../_shared/dga-components/service-box-detail/service-box-detail.component';
import { SkeletonComponent } from '../skeleton/skeleton.component';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { EServicesService } from '../_shared/EServices.service';
import { DgaLoaderComponent } from '../_shared/dga-components/dga-loader/dga-loader.component';

@Component({
  selector: 'app-dga-transaction-inquery',
  standalone: true,
  imports: [CommonModule, DgaLoaderComponent, RouterModule, SkeletonComponent, DgaBreadcrumbComponent, DgaButtonComponent, ServiceBoxDetailComponent, DgaSuggestionsComponent],
  templateUrl: './dga-water-quality.component.html',
  styleUrl: './dga-water-quality.component.scss'
})
export class DgaWaterQualityComponent {

  language: string = $localize`:@@en:en`;
  isBrowser: boolean;
  showLogo: boolean = true;
  serviceData: any



  // Start Meta Data
  description: ILocalizedItem = {
    en: 'The Water Quality Index Calculator is a specialized tool designed to evaluate and monitor water quality parameters according to standardized measurements. This service enables users to assess various water quality indicators, helping them understand water quality levels and make informed decisions. The calculator provides detailed analysis based on multiple parameters, ensuring comprehensive water quality assessment in line with local and international standards.',
    ar: 'حاسبة مؤشر جودة المياه هي أداة متخصصة مصممة لتقييم ومراقبة معايير جودة المياه وفقاً للقياسات المعتمدة. تمكن هذه الخدمة المستخدمين من تقييم مؤشرات جودة المياه المختلفة، مما يساعدهم على فهم مستويات جودة المياه واتخاذ القرارات المناسبة. توفر الحاسبة تحليلاً مفصلاً يعتمد على معايير متعددة، مما يضمن تقييماً شاملاً لجودة المياه وفقاً للمعايير المحلية والدولية.'
  };

  keywords: ILocalizedItem = {
    en: 'Water quality assessment, quality parameters measurement, water standards evaluation, water quality monitoring, water quality indicators, water quality analysis',
    ar: 'تقييم جودة المياه، قياس معايير الجودة، تقييم معايير المياه، مراقبة جودة المياه، مؤشرات جودة المياه، تحليل جودة المياه'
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
    en: 'Water Quality Index Calculator',
    ar: 'حاسبة مؤشر جودة المياه'
  };


  required = [

    {
      en: 'Enter your National ID or Iqama number (10 digits) and verify through Nafath',
      ar: 'أدخل رقم الهوية الوطنية أو الإقامة (10 أرقام) وقم بالتسجيل عبر نفاذ'
    },
    {
      en: 'Enter the document number',
      ar: 'أدخل رقم المعاملة'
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
      this.serviceData.durationAr = 'حساب فوري'
      this.serviceData.duration = 'Immediate Calculation'
      this.serviceData.serviceDescriptionAr = 'حاسبة مؤشر جودة المياه هي أداة متخصصة مصممة لتقييم ومراقبة معايير جودة المياه وفقاً للقياسات المعتمدة. تمكن هذه الخدمة المستخدمين من تقييم مؤشرات جودة المياه المختلفة، مما يساعدهم على فهم مستويات جودة المياه واتخاذ القرارات المناسبة.'
      this.serviceData.serviceDescription = 'The Water Quality Index Calculator is a specialized tool designed to evaluate and monitor water quality parameters according to standardized measurements. This service enables users to assess various water quality indicators, helping them understand water quality levels and make informed decisions.'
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
