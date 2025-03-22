//dga-reports
import { Component, OnInit } from '@angular/core';
// import { FooterComponent } from '../footer/footer.component';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../src/services/url.service';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from "../_shared/dga-components/dga-page-container/dga-page-container.component";
import { DgaToggleButtonGroupComponent } from "../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component";
import { SearchInputComponent } from "../_shared/_forms/search-input/search-input.component";
import { DgaReportsCardComponent } from "../_shared/dga-components/dga-reports-card/dga-reports-card.component";
import { AiDialogComponent } from "../_shared/dga-components/ai-dialog/ai-dialog.component";
import { Category, ReportsData, ReportsService } from '../_shared/_services/Reports/reports.service';

@Component({
  selector: 'app-dga-reports',
  templateUrl: './dga-reports.component.html',
  styleUrls: ['./dga-reports.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaToggleButtonGroupComponent, SearchInputComponent, DgaReportsCardComponent, FormsModule, ReactiveFormsModule, AiDialogComponent]
})
export class DgaReportsComponent implements OnInit {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

  currentPage: number = 1;
  itemsPerPage: number = 9;
  totalPages!: number;
  paginatedCards: any[] = [];
  filteredCards: any[] = [];
  pages: number[] = [];
  showDotsBefore: boolean = false;
  showDotsAfter: boolean = false;
  selectedCategory: string = 'All';
  hideAnnualReports = true;
  searchTerm: string = '';

    // Dialog state
    isAiDialogOpen = false;
    currentReport: any = null;

  form = this.fb.group({
    search: [''],
  });

  // الفئات المتاحة

  // categories = [
  //   {
  //     value: 'All',
  //     label: this.en === 'en' ? 'All' : 'الكل',
  //   },
  //   {
  //     value: this.en === 'en' ? 'Annual Reports' : 'التقارير السنوية',
  //     label: this.en === 'en' ? 'Annual Reports' : 'التقارير السنوية',
  //   },
  //   {
  //     value: this.en === 'en' ? 'Specialized Reports' : 'التقارير المتخصصة',
  //     label: this.en === 'en' ? 'Specialized Reports' : 'التقارير المتخصصة',
  //   },
  //   {
  //     value: this.en === 'en' ? 'Research Papers' : 'الأوراق البحثية',
  //     label: this.en === 'en' ? 'Research Papers' : 'الأوراق البحثية',
  //   }, {
  //     value: this.en === 'en' ? 'Guides' : 'الإرشادات',
  //     label: this.en === 'en' ? 'Guides' : 'الإرشادات',
  //   },
  // ];
  categories!: Category[];
  cardData!: ReportsData[];
  // cardData = [
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'تقرير الأمن المائي'
  //         : 'Addressing water security in arid and water stressed regions position',
  //     fileUrl:

  //       'https://swa-cdn.swa.gov.sa/Reports/Water-Security-Report.pdf',
  //     date: '2022',
  //     img: '/assets/images/reports/water-security.jpg',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'التقرير النصف سنوي ٢٠٢٤ | وتيرا'
  //         : '2024 Semi-Annual Report | Wateera',
  //     fileUrl:

  //       'https://swa-cdn.swa.gov.sa/Reports/WTIIRA%20NL%202.pdf',
  //     date: '2024',
  //     img: '/assets/images/reports/wtirra-report.jpg',
  //     color: '#DBA102',
  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'تطبيقات الذكاء الاصطناعي في صناعة تحلية المياه'
  //         : 'AI Applications in The Desalination Industry',
  //     fileUrl:

  //       'https://swa-cdn.swa.gov.sa/Reports/AIReport-SoftCopy.pdf',
  //     date: '2024',
  //     img: '/assets/images/reports/1.webp',
  //     color: '#1B8354'

  //   },

  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية'
  //         : 'Standards for Unbottled Drinking Water Quality in Saudi Arabia',
  //     fileUrl:

  //       'https://swa-cdn.swa.gov.sa/Reports/معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية.pdf',
  //     date: '2024',
  //     img: '/assets/images/reports/11.webp',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'أنماط الابتكار في صناعة التحلية'
  //         : 'Innovation Patterns in the Desalination Industry',
  //     fileUrl:

  //       'https://swa-cdn.swa.gov.sa/Reports/انماط الابتكار في صناعة التحلية.pdf',
  //     date: '2024',
  //     img: '/assets/images/reports/2.webp',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'استهلاك الطاقة في صناعة تحلية المياه'
  //         : 'Energy Consumption in the Water Desalination Industry',
  //     fileUrl:

  //       'https://swa-cdn.swa.gov.sa/Reports/استهلاك الطاقة في صناعة تحلية المياه.pdf',
  //     date: '2024',
  //     img: '/assets/images/reports/3.webp',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
  //     description: this.en === 'ar' ? 'تقرير النشرة الإخبارية الدورية للربع الثاني 2023 - معهد الابتكار' : 'Newsletter for Q2 2023 - Innovation Institute',
  //     fileUrl: 'https://swa-cdn.swa.gov.sa/Reports/النشرة الإخبارية الدورية للربع الثاني من عام 2023.pdf',
  //     date: '2023',
  //     img: "/assets/images/reports/4.webp",
  //     color: '#DBA102'

  //   },
  //   // {
  //   //   title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //   //   description:
  //   //     this.en === 'ar'
  //   //       ? 'تاريخ ومستقبل تقنية التناضح العكسي'
  //   //       : 'The History and Future of Reverse Osmosis Technology',
  //   //   fileUrl:
  //   //     this.en === 'ar'
  //   //       ? 'https://swa-cdn.swa.gov.sa/Reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf'
  //   //       : 'https://swa-cdn.swa.gov.sa/Reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf',
  //   //   date: '2023',
  //   //   img: '/assets/images/reports/5.webp',
  //   //   color: '#1B8354'

  //   // },
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'تقرير عناصر التكلفة الرأسمالية لمنظومات إنتاج المياه'
  //         : 'Capital Cost Elements for Water Production Systems',
  //     fileUrl:

  //       'https://swa-cdn.swa.gov.sa/Reports/Capital_cost_elements_in_the_desalination.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/6.webp',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'تقرير التعاون الدولي'
  //         : 'International Cooperation Report',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/تقرير التعاون الدولي.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/7.webp',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'تقرير استمرارية الأعمال في صناعة التحلية 2023'
  //         : 'Business Continuity Report in Desalination Industry 2023',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/تقرير استمرارية الأعمال.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/8.webp',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'خفض الانبعاثات الكربونية في قطاع المياه'
  //         : 'Carbon Emission Reduction in the Water Sector',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/خفض الانبعاثات الكربونية في قطاع المياه.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/9.webp',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'تجربة المؤسسة في رفع ثقافة السلامة'
  //         : 'The Institution’s Experience in Raising Safety Culture',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/تجربة المؤسسة في رفع ثقافة السلامة.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/10.webp',
  //     color: '#1B8354'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'المنظومة المتكاملة لتحلية مياه البحر، وتوليد الطاقة، والعديد من الموارد'
  //         : 'Integrated Desalination, Power Generation, and Resource Systems',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/Integrated seawater hub A nexus of sustainable water, energy, and resource generation.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_1.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات'
  //         : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_2.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري'
  //         : 'Emergence of Pathogenic Bacteria in Biofilm Reactors',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_3.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم'
  //         : 'Role of Substrate Layer in Calcium Carbonate Dissolution',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_4.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'ظهور جسيمات اكسوبوليمر الخارجية الشفافة وتفاعلها'
  //         : 'Emergence and Interaction of Transparent Exopolymer Particles',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_5.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه'
  //         : 'Potential Use of Solar Energy in Desalination Satellite Plants for the General Corporation for Desalination',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_6.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'السيطرة على المواد الضارة في التناضح العكسي لتحلية المياه وإعادة استخدام الممارسات الحالية والتقنيات الناشئة الصديقة للبيئة'
  //         : 'Controlling Harmful Substances in Reverse Osmosis Desalination and Reusing Current Practices and Emerging Environmentally Friendly Technologies',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/السيطرة على المواد الضارة في التناضح العكسي.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_7.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه: التقدم والتحديات والآفاق المستقبلية'
  //         : 'Corrosion Inhibitors for Acid Cleaning of Desalination Heat Exchangers: Progress, Challenges, and Future Prospects',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه التقدم والتحديات والآفاق المستقبلية.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_8.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور'
  //         : 'Disinfection of Reverse Osmosis Water in Jubail Production System Using Chlorine Dioxide',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_9.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'دراسة مقارنة عن التلوث الحيوي (Biofouling)'
  //         : 'Comparative Study on Biofouling',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/دراسة مقارنة عن التلوث الحيوي (Biofouling) البكتيري والطحلبي في مرحلة المعالجة.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_10.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'التحليل النظري والتجريبي لتقنية التناضح العكسي المعزز'
  //         : 'Theoretical and Experimental Analysis of Enhanced Reverse Osmosis',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/Theoretical and Experimental Analysis of Osmotically Assisted Reverse.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_11.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية'
  //         : 'Overview of Water Desalination Operations and Coastal Environments',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_12.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح'
  //         : 'Evaluation of Water Source Suitability for Reverse Osmosis Systems',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_13.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل'
  //         : 'Development of Green Anti-Corrosion Agent for Water Systems Cleaning',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_14.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج'
  //         : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_15.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة'
  //         : 'Effect of Chlorine Addition in Cooling Water on Various Corrosions',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_16.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'توصيف وتحديد الجزيئات العضوية في منظومة التحلية الحرارية'
  //         : 'Characterization and Identification of Organic Molecules in Thermal Desalination System',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/توصيف وتحديد الجزيئات العضوية في مقياس منظومة إنتاج التحلية الحرارية.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_17.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
  //     description:
  //       this.en === 'ar'
  //         ? 'آفاق تحسين أداء منظومات الإنتاج بتقنية التناضح العكسي لمياه البحر'
  //         : 'Improving the Performance of Water Production Systems Using Reverse Osmosis Technology',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/The Evolution of Water Reverse Osmosis Technology.pdf',
  //     date: '2023',
  //     img: '/assets/images/reports/search_18.webp',
  //     color: '#80519F'

  //   },
  //   {
  //     title: this.en === 'ar' ? 'الإرشادات' : 'Guides',
  //     description: this.en === 'ar'
  //       ? 'الدليل الإرشادي للإفصاح عن ممارسات الاستدامة (ESG) في قطاع المياه'
  //       : 'Guidelines for ESG Sustainability Practices Disclosure in the Water Sector',
  //     fileUrl: 'https://swa-cdn.swa.gov.sa/Reports/The_Guidance_Manual_for_Disclosure_of_Sustainability_Practices(ESG).pdf',
  //     date: '2024',
  //     img: '/assets/images/reports/Sustainability.webp',
  //     color: '#1848a8'
  //   }, {
  //     title: this.en === 'ar' ? 'الإرشادات' : 'Guides',
  //     description: this.en === 'ar'
  //       ? 'الدليل الاسترشادي للالتزام البيئي في قطاع المياه'
  //       : 'Guidelines for Environmental Compliance in the Water Sector',
  //     fileUrl: 'https://swa-cdn.swa.gov.sa/Reports/Guidance_Manual_for_Environmental_Compliance_in_the_Water_Sector.pdf',
  //     date: '2024',
  //     img: '/assets/images/reports/Environmental-Compliance-in-the-Water.webp',
  //     color: '#1848a8'
  //   }
  //   ,
  //   {
  //     title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
  //     description:
  //       this.en === 'ar'
  //         ? 'تعدين مياه الرجيع الملحي'
  //         : 'Seawater Desalination Brine Mining',
  //     fileUrl:
  //       'https://swa-cdn.swa.gov.sa/Reports/Brine_Mining_Report.pdf',
  //     date: '2025',
  //     img: '/assets/images/reports/SeawaterDesalinationBrineMining.jpg',
  //     color: '#1B8354'
  //   },
  // ];

  constructor(
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,
    private reportsService: ReportsService

  ) {

  }

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
      // link: { path: '/home', fragment: 'aboutSWASection' },
    },
  ];
  pageName: ILocalizedItem = {
    en: 'Water Authority Reports',
    ar: 'تقارير قطاع المياه',
  };

  handleAiDialogRequest(data: {report: any, event: MouseEvent}): void {
    console.log("Received");
    this.currentReport = data.report;
    this.isAiDialogOpen = true;

    document.body.style.overflow = 'hidden';
  }
  
  // Handle closing AI dialog
  closeAiDialog(): void {
    this.isAiDialogOpen = false;
    this.currentReport = null;

    document.body.style.overflow = 'auto';
  }

  ngOnInit(): void {
    this.setCategories();

    this.reportsService.getReportsData(this.en).subscribe(cards => {
      this.cardData = cards;
    this.cardData.sort((a, b) => parseInt(b.date) - parseInt(a.date));

    this.filteredCards = this.cardData;
    this.totalPages = Math.ceil(this.filteredCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();
    });
    this.setMetaTags();
  }

  setTitleColor(card: any): string {
    if (
      card.title.trim() ===
      (this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports')
    ) {
      return '#1971E5'; // اللون الأزرق للتقارير المتخصصة
    } else if (
      card.title.trim() ===
      (this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers')
    ) {
      return '#1AD9C7'; // اللون المناسب للأوراق البحثية
    } else if (card.title.trim() === (this.en === 'ar' ? 'أخرىٰ' : 'Other')) {
      return '#5FC8FF'; // اللون المناسب للأخرى
    } else {
      return '#000000'; // اللون الافتراضي (الأسود)
    }
  }

  getIconColor(card: any): string {
    const color = this.setTitleColor(card);
    if (color === '#1971E5') {
      return 'invert(42%) sepia(63%) saturate(4263%) hue-rotate(192deg) brightness(100%) contrast(94%)'; // لون أزرق
    } else if (color === '#1AD9C7') {
      return 'invert(76%) sepia(27%) saturate(670%) hue-rotate(131deg) brightness(96%) contrast(94%)'; // لون سماوي
    } else if (color === '#214659') {
      return 'invert(14%) sepia(12%) saturate(437%) hue-rotate(153deg) brightness(98%) contrast(95%)'; // لون رمادي
    } else {
      return ''; // فلتر افتراضي (بدون تغيير)
    }
  }

  getIconBgColor(card: any): string {
    const color = this.setTitleColor(card);
    if (color === '#1971E5') {
      return '#E8F1FC'; // لون أزرق
    } else if (color === '#1AD9C7') {
      return '#E8FBF9'; // لون سماوي
    } else if (color === '#5FC8FF') {
      return '#E8FBF9'; // لون رمادي
    } else {
      return ''; // فلتر افتراضي (بدون تغيير)
    }
  }

  // فلترة البطاقات بناءً على الفئة المختارة
  filterCards(): void {
    if (
      this.selectedCategory.toLowerCase() ===
      (this.en == 'ar' ? 'الكل' : 'All').toLowerCase()
    ) {
      this.paginatedCards = this.cardData; // عرض جميع البطاقات
    } else {
      this.paginatedCards = this.cardData.filter((card) => {
        return (
          card.title.trim().toLowerCase() ===
          this.selectedCategory.trim().toLowerCase()
        );
      });
    }

    this.totalPages = Math.ceil(this.paginatedCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();
  }

  // دالة لتحويل العناوين إلى الفئة المناسبة باللغة الإنجليزية
  getCategoryTitle(title: string): string {
    if (title.toLowerCase().includes('annual reports')) {
      return 'annual reports';
    } else if (title.toLowerCase().includes('Specialized Reports')) {
      return 'Specialized Reports';
    } else if (title.toLowerCase().includes('Research Papers')) {
      return 'Research Papers';
    } else {
      return 'other';
    }
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.currentPage = 1; // Reset to first page
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredCards = this.cardData.filter((card) => {
      const matchesCategory =
        this.selectedCategory === 'الكل' ||
        this.selectedCategory === 'All' ||
        card.title.trim() === this.selectedCategory;
      const matchesSearchTerm =
        !this.searchTerm ||
        card.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        card.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesCategory && matchesSearchTerm;
    });

    this.totalPages = Math.ceil(this.filteredCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();

  }

  toggleAnnualReports() {
    this.hideAnnualReports = !this.hideAnnualReports;
  }

  downloadPDF(fileUrl: string): void {
    window.open(fileUrl, '_blank'); // تحميل ملف PDF في نافذة جديدة
  }

  getTextColorClass(index: number): string {
    const colorClasses = ['text-[#1971E5]', 'text-[#5FC8FF]', 'text-[#1AD9C7]'];
    return colorClasses[index % 3];
  }

  getBorderColorClass(index: number): string {
    const colorClasses = [
      'border-[#1971E5]',
      'border-[#5FC8FF]',
      'border-[#1AD9C7]',
    ];
    return colorClasses[index % 3];
  }

  getImageSrc(index: number): string {
    const images = [
      '../../assets/images/reports/docs-blue.png',
      '../../assets/images/reports/docs-sky.png',
      '../../assets/images/reports/docs-green.png',
    ];
    return images[index % 3];
  }
  //fix it
  updatePagination(): void {
    this.pages = [];
    const half = Math.floor(5 / 2);
    let startPage = Math.max(2, this.currentPage - half);
    let endPage = Math.min(this.totalPages - 1, this.currentPage + half);

    if (this.currentPage <= half + 1) {
      endPage = Math.min(this.totalPages - 1, 5);
    }

    if (this.currentPage > this.totalPages - half) {
      startPage = Math.max(2, this.totalPages - 5 + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      this.pages.push(i);
    }

    this.showDotsBefore = startPage > 2;
    this.showDotsAfter = endPage < this.totalPages - 1;
  }

  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.searchTerm = inputElement?.value || '';
    this.form.get('search')?.setValue(this.searchTerm);

    this.currentPage = 1; // Reset to first page
    this.applyFilters();
  }

  updateDisplayedCards(): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedCards = this.filteredCards.slice(start, end);
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePagination();
    this.updateDisplayedCards();
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
      this.updateDisplayedCards();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
      this.updateDisplayedCards();
    }
  }

  get startItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endItem(): number {
    return Math.min(
      this.startItem + this.itemsPerPage - 1,
      this.filteredCards.length
    );
  }

  setCategories(){
    this.reportsService.getCategories(this.en).subscribe(categories => {
      this.categories = categories;
    });
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Reports'
        : 'الهيئة السعودية للمياه | تقارير قطاع المياه';
    const description = this.en === 'en' ? 'Reports' : 'تقارير قطاع المياه';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Reports'
          : 'الهيئة السعودية للمياه, SWA, تقارير',
    });

    this.metaService.updateTag({ name: 'description', content: description });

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
  ngOnDestroy(): void {
    // Ensure scrolling is re-enabled when component is destroyed
    if (this.isAiDialogOpen) {
      document.body.style.overflow = 'auto';
    }
  }
}
