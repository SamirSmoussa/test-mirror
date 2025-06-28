import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaCardInfoComponent } from '../../../../_shared/dga-components/dga-card-info/dga-card-info.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';


interface Channel {
  title: ILocalizedItem;
  link: string;
  icon: string;
  inside: boolean;
  btnName: ILocalizedItem
}
@Component({
  selector: 'app-community-participation',
  standalone: true,
  imports: [CommonModule, RouterModule, ContentComponent, DgaPageContainerComponent, DgaCardInfoComponent, DgaButtonComponent],
  templateUrl: './community-participation.component.html',
  styleUrl: './community-participation.component.scss'
})
export class CommunityParticipationComponent {


  en = $localize`:@@en:en`
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },

  ];
  pageName: ILocalizedItem = {
    en: 'Community Participation',
    ar: 'المشاركة المجتمعية'
  };

  keywords: ILocalizedItem = {
    en: 'Community Participation, Public Engagement, Governance, Suggestions, Transparency, Saudi Water Authority, SWA',
    ar: 'المشاركة المجتمعية، المشاركة العامة، الحوكمة، المقترحات، الشفافية، الهيئة السعودية للمياه، SWA'
  };

  description: ILocalizedItem = {
    en: 'As part of its commitment to enhancing governance and community participation, the Saudi Water Authority enables visitors of its electronic platform to contribute directly to the decision-making process by submitting information and constructive proposals that aim to improve current and future services and projects. The Authority also provides secure and interactive communication channels that foster the exchange of innovative ideas, positively impacting institutional performance and transparency.',
    ar: 'حرصاً من الهيئة السعودية للمياه على تعزيز مبادئ الحوكمة والمشاركة المجتمعية، فإنها تُمكّن زوّار موقعها الإلكتروني من الإسهام المباشر في دعم عملية صنع القرار، من خلال تقديم معلومات ومقترحات جادة تصبّ في تحسين جودة الخدمات والمشاريع الحالية والمستقبلية. وتوفّر الهيئة قنوات تواصل إلكترونية آمنة وتفاعلية تتيح تبادل الأفكار الرائدة والبنّاءة بما ينعكس إيجاباً على مستوى الأداء المؤسسي والشفافية.'
  };

  constructor(private metaService: MetaTagsService
  ) {

  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  chanal: Channel[] = [
    // {
    //   title: {
    //     en: 'Services',
    //     ar: 'الخدمات'
    //   },
    //   link: '/services',
    //   icon: 'fa-solid fa-globe', // 🌐 خدمات إلكترونية
    //   inside: true
    // },
    // {
    //   title: {
    //     en: 'Public Data Request',
    //     ar: 'طلب بيانات عامة'
    //   },
    //   link: '/public-data-request',
    //   icon: 'fa-solid fa-database', // 🗃️ بيانات عامة
    //   inside: true
    // },
    // {
    //   title: {
    //     en: 'Request for Data Sharing',
    //     ar: 'طلب مشاركة البيانات'
    //   },
    //   link: '/open-data-request',
    //   icon: 'fa-solid fa-share-nodes', // 🔗 مشاركة بيانات
    //   inside: true
    // },
    // {
    //   title: {
    //     en: 'Rules, regulations and decisions',
    //     ar: 'الأنظمة واللوائح والقرارات'
    //   },
    //   link: '/regulations-rules',
    //   icon: 'fa-solid fa-scale-balanced', // ⚖️ لوائح وقرارات
    //   inside: true
    // },
    {
      title: {
        en: 'Channels of Communication',
        ar: 'قنوات التواصل'
      },
      link: '/communication-channels',
      icon: '../../../../../assets/images/dga-icons/customer-support.svg', // 💬 تواصل
      inside: true,
      btnName: {
        en: 'Contact Us',
        ar: 'تواصل معنا'
      }
    },
    {
      title: {
        en: 'Public Consultations',
        ar: 'مرئيات العموم'
      },
      link: 'https://eparticipation.my.gov.sa/e-consultations',
      icon: '../../../../../assets/images/dga-icons/license-third-party.svg',
      inside: false,
      btnName: {
        en: 'Visit',
        ar: 'زيارة'
      }
    },
    {
      title: {
        en: 'Visitor Satisfaction Feedback',
        ar: 'التغذية الراجعة لرضى الزوار'
      },
      link: '/visitor-satisfaction-feedback',
      icon: '../../../../../assets/images/dga-icons/user-group (1).svg',
      inside: true,
      btnName: {
        en: 'View',
        ar: 'عرض'
      }
    },
  ];





}
