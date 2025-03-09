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
    en: 'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.',
    ar: 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه، والاستعلام عن حالة الطلب ومتابعة تفاصيله بكل سهولة.'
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
    en: 'Cooperative Training Request',
    ar: 'طلب تدريب تعاوني',
  };


  required = [
    {
      en: 'Complete your personal information including full name, national ID, date of birth, and contact details',
      ar: 'أكمل معلوماتك الشخصية بما في ذلك الاسم الثلاثي، رقم الهوية، تاريخ الميلاد، وبيانات الاتصال'
    },
    {
      en: 'Provide your academic information including university, major, GPA, and qualification details',
      ar: 'قدم المعلومات الأكاديمية بما في ذلك الجامعة، التخصص، المعدل التراكمي، وتفاصيل المؤهل الجامعي'
    },
    {
      en: 'Select your preferred training dates including start and end dates',
      ar: 'حدد تواريخ التدريب المفضلة لديك بما في ذلك تاريخ البداية والنهاية'
    },
    {
      en: 'Upload required documents (PDF format only): Academic record, university letter, and national ID copy',
      ar: 'قم بتحميل المستندات المطلوبة (بصيغة PDF فقط): السجل الأكاديمي، الخطاب الجامعي، ونسخة من الهوية الوطنية'
    },
    {
      en: 'Confirm the accuracy of all provided information and submit your application',
      ar: 'أكد دقة جميع المعلومات المقدمة وأرسل طلبك'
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
      this.serviceData.durationAr = '5 أيام'
      this.serviceData.duration = '5 days'
      this.serviceData.serviceDescriptionAr = 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه، والاستعلام عن حالة الطلب ومتابعة تفاصيله بكل سهولة.'
      this.serviceData.serviceDescription = 'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.'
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
