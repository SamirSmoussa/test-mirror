import { Component, OnInit } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { environment } from '../../../../../environments/environment';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';

interface File {
  title: ILocalizedItem;
  link: string;
}
interface Isteps {
  id: number;
  title: ILocalizedItem;
  description: ILocalizedItem;
  icon: string;
  files?: File[];
  links?: { title: ILocalizedItem; link: string }[]; // Define the links property
}

interface Icontent {
  icon: string;
  title: ILocalizedItem;
  link: string;
}
@Component({
  standalone: true,
  selector: 'app-Supplier-relations',
  templateUrl: './Supplier-relations.component.html',
  styleUrls: ['./Supplier-relations.component.scss'],
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    ContentComponent,
    DgaButtonComponent,
  ],
})
export class SupplierRelationsComponent implements OnInit {
  // Language settings
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

  cdn = environment.cdnUrl;

  // Navigation breadcrumbs
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  // Page title
  pageName: ILocalizedItem = {
    en: 'Supplier Relations',
    ar: 'علاقات الموردين',
  };

  // Page description
  description: ILocalizedItem = {
    en: 'The Saudi Water Authority seeks to build strong strategic relationships with suppliers, recognizing their role as key partners in achieving its goals. In line with its commitment to Saudi Vision 2030, the Authority supports localization initiatives to enhance the local economy and provide job opportunities for citizens. It also believes in the importance of effective and sustainable partnerships to ensure the delivery of high-quality water services, with a focus on innovation and continuous development that achieves sustainable development and serves the community efficiently and effectively.',

    ar: 'تسعى الهيئة السعودية للمياه إلى بناء علاقات استراتيجية راسخة مع الموردين، إدراكاً لدورهم كشركاء أساسيين في تحقيق أهدافها. وانطلاقاً من التزامها برؤية المملكة 2030، تدعم الهيئة مبادرات التوطين لتعزيز الاقتصاد المحلي وتوفير فرص عمل للمواطنين. كما تؤمن بأهمية الشراكة الفعّالة والمستدامة لضمان تقديم خدمات مائية عالية الجودة، مع الحرص على الابتكار والتطوير المستمر بما يحقق التنمية المستدامة ويخدم المجتمع بكفاءة وفاعلية.',
  };

  keywords: ILocalizedItem = {
    en: 'supplier registration, authority registration, SWCC registration, supplier registration with the Authority, supplier registration with SWCC, supplier registration with Desalination, supplier portal login (Authority), supplier portal login (SWCC), supplier portal login (Desalination), how to register with the Saudi Water Authority, how to register with SWCC, how to qualify with the Saudi Water Authority, how to qualify with SWCC, Authority qualification, SWCC qualification, desalination qualification, Authority tenders, SWCC tenders, desalination tenders, supplier services at the Saudi Water Authority, supplier services at SWCC, supplier relations at the Saudi Water Authority, supplier relations at SWCC, Water Authority suppliers, SWCC suppliers',
    ar: 'تسجيل الهيئة، تسجيل التحلية، تسجيل الموردين بالهيئة، تسجيل الموردين بالتحلية، تسجيل الموردين بتحلية المياه، الدخول للتسجيل بالهيئة، الدخول للتسجيل بالتحلية، الدخول للتسجيل بتحلية المياه، طريقة التسجيل مع الهيئة السعودية للمياه، طريقة التسجيل مع تحلية المياه، طريقة التأهيل بالهيئة السعودية للمياه، طريقة التأهيل بتحلية المياه، تأهيل الهيئة، تأهيل التحلية، تأهيل تحلية المياه، منافسات الهيئة، منافسات التحلية، منافسات تحلية المياه، خدمات الموردين بالهيئة السعودية للمياه، خدمات الموردين بتحلية المياه، علاقات الموردين بالهيئة السعودية للمياه، علاقات الموردين بتحلية المياه، موردي هيئة المياه، موردي التحلية',
  };

