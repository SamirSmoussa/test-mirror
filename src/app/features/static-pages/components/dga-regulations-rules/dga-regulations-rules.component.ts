import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../../core/services/url.service';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../../../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import {
  UnifiedPaginationComponent,
  PaginationConfig,
  PaginationEvent,
} from '../../../../_shared/dga-components/unified-pagination/unified-pagination.component';
import { environment } from '../../../../../environments/environment';
import Fuse from 'fuse.js';

@Component({
  selector: 'app-dga-regulations-rules',
  templateUrl: './dga-regulations-rules.component.html',
  styleUrls: ['./dga-regulations-rules.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    DgaToggleButtonGroupComponent,
    SearchInputComponent,
    DgaButtonComponent,
    FormsModule,
    ReactiveFormsModule,
    UnifiedPaginationComponent,
  ],
})
export class DgaRegulationsRulesComponent implements OnInit {
  en = $localize`:@@en:en`;
  cdn = environment.cdnUrl;
  language: string = $localize`:@@en:en`;

  // Data arrays
  allRules: any[] = []; // All rules from the original list
  filteredRules: any[] = []; // Rules after filtering by category and search
  paginatedRules: any[] = []; // Rules displayed on current page

  // Filters and categories
  selectedTab: string = 'All';
  itemsPerPage = 10;

