import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.scss'],
  imports: [CommonModule],
})
export class ReportComponent {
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
  selectedCategory: string = 'الكل';
  hideAnnualReports = true;
  searchTerm: string = '';

  // الفئات المتاحة
  categories =
    this.en === 'ar'
      ? [
          'الكل',
          'التقارير السنوية',
          'التقارير المتخصصة',
          'الأوراق البحثية',
          'أخرىٰ',
        ]
      : [
          'All',
          'Annual Reports',
          'Specialized Reports',
          'Research Papers',
          'Other',
        ];

  cardData = [
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تطبيقات الذكاء الاصطناعي في صناعة تحلية المياه'
          : 'AI Applications in The Desalination Industry',
      fileUrl:
        this.en === 'ar'
          ? '/assets/reports/AIReport-SoftCopy.pdf'
          : '/assets/reports/AIReport-SoftCopy.pdf',
      date: '2024',
      img: '/assets/images/reports/1.webp',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية'
          : 'Standards for Unbottled Drinking Water Quality in Saudi Arabia',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية.pdf'
          : 'assets/water reports/معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية.pdf',
      date: '2024',
      img: '/assets/images/reports/11.webp',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'أنماط الابتكار في صناعة التحلية'
          : 'Innovation Patterns in the Desalination Industry',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/انماط الابتكار في صناعة التحلية.pdf'
          : 'assets/water reports/انماط الابتكار في صناعة التحلية.pdf',
      date: '2024',
      img: '/assets/images/reports/2.webp',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'استهلاك الطاقة في صناعة تحلية المياه'
          : 'Energy Consumption in the Water Desalination Industry',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/استهلاك الطاقة في صناعة تحلية المياه.pdf'
          : 'assets/water reports/استهلاك الطاقة في صناعة تحلية المياه.pdf',
      date: '2024',
      img: '/assets/images/reports/3.webp',
    },
    // {
    //   title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
    //   description: this.en === 'ar' ? 'تقرير النشرة الإخبارية الدورية للربع الثاني 2023 - معهد الابتكار' : 'Newsletter for Q2 2023 - Innovation Institute',
    //   fileUrl: this.en === 'ar' ? 'assets/water reports/النشرة الإخبارية الدورية للربع الثاني من عام 2023.pdf' : 'assets/water reports/النشرة الإخبارية الدورية للربع الثاني من عام 2023.pdf',
    //   date: '2023',
    //   img: "/assets/images/reports/4.webp"
    // },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تاريخ ومستقبل تقنية التناضح العكسي'
          : 'The History and Future of Reverse Osmosis Technology',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf'
          : 'assets/water reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf',
      date: '2023',
      img: '/assets/images/reports/5.webp',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير عناصر التكلفة الرأسمالية لمنظومات إنتاج المياه'
          : 'Capital Cost Elements for Water Production Systems',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تقرير عناصر التكلفة الرأسمالية لمنظومات إنتاج المياه.pdf'
          : 'assets/water reports/Capital Cost Elements In the Desalination.pdf',
      date: '2023',
      img: '/assets/images/reports/6.webp',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير التعاون الدولي'
          : 'International Cooperation Report',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تقرير التعاون الدولي.pdf'
          : 'assets/water reports/تقرير التعاون الدولي.pdf',
      date: '2023',
      img: '/assets/images/reports/7.webp',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير استمرارية الأعمال في صناعة التحلية 2023'
          : 'Business Continuity Report in Desalination Industry 2023',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تقرير استمرارية الأعمال.pdf'
          : 'assets/water reports/تقرير استمرارية الأعمال.pdf',
      date: '2023',
      img: '/assets/images/reports/8.webp',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'خفض الانبعاثات الكربونية في قطاع المياه'
          : 'Carbon Emission Reduction in the Water Sector',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/خفض الانبعاثات الكربونية في قطاع المياه.pdf'
          : 'assets/water reports/خفض الانبعاثات الكربونية في قطاع المياه.pdf',
      date: '2023',
      img: '/assets/images/reports/9.webp',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تجربة المؤسسة في رفع ثقافة السلامة'
          : 'The Institution’s Experience in Raising Safety Culture',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تجربة المؤسسة في رفع ثقافة السلامة.pdf'
          : 'assets/water reports/تجربة المؤسسة في رفع ثقافة السلامة.pdf',
      date: '2023',
      img: '/assets/images/reports/10.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'المنظومة المتكاملة لتحلية مياه البحر، وتوليد الطاقة، والعديد من الموارد'
          : 'Integrated Desalination, Power Generation, and Resource Systems',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/المنظومة المتكاملة لتحلية مياه البحر، وتوليد الطاقة، والعديد من الموارد.pdf'
          : 'assets/water reports/Integrated seawater hub A nexus of sustainable water, energy, and resource generation.pdf',
      date: '2023',
      img: '/assets/images/reports/search_1.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات'
          : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات.pdf'
          : 'assets/water reports/نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات.pdf',
      date: '2023',
      img: '/assets/images/reports/search_2.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري'
          : 'Emergence of Pathogenic Bacteria in Biofilm Reactors',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf'
          : 'assets/water reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
      date: '2023',
      img: '/assets/images/reports/search_3.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم'
          : 'Role of Substrate Layer in Calcium Carbonate Dissolution',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم.pdf'
          : 'assets/water reports/دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم.pdf',
      date: '2023',
      img: '/assets/images/reports/search_4.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'ظهور جسيمات اكسوبوليمر الخارجية الشفافة وتفاعلها'
          : 'Emergence and Interaction of Transparent Exopolymer Particles',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf'
          : 'assets/water reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
      date: '2023',
      img: '/assets/images/reports/search_5.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه'
          : 'Potential Use of Solar Energy in Desalination Satellite Plants for the General Corporation for Desalination',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه.pdf'
          : 'assets/water reports/احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه.pdf',
      date: '2023',
      img: '/assets/images/reports/search_6.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'السيطرة على المواد الضارة في التناضح العكسي لتحلية المياه وإعادة استخدام الممارسات الحالية والتقنيات الناشئة الصديقة للبيئة'
          : 'Controlling Harmful Substances in Reverse Osmosis Desalination and Reusing Current Practices and Emerging Environmentally Friendly Technologies',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/السيطرة على المواد الضارة في التناضح العكسي.pdf'
          : 'assets/water reports/السيطرة على المواد الضارة في التناضح العكسي.pdf',
      date: '2023',
      img: '/assets/images/reports/search_7.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه: التقدم والتحديات والآفاق المستقبلية'
          : 'Corrosion Inhibitors for Acid Cleaning of Desalination Heat Exchangers: Progress, Challenges, and Future Prospects',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه التقدم والتحديات والآفاق المستقبلية.pdf'
          : 'assets/water reports/مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه التقدم والتحديات والآفاق المستقبلية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_8.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور'
          : 'Disinfection of Reverse Osmosis Water in Jubail Production System Using Chlorine Dioxide',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور.pdf'
          : 'assets/water reports/تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور.pdf',
      date: '2023',
      img: '/assets/images/reports/search_9.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'دراسة مقارنة عن التلوث الحيوي (Biofouling)'
          : 'Comparative Study on Biofouling',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/دراسة مقارنة عن التلوث الحيوي (Biofouling) البكتيري والطحلبي في مرحلة المعالجة.pdf'
          : 'assets/water reports/دراسة مقارنة عن التلوث الحيوي (Biofouling) البكتيري والطحلبي في مرحلة المعالجة.pdf',
      date: '2023',
      img: '/assets/images/reports/search_10.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'التحليل النظري والتجريبي لتقنية التناضح العكسي المعزز'
          : 'Theoretical and Experimental Analysis of Enhanced Reverse Osmosis',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/التحليل النظري والتجريبي لتقنية للتناضح العكسي المعزز.pdf'
          : 'assets/water reports/Theoretical and Experimental Analysis of Osmotically Assisted Reverse.pdf',
      date: '2023',
      img: '/assets/images/reports/search_11.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية'
          : 'Overview of Water Desalination Operations and Coastal Environments',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية.pdf'
          : 'assets/water reports/نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_12.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح'
          : 'Evaluation of Water Source Suitability for Reverse Osmosis Systems',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح.pdf'
          : 'assets/water reports/تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح.pdf',
      date: '2023',
      img: '/assets/images/reports/search_13.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل'
          : 'Development of Green Anti-Corrosion Agent for Water Systems Cleaning',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل.pdf'
          : 'assets/water reports/تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل.pdf',
      date: '2023',
      img: '/assets/images/reports/search_14.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج'
          : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج.pdf'
          : 'assets/water reports/عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج.pdf',
      date: '2023',
      img: '/assets/images/reports/search_15.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة'
          : 'Effect of Chlorine Addition in Cooling Water on Various Corrosions',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة.pdf'
          : 'assets/water reports/تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة.pdf',
      date: '2023',
      img: '/assets/images/reports/search_16.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'توصيف وتحديد الجزيئات العضوية في منظومة التحلية الحرارية'
          : 'Characterization and Identification of Organic Molecules in Thermal Desalination System',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/توصيف وتحديد الجزيئات العضوية في مقياس منظومة إنتاج التحلية الحرارية.pdf'
          : 'assets/water reports/توصيف وتحديد الجزيئات العضوية في مقياس منظومة إنتاج التحلية الحرارية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_17.webp',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'آفاق تحسين أداء منظومات الإنتاج بتقنية التناضح العكسي لمياه البحر'
          : 'Improving the Performance of Water Production Systems Using Reverse Osmosis Technology',
      fileUrl:
        this.en === 'ar'
          ? 'assets/water reports/آفاق تحسين أداء منظومات الإنتاج بتقنية التناضح العكسي لمياه البحر.pdf'
          : 'assets/water reports/The Evolution of Water Reverse Osmosis Technology.pdf',
      date: '2023',
      img: '/assets/images/reports/search_18.webp',
    },
  ];

  constructor() {}

  ngOnInit(): void {}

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
}
