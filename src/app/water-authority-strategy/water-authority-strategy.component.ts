import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { PageContainerComponent } from "../_shared/components/page-container/page-container.component";
import { ContentComponent } from "../components-list/content/content.component";
import { CardsSliderComponent } from "../_shared/components/cards-slider/cards-slider.component";

@Component({
  selector: 'app-water-authority-strategy',
  templateUrl: './water-authority-strategy.component.html',
  styleUrls: ['./water-authority-strategy.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent, ContentComponent, CardsSliderComponent]
})
export class WaterAuthorityStrategyComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
      // link: { path: '/home', fragment: 'aboutSWASection' },
    },
  ];
  pageName: ILocalizedItem = {
    en: 'Saudi Water Authority Strategy',
    ar: 'استراتيجية الهيئة السعودية للمياه',
  };
  // section 1 data
  vision: ILocalizedItem = {
    en: 'Vision',
    ar: 'الرؤية',
  };
  visionArticle: ILocalizedItem = {

    en: 'A globally distinguished model for sustainable water services management and innovation empowerment.',
    ar: 'نموذج عالمي للإدارة المستدامة لخدمات المياه وتمكين الابتكار.',

  };
  message: ILocalizedItem = {
    en: 'Mession',
    ar: 'الرسالة',
  };
  messageArticle: ILocalizedItem = {
    en: 'To achieve excellence in the water sector through regulatory oversight and supervision, sustainable water management, improved service quality, enhanced capabilities and economic growth, fostering innovation and technology, and protecting the environment, while maintaining our commitment to transitional responsibilities during the transformation process.',
    ar: 'تحقيق التميز في منظومة قطاع المياه من خلال الرقابة التنظيمية والإشراف، وإدارة المياه المستدامة، وتحسين جودة الخدمات، وتعزيز القدرات والنمو الاقتصادي، والابتكار والتكنولوجيا، وحماية البيئة مع الحفاظ على التزامنا بالمسؤوليات المرحلية خلال مرحلة التحول.',
  };
  // Section 2 sata

  valuesTitle: ILocalizedItem = {
    en: 'Values',
    ar: 'القيـم',
  };
  values: ILocalizedItem[] = [
    {
      en: 'Responsibility',
      ar: 'المسؤولية',
    },
    {
      en: 'Initiative',
      ar: 'المبادرة',
    },
    {
      en: 'Innovation',
      ar: 'الابتكار',
    },
    {
      en: 'Sustainability',
      ar: 'الاستدامة',
    },
    {
      en: 'Governance',
      ar: 'الحوكمة',
    },
    {
      en: 'Integration',
      ar: 'التكامل',
    },
  ];

  // Section 3 data
  strategicDirectionsTitle: ILocalizedItem = {
    en: 'Strategic Directions',
    ar: 'التوجهــات الاستراتيجية',
  };

  strategicDirections: ILocalizedItem[] = [
    {
      en: 'Regulation',
      ar: 'التنظيـــم',
    },
    {
      en: 'Beneficiaries',
      ar: 'المستفيـــدون',
    },
    {
      en: 'Efficiency',
      ar: 'الكــفـاءة',
    },
    {
      en: 'Economy',
      ar: 'الاقتـصـــاد',
    },
    {
      en: 'Transformation',
      ar: 'التحــــول',
    },
  ];

  //3.5
  pillarTitle: ILocalizedItem = {
    en: 'Pillars',
    ar: 'المحاور',
  };

  pillars: ILocalizedItem[] = [
    {
      en: 'Regulatory oversight',
      ar: 'الإشراف التنظيمي',
    },
    {
      en: 'Supply security and sustainable water management',
      ar: 'أمن الإمدادات وإدارة مستدامة للمياه',
    },
    {
      en: 'Beneficiaries’ interests',
      ar: 'مصالح المستفيدين',
    },
    {
      en: 'Compliance and adherence',
      ar: 'الالتزام والامتثال',
    },
    {
      en: 'Capacity building',
      ar: 'بناء القدرات',
    },
    {
      en: 'Economic development enablement',
      ar: 'تمكين التنمية الاقتصادية',
    },
    {
      en: 'Digitization, innovation, and empowerment of emerging technologies',
      ar: 'الرقمنة والابتكار وتمكين التقنيات الواعدة',
    },
  ];
  // Section 4 data
  strategicObjectivesTitle: ILocalizedItem = {
    en: 'Strategic objectives ',
    ar: ' الأهداف الاستراتيجيـة',
  };

  description: ILocalizedItem = {
    en: 'This page outlines the strategic vision and mission of the Saudi Water Authority. It highlights our commitment to sustainable water management, innovation, regulatory oversight, and the continuous improvement of service quality, aiming to set a global standard in the water sector.',
    ar: 'تستعرض هذه الصفحة الرؤية والرسالة الاستراتيجية لهيئة المياه السعودية. وتبرز التزامنا بالإدارة المستدامة للمياه، والابتكار، والرقابة التنظيمية، والتحسين المستمر لجودة الخدمات، بهدف وضع معيار عالمي في قطاع المياه.',
  };
  keywords: ILocalizedItem = {
    en: 'water strategy, sustainable management, innovation, regulatory oversight, service quality, global standard',
    ar: 'استراتيجية المياه، الإدارة المستدامة، الابتكار، الرقابة التنظيمية، جودة الخدمات، معيار عالمي',
  };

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


}
