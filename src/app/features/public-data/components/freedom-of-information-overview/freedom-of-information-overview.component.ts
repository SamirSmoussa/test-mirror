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
  ];
  overview: ILocalizedItem = {
    en: 'Overview of Freedom of Information',
    ar: 'لمحة عن حرية المعلومات'
  };
  pageName: ILocalizedItem = {
    en: 'Right to Access Information',
    ar: "حق الوصول إلى المعلومات"
  };

  keywords: ILocalizedItem = {
    en: 'Freedom of Information, Public Access, Transparency, Integrity, Open Governance, Saudi Water Authority, SWA',
    ar: 'حرية المعلومات، الوصول إلى المعلومات، الشفافية، النزاهة، الحوكمة المفتوحة، الهيئة السعودية للمياه، SWA'
  };

  description: ILocalizedItem = {
    en: `Freedom of Information refers to a set of rules and procedures that govern the exercise of the right to access public (non-confidential) information produced by public entities, regardless of its source, form, or nature, promoting the principles of transparency and integrity.`,

    ar: `تُعدّ حرية المعلومات مجموعة من الأحكام والإجراءات التي تنظم ممارسة حق الاطلاع على المعلومات العامة (غير المحمية) التي تنتجها الجهات العامة مهما كان مصدرها أو شكلها أو طبيعتها، تعزيزاً لمبدأ الشفافية والنزاهة.`
  };


  investmentData = [
    {
      title: {
        en: 'Transparency',
        ar: 'الشفافية'
      },
      content: {
        en: "The right to access information related to public entity activities to foster transparency",
        ar: "الحق في معرفة المعلومات المتعلقة بأنشطة الجهات العامة لتعزيز مبدأ الشفافية."
      },
      img: '../../assets/images/local-content-icon/icon6.svg'
    },

    {
      title: {
        en: 'Necessity and Proportionality',
        ar: 'الضرورة والتناسب'
      },
      content: {
        en: 'Access to information must not be restricted unless there is a clear, justified, and explicit reason.',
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
        en: 'All applicants are entitled to equal treatment without discrimination.',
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
