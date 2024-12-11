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

@Component({
  selector: 'app-dga-transaction-inquery',
  standalone: true,
  imports: [CommonModule, RouterModule, SkeletonComponent, DgaBreadcrumbComponent, DgaButtonComponent, ServiceBoxDetailComponent, DgaSuggestionsComponent],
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
    en: 'This page provides information on how to contact His Excellency the Chairman of the Saudi Water Authority. It allows users to escalate their concerns or requests directly to the Chairman for effective communication and resolution.',
    ar: 'توفر هذه الصفحة معلومات حول كيفية التواصل مع معالي رئيس الهيئة السعودية للمياه. تتيح للمستخدمين تصعيد شكاويهم أو طلباتهم مباشرة إلى رئيس الهيئة لضمان التواصل الفعّال وحل المشكلات.',
  };
  keywords: ILocalizedItem = {
    en: 'contact chairman, Saudi Water Authority, escalate concerns, communication, issue resolution, direct contact',
    ar: 'تواصل مع الرئيس، هيئة المياه السعودية، تصعيد الشكاوى، التواصل، حل المشكلات، الاتصال المباشر',
  };
  // End Meta Data


  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },
  ];

  pageName: ILocalizedItem = {
    en: 'Inquiries about transactions',
    ar: 'الاستعلام عن المعاملات',
  };


  steeps = [

    { en: 'Fill out the required form with your personal information and request message', ar: 'تعبئة النموذج المطلوب بالمعلومات الشخصية ورسالة الطلب' },
    { en: 'Attach any relevant documents (if applicable)', ar: 'إرفاق المستندات (إن وجدت)' },
    { en: 'Submit the request electronically', ar: 'إرسال الطلب إلكترونيًا' },
    { en: 'Follow up on the request through the provided channels', ar: 'متابعة الطلب عبر القنوات المخصصة' }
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
      this.serviceData.duration = 'Instant'
      this.serviceData.serviceDescriptionAr = 'تتيح خدمة الاستعلام عن المعاملات بقطاع المياه للأفراد والمؤسسات متابعة حالة معاملاتهم بكل سهولة وشفافية، بما في ذلك تفاصيل المراحل التي مرت بها ومعلومات إضافية تسهم في تسريع عملية الاستجابة وتحقيق الكفاءة.'
      this.serviceData.serviceDescription = 'he Transaction Inquiry Service in the Water Sector allows individuals and organizations to track the status of their transactions easily and transparently, including details about the stages they have gone through and additional information to enhance response efficiency and effectiveness.'
      console.log(this.serviceData);
      this.showLogo = false
    });
  }


  tabs = [
    // { titleAr: 'خطوات', titleEn: 'Steps', isActive: true, value: "steps" },
    { titleAr: 'الخطوات', titleEn: 'Steps', isActive: true, value: "steps" },
    { titleAr: 'المعلومات المطلوبة', titleEn: 'Required Information', isActive: false, value: "required-information" },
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
