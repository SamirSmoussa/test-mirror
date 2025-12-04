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
    en: '',
    ar: 'ﻣﺠﺘﻤﻊ اﺑﺤﺎث اﻟﻤﻴﺎه',
  };

  headerContent: ILocalizedItem = {
    en: '',
    ar: '',
  };

  isInquiry: boolean = true;
}
