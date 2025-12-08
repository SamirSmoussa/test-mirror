import { Component } from '@angular/core';
import { ILocalizedItem } from '../../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { CommonModule } from '@angular/common';
import { DgaButtonComponent } from '../../../../../_shared/dga-components/dga-button/dga-button.component';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ContentComponent } from '../../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-water-research-community',
  standalone: true,
  imports: [
    CommonModule,
    DgaButtonComponent,
    RouterModule,
    DgaPageContainerComponent,
    ContentComponent,
  ],
  templateUrl: './water-research-community.component.html',
  styleUrl: './water-research-community.component.scss',
})
export class WaterResearchCommunityComponent {
  language = $localize`:@@en:en`;
  en: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Innovation', ar: 'عن الهيئة' },
      link: { path: '/innovation' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Water Research Community',
    ar: 'ﻣﺠﺘﻤﻊ أﺑﺤﺎث اﻟﻤﻴﺎه',
  };

  headerContent: ILocalizedItem = {
    en: '',
    ar: '',
  };

  isInquiry: boolean = true;

  aboutComunityTitle: ILocalizedItem = {
    en: 'About Water Research Community',
    ar: 'عن ﻣﺠﺘﻤﻊ أﺑﺤﺎث اﻟﻤﻴﺎه',
  };

  aboutComunityContent: ILocalizedItem = {
    en: 'This initiative reflects SWA’s leadership in unifying national and global research efforts across universities and scientific centers, with the aim of generating innovative ideas and solutions across all water-related fields. The first edition was held in Al Khobar in 2023, and the upcoming sixth edition will be hosted by the University of Manchester in 2026.',
    ar: 'تأتي هذه المبادرة في إطار دور الهيئة القيادي لتوحيد الجهود البحثية والعلمية للجامعات والمراكز البحثية محلياً وعالمياً، بهدف تقديم أفكار وحلول ابتكارية في كافة مجالات المياه. وأقيمت النسخة الأولى فى مدينة الخبر عام 2023م، من المقرر احتضان جامعة مانشستر للنسخة القادمة (السادسة) لعام 2026.',
  };

  editionTitle: ILocalizedItem = {
    en: 'Previous Editions',
    ar: 'النسخ السابقة',
  };

  editions: Record<string, { title: string; content: string }[]> = {
    en: [
      {
        title: 'First Edition',
        content:
          'Water Technologies Innovation Institute & Research Advancement (Al Khobar).',
      },
      {
        title: 'Second Edition',
        content: 'King Abdulaziz University (Jeddah)',
      },
      {
        title: 'Third Edition',
        content: 'University of Tabuk (Tabuk)',
      },
      {
        title: 'Fourth Edition',
        content: 'Khalifa University (Abu Dhabi)',
      },
      {
        title: 'Fifth Edition',
        content: 'King Fahd University of Petroleum & Minerals (Dhahran)',
      },
    ],
    ar: [
      {
        title: 'النسخة الأولى',
        content: 'معهد الأبحاث والابتكار وتقنيات التحلية (الخبر)',
      },
      {
        title: 'النسخة الثانية',
        content: 'جامعة الملك عبدالعزيز (جدة)',
      },
      {
        title: 'النسخة الثالثة',
        content: 'جامعة تبوك (تبوك)',
      },
      {
        title: 'النسخة الرابعة',
        content: 'جامعة خليفة (أبوظبي)',
      },
      {
        title: 'النسخة الخامسة',
        content: 'جامعة الملك فهد للبترول والمعادن (الظهران)',
      },
    ],
  };

  statisticsTitle: ILocalizedItem = {
    en: 'Water Research Community in Numbers',
    ar: 'أرقام مجتمع أبحاث المياه',
  };

  statistics: Record<string, { title: string; number: string }[]> = {
    en: [
      {
        title: 'Joint Research Projects',
        number: '+30',
      },
      {
        title: 'Research Proposals',
        number: '+285',
      },
      {
        title: 'Cooperation Agreements',
        number: '29',
      },

      {
        title: 'Participants (experts and researchers)',
        number: '+1400',
      },
    ],
    ar: [
      {
        title: 'مشروع مشترك',
        number: '+30',
      },
      {
        title: 'مقترح بحثي',
        number: '+285',
      },
      {
        title: 'اتفاقية',
        number: '29',
      },
      {
        title: 'مشارك من الخبراء والباحثين',
        number: '+1400',
      },
    ],
  };
}
