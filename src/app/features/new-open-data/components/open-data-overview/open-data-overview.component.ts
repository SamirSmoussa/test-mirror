import { Component } from '@angular/core';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';

@Component({
  selector: 'app-open-data-overview',
  standalone: true,
  imports: [CommonModule, RouterModule, ContentComponent, DgaPageContainerComponent],
  templateUrl: './open-data-overview.component.html',
  styleUrl: './open-data-overview.component.scss'
})
export class OpenDataOverviewComponent {

  en = $localize`:@@en:en`
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: ' مركز المعلومات' },
      link: { path: '' },
    },
  ];
  pageName: ILocalizedItem = { en: 'Overview of Open Data', ar: 'لمحة عن البيانات المفتوحة' };
  keywords: ILocalizedItem = {
    en: 'Open Data, Saudi Water Authority, SWA, Government Data, Public Access, Data Transparency, Data Sharing, Vision 2030',
    ar: 'البيانات المفتوحة، الهيئة السعودية للمياه، SWA، البيانات الحكومية، الوصول العام، الشفافية، مشاركة البيانات، رؤية 2030'
  };
  description: ILocalizedItem = {
    en: 'The Saudi Water Authority launched an Open Data Platform to enable individuals and organizations to access, explore, and benefit from published datasets in various formats—enhancing transparency and supporting data-driven decision-making in alignment with Vision 2030.',
    ar: 'أطلقت الهيئة السعودية للمياه منصة للبيانات المفتوحة، لتمكين الأفراد والجهات من الوصول إلى البيانات المنشورة والاستفادة منها بصيغ متعددة، بما يعزز الشفافية ويدعم اتخاذ القرار المبني على البيانات، انسجاماً مع رؤية المملكة 2030.'
  };

  constructor(
    private metaService: MetaTagsService



  ) { }



  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

}
