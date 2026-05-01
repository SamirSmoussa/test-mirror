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
  selector: 'app-sawqi-service-request',
  standalone: true,
  imports: [CommonModule, DgaLoaderComponent, RouterModule, SkeletonComponent, DgaBreadcrumbComponent, DgaButtonComponent, ServiceBoxDetailComponent, DgaSuggestionsComponent],
  templateUrl: './sawqi-service-request.component.html',
  styleUrl: './sawqi-service-request.component.scss'
})
export class SawqiServiceRequestComponent {


  language: string = $localize`:@@en:en`;
  isBrowser: boolean;
  showLogo: boolean = true;
  serviceData: any



  // Start Meta Data
  description: ILocalizedItem = {
    en: 'An advanced tool for assessing and monitoring water quality using scientific methods. It provides insights into safety, risks, and environmental health for informed decision-making.',
    ar: 'أداة متقدمة لتقييم جودة المياه باستخدام منهجيات علمية، حيث توفر رؤى​ حول السلامة، والمخاطر، والصحة البيئية؛​لدعم اتخاذ القرارات المستنيرة.',
  };
  keywords: ILocalizedItem = {
    en: 'An advanced tool for assessing and monitoring water quality using scientific methods. It provides insights into safety, risks, and environmental health for informed decision-making.',
    ar: 'أداة متقدمة لتقييم جودة المياه باستخدام منهجيات علمية، حيث توفر رؤى​ حول السلامة، والمخاطر، والصحة البيئية؛​لدعم اتخاذ القرارات المستنيرة.'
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
    en: 'Saudi Water Quality Index Service',
    ar: ' خدمة مؤشر جودة المياه السعودي',
  };


  steps = [

    {
      en: 'Choose Manual Data Entry Method',
      ar: 'اختر طريقة الإدخال اليدوي'
    },
    {
      en: 'Select Minimum 18 Critical Water Quality Parameters',
      ar: 'اختر 18 معيار اساسي لجودة المياه على الأقل'
    },
    {
      en: 'Input Accurate Measurement Values for Selected Parameters',
      ar: 'ادخل القيم الدقيقة للمعايير المختارة'
    },
    {
      en: 'Initiate Comprehensive Water Quality Analysis',
      ar: 'بدء التحليل الشامل لجودة المياه'
    },
    {
      en: 'Examine Detailed Water Quality Index Results',
      ar: 'فحص النتائج التفصيلية لمؤشر جودة المياه'
    }
  ];
  steps2 = [
    {
      en: 'Prepare Your Water Quality Data',
      ar: 'تحضير بيانات جودة المياه'
    },
    {
      en: 'Download the official Excel template (.xlsx)',
      ar: 'قم بتنزيل النموذج الرسمي للإكسل (.xlsx)'
    },
    {
      en: 'Fill in the Excel template with your water quality parameters',
      ar: 'قم بتعبئة نموذج الإكسل بمعايير جودة المياه الخاصة بك'
    },
    {
      en: 'Ensure all required columns are completed',
      ar: 'تأكد من إكمال جميع الأعمدة المطلوبة'
    },
    {
      en: 'The weight row should consistently appear as the final row.',
      ar: 'يجب أن يظهر صف الوزن دائمًا في الصف الأخير.'
    },
    {
      en: 'If you need to add additional test values, feel free to insert a row preceding the weight row.',
      ar: 'إذا كنت بحاجة إلى إضافة قيم اختبار إضافية، يمكنك إدراج صف قبل صف الوزن.'
    },
    {
      en: 'Upload the completed Excel file (.xlsx)',
      ar: 'قم برفع ملف الإكسل المكتمل (.xlsx)'
    },
    {
      en: 'Wait for the comprehensive water quality analysis',
      ar: 'انتظر التحليل الشامل لجودة المياه'
    },
    {
      en: 'Review your detailed water quality index results',
      ar: 'راجع نتائج مؤشر جودة المياه التفصيلية'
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
      this.serviceData.durationAr = 'حساب فوري';
      this.serviceData.duration = 'Immediate Calculation';
      this.serviceData.serviceDescriptionAr =
        'أداة متقدمة لتقييم جودة المياه باستخدام منهجيات علمية، حيث توفر رؤى​ حول السلامة، والمخاطر، والصحة البيئية؛​لدعم اتخاذ القرارات المستنيرة.';
      this.serviceData.serviceDescription =
        'An advanced tool for assessing and monitoring water quality using scientific methods. It provides insights into safety, risks, and environmental health for informed decision-making.';
      // this.serviceData.contactEmail = 'info@swa.gov.sa';
      this.serviceData.serviceGuideAr= 'https://swa-cdn.swa.gov.sa/ServiceGuides/ar/Saudi_Water_Quality_Index_Service_AR.pdf',
      this.serviceData.serviceGuideEn= 'https://swa-cdn.swa.gov.sa/ServiceGuides/en/Saudi_Water_Quality_Index_Service_EN.pdf',
      this.showLogo = false
    });
  }


  tabs = [

    { titleAr: 'الخطوات', titleEn: 'Steps', isActive: true, value: "steps" },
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

  downLoadExcel() {
    const filePath = '../../../assets/Excel/SAWQI25.xlsx'; // Adjust the file path
    const link = document.createElement('a');
    link.href = filePath;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

}

