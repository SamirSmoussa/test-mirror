import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';

@Component({
  selector: 'app-wtiira-partnership',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent],
  templateUrl: './wtiira-partnership.component.html',
  styleUrl: './wtiira-partnership.component.scss'
})
export class WtiiraPartnershipComponent {

  isBrowser: boolean;

  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
    },

    {
      title: {
        en: 'The Water Technologies Innovation Institute and Research Advancements (WTIIRA)', ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة '
      },
      link: { path: '/wtiira' }

    },

  ];
  pageName: ILocalizedItem = { en: 'Success Partners​', ar: 'شركاء النجاح' };
  description: ILocalizedItem = {
    en: 'Our Strategic Success Partners contributing to innovation, sustainability, and excellence in the water sector.',
    ar: 'شركاؤنا الاستراتيجيون في النجاح الذين يساهمون في الابتكار والاستدامة والتميز في قطاع المياه.',
  };

  keywords: ILocalizedItem = {
    en: 'Success Partners, Strategic Partners, Water Sector, Innovation, Sustainability, Saudi Arabia, Saudi Water Authority, SWA, Collaboration, Partnership',
    ar: 'شركاء النجاح, الشركاء الاستراتيجيون, قطاع المياه, الابتكار, الاستدامة, المملكة العربية السعودية, الهيئة السعودية للمياه, SWA, التعاون, الشراكة',
  };


  tabData = [
    {
      imgs: [
        {
          src: '../../assets/images/wtiira-partnership/SWPC.png',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/NWC LOGON.png',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/Sio logo.png',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/wttco-logo-color.svg',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/marafq.png',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/acwapower.png',
          alt: 'Water Sector Entities​​'
        },

      ]
    },
    {
      imgs: [
        {
          src: '../../assets/images/wtiira-partnership/dow-logo.svg',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/logosuez.svg',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/doosan.png',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/sasakura.png',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/VEOLIA.png',
          alt: 'Water Sector Entities​​'
        }, {
          src: '../../assets/images/wtiira-partnership/toray_logo.svg',
          alt: 'Water Sector Entities​​'
        },
      ]
    }
  ]

  Tabs = [
    {
      en: 'Water Sector Entities​​',
      ar: 'قطاعات المياه​',
      isActive: true
    },
    {
      en: 'Technology Providers​',
      ar: 'مقدمو التقنيات​',
      isActive: false
    },
    {
      en: 'Cooperation Agreements​',
      ar: 'اتفاقيات التعاون​',
      isActive: false
    },
    {
      en: 'Commercial Agreements​',
      ar: 'الاتفاقيات التجارية​',
      isActive: false
    },
    {
      en: 'Academies and Universities​',
      ar: 'الأكاديميات والجامعات​',
      isActive: false
    }
  ];
  selectTabs = this.Tabs[0];
  content = this.tabData[0].imgs;
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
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
  selectTab(tab: any, index: number) {
    this.selectTabs = tab;
    this.Tabs.forEach((tab, i) => {
      tab.isActive = i === index;
    });
    this.content = this.tabData[index].imgs;
    console.log(this.content);
  }

}
