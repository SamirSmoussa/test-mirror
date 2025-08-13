import { filter } from 'rxjs';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { ICommunicationChannel } from '../../../communication-channels/components/communication-channels/ICommunicationChannel.interface';
import { EServicesService } from '../../../../core/services/EServices.service';
import { RouterModule } from '@angular/router';
import { SkeletonComponent } from '../../../../_shared/dga-components/skeleton/skeleton.component';
import { DgaBreadcrumbComponent } from '../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { ServiceBoxDetailComponent } from '../../../../_shared/dga-components/service-box-detail/service-box-detail.component';
import { DgaSuggestionsComponent } from '../../../../_shared/dga-components/dga-suggestions/dga-suggestions.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';

@Component({
  selector: 'app-dga-request-visit',
  templateUrl: './dga-request-visit.component.html',
  styleUrls: ['./dga-request-visit.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DgaLoaderComponent,
    RouterModule,
    SkeletonComponent,
    DgaBreadcrumbComponent,
    DgaButtonComponent,
    ServiceBoxDetailComponent,
    DgaSuggestionsComponent,
  ],
})
export class DgaRequestVisitComponent {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;
  showLogo: boolean = true;

  // Start Meta Data
  // Start Meta Data
  description: ILocalizedItem = {
    en: 'This page provides information on how to contact His Excellency the President  of the Saudi Water Authority. It allows users to escalate their concerns or requests directly to the President  for effective communication and resolution.',
    ar: 'توفر هذه الصفحة معلومات حول كيفية التواصل مع معالي رئيس الهيئة السعودية للمياه. تتيح للمستخدمين تصعيد شكاويهم أو طلباتهم مباشرة إلى رئيس الهيئة لضمان التواصل الفعّال وحل المشكلات.',
  };
  keywords: ILocalizedItem = {
    en: 'contact President , Saudi Water Authority, escalate concerns, communication, issue resolution, direct contact',
    ar: 'تواصل مع الرئيس، هيئة المياه السعودية، تصعيد الشكاوى، التواصل، حل المشكلات، الاتصال المباشر',
  };
  // End Meta Data

  //end Meta Data

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },
  ];

  pageName: ILocalizedItem = {
    en: 'Contact His Excellency the President  of the Saudi Water Authority',
    ar: 'تواصل مع معالي رئيس الهيئة السعودية للمياه ',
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
        title: { en: 'Service details', ar: 'انتقل للخدمة ' },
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
  steeps = [
    {
      en: 'Fill out the required form with your personal information and request message',
      ar: 'تعبئة النموذج المطلوب بالمعلومات الشخصية ورسالة الطلب',
    },
    {
      en: 'Attach any relevant documents (if applicable)',
      ar: 'إرفاق المستندات (إن وجدت)',
    },
    { en: 'Submit the request electronically', ar: 'إرسال الطلب إلكترونيًا' },
    {
      en: 'Follow up on the request through the provided channels',
      ar: 'متابعة الطلب عبر القنوات المخصصة',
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
      this.serviceData = data.filter((service: any) => service.id === '19')[0];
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
    // { titleAr: 'الخطوات', titleEn: 'Steps', isActive: true, value: "steps" },
    { titleAr: 'الخطوات', titleEn: 'Steps', isActive: true, value: 'steps' },
    {
      titleAr: 'المعلومات المطلوبة',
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