  steps: Isteps[] = [
    {
      id: 1,
      title: {
        en: 'Submit Qualification Requirements',
        ar: 'تقديم متطلبات التأهيل',
      },
      description: {
        en: 'Upload the required documents and sign the conflict of interest disclosure form.',
        ar: 'رفع الوثائق المطلوبة والتوقيع على نموذج الإفصاح عن تضارب المصالح.',
      },
      icon: '../../../../../assets/images/dga-icons/req.svg',
      files: [
        {
          title: {
            en: 'Qualification Requirements for the Saudi Water Authority',
            ar: 'متطلبات التأهيل للهيئة السعودية للمياه',
          },
          link:
            this.cdn +
            'Reports/Qualification_Requirements_for_the_Saudi_Water_Authority_v3_1.pdf',
        },
      ],
    },

    {
      id: 2,
      title: {
        en: 'Acceptance of Supplier Code of Conduct',
        ar: 'الموافقة على قواعد السلوك الخاصة بالموردين',
      },
      description: {
        en: 'Review the Supplier Code of Conduct and approve the declaration below.',
        ar: 'الاطلاع على قواعد السلوك الخاصة بالموردين والموافقة على الإقرار أدناه. ',
      },
      icon: '../../../../../assets/images/dga-icons/acc.svg',
      files: [
        {
          title: {
            en: 'Supplier Code of Conduct Document',
            ar: 'وثيقة قواعد السلوك الخاصة بالمُورّدين',
          },
          // link: this.cdn + `Reports/Suppliers_Code_of_Conduct_Document.pdf`,
          link:
            this.cdn +
            `Reports/${
              this.language === 'ar' ? 'supplier_report_ar' : 'supplierReportEn'
            }.pdf`,
        },
      ],
    },

    {
      id: 3,
      title: {
        en: 'Create Supplier Account in SAP Ariba',
        ar: 'إنشاء حساب مُورّد في SAP Ariba',
      },
      description: {
        en: 'Register on SAP Ariba to create a new supplier account or log in and ensure banking information is updated.',
        ar: 'التسجيل في منصة SAP Ariba لإنشاء حساب مورد جديد أو تسجيل دخول والتأكد من تحديث البيانات البنكية.',
      },
      icon: '../../../../../assets/images/dga-icons/sap.svg',
      files: [
        {
          title: {
            en: 'Guideline for Supplier Registration in SAP Ariba',
            ar: 'الدليل الإرشادي لتسجيل الموردين في SAP Ariba',
          },
          link:
            this.cdn +
            'Reports/Guideline_for_Supplier_Registration_in_SAP_Ariba1.pdf',
        },
        {
          title: {
            en: 'Guide for Updating Banking Information in SAP Ariba',
            ar: 'دليل تحديث البيانات البنكية في SAP في SAP Ariba',
          },
          link:
            this.cdn + 'Reports/Guide_to_Updating_Bank_Information_in_SAP.pdf',
        },
      ],
      links: [
        {
          title: { en: 'Create Supplier Account', ar: 'إنشاء حساب مورد' },
          link: 'https://s1.mn2.ariba.com/Sourcing/Main/aw?awh=r&awssk=aCK0QguBh08xj79X&realm=swcc&dard=1#b0',
          // link: 'https://www.swcc.gov.sa/ar/Pages/Index/SupplierSystem',
        },
        {
          title: { en: 'Log In', ar: 'تسجيل الدخول' },
          link: 'https://service.ariba.com/Supplier.aw/109547049/aw?awh=r&awssk=Uj0RaB2E&dard=1',
          // link: 'https://service.ariba.com/Supplier.aw/109547049/aw?awh=r&awssk=Uj0RaB2E&dard=1',
        },
      ],
    },
  ];

  ContactUs: Icontent[] = [
    {
      icon: '../../../../../assets/images/dga-icons/logout-03.png',
      title: {
        en: 'Registration Inquiries',
        ar: 'استفسارات متعلقة بالتسجيل',
      },
      link: 'vendors@swa.gov.sa',
    },

    {
      icon: '../../../../../assets/images/dga-icons/user-list.png',
      title: {
        en: 'Pre-Qualification',
        ar: 'التأهيل',
      },
      link: 'PQDEPT@swa.gov.sa',
    },

    {
      icon: '../../../../../assets/images/dga-icons/shopping-bag-02.png',
      title: {
        en: 'Procurement Department',
        ar: 'إدارة المشتريات',
      },
      link: 'PurchasingDpt@swa.gov.sa',
    },

    {
      icon: '../../../../../assets/images/dga-icons/file-02.png',
      title: {
        en: 'Contracts Department',
        ar: 'إدارة العقود',
      },
      link: 'Contract@swa.gov.sa',
    },

    {
      icon: '../../../../../assets/images/dga-icons/flag-02.png',
      title: {
        en: 'General Department of Local Content',
        ar: 'الإدارة العامة للمحتوى المحلي',
      },
      link: 'LCD@swa.gov.sa',
    },
  ];

  constructor(private metaService: MetaTagsService) {}

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }
}
