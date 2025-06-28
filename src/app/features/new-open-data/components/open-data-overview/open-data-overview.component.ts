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
    },
  ];
  pageName: ILocalizedItem = { en: 'Overview of Open Data', ar: 'لمحة عن البيانات المفتوحة' };
  keywords: ILocalizedItem = {
    en: 'Open Data, Saudi Water Authority, SWA, Government Data, Public Access, Data Transparency, Data Sharing, Vision 2030',
    ar: 'البيانات المفتوحة، الهيئة السعودية للمياه، SWA، البيانات الحكومية، الوصول العام، الشفافية، مشاركة البيانات، رؤية 2030'
  };
  description: ILocalizedItem = {
    en: `The Saudi Water Authority has launched the Open Data Platform through its official website, providing users with access to published data for use and benefit. The platform includes a list of many files covering different types of data, which can be downloaded in multiple formats.`,

    ar: `أطلقت الهيئة السعودية للمياه منصة البيانات المفتوحة عبر بوابتها الإلكترونية، لتتيح للمستخدمين إمكانية استخدام البيانات المنشورة والاستفادة منها. وتحتوي المنصة على قائمة من الملفات المتعددة التي تشمل مختلف أنواع البيانات ويمكن تحميلها بعدة صيغ مختلفة.`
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
