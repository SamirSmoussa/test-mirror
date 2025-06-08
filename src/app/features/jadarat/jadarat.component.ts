import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../_shared/_services/meta-tags.service';
import { ContentComponent } from '../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-jadarat',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent,ContentComponent],
  templateUrl: './jadarat.component.html',
  styleUrl: './jadarat.component.scss',
})
export class JadaratComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  // start Meta Data
  description: ILocalizedItem = {
    en: 'At the Saudi Water Authority, we believe that human capital is the driving force behind achievement and excellence. That’s why we strive to attract top talent to help us achieve our strategic goals in developing the water sector, contributing to the realization of Saudi Vision 2030, within an inspiring work environment that fosters sustainability and innovation',
    ar: 'نؤمن في الهيئة السعودية للمياه بأن الكوادر البشرية هي المحرك الأساسي للإنجاز والتميز؛ لذلك نسعى إلى استقطاب أفضل الكفاءات لتحقيق أهدافنا الاستراتيجية لتطوير قطاع المياه؛ سعيًا إلى تحقيق رؤية 2030، في بيئة عمل ملهمة تعزز الاستدامة والابتكار.',
  };
  keywords: ILocalizedItem = {
    en: 'human capital, top talent, strategic goals, water sector, Saudi Vision 2030, inspiring work environment, sustainability, innovation, Saudi Water Authority',
    ar: 'رأس المال البشري، الكفاءات، الأهداف الاستراتيجية، قطاع المياه، رؤية السعودية 2030، بيئة عمل ملهمة، الاستدامة، الابتكار، الهيئة السعودية للمياه',
  };
  //end Meta Data

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];
  pageName: ILocalizedItem = {
    en: 'Unified National Employment Platform',
    ar: 'المنصة الوطنية الموحدة للتوظيف',
  };

    transparency: ILocalizedItem = {
    en: 'ُEmployment',
    ar: 'التوظيف',
  };
  transparencyArticle: ILocalizedItem = {
    en: 'You can explore and apply for job opportunities at the Saudi Water Authority through the',
    ar: 'يمكنكم الاطلاع والتقديم على الفرص الوظيفية لدى الهيئة السعودية للمياه عبر  ',
  };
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
}
