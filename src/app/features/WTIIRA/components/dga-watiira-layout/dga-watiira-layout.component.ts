import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";

@Component({
  selector: 'app-dga-watiira-layout',
  templateUrl: './dga-watiira-layout.component.html',
  styleUrls: ['./dga-watiira-layout.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaButtonComponent]
})
export class DgaWatiiraLayoutComponent {

  title: ILocalizedItem = {
    en: 'Water Technology Innovation and Research Institute',
    ar: 'ابتكار تقنيات المياه والأبحاث',
  };
  description: ILocalizedItem = {
    en: 'Water Technology Innovation and Research Institute',
    ar: ' ابتكار تقنيات المياه والأبحاث',
  };
  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Vision, 2030',
    ar: 'الهيئة السعودية للمياه, SWA, الرؤية, 2030',
  };

  pages = [
    {
      ar: 'نبذة عن معهد وتيرا',
      en: 'About the Institute',
      route: '../about-institute',
      img: '../../assets/images/dga-icons/building-05.svg'

    },
    {
      ar: 'مجالات البحث',
      en: 'Research areas',
      route: '../research-areas',
      img: '../../assets/images/dga-icons/file-search.svg'

    },
    {
      ar: 'براءات الاختراع',
      en: 'Patents',
      route: '../patents',
      img: '../../assets/images/dga-icons/idea.svg'
    },
    {
      ar: 'المختبرات المركزية​',
      en: 'Centeral Laboratories',
      route: '../laborateis-watiira',
      img: '../../assets/images/dga-icons/test-tube-01.svg'
    },
    {
      ar: 'المحطات التجريبية',
      en: 'Pilot Plants',
      route: '../pilot-plant',
      img: '../../assets/images/dga-icons/physics.svg'
    },
    {
      ar: 'خدمات معهد وتيرا',
      en: 'WTIIRA’s Services',
      route: '../wtiira-services',
      img: '../../assets/images/dga-icons/service.svg'
    },
    // {
    //   ar: 'الشراكات​',
    //   en: 'Partnerships​',
    //   route: '../wtiira-partnership',
    //   img: '../../assets/images/dga-icons/agreement-01.svg'
    // },


  ]
  en = $localize`:@@en:en`;

  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
    },

  ];
  pageName: ILocalizedItem = { en: 'The Water Technologies Innovation Institute and Research Advancements (WTIIRA)', ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة ' };

  ngOnInit() {
    this.metaService.setMetaTags(
      this.title,
      this.description,
      this.keywords,
      this.language
    );
  }

  constructor(
    private metaService: MetaTagsService,
  ) {
  }

}
