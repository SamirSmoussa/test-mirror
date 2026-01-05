import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaBreadcrumbComponent } from '../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { ICommunicationChannel } from './ICommunicationChannel.interface';

@Component({
  selector: 'app-dga-communication-channels',
  templateUrl: './dga-communication-channels.component.html',
  styleUrls: ['./dga-communication-channels.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    DgaBreadcrumbComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
  ],
})
export class DgaCommunicationChannelsComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  // start Meta Data
  description: ILocalizedItem = {
    en: 'This page aims to receive general inquiries related to the Saudi Water Authority, as well as development suggestions and any feedback or technical difficulties that visitors may encounter while browsing the website.',
    ar: 'تهدف هذه الصفحة إلى استقبال الاستفسارات العامة المتعلقة بالهيئة السعودية للمياه، بالإضافة إلى المقترحات التطويرية،وأي ملاحظات أو صعوبات تقنية تواجه الزائر أثناء تصفح الموقع الالكتروني',
  };
  keywords: ILocalizedItem = {
    en: 'communication channels, transparency, accessibility, stakeholders, water authority',
    ar: 'قنوات الاتصال، الشفافية، سهولة الوصول، الأطراف المعنية، هيئة المياه',
  };
  //end Meta Data

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' }, link: { path: '/home' } },
  ];

  pageName: ILocalizedItem = {
    en: 'Contact Us',
    ar: 'تواصل مع الهيئة',
  };

  contactInfo: ICommunicationChannel[] = [
    {
      title: { en: 'Unified Contact Number', ar: 'الرقم الموحد للتواصل' },
      icon: 'assets/images/contacts/phone.svg',
      content: { en: '19913', ar: '19913' },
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

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    message: ['', [Validators.required]],
    phoneNumber: ['', [Validators.required]],
    subject: ['', [Validators.required]],
    category: ['', [Validators.required]],
    requestFile: ['', [Validators.required]],
  });
  type: { value: string; label: string }[] = [
    { value: 'Suggestion', label: 'اقتراح' },
    { value: 'Complaint', label: 'شكوى' },
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private fb: FormBuilder
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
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

  submit() {
    if (this.form.valid) {
      const subject = `${this.form.get('subject')?.value} (${this.form.get('category')?.value
        })`;

      const message = [
        this.form.get('firstName')?.value,
        this.form.get('lastName')?.value,
        this.form.get('email')?.value,
        this.form.get('phoneNumber')?.value,
        this.form.get('message')?.value,
      ]
        .filter(Boolean)
        .join('\r\n'); // Use \r\n for line breaks

      // Encode the body content properly
      let mailText = `mailto:CMP@SWA.GOV.SA?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(message)}`;

      // Optional: Attach a file if present
      const requestFile = this.form.get('requestFile')?.value;
      if (requestFile) {
        mailText += `&attach=${encodeURIComponent(requestFile)}`;
      }

      // Open the email client
      window.location.href = mailText;
      this.form.reset();
    }
  }
}
