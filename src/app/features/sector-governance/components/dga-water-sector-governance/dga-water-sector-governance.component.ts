import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, OnInit, Inject, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaCardInfoComponent } from "../../../../_shared/dga-components/dga-card-info/dga-card-info.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { IOperations } from "./IOperations.interface";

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
      title: { en: 'Water sector system', ar: 'قطاع المياه' },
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
    ar: 'الإستراتيجية والسياسات ',

  };
  strategyAndPolicies = [
    {
      title: {
        en: 'National Water Strategy',
        ar: 'إستراتيجية المياه الوطنية',
      },
      img: '../../assets/images/dga-icons/give-blood.svg'
    },
    {
      title: {
        en: 'Long-term Supply and Demand Plan',
        ar: 'خطة العرض والطلب طويلة المدى',
      },
      img: '../../assets/images/dga-icons/computer-programming-02.svg'
    },
    {
      title: {
        en: 'Water Mix',
        ar: 'مزيج المياه',
      },
      img: '../../assets/images/dga-icons/water-energy.svg'
    },
    {
      title: {
        en: 'Water Sector Policies',
        ar: 'سياسات قطاع المياه',
      },
      img: '../../assets/images/dga-icons/check-list.svg'
    },
    {
      title: {
        en: 'Water Sector Balance Sheet',
        ar: 'حساب موازنة قطاع المياه',
      },
      img: '../../assets/images/dga-icons/payment-02 2.svg'
    }
  ];


  // Regulatory and Planning Oversight
  regulatoryAndPlanningOversightTitle: ILocalizedItem = {
    en: 'Regulatory and Planning Oversight',
    ar: 'الإشراف التنظيمي والتخطيطي',
  };

  regulatoryAndPlanningOversight1 = [
    {
      title: {
        en: 'Guidelines and Regulations',
        ar: 'الأدلة واللوائح التنظيمية',
      },
      img: '../../assets/images/dga-icons/document-validation.svg'
    },
    {
      title: {
        en: 'Licenses and Permits',
        ar: 'التراخيص والتصاريح',
      },
      img: '../../assets/images/dga-icons/certificate-01.svg'
    },
    {
      title: {
        en: 'Water Projects Portfolio Management',
        ar: 'إدارة محافظ مشاريع المياه',
      },
      img: '../../assets/images/dga-icons/water-energy.svg'
    },
    {
      title: {
        en: 'Technical Standards and Operating Codes',
        ar: 'المعايير الفنية والأكواد التشغيلية',
      },
      img: '../../assets/images/dga-icons/check-list.svg'
    },
    {
      title: {
        en: 'Research, Development, and Applied Solutions Support',
        ar: 'دعم البحث والتطوير والحلول التطبيقية',
      },
      img: '../../assets/images/dga-icons/file-search.svg'
    },
    {
      title: {
        en: 'Compliance and Water Quality Monitoring',
        ar: 'مراقبة الامتثال وجودة المياه',
      },
      img: '../../assets/images/dga-icons/chart-breakout-square.svg'
    },
    {
      title: {
        en: 'Revenue and Definitions Requirements',
        ar: 'متطلبات الإيرادات والتعريفات',
      },
      img: '../../assets/images/dga-icons/give-blood.svg'
    },
    {
      title: {
        en: 'Strengthening sector capabilities',
        ar: 'تعزيز قدرات القطاع',
      },
      img: '../../assets/images/dga-icons/nano-technology.svg'
    },
    {
      title: {
        en: 'Consumer Protection and Licensees',
        ar: 'حماية المستهلك والمرخص لهم',
      },
      img: '../../assets/images/dga-icons/user-shield-01.svg'
    },
    {
      title: {
        en: 'Water Security Management',
        ar: 'إدارة الأمن المائي',
      },
      img: '../../assets/images/dga-icons/water-energy.svg'
    },
    {
      title: {
        en: 'Support for Localization and Economic Development',
        ar: 'دعم التوطين والتنمية الإقتصادية',
      },
      img: '../../assets/images/dga-icons/chart-line-data-02.svg'
    },
    {
      title: {
        en: 'Integrated Planning for Infrastructure',
        ar: 'التخطيط التكاملي للبنية التحتية',
      },
      img: '../../assets/images/dga-icons/nano-technology.svg'
    },
    {
      title: {
        en: 'Monitoring Performance Indicators and Financial Sustainability of the Sector',
        ar: 'مراقبة مؤشرات الأداء والاستدامة الماليه للقطاع',
      },
      img: '../../assets/images/dga-icons/presentation-online.svg'
    },
    {
      title: {
        en: 'Management and Automation of Water System Data',
        ar: 'إدارة وأتمتة بيانات منظومة المياه',
      },
      img: '../../assets/images/dga-icons/support.svg'
    },
    {
      title: {
        en: 'Environmental, Social, and Governance Practices',
        ar: 'الممارسات البيئية والاجتماعية والحكومة',
      },
      img: '../../assets/images/dga-icons/green.svg'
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
        // 'assets/images/water-sector-governance/logos/3.svg',
        // 'assets/images/water-sector-governance/logos/8.svg',
        // 'assets/images/water-sector-governance/logos/1.svg',
        'assets/images/water-sector-governance/logos/swcc.svg',



      ],
    },
    {
      title: { en: 'Transmission and Storage', ar: 'النقل والتخزين' },
      logos: ['assets/images/water-sector-governance/logos/WTCO_Logo_CMYK.svg'],
    },
    {
      title: {
        en: 'Distribution & Wastewater Treatment',
        ar: 'التوزيع و معالجة مياه الصرف الصحي',
      },
      logos: ['assets/images/water-sector-governance/logos/nwc.png'],
    },
    {
      title: { en: 'Water Reuse', ar: 'إعادة استخدام المياه' },
      logos: ['assets/images/water-sector-governance/logos/المؤسسة_العامة_للري.png'],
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
