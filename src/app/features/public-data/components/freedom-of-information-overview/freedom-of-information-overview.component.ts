import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaCardInfoComponent } from '../../../../_shared/dga-components/dga-card-info/dga-card-info.component';
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
interface Step {
  type: string;
  title: string;
  description: string;
  details?: string[];
  color?: string;
}

interface DetailedContentSection {
  id: number;
  title: string;
  description?: string;
  steps?: Step[];
}
@Component({
  selector: 'app-freedom-of-information-overview',
  standalone: true,
  imports: [CommonModule, RouterModule, ContentComponent, DgaPageContainerComponent, DgaCardInfoComponent, DgaButtonComponent],
  templateUrl: './freedom-of-information-overview.component.html',
  styleUrl: './freedom-of-information-overview.component.scss'
})
export class FreedomOfInformationOverviewComponent {

  en = $localize`:@@en:en`
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: ' مركز المعلومات' },
      link: { path: '' },
    },
  ];
  pageName: ILocalizedItem = {
    en: 'Overview of Freedom of Information',
    ar: 'لمحة عن حرية المعلومات'
  };

  keywords: ILocalizedItem = {
    en: 'Freedom of Information, Public Access, Transparency, Integrity, Open Governance, Saudi Water Authority, SWA',
    ar: 'حرية المعلومات، الوصول إلى المعلومات، الشفافية، النزاهة، الحوكمة المفتوحة، الهيئة السعودية للمياه، SWA'
  };

  description: ILocalizedItem = {
    en: 'Freedom of Information refers to the set of rules and procedures that govern the right to access public (non-protected) information produced by public entities—regardless of its source, form, or nature—in order to promote the principles of transparency and integrity.',
    ar: 'تُعدّ حرية المعلومات مجموعة من الأحكام والإجراءات التي تنظم ممارسة حق الاطلاع على المعلومات العامة (غير المحمية) التي تنتجها الجهات العامة مهما كان مصدرها أو شكلها أو طبيعتها؛ تعزيزاً لمبدأ الشفافية والنزاهة.'
  };


  investmentData = [
    {
      title: {
        en: 'Transparency',
        ar: 'الشفافية'
      },
      content: {
        en: 'The right to access information related to public entities’ activities to promote the principle of transparency.',
        ar: 'الحق في معرفة المعلومات المتعلقة بأنشطة الجهات العامة لتعزيز مبدأ الشفافية.'
      },
      img: '../../assets/images/local-content-icon/icon6.svg'
    },

    {
      title: {
        en: 'Necessity and Proportionality',
        ar: 'الضرورة والتناسب'
      },
      content: {
        en: 'Access to or restriction of data must only be limited by justified, clear, and explicit constraints.',
        ar: 'ألّا يُقيّد الاطلاع على البيانات أو الحصول عليها إلا بقيود مبررة وواضحة وصريحة.'
      },
      img: '../../assets/images/public-data/work-alert.svg'
    },

    {
      title: {
        en: 'Equality',
        ar: 'المساواة'
      },
      content: {
        en: 'All applicants must be treated equally and without discrimination.',
        ar: 'التعامل مع جميع مقدمي الطلبات على أساس المساواة وعدم التمييز.'
      },
      img: '../../assets/images/public-data/justice-scale-02.svg'
    },

    {
      title: {
        en: 'Disclosure',
        ar: 'الإفصاح'
      },
      content: {
        en: 'Public information is presumed accessible. Every individual has the right to access non-classified and unrestricted public information, without the need to demonstrate a specific status or interest.',
        ar: 'وهو الأصل في المعلومات العامة، لكل فرد الحق في الاطلاع على المعلومات العامة غير المصنفة على إحدى درجات السرية أو المقيدة، وليس بالضرورة أن يتمتع بحيثية معينة.'
      },
      img: '../../assets/images/public-data/book-open-02.svg'
    }
  ];



  // Fix 2: Update your data structure to be consistent
  detailedArabicContent: DetailedContentSection[] = [
    {
      id: 1,
      title: "تعبئة نموذج طلب بيانات عامة",
      description: "قم بتعبئة النموذج بالمعلومات الطلوبة، وتأكد من إدخال جميع البيانات والمعلومات المتعلقة بالطالب، ثم أرسل الطلب."
    },
    {
      id: 2,
      title: "استلام الطلب من قبل مكتب إدارة البيانات",
      description: "يقوم مكتب إدارة البيانات، خلال فترة زمنية محددة (30 يوماً) بـاستلام طلب الاطلاع أو الحصول على المعلومات العامة، تم إيجاد إحدى الإقرارات التالية:",
      steps: [
        {
          type: "approval",
          title: "الموافقة",
          description: "الحصول على الموافقة على طلب الإتاحة والوصول إلى المعلومات والحصول عليها كلياً أو جزئياً، ويُعتبر الرفض عدم الحصول على الموافقة. وإتاحة هذه المعلومات للفرد خلال فترة زمنية لا تتجاوز (10) أيام عمل من تاريخ استلام الرسوم.",
          color: "green" // Add missing color property
        },
        {
          type: "rejection",
          title: "الرفض",
          description: "رفض طلب الإتاحة، ويُعتبر مقدم الطلب بالرفض حينياً أو إلكترونياً خلال فترة زمنية لا تتجاوز (10) أيام عمل من تاريخ اتخاذ القرار، ويستثنى الإشعار المعلومات التالية:",
          details: [
            "تحديد ما إذا كان رفض الطلب كلياً أو جزئياً.",
            "أسباب الرفض إن أمكن ذلك.",
            "الحق في التظلم على هذا الرفض وكيفية ممارسة هذا الحق."
          ],
          color: "red"
        },
        {
          type: "extension",
          title: "التمديد",
          description: "حيث يتم تمديد طلب الإتاحة في حال عدم إمكانية معالجة طلب الوصول إلى المعلومات أو الحصول عليها في الوقت المحدد، ويسمح إشعار مقدم الطلب بتمديد الفترة التي سيتم تحديدها بحسب حجم وطبيعة المعلومات المطلوبة، ويتزود الفرد بالمعلومات التالية:",
          details: [
            "إشعار التمديد والتاريخ المتوقع فيه إكمال الطلب.",
            "أسباب التأخير.",
            "الحق في التظلم على هذا التمديد وكيفية ممارسة هذا الحق."
          ],
          color: "orange"
        },
        {
          type: "availability",
          title: "الإتاحة",
          description: "إشعار مقدم الطلب حينياً أو إلكترونياً بأن المعلومات المطلوبة متاحة على موقع الهيئة، أو ليست ضمن اختصاصها، حيث سيتضمن الإشعار المعلومات التالية:",
          details: [
            "يتم الإشعار على رسالا إلى البيانات المطلوبة متاحة على موقع الهيئة، أو ليست ضمن اختصاصها.",
            "الحق في التظلم على هذا الإشعار وكيفية ممارسة هذا الحق."
          ],
          color: "blue"
        }
      ]
    },
    {
      id: 3,
      title: "آلية انتظار الرد",
      description: "في حال اعتماد الطلب، ستتم مراجعته ودراسة إمكانية توفير المعلومات المطلوبة مقدم الطلب من خلال:",
      steps: [
        {
          type: "approval",
          title: "خطوات التحقق",
          description: "",
          details: [
            "التحقق من هوية الأفراد قبل منحهم حق الاطلاع على المعلومات أو الحصول عليها.",
            "التحقق من مشروعية الغرض من طلب إتاحة البيانات.",
            "التحقق من تصنيف البيانات المطلوبة حسب سياسة التصنيف."
          ],
          color: "green" // Add missing color property
        }
      ]
    },
    {
      id: 4,
      title: "آلية مراجعة الرد",
      description: "يتم إرسال طلب الاطلاع أو الحصول على المعلومات العامة إلى الوكالات/ الإدارات الفنية حسب نوع الطلب، للمراجعة والتحقق من مواءمة الطلوب مع البيانات المقدمة في الطلب."
    },
    {
      id: 5,
      title: "آلية الاستئناف",
      description: "عند رغبة الفرد في التظلم على رفض الطلب أو التمديد، يمكنه تقديم إشعار خطي أو إلكتروني بالتظلم إلى مكتب إدارة البيانات في الهيئة على البريد الإلكتروني DMO@SWA.GOV.SA خلال فترة زمنية لا تتجاوز (10) أيام عمل من استلامه قرار الرفض."
    }
  ];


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

  getStepClasses(type: string): string {
    const baseClasses = 'bg-gray-50';

    switch (type) {
      case 'approval':
        return `${baseClasses} border-green-500 bg-green-50`;
      case 'rejection':
        return `${baseClasses} border-red-500 bg-red-50`;
      case 'extension':
        return `${baseClasses} border-orange-500 bg-orange-50`;
      case 'availability':
        return `${baseClasses} border-blue-500 bg-blue-50`;
      default:
        return `${baseClasses} border-gray-300`;
    }
  }

  getStepTitleClass(type: string): string {
    switch (type) {
      case 'approval':
        return 'text-green-700';
      case 'rejection':
        return 'text-red-700';
      case 'extension':
        return 'text-orange-700';
      case 'availability':
        return 'text-blue-700';
      default:
        return 'text-gray-700';
    }
  }

}