  // Pagination configuration for UnifiedPaginationComponent
  paginationConfig: PaginationConfig = {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    itemsPerPage: 10,
    hasNext: false,
    hasPrevious: false,
    language: 'en', // Will be set based on current language
    showPageInfo: true,
    maxVisiblePages: 5,
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About the Authority', ar: 'عن الهيئة' },
    },
  ];

  categories = [
    {
      value: 'All',
      label: this.en === 'en' ? 'All' : 'الكل',
    },
    {
      value: 'Regulations and rules',
      label: this.en === 'en' ? 'Regulations and rules' : 'الأنظمة واللوائح',
    },
    {
      value: 'Decisions',
      label: this.en === 'en' ? 'Decisions' : 'القرارات',
    },
    {
      value: 'Guides, Rules and Regulatory Frameworks',
      label:
        this.en === 'en'
          ? 'Guides, Rules and Regulatory Frameworks'
          : 'الأدلة والقواعد والأطر التنظيمية',
    },
    {
      value: 'Codes and Standards',
      label: this.en === 'en' ? 'Codes and Standards' : 'الأكواد والمعايير',
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Rules, regulations and decisions',
    ar: 'الأنظمة واللوائح والقرارات',
  };

  form = this.fb.group({
    search: [''],
  });

  ruleList = [
    {
      external: true,
      TitleAr: 'الدليل الإرشادي للاقتصاد الدائري في قطاع المياه',
      TitleEn:
        'Circular Economy for Water Value Efficiency',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id:
        this.en === 'ar'
          ? this.cdn +
          'Reports/Arabic_version_11_4%20original_2.pdf'
          : this.cdn +
          'Reports/FO62901269AC6_English_version%20_Revision.pdf',
    },
    {
      external: true,
      TitleAr: 'دليل تقديم خدمات المياه والصرف الصحي',
      TitleEn:
        'Water and Wastewater Services Delivery Guide',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id:
        this.cdn +
        'Reports/Water_Wastewater_Delivery_Guide_1.5.pdf',
    },
    {
      external: true,
      TitleAr: 'دليل فحص عدادات المياه',
      TitleEn: 'Water Meter Inspection Guide',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id: this.cdn + 'Reports/Water_Meter_Inspection_Guide_2025.pdf',
    },

    {
      external: this.en === 'ar' ? false : true,
      id:
        this.en === 'ar'
          ? 'Regulations_Governing_the_Licensee’s_Compliance_in_Providing_Water_Services'
          : this.cdn +
          'Reports/Regulations_Governing_the_Licensee%E2%80%99s_Compliance_in_Providing_Water_Services.pdf',
      TitleAr: 'قواعد التزام المرخص له بأنشطة تقديم خدمات المياه',
      TitleEn:
        'Regulations Governing the Licensee’s Compliance in Providing Water Services',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
    },

    {
      external: this.en === 'ar' ? false : true,

      id:
        this.en === 'ar'
          ? 'Regulations_for_the_Provision_of_Water_and_Wastewater_Services_to_Approved_Developments_and_Development_Projects'
          : this.cdn +
          'Reports/Rules_for_the_Provision_of_Water_and_Wastewater_Services_to_Approved_Plans_and_Development_Projects.pdf',
      TitleAr:
        'قواعد إيصال خدمات المياه والصرف الصحي للمخططات المعتمدة والمشاريع التنموية',
      TitleEn:
        'Rules for the Provision of Water and Wastewater Services to Approved Plans and Development Projects',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
    },

    {
      external: true,
      TitleAr: 'الدليل الإرشادي لخدمة تصعيد الشكاوى',
      TitleEn: 'Complaints Escalation Service Guide',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id:
        this.en === 'ar'
          ? this.cdn +
          'Reports/Guidelines_Manual_for_the_Complaint_Escalation_Service.pdf'
          : this.cdn +
          'Reports/Guidelines_Manual_for_the_Complaint_Escalation_Service_en.pdf',
    },
    {
      external: true,
      TitleAr: 'دليل مصطلحات قطاع المياه',
      TitleEn: 'Water Sector Terminology Guide',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id:
        this.cdn +
        'Reports/Water_Sector_Terminology_Guide_with_Glossary_List_29.pdf',
    },
    {
      external: true,
      TitleAr:
        'الدليل الإرشادي للإفصاح عن ممارسات الاستدامة (ESG) في قطاع المياه',
      TitleEn:
        'Guidelines for ESG Sustainability Practices Disclosure in the Water Sector',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id:
        this.cdn +
        'Reports/The_Guidance_Manual_for_Disclosure_of_Sustainability_Practices(ESG).pdf',
    },
    {
      external: true,
      TitleAr: 'الدليل الاسترشادي للالتزام البيئي في قطاع المياه',
      TitleEn: 'Guidance Manual For Environmental Compliance In The Water Sector',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id: this.en === "ar"
        ? this.cdn +
        'Reports/Guidance_Manual_for_Environmental_Compliance_in_the_Water_Sector.pdf'
        : this.cdn +
        'Reports/Guidance_Manual_For_Environmental_Compliance_In_The_Water_Sector.pdf',
    },

    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? 'Rules_and_Conditions_for_Off-Grid_Water_Distribution_Activities' : this.cdn + 'Reports/Rules_and_Conditions_for_the_Off-Grid_Water_Distribution_Activities_License.pdf',
      TitleAr: 'قواعد وشروط مزاولة نشاط توزيع المياه اللاشبكية',
      TitleEn:
        'Rules and Conditions for the Off-Grid Water Distribution Activities License',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
    },

    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? 'Rules_and_Conditions_for_the_License_to_Collect_and_Transport_Wastewater' : this.cdn + 'Reports/Rules_and_Conditions_for_the_Wastewater_Collection_and_Transportation_License.pdf',
      TitleAr: 'قواعد وشروط رخصة تجميع ونقل مياه الصرف الصحي',
      TitleEn:
        'Rules and Conditions for the Wastewater Collection and Transportation License',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
    },

    // {
    //   external: false,

    //   id: 'Executive_Regulations_of_the_Water_Law_for_Regulating_Service_Provision_Activities',
    //   TitleAr:
    //     'اللائحة التنفيذية لنظام المياه الخاصة بتنظيم أنشطة تقديم الخدمة',
    //   TitleEn:
    //     'Executive Regulations of the Water Law for Regulating Service Provision Activities',
    //   categoryAr: 'الأنظمة واللوائح',
    //   categoryEn: 'Regulations and rules',
    // },

    // {
    //   external: false,

    //   id: 'Regulatory_Framework_for_Off-Grid_Water_Services',
    //   TitleAr: 'الإطار التنظيمي لخدمات المياه اللاشبكية',
    //   TitleEn: 'Regulatory Framework for Off-Grid Water Services',
    //   categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
    //   categoryEn: 'Guides, Rules and Regulatory Frameworks',
    // },

    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? 'water_distribution_activity_code' : this.cdn + 'Reports/Water_Distribution_Activity_Code.pdf',
      TitleAr: 'كود نشاط توزيع المياه',
      TitleEn: 'Water Distribution Activity Code',
      categoryAr: 'الأكواد والمعايير',
      categoryEn: 'Codes and Standards',
    },

    // {
    //   external: false,

    //   id: 'procedural_rules_for_monitoring_quality_standards_of_unbottled_drinking-water',
    //   TitleAr: 'القواعد الإجرائية لمراقبة معايير جودة مياه الشرب غير المعبأة',
    //   TitleEn:
    //     'Procedural Rules for Monitoring Quality Standards of Unbottled Drinking Water',
    //   categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
    //   categoryEn: 'Guides, Rules and Regulatory Frameworks',
    // },

    {
      external: false,

      id: 'code_for_the_transmission_of_desalinated_and_treated-water',
      TitleAr: 'كود نقل المياه المحلاة والمنقاة',
      TitleEn: 'Code for the Transmission of Desalinated and Treated Water',
      categoryAr: 'الأكواد والمعايير',
      categoryEn: 'Codes and Standards',
    },

    // {
    //   external: false,

    //   id: 'rules_document_for_the_provision_of_water_and_wastewater_services_to_approved-developments',
    //   TitleAr: 'وثيقة قواعد إيصال خدمات المياه والصرف الصحي للمخططات المعتمدة',
    //   TitleEn: 'Rules Document for the Provision of Water and Wastewater Services to Approved Developments',
    //   categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
    //   categoryEn: 'Guides, Rules and Regulatory Frameworks',
    // },

    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? "1" : this.cdn + 'Reports/Council_of_Ministers_Resolution_No._%28918%29%2C_dated_28101445H_%28The_Regulatory_Arrangements_of_Saudi_Water_Authority%29.pdf',
      TitleAr:
        'قرار مجلس الوزراء رقم (918)، بتاريخ 28/ 10/ 1445هـ، والترتيبات التنظيمية للهيئة السعودية للمياه',
      TitleEn:
        'Council of Ministers Resolution No. (918), dated 28/10/1445H (The Regulatory Arrangements of Saudi Water Authority)',
      categoryAr: 'القرارات',
      categoryEn: 'Decisions',
    },
    {
      external: false,

      id: '2',
      TitleAr: 'نظام المياه لعام 1441هـ',
      TitleEn: 'Water Law 1441H',
      categoryAr: 'الأنظمة واللوائح',
      categoryEn: 'Regulations and rules',
    },
    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? "Rules_for_determining_repair_costs_for_lost_utility_benefits" : this.cdn + 'Reports/Regulatory_Controls_on_the_Determination_of_Repair_Costs_and_the_Assessment_of_Compensation_for_Utility_Loss.pdf',
      TitleAr:
        'الضوابط الخاصة بتحديد تكاليف الإصلاح، وتقدير التعويضات عن المنفعة التي فقدها المرفق',
      TitleEn:
        'Regulatory Controls on the Determination of Repair Costs and the Assessment of Compensation for Utility Loss',
      categoryAr: 'الأنظمة واللوائح',
      categoryEn: 'Regulations and rules',
    },
    // {
    //   id: '3',
    //   TitleAr: 'المرسوم الملكي رقم (68) وتاريخ 28/5/1444هـ القاضي بتمديد المدة المحددة في المادة (73) من نظام المياه لعام 1441هـ سنة إضافية',
    //   TitleEn: 'Royal Decree No. (68) dated 28/5/1444H extending the period specified in Article (73) of the Water Law of 1441H by an additional year',
    //   categoryAr: 'الأنظمة واللوائح',
    //   categoryEn: 'Regulations and rules',
    // },
    // {
    //   id: '4',
    //   TitleAr: 'قرار مجلس الوزراء رقم (32) وتاريخ 11/1/1441هـ',
    //   TitleEn: 'Council of Ministers Resolution No. (32), dated 11/1/1441H',
    //   categoryAr: 'القرارات',
    //   categoryEn: 'Decisions',
    // },
    // {
    //   id: '5',
    //   TitleAr: 'قرار مجلس الوزراء رقم (652) وتاريخ 22/11/1443هـ',
    //   TitleEn: 'Council of Ministers Resolution No. (652), dated 22/11/1443H',
    //   categoryAr: 'القرارات',
    //   categoryEn: 'Decisions',
    // },
    {
      external: false,

      id: '6',
      TitleAr: 'الاستراتيجية الوطنية للمياه لعام 1439هـ',
      TitleEn: 'National Water Strategy 1439H',
      categoryAr: 'القرارات',
      categoryEn: 'Decisions',
    },
    // {
    //   id: '7',
    //   TitleAr: 'اللائحة التنفيذية لحماية مرافق المؤسسة العامة لتحلية المياه المالحة لعام 1414هـ',
    //   TitleEn: 'Executive Regulations for the Protection of the Facilities of the Saline Water Conversion Corporation for 1414H',
    //   categoryAr: 'الأنظمة واللوائح',
    //   categoryEn: 'Regulations and rules',
    // },
    // {
    //   id: '8',
    //   TitleAr: 'تعديل المادة (9-2) من اللائحة التنفيذية لحماية مرافق المؤسسة العامة لتحلية المياه المالحة لعام 1414هـ',
    //   TitleEn: 'Amendment of Article (9-2) of the Executive Regulations for the Protection of the Facilities of the Saline Water Conversion Corporation',
    //   categoryAr: 'القرارات',
    //   categoryEn: 'Decisions',
    // },
    // {
    //   id: '9',
    //   TitleAr: 'توجيهات بشأن الإستراتيجية الوطنية للمياه',
    //   TitleEn: 'Guidelines Regarding the National Water Strategy',
    //   categoryAr: 'الأنظمة واللوائح',
    //   categoryEn: 'Regulations and rules',
    // },
    // {
    //   id: '10',
    //   TitleAr: 'دليل تقديم خدمات المياه والصرف الصحي',
    //   TitleEn: 'Guide for Water and Sanitation Services Provision',
    //   categoryAr: 'القرارات',
    //   categoryEn: 'Decisions',
    // },

    // {
    //   id: '11',
    //   TitleAr: 'شروط وضوابط إصدار رخص المياه السطحية وتصنيف مخالفاتها',
    //   TitleEn: 'Conditions and Regulations for Issuing Surface Water Licenses and Classifying Violations',
    //   categoryAr: 'الأنظمة واللوائح',
    //   categoryEn: 'Regulations and rules',
    // },
    // {
    //   id: '12',
    //   TitleAr: 'شروط وضوابط إصدار رخص (استخدام) مصادر المياه الجوفية (الآبار) وتصنيف مخالفاتها',
    //   TitleEn: 'Conditions and Regulations for Issuing Licenses for the Use of Groundwater Sources (Wells) and Classifying Violations',
    //   categoryAr: 'القرارات',
    //   categoryEn: 'Decisions',
    // }
    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? "13" : this.cdn + 'Reports/High%20_Order_No._%2832508%29%2C_dated_471439H.pdf',
      TitleAr:
        'الأمر السامي رقم 32508، بتاريخ 4/ 7/ 1439هـ، بشأن توجيهات الإستراتيجية​ الوطنية للمياه',
      TitleEn: 'High Order No. (32508), dated 4/7/1439H',
      categoryAr: 'القرارات',
      categoryEn: 'Decisions',
    },
    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? "14" : this.cdn + 'Reports/Rules_for_Detecting%2C_Documenting%2C_and_Investigating_Violations_of_the_Water_Law_Provisions_within_the_Authority’s_Jurisdiction.pdf',
      TitleAr:
        'قواعد ضبط وإثبات مخالفات أحكام نظام المياه المتعلقة باختصاصات الهيئة، والتحقيق​ فيها',
      TitleEn:
        'Rules for Detecting, Documenting, and Investigating Violations of the Water Law Provisions within the Authority’s Jurisdiction',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
    },
    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? 'Licensing_Rules_and_Procedures' : this.cdn + 'Reports/Licensing_Rules_and_Procedures.pdf',
      TitleAr: 'قواعد وإجراءات الرخص',
      TitleEn: 'Licensing Rules and Procedures',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
    },
    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? "16" : this.cdn + 'Reports/Rules_of_Procedure_for_the_Committees_for_Review_and_Adjudication_of_Violations_of_the_Water_Law_Provisions_Related_to_the_SWA_Jurisdiction.pdf',
      TitleAr:
        'قواعد عمل لجان النظر، والفصل​ في مخالفات أحكام نظام المياه المتعلقة باختصاص الهيئة',
      TitleEn:
        'Rules of Procedure for the Committees for Review and Adjudication of Violations of the Water Law Provisions Related to the SWA Jurisdiction',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
    },
    {
      external: this.en === 'ar' ? false : true,

      id: this.en === 'ar' ? "17" : this.cdn + 'Reports/Rules_for_Risk%2C_Emergency%2C_and_Business_Continuity_Management_for_Licensees_Engaged_in_Water_Services_Activities.pdf',
      TitleAr:
        'قواعد إدارة المخاطر والطوارئ، واستمرارية​ الأعمال للجهات المرخص لها بتقديم أنشطة خدمات المياه',
      TitleEn:
        'Rules for Risk, Emergency, and Business Continuity Management for Licensees Engaged in Water Services Activities',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
    },
  ];

  // القائمة الجديدة للملفات المرفوعة
  newFilesList = [
    {
      external: true,
      TitleAr: 'القواعد الإجرائية لمراقبة معايير جودة مياه الشرب غير المعبأة',
      TitleEn:
        'Procedural Rules for Monitoring Standards of Non-Bottled Drinking Water Quality',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      // الرابط المحدث بعد تعديل اسم الملف في لينكس
      id: this.en === "ar"
        ? this.cdn + 'Reports/7-القواعد_الإجرائية_لمراقبة_معايير_جودة_مياه_الشرب_غير_المعبأة.pdf'
        : this.cdn +
        'Reports/Procedural_Rules_for_Monitoring_Standards_of_Non-Bottled_Drinking_Water_Quality.pdf',
    },
    {
      // not found in cdn
      external: true,
      TitleAr: 'الإطار التنظيمي لخدمات المياه اللاشبكية',
      TitleEn: 'Regulatory Framework for Non-Networked Water Services',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id: this.en === "ar"
        ? this.cdn + 'Reports/الاطار_التنظيمي_لخدمات_المياه_اللاشبكية_2.pdf'
        : this.cdn + 'Reports/Regulatory_Framework_for_Non-Networked_Water_Services.pdf',
    },
    {
      external: true,
      TitleAr: 'قواعد حوكمة وإدارة حالات حيود جودة مياه الشرب غير المعبأة',
      TitleEn:
        'Governance Rules and Management of Non-Compliance Cases Related to the Quality of Unbottled Drinking Water',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id: this.en === 'ar'
        ? this.cdn + 'Reports/23-القواعد_حوكمة_وإدارة_حالات_حيود_جودة_مياه_الشرب_غير_المعبأة.pdf'
        : this.cdn +
        'Reports/Governance_Rules_and_Management_of_Non-Compliance_Cases_Related_to_the_Quality_of_Unbottled_Drinking_Water.pdf',
    },
    {
      external: true,
      TitleAr: 'الإطار التنظيمي لمحطات تعبئة المياه',
      TitleEn: 'Regulatory Framework for Water Filling Stations',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id: this.en === 'ar'
        ? this.cdn + 'Reports/24-الاطار_التنظيمي_لمحطات_التعبئة_النهائي.pdf'
        : this.cdn + 'Reports/Regulatory_Framework_for_Water_Filling_Stations.pdf',
    },
    {
      // not found in cdn
      external: true,
      TitleAr: 'دليل حوكمة الأكواد الفنية لسلسلة خدمات المياه',
      TitleEn:
        'Technical Codes of the Water Services Chain Governance Guidelines',
      categoryAr: 'الأكواد والمعايير',
      categoryEn: 'Codes and Standards',
      id: this.en === 'ar'
        ? this.cdn + 'Reports/25-دليل_حوكمة_الأكواد_الفنية_لسلسلة_خدمات_المياه.pdf'
        : this.cdn + 'Reports/Technical_Codes_of_the_Water_Services_Chain_Governance_Guidelines.pdf',
    },
    {
      external: true,
      TitleAr:
        'القواعد الإرشادية للتعامل مع إضرار المرخص له أو مقاوليه على المرافق العامة',
      TitleEn:
        'Guidelines for Handling Damages to Public Facilities Caused by the Licensee or its Contractors',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id: this.en === 'ar'
        ? this.cdn + 'Reports/26-القواعد_الإرشادية_للتعامل_مع_إضرار_المرخص_له_أو_مقاوليه_على_المرافق_العامة.pdf'
        : this.cdn + 'Reports/Guidelines_for_Handling_Damages_to_Public_Facilities_Caused_by_the_Licensee_or_its_Contractors.pdf',
    },

    {
      external: true,
      TitleAr:
        'الدليل الإرشادي لنظام إدارة المخاطر للجهات المرخص لها لتقديم أنشطة وخدمات المياه',
      TitleEn:
        'Guidance Manual for Risk Management System for Water Service Licensees',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id:
        this.cdn +
        'Reports/27-الدليل_الإرشادي_لنظام_إدارة_المخاطر_للجهات_المرخص_لها_لتقديم_أنشطة_وخدمات_المياه.pdf',
    },
    {
      external: true,
      TitleAr:
        'الدليل الإرشادي لحماية البنى التحتية الحيوية للجهات المرخص لها لتقديم أنشطة وخدمات المياه',
      TitleEn:
        'Guidance Manual for Critical Infrastructure Protection for Water Service Licensees',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id:
        this.cdn +
        'Reports/28-الدليل_الإرشادي_لحماية_البنى_التحتية_الحيوية_للجهات_المرخص_لها_لتقديم_أنشطة_وخدمات_المياه.pdf',
    },
    {
      external: true,
      TitleAr: 'قواعد المحتوى المحلي والتوطين لأنشطة تقديم خدمات المياه',
      TitleEn:
        'Guiding Rules for Local Content and Localization',
      categoryAr: 'الأدلة والقواعد والأطر التنظيمية',
      categoryEn: 'Guides, Rules and Regulatory Frameworks',
      id: this.en === 'ar'
        ? this.cdn + 'Reports/29-قواعد_المحتوى_المحلي_والتوطين_لأنشطة_تقديم_خدمات_المياه.pdf'
        : this.cdn + 'Reports/Guiding_Rules_for_Local_Content_and_Localization.pdf',
    },
    {
      // not found in cdn
      external: true,
      TitleAr:
        'اللائحة التنفيذية لنظام المياه الخاصة بتنظيم أنشطة تقديم الخدمة',
      TitleEn:
        'Executive Regulations of the Water Law for Regulating Service Provision Activities',
      categoryAr: 'الأنظمة واللوائح',
      categoryEn: 'Regulations and rules',
      id:
        this.cdn +
        'Reports/اللائحة_التنفيذية_لنظام_الماه__الخاصة_بتنظيم_أنشطة_تقديم_الخدمة.pdf',
    },
    {
      external: true,
      TitleAr: 'الوثائق التنظيمية لقطاع المياه - 2026م، 1447هـ',
      TitleEn: 'Regulatory documents in the water sector',
      categoryAr: 'الأنظمة واللوائح',
      categoryEn: 'Regulations and rules',
      id: this.cdn + 'Reports/Water_Sector_Regulatory_Documents_2026_1447H.pdf',
    },
  ];

  constructor(
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,
  ) {
    // Set pagination language based on current language
    this.paginationConfig.language = this.en === 'en' ? 'en' : 'ar';
  }

  ngOnInit() {
    this.initializeData();
    this.setMetaTags();
  }

  /**
   * Initialize data and pagination
   */
  private initializeData(): void {
    // append new rule list
    this.allRules = [...this.ruleList, ...this.newFilesList];
    this.filteredRules = [...this.allRules];

    // Reset to first page
    this.paginationConfig = {
      ...this.paginationConfig,
      currentPage: 1,
    };

    this.updatePaginationConfig();
    this.updatePaginatedRules();
  }

  /**
   * Update pagination configuration
   */
  private updatePaginationConfig(): void {
    const totalPages = Math.ceil(this.filteredRules.length / this.itemsPerPage);

    this.paginationConfig = {
      ...this.paginationConfig,
      totalPages: totalPages > 0 ? totalPages : 1,
      totalCount: this.filteredRules.length,
      hasNext: this.paginationConfig.currentPage < totalPages,
      hasPrevious: this.paginationConfig.currentPage > 1,
    };
  }

  /**
   * Update the displayed rules for current page
   */
  private updatePaginatedRules(): void {
    const startIndex =
      (this.paginationConfig.currentPage - 1) * this.itemsPerPage;
    const endIndex = Math.min(
      startIndex + this.itemsPerPage,
      this.filteredRules.length,
    );
    this.paginatedRules = this.filteredRules.slice(startIndex, endIndex);
  }

  /**
   * Handle pagination events from UnifiedPaginationComponent
   */
  onPageChange(event: PaginationEvent): void {
    console.log('Page change event:', event);

    switch (event.action) {
      case 'next':
        this.handleNextPage();
        break;
      case 'previous':
        this.handlePreviousPage();
        break;
      case 'goto':
        this.handleGoToPage(event.page);
        break;
    }
  }

  /**
   * Handle next page navigation
   */
  private handleNextPage(): void {
    if (this.paginationConfig.hasNext) {
      this.paginationConfig = {
        ...this.paginationConfig,
        currentPage: this.paginationConfig.currentPage + 1,
      };
      this.updatePaginationConfig();
      this.updatePaginatedRules();
    }
  }

  /**
   * Handle previous page navigation
   */
  private handlePreviousPage(): void {
    if (this.paginationConfig.hasPrevious) {
      this.paginationConfig = {
        ...this.paginationConfig,
        currentPage: this.paginationConfig.currentPage - 1,
      };
      this.updatePaginationConfig();
      this.updatePaginatedRules();
    }
  }

  /**
   * Handle go to specific page
   */
  private handleGoToPage(page: number): void {
    if (
      page !== this.paginationConfig.currentPage &&
      page >= 1 &&
      page <= this.paginationConfig.totalPages
    ) {
      this.paginationConfig = {
        ...this.paginationConfig,
        currentPage: page,
      };
      this.updatePaginationConfig();
      this.updatePaginatedRules();
    }
  }

  /**
   * Select category/tab and filter rules
   */
  selectTab(tab: string): void {
    this.selectedTab = tab;

    if (this.selectedTab !== 'All') {
      this.filteredRules = this.allRules.filter(
        (rule) => rule.categoryEn === tab,
      );
    } else {
      this.filteredRules = [...this.allRules];
    }

    // Apply current search filter if exists
    const searchValue = this.form.get('search')?.value;
    console.log('Current search value on tab select:', searchValue);
    if (searchValue) {
      this.applySearchFilter(searchValue);
    }

    // Reset to first page and update pagination
    this.paginationConfig = {
      ...this.paginationConfig,
      currentPage: 1,
    };

    this.updatePaginationConfig();
    this.updatePaginatedRules();
  }

  /**
   * Handle search functionality
   */
  // TODO UPDATE THE SEARCH based on user story 1 requirments
  search(event: any): void {
    const searchValue = event.target.value;
    this.form.get('search')?.setValue(searchValue);

    if (searchValue) {
      this.applySearchFilter(searchValue);
    } else {
      // Reset to category filter only
      this.selectTab(this.selectedTab);
      return;
    }

    // Reset to first page and update pagination
    this.paginationConfig = {
      ...this.paginationConfig,
      currentPage: 1,
    };

    this.updatePaginationConfig();
    this.updatePaginatedRules();
  }

  /**
   * Apply search filter to current filtered rules
   */
  private applySearchFilter(searchValue: string): void {
    const searchOptions = {
      keys: this.en === 'en' ? ['TitleEn'] : ['TitleAr'],
    };

    let baseRules =
      this.selectedTab !== 'All'
        ? this.allRules.filter((rule) => rule.categoryEn === this.selectedTab)
        : this.allRules;

    const fuse = new Fuse(baseRules, searchOptions);
    const searchResult = fuse.search(searchValue);
    const results = searchResult.map((result) => result.item);
    this.filteredRules = results;
    console.log('Applying search filter on baseRules:', results);
    // this.filteredRules = baseRules.filter((rule: any) =>
    //   this.en === 'en'
    //     ? rule.TitleEn.toLowerCase().includes(searchValue)
    //     : rule.TitleAr.toLowerCase().includes(searchValue)
    // );
  }

  /**
   * TrackBy function for better performance in *ngFor
   */
  trackByFn(index: number, item: any): any {
    return item.id || index;
  }

  /**
   * Get background color for category badges
   */
  getBackgroundColor(color: string): string {
    return this.hexToRgba(color, 0.1);
  }

  /**
   * Get lighter color for category badge borders
   */
  getLighterColor(color: string): string {
    return this.hexToRgba(color, 0.4);
  }

  /**
   * Convert hex to rgba
   */
  hexToRgba(hex: string, alpha: number): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Regulations Rules and Decisions'
        : 'الهيئة السعودية للمياه | الأنظمة واللوائح والقرارات';
    const description =
      this.en === 'en'
        ? 'Regulations Rules and Decisions'
        : 'الأنظمة واللوائح والقرارات';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Regulations'
          : 'الهيئة السعودية للمياه, SWA, أنظمة ,لوائح ,قرارات',
    });
    this.metaService.updateTag({
      name: 'description',
      content: description,
    });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }

  // Legacy properties for backward compatibility - can be removed after template update
  /**
   * @deprecated Use paginationConfig.currentPage instead
   */
  get currentPage(): number {
    return this.paginationConfig.currentPage;
  }

  /**
   * @deprecated Use paginationConfig.totalPages instead
   */
  get totalPages(): number {
    return this.paginationConfig.totalPages;
  }

  /**
   * @deprecated Use paginationConfig.totalCount instead
   */
  get totalCount(): number {
    return this.paginationConfig.totalCount;
  }

  /**
   * @deprecated Use filteredRules.length instead
   */
  get ruleListLength(): number {
    return this.filteredRules.length;
  }

  /**
   * @deprecated Use paginationConfig for page info
   */
  get currentPageItemsStart(): number {
    return this.paginationConfig.totalCount === 0
      ? 0
      : (this.paginationConfig.currentPage - 1) * this.itemsPerPage + 1;
  }

  /**
   * @deprecated Use paginationConfig for page info
   */
  get currentPageItemsEnd(): number {
    return Math.min(
      this.currentPageItemsStart + this.itemsPerPage - 1,
      this.paginationConfig.totalCount,
    );
  }

  // Legacy methods - can be removed after template update
  /**
   * @deprecated Use onPageChange instead
   */
  goToPage(page: number): void {
    this.handleGoToPage(page);
  }

  /**
   * @deprecated Use onPageChange instead
   */
  prevPage(): void {
    this.handlePreviousPage();
  }

  /**
   * @deprecated Use onPageChange instead
   */
  nextPage(): void {
    this.handleNextPage();
  }
}
