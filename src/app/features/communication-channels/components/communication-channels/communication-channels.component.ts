import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, OnInit, Inject, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { ICommunicationChannel } from "./ICommunicationChannel.interface";

@Component({
  selector: 'app-communication-channels',
  templateUrl: './communication-channels.component.html',
  styleUrls: ['./communication-channels.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent]
})
export class CommunicationChannelsComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  // start Meta Data
  description: ILocalizedItem = {
    en: 'This page provides an overview of the communication channels used by the Saudi Water Authority. These channels ensure clear and effective communication with stakeholders.',
    ar: 'تستعرض هذه الصفحة قنوات الاتصال المستخدمة من قبل هيئة المياه السعودية. تضمن هذه القنوات التواصل الواضح والفعال مع الأطراف المعنيه.',
  };
  keywords: ILocalizedItem = {
    en: 'communication channels, transparency, accessibility, stakeholders, water authority',
    ar: 'قنوات الاتصال، الشفافية، سهولة الوصول، الأطراف المعنية، هيئة المياه',
  };
  //end Meta Data


  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },

  ];
  pageName: ILocalizedItem = {
    en: 'Communication channels',
    ar: 'قنوات التواصل',
  };

  contactInfo: ICommunicationChannel[] = [
    {
      title: { en: 'Unified Contact Number', ar: 'الرقم الموحد للتواصل' },
      icon: 'assets/images/dga-icons/phone.svg',
      content: { en: '0181188111', ar: '0181188111' },
      action: 'call',
    },
    {
      title: { en: 'Email', ar: 'البريد الإلكتروني' },
      icon: 'assets/images/dga-icons/mail.svg',
      content: { en: 'CMP@SWA.GOV.SA', ar: 'CMP@SWA.GOV.SA' },
      action: 'email',
    },
    {
      title: { en: 'Platform X', ar: 'منصة إكس' },
      icon: 'assets/images/dga-icons/x-Icon.svg',
      content: { en: 'swa_care@', ar: 'swa_care@' },
      action: 'twitter',
    },
    // {
    //   title: { en: 'Complaint Escalation Service', ar: 'خدمة تصعيد شكوى' },
    //   icon: 'assets/images/contacts/docs.svg',
    //   link: {
    //     title: { en: 'Go to service', ar: 'انتقل للخدمة ' },
    //     url: '/services/escalating-complaints-eservice',
    //   },
    // },
    {
      title: { en: 'National Address', ar: 'العنوان الوطني' },
      icon: 'assets/images/dga-icons/adress.svg',
      content: {
        en: '2946 Prince Mohammed bin Abdulaziz 7929 Al Olaya District, 12213 Riyadh',
        ar: '2946  الأمير محمد بن عبدالعزيز 929 حي العليا ، 12213 الرياض',
      },
      action: 'map',
    },
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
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
}
