


import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { ICommunicationChannel } from '../communication-channels/ICommunicationChannel.interface'
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from "../_shared/dga-components/dga-page-container/dga-page-container.component";

@Component({
  selector: 'app-investment-contact-us',
  standalone: true,
  templateUrl: './investment-contact-us.component.html',
  styleUrl: './investment-contact-us.component.scss',
  imports: [CommonModule, RouterModule, DgaPageContainerComponent]
})
export class InvestmentContactUsComponent implements OnInit {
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
    { title: { en: 'Localization', ar: ' مجال التوطين' }, link: { path: '/localization-field' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },

  ];
  pageName: ILocalizedItem = {
    en: 'Communication channels',
    ar: 'قنوات التواصل',
  };

  contactInfo: ICommunicationChannel[] = [
    
    {
      title: { en: 'Email', ar: 'البريد الإلكتروني' },
      icon: 'assets/images/dga-icons/mail.svg',
      content: { en: 'CMP@SWA.GOV.SA', ar: 'CMP@SWA.GOV.SA' },
      action: 'email',
    }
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

