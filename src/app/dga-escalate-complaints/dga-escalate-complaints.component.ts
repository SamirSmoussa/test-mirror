import { filter } from 'rxjs';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { ICommunicationChannel } from '../communication-channels/ICommunicationChannel.interface';
import { EServicesService } from '../core/services/EServices.service';
import { RouterModule } from '@angular/router';
import { DgaBreadcrumbComponent } from '../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { DgaButtonComponent } from '../_shared/dga-components/dga-button/dga-button.component';
import { ServiceBoxDetailComponent } from '../_shared/dga-components/service-box-detail/service-box-detail.component';
import { DgaSuggestionsComponent } from '../_shared/dga-components/dga-suggestions/dga-suggestions.component';
import { DgaLoaderComponent } from '../_shared/dga-components/dga-loader/dga-loader.component';

@Component({
  selector: 'app-dga-escalate-complaints',
  templateUrl: './dga-escalate-complaints.component.html',
  styleUrls: ['./dga-escalate-complaints.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaBreadcrumbComponent,
    DgaButtonComponent,
    ServiceBoxDetailComponent,
    DgaSuggestionsComponent,
    DgaLoaderComponent
  ],
})
export class DgaEscalateComplaintsComponent {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  // Start Meta Data
  description: ILocalizedItem = {
    en: 'This page provides information on the service for escalating complaints to the Saudi Water Authority. The service ensures that any unresolved issues are addressed efficiently, ensuring customer satisfaction.',
    ar: 'توفر هذه الصفحة معلومات عن خدمة تصعيد الشكاوى إلى هيئة المياه السعودية. تضمن هذه الخدمة معالجة القضايا غير المحلولة بكفاءة، لضمان رضا العملاء.',
  };
  keywords: ILocalizedItem = {
    en: 'escalating complaints, customer service, issue resolution, Saudi Water Authority, complaints handling',
    ar: 'تصعيد الشكاوى، خدمة العملاء، حل المشكلات، هيئة المياه السعودية، معالجة الشكاوى',
  };

  showLogo: boolean = true;

  //end Meta Data

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Request to escalate complaints',
    ar: 'طلب تصعيد الشكاوى',
  };

  contactInfo: ICommunicationChannel[] = [
    {
      title: { en: 'Unified Contact Number', ar: 'الرقم الموحد للتواصل' },
      icon: 'assets/images/contacts/phone.svg',
      content: { en: '0181188111', ar: '0181188111' },
      action: 'call',
    },
    {
      title: { en: 'Email', ar: 'البريد الإلكتروني' },
      icon: 'assets/images/contacts/email.svg',
      content: { en: 'CMP@SWA.GOV.SA', ar: 'CMP@SWA.GOV.SA' },
      action: 'email',
    },
    {
      title: { en: 'Platform X', ar: 'منصة إكس' },
      icon: 'assets/images/contacts/x.svg',
      content: { en: 'swa_care@', ar: 'swa_care@' },
      action: 'twitter',
    },
    {
      title: { en: 'Complaint Escalation Service', ar: 'خدمة تصعيد شكوى' },
      icon: 'assets/images/contacts/docs.svg',
      link: {
        title: { en: 'Go to service', ar: 'انتقل للخدمة ' },
        url: '/services/escalating-complaints-eservice',
      },
    },
    {
      title: { en: 'National Address', ar: 'العنوان الوطني' },
      icon: 'assets/images/contacts/location.svg',
      content: {
        en: '2946 Prince Mohammed bin Abdulaziz 7929 Al Olaya District, 12213 Riyadh',
        ar: '2946  الأمير محمد بن عبدالعزيز 929 حي العليا ، 12213 الرياض',
      },
      action: 'map',
    },
  ];

  serviceData: any;

  steps = [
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
      en: 'Attach any supporting documents if needed',
      ar: 'إرفاق المستندات الداعمة إذا لزم الأمر',
    },
    { en: 'Submit the escalation request', ar: 'إرسال طلب التصعيد' },
    {
      en: 'Follow up on the escalation request through the provided channels',
      ar: 'متابعة طلب التصعيد عبر القنوات المتاحة',
    },
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private eService: EServicesService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  loadInitialData() {
    this.eService.getEservice().subscribe((data: any) => {
      this.serviceData = data.filter((service: any) => service.id === '18')[0];

      this.showLogo = false;
    });
  }

  performAction(action: string, content: string) {
    if (this.isBrowser) {
      switch (action) {
        case 'call':
          window.location.href = `tel:${content}`;
          break;
        case 'email':
          window.location.href = `mailto:${content}`;
          break;
        case 'twitter':
          window.open(
            `https://twitter.com/${content.replace('@', '')}`,
            '_blank'
          );
          break;
        case 'map':
          const encodedAddress = encodeURIComponent(content);
          window.open(`https://maps.app.goo.gl/FHuqjqabZMUogmMf8`, '_blank');
          break;
      }
    }
  }

  tabs = [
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
