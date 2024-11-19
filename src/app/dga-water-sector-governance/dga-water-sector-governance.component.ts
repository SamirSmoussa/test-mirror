import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ICardWithList } from '../_shared/_models/ICard.interface';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { IOperations } from './IOperations.interface';
import { title } from 'process';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from "../_shared/dga-components/dga-page-container/dga-page-container.component";
import { DgaCardInfoComponent } from "../_shared/dga-components/dga-card-info/dga-card-info.component";

@Component({
  selector: 'app-dga-water-sector-governance',
  templateUrl: './dga-water-sector-governance.component.html',
  styleUrls: ['./dga-water-sector-governance.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaCardInfoComponent]
})
export class DgaWaterSectorGovernanceComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Water sector system', ar: 'منظومة قطاع المياه' },
    },
  ];

  pageName: ILocalizedItem = {
    en: ' Water Sector Governance',
    ar: 'حوكمة قطاع المياه ',
  };

  description: ILocalizedItem = {
    en: 'This page outlines the governance structure of the water sector, detailing the framework and policies that ensure sustainable management, regulatory oversight, and accountability within the Saudi Water Authority.',
    ar: 'تستعرض هذه الصفحة هيكل الحوكمة في قطاع المياه، موضحة الإطار والسياسات التي تضمن الإدارة المستدامة، والرقابة التنظيمية، والمساءلة داخل هيئة المياه السعودية.',
  };
  keywords: ILocalizedItem = {
    en: 'water governance, regulatory oversight, accountability, sustainable management, water authority',
    ar: 'حوكمة المياه، الرقابة التنظيمية، المساءلة، الإدارة المستدامة، هيئة المياه',
  };

  // Strategy and Policies
  strategyAndPoliciesTitle: ILocalizedItem = {
    en: 'Strategy and Policies',
    ar: 'الاستراتيجية والسياسات ',

  };
  strategyAndPolicies = [
    {
      title: {
        en: 'National Water Strategy',
        ar: 'استراتيجية المياه الوطنية',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Long-term Supply and Demand Plan',
        ar: 'خطة العرض والطلب طويلة المدى',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Water Mix',
        ar: 'مزيج المياه',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Water Sector Policies',
        ar: 'سياسات قطاع المياه',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    },
    {
      title: {
        en: 'Water Sector Balance Sheet',
        ar: 'حساب موازنة قطاع المياه',
      },
      img: '../../assets/images/dga-icons/user-star-01.svg'
    }
  ];


  // Regulatory and Planning Oversight
  regulatoryAndPlanningOversightTitle: ILocalizedItem = {
    en: 'Regulatory and Planning Oversight',
    ar: 'الإشراف التنظيمي والتخطيطي',
  };

  regulatoryAndPlanningOversight1: ILocalizedItem[] = [
    {
      en: 'Guidelines and Regulations',
      ar: 'الأدلة واللوائح التنظيمية',
    },
    {
      en: 'Licenses and Permits',
      ar: 'التراخيص والتصاريح',
    },
    {
      en: 'Water Projects Portfolio Management',
      ar: 'إدارة محافظ مشاريع المياه',
    },
    {
      en: 'Technical Standards and Operating Codes',
      ar: 'المعايير الفنية والأكواد التشغيلية',
    },
    {
      en: 'Research, Development, and Applied Solutions Support',
      ar: 'دعم البحث والتطوير والحلول التطبيقية',
    },
    {
      en: 'Compliance and Water Quality Monitoring',
      ar: 'مراقبة الامتثال وجودة المياه',
    },
    {
      en: 'Revenue and Definitions Requirements',
      ar: 'متطلبات الإيرادات والتعريفات',
    },
    {
      en: 'Strengthening sector capabilities',
      ar: 'تعزيز قدرات القطاع',
    },
  ];
  regulatoryAndPlanningOversight2: ILocalizedItem[] = [
    {
      en: 'Consumer Protection and Licensees',
      ar: 'حماية المستهلك والمرخص لهم',
    },
    {
      en: 'Water Security Management',
      ar: 'إدارة الأمن المائي',
    },
    {
      en: 'Support for Localization and Economic Development',
      ar: 'دعم التوطين والتنمية الإقتصادية',
    },
    {
      en: 'Integrated Planning for Infrastructure',
      ar: 'التخطيط التكاملي للبنية التحتية',
    },
    {
      en: 'Monitoring Performance Indicators and Financial Sustainability of the Sector',
      ar: 'مراقبة مؤشرات الأداء والاستدامة الماليه للقطاع',
    },
    {
      en: 'Management and Automation of Water System Data',
      ar: 'إدارة وأتمتة بيانات منظومة المياه',
    },
    {
      en: 'Environmental, Social, and Governance Practices',
      ar: 'الممارسات البيئية والاجتماعية والحكومة',
    },
  ];
  // Operations
  operationsTitle: ILocalizedItem = {
    en: 'Operations',
    ar: 'العمليات',
  };
  operations: IOperations[] = [
    {
      title: { en: 'Production', ar: 'الإنتاج' },
      logos: [
        'assets/images/water-sector-governance/logos/3.svg',
        // 'assets/images/water-sector-governance/logos/8.svg',
        'assets/images/water-sector-governance/logos/1.svg',
        'assets/images/water-sector-governance/logos/2.svg',




      ],
      extraLogo: 'assets/images/water-sector-governance/logos/وأخرى.svg',

    },
    {
      title: { en: 'Transportation and Storage', ar: 'النقل والتخزين' },
      logos: ['assets/images/water-sector-governance/logos/5.svg'],
    },
    {
      title: {
        en: 'Distribution & Wastewater Treatment',
        ar: 'التوزيع و معالجة مياه الصرف الصحي',
      },
      logos: ['assets/images/water-sector-governance/logos/6.svg'],
    },
    {
      title: { en: 'Water Reuse', ar: 'إعادة استخدام المياه' },
      logos: ['assets/images/water-sector-governance/logos/7.svg'],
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
}
