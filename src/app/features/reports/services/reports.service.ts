import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class ReportsService {
  constructor() {}
  en = $localize`:@@en:en`;

  cdn = environment.cdnUrl;

  cardData = [
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? '2025 بالمختصر'
          : 'Summary of 2025',
      fileUrl: this.cdn + 'Reports/260111_swa_report%20_2025_acheinvemnts002.pdf',
      date: '2025',
      img: this.cdn + 'images/summary_of_2025.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
      description:
        this.en === 'ar'
          ? 'التقرير السنوي 1445هـ - 1446هـ (2024م)'
          : 'Annual Report 2024',
      fileUrl:
        this.en === 'ar'
          ? this.cdn + 'Reports/AnnualReport2024.pdf'
          : this.cdn + 'Reports/AnnualReport2024.pdf',
      date: '2025',
      img:
        this.en === 'ar'
          ? '/assets/images/reports/annulReport2024.jpg'
          : '/assets/images/reports/annulReport2024.jpg',
      color: '#DBA102',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'المحتوى المحلي في قطاع المياه'
          : 'Local content in the Water Sector',
      fileUrl:
        this.en === 'ar'
          ? this.cdn + 'Reports/water_report_12_15_2025.pdf'
          : this.cdn + 'Reports/water_report_12_15_2025.pdf',
      date: '2025',
      img: '/assets/images/reports/local-content.jpg',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'سلسلة قيمة الابتكار في قطاع المياه في المملكة العربية السعودية'
          : 'The Innovation Value Chain in The Water Sector of Saudi Arabia',
      fileUrl:
        this.en === 'ar'
          ? this.cdn +
            'Reports/The_Innovation_Value_Chain_in_The_Water_Sector_of_Saudi_Arabia_en.pdf'
          : this.cdn +
            'Reports/The_Innovation_Value_Chain_in_The_Water_Sector_of_Saudi_Arabia_en.pdf',
      date: '2025',
      img: '/assets/images/reports/The-Innovation-Value-Chain.png',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description: this.en === 'ar' ? 'أكاديمية المياه' : 'Water Academy',
      fileUrl:
        this.en === 'ar'
          ? this.cdn + 'Reports/water-academy-report-2024-ar.pdf'
          : this.cdn + 'Reports/water-academy-report-2024-en.pdf',
      date: '2025',
      img:
        this.en === 'ar'
          ? '/assets/images/reports/water-academy-cover-AR.png'
          : '/assets/images/reports/water-academy-cover-EN.png',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description: this.en === 'ar' ? 'آفاق المياه' : 'Water Horizons',
      fileUrl: this.cdn + 'Reports/water-horizons-report-october-2025-v2.pdf',
      date: '2025',
      img: '/assets/images/reports/water-horizons-cover-october-2025.jpg',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير الأمن المائي'
          : 'Addressing water security in arid and water stressed regions position',
      fileUrl: this.cdn + 'Reports/Water-Security-Report.pdf',
      date: '2022',
      img: '/assets/images/reports/water-security.jpg',
      color: '#1B8354',
    },
    // {
    //   title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
    //   description:
    //     this.en === 'ar'
    //       ? 'التقرير السنوي للهيئة السعودية للمياه ٢٠٢٤'
    //       : 'Saudi Water Authority Annual Report 2024',
    //   fileUrl: this.cdn +
    //     'Reports/SWA_Report_2024_Final_Digital.pdf',
    //   date: '2025',
    //   img: '/assets/images/reports/2024-reports.png',
    //   color: '#DBA102',
    // },
    {
      title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
      description:
        this.en === 'ar'
          ? ' تقرير الاستدامة لعام 2024م'
          : 'Sustainability Report 2024',
      fileUrl:
        this.cdn +
        (this.en === 'ar'
          ? 'Reports/Sustainability_Report_2024_For_Growing_Generations_and_Inexhaustible_Resources.pdf'
          : 'Reports/Sustainability_Report_2024_Every_Drop_Counts_Every_Step_Matters.pdf'),
      date: '2024',
      img: '/assets/images/reports/sustainability-report-2024_3.webp',
      color: '#DBA102',
    },
    {
      title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
      description:
        this.en === 'ar'
          ? 'التقرير النصف سنوي ٢٠٢٤ | وتيرا'
          : '2024 Semi-Annual Report | WTIIRA',
      fileUrl: this.cdn + 'Reports/WTIIRA%20NL%202.pdf',
      date: '2024',
      img: '/assets/images/reports/wtirra-report.jpg',
      color: '#DBA102',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تطبيقات الذكاء الاصطناعي في صناعة تحلية المياه'
          : 'AI Applications in The Desalination Industry',
      fileUrl:
        this.cdn +
        'Reports/ai_applications_in_the_desalination_industry_report_2025.pdf',
      date: '2024',
      img: '/assets/images/reports/1.webp',
      color: '#1B8354',
    },

    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية'
          : 'Standards for Unbottled Drinking Water Quality in Saudi Arabia',
      fileUrl:
        this.cdn +
        'Reports/unbottled_drinking_water_quality_standards_in_the_kingdom_of_saudi_arabia_report_2025.pdf',
      date: '2024',
      img: '/assets/images/reports/11.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'أنماط الابتكار في صناعة التحلية'
          : 'Innovation Patterns in the Desalination Industry',
      fileUrl:
        this.cdn +
        'Reports/innovation_frameworks_in_water_desalination_technologies_report_2025.pdf',
      date: '2024',
      img: '/assets/images/reports/2.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'استهلاك الطاقة في صناعة تحلية المياه'
          : 'Energy Consumption in the Water Desalination Industry',
      fileUrl:
        this.cdn + 'Reports/desalination_energy_consumption_report_2025.pdf',
      date: '2024',
      img: '/assets/images/reports/3.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
      description:
        this.en === 'ar'
          ? 'تقرير النشرة الإخبارية الدورية للربع الثاني 2023 - معهد الابتكار'
          : 'Newsletter for Q2 2023 - WTIIRA',
      fileUrl:
        this.cdn +
        'Reports/النشرة الإخبارية الدورية للربع الثاني من عام 2023.pdf',
      date: '2023',
      img: '/assets/images/reports/4.webp',
      color: '#DBA102',
    },
    // {
    //   title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
    //   description:
    //     this.en === 'ar'
    //       ? 'تاريخ ومستقبل تقنية التناضح العكسي'
    //       : 'The History and Future of Reverse Osmosis Technology',
    //   fileUrl: this.cdn +
    //     this.en === 'ar'
    //       ? 'Reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf'
    //       : 'Reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf',
    //   date: '2023',
    //   img: '/assets/images/reports/5.webp',
    //   color: '#1B8354'

    // },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير عناصر التكلفة الرأسمالية لمنظومات إنتاج المياه'
          : 'Capital Cost Elements for Water Production Systems',
      fileUrl:
        this.cdn + 'Reports/Capital_cost_elements_in_the_desalination.pdf',
      date: '2023',
      img: '/assets/images/reports/6.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير التعاون الدولي'
          : 'International Cooperation Report',
      fileUrl: this.cdn + 'Reports/تقرير التعاون الدولي.pdf',
      date: '2023',
      img: '/assets/images/reports/7.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير استمرارية الأعمال في صناعة التحلية 2023'
          : 'Business Continuity Report in Desalination Industry 2023',
      fileUrl: this.cdn + 'Reports/تقرير استمرارية الأعمال.pdf',
      date: '2023',
      img: '/assets/images/reports/8.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'خفض الانبعاثات الكربونية في قطاع المياه'
          : 'Carbon Emission Reduction in the Water Sector',
      fileUrl: this.cdn + 'Reports/خفض الانبعاثات الكربونية في قطاع المياه.pdf',
      date: '2023',
      img: '/assets/images/reports/9.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تجربة المؤسسة في رفع ثقافة السلامة'
          : 'The Institution’s Experience in Raising Safety Culture',
      fileUrl: this.cdn + 'Reports/تجربة المؤسسة في رفع ثقافة السلامة.pdf',
      date: '2023',
      img: '/assets/images/reports/10.webp',
      color: '#1B8354',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'المنظومة المتكاملة لتحلية مياه البحر، وتوليد الطاقة، والعديد من الموارد'
          : 'Integrated Desalination, Power Generation, and Resource Systems',
      fileUrl:
        this.cdn +
        'Reports/Integrated seawater hub A nexus of sustainable water, energy, and resource generation.pdf',
      date: '2023',
      img: '/assets/images/reports/search_1.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات'
          : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
      fileUrl:
        this.cdn +
        'Reports/نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات.pdf',
      date: '2023',
      img: '/assets/images/reports/search_2.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري'
          : 'Emergence of Pathogenic Bacteria in Biofilm Reactors',
      fileUrl:
        this.cdn +
        'Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
      date: '2023',
      img: '/assets/images/reports/search_3.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم'
          : 'Role of Substrate Layer in Calcium Carbonate Dissolution',
      fileUrl:
        this.cdn +
        'Reports/دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم.pdf',
      date: '2023',
      img: '/assets/images/reports/search_4.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'ظهور جسيمات اكسوبوليمر الخارجية الشفافة وتفاعلها'
          : 'Emergence and Interaction of Transparent Exopolymer Particles',
      fileUrl:
        this.cdn +
        'Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
      date: '2023',
      img: '/assets/images/reports/search_5.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه'
          : 'Potential Use of Solar Energy in Desalination Satellite Plants for the General Corporation for Desalination',
      fileUrl:
        this.cdn +
        'Reports/احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه.pdf',
      date: '2023',
      img: '/assets/images/reports/search_6.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'السيطرة على المواد الضارة في التناضح العكسي لتحلية المياه وإعادة استخدام الممارسات الحالية والتقنيات الناشئة الصديقة للبيئة'
          : 'Controlling Harmful Substances in Reverse Osmosis Desalination and Reusing Current Practices and Emerging Environmentally Friendly Technologies',
      fileUrl:
        this.cdn + 'Reports/السيطرة على المواد الضارة في التناضح العكسي.pdf',
      date: '2023',
      img: '/assets/images/reports/search_7.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه: التقدم والتحديات والآفاق المستقبلية'
          : 'Corrosion Inhibitors for Acid Cleaning of Desalination Heat Exchangers: Progress, Challenges, and Future Prospects',
      fileUrl:
        this.cdn +
        'Reports/مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه التقدم والتحديات والآفاق المستقبلية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_8.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور'
          : 'Disinfection of Reverse Osmosis Water in Jubail Production System Using Chlorine Dioxide',
      fileUrl:
        this.cdn +
        'Reports/تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور.pdf',
      date: '2023',
      img: '/assets/images/reports/search_9.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'دراسة مقارنة عن التلوث الحيوي (Biofouling)'
          : 'Comparative Study on Biofouling',
      fileUrl:
        this.cdn +
        'Reports/دراسة مقارنة عن التلوث الحيوي (Biofouling) البكتيري والطحلبي في مرحلة المعالجة.pdf',
      date: '2023',
      img: '/assets/images/reports/search_10.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'التحليل النظري والتجريبي لتقنية التناضح العكسي المعزز'
          : 'Theoretical and Experimental Analysis of Enhanced Reverse Osmosis',
      fileUrl:
        this.cdn +
        'Reports/Theoretical and Experimental Analysis of Osmotically Assisted Reverse.pdf',
      date: '2023',
      img: '/assets/images/reports/search_11.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية'
          : 'Overview of Water Desalination Operations and Coastal Environments',
      fileUrl:
        this.cdn +
        'Reports/نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_12.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح'
          : 'Evaluation of Water Source Suitability for Reverse Osmosis Systems',
      fileUrl:
        this.cdn +
        'Reports/تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح.pdf',
      date: '2023',
      img: '/assets/images/reports/search_13.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل'
          : 'Development of Green Anti-Corrosion Agent for Water Systems Cleaning',
      fileUrl:
        this.cdn +
        'Reports/تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل.pdf',
      date: '2023',
      img: '/assets/images/reports/search_14.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج'
          : 'Detailed Presentation on Water Desalination Technology with High Temperature Pressure in the Gulf Region',
      fileUrl:
        this.cdn +
        'Reports/عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج.pdf',
      date: '2023',
      img: '/assets/images/reports/search_15.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة'
          : 'Effect of Chlorine Addition in Cooling Water on Various Corrosions',
      fileUrl:
        this.cdn +
        'Reports/تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة.pdf',
      date: '2023',
      img: '/assets/images/reports/search_16.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'توصيف وتحديد الجزيئات العضوية في منظومة التحلية الحرارية'
          : 'Characterization and Identification of Organic Molecules in Thermal Desalination System',
      fileUrl:
        this.cdn +
        'Reports/توصيف وتحديد الجزيئات العضوية في مقياس منظومة إنتاج التحلية الحرارية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_17.webp',
      color: '#80519F',
    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'آفاق تحسين أداء منظومات الإنتاج بتقنية التناضح العكسي لمياه البحر'
          : 'Improving the Performance of Water Production Systems Using Reverse Osmosis Technology',
      fileUrl:
        this.cdn +
        'Reports/The Evolution of Water Reverse Osmosis Technology.pdf',
      date: '2023',
      img: '/assets/images/reports/search_18.webp',
      color: '#80519F',
    },

    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'جولة الهيئة السعودية للمياه في الولايات المتحدة الأمريكية'
          : 'Saudi Water Authority tour of the United States of America',
      fileUrl: this.cdn + 'Reports/Saudi-USA-Report-SWA-Updated.pdf',
      date: '2025',
      img: '/assets/images/reports/201014-swa-thread-USvisit-006.png',
      color: '#1B8354',
    },

    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'التميز التشغيلي لقطاع المياه في المملكة العربية السعودية'
          : 'Operational Excellence in the Water Value Chain in the Kingdom of Saudi Arabia',
      fileUrl: this.cdn + 'Reports/operational_excellence_report_2025.pdf',
      date: '2025',
      img: '/assets/images/reports/تقرير التميز التشغيلي.jpg',
      color: '#1B8354',
    },

    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تعدين مياه الرجيع الملحي'
          : 'Seawater Desalination Brine Mining',
      fileUrl: this.cdn + 'Reports/brine_mining_report_2025.pdf',
      date: '2025',
      img: '/assets/images/reports/تقرير تعدين المياه.jpg',
      color: '#1B8354',
    },

    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'الدور التحولي لأكاديمية المياه في المملكة العربية السعودية'
          : 'The Transformative Role of The Water Academy in Saudi Arabia Report',
      fileUrl:
        this.cdn +
        'Reports/transformative_role_of_water_academy_in_saudi_arabia_report_2025.pdf',
      date: '2025',
      // img: this.cdn + 'images/transformative_role_of_water_academy_in_saudi_arabia__report_cover.png',
      img: '/assets/images/reports/transformative_role_of_water_academy_in_saudi_arabia__report_cover.png',
      color: '#1B8354',
    },
  ];
}

// hide this report
//
