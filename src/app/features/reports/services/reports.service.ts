import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  constructor() { }
  en = $localize`:@@en:en`;

  cardData = [
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير الأمن المائي'
          : 'Addressing water security in arid and water stressed regions position',
      fileUrl:

        'https://swa-cdn.swa.gov.sa/Reports/Water-Security-Report.pdf',
      date: '2022',
      img: '/assets/images/reports/water-security.jpg',
      color: '#1B8354'

    },
    // {
    //   title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
    //   description:
    //     this.en === 'ar'
    //       ? 'التقرير السنوي للهيئة السعودية للمياه ٢٠٢٤'
    //       : 'Saudi Water Authority Annual Report 2024',
    //   fileUrl:

    //     'https://swa-cdn.swa.gov.sa/Reports/SWA_Report_2024_Final_Digital.pdf',
    //   date: '2025',
    //   img: '/assets/images/reports/2024-reports.png',
    //   color: '#DBA102',
    // },
    {
      title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
      description:
        this.en === 'ar'
          ? 'التقرير السنوي للهيئة السعودية للمياه ٢٠٢٤'
          : 'Saudi Water Authority Annual Report 2024',
      fileUrl:

        'https://swa-cdn.swa.gov.sa/Reports/SWA_Report_2024_Final_Digital.pdf',
      date: '2025',
      img: '/assets/images/reports/2024-reports.png',
      color: '#DBA102',
    },
    {
      title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
      description:
        this.en === 'ar'
          ? 'التقرير النصف سنوي ٢٠٢٤ | وتيرا'
          : '2024 Semi-Annual Report | Wateera',
      fileUrl:

        'https://swa-cdn.swa.gov.sa/Reports/WTIIRA%20NL%202.pdf',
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

        'https://swa-cdn.swa.gov.sa/Reports/AIReport-SoftCopy.pdf',
      date: '2024',
      img: '/assets/images/reports/1.webp',
      color: '#1B8354'

    },

    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية'
          : 'Standards for Unbottled Drinking Water Quality in Saudi Arabia',
      fileUrl:

        'https://swa-cdn.swa.gov.sa/Reports/معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية.pdf',
      date: '2024',
      img: '/assets/images/reports/11.webp',
      color: '#1B8354'

    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'أنماط الابتكار في صناعة التحلية'
          : 'Innovation Patterns in the Desalination Industry',
      fileUrl:

        'https://swa-cdn.swa.gov.sa/Reports/انماط الابتكار في صناعة التحلية.pdf',
      date: '2024',
      img: '/assets/images/reports/2.webp',
      color: '#1B8354'

    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'استهلاك الطاقة في صناعة تحلية المياه'
          : 'Energy Consumption in the Water Desalination Industry',
      fileUrl:

        'https://swa-cdn.swa.gov.sa/Reports/استهلاك الطاقة في صناعة تحلية المياه.pdf',
      date: '2024',
      img: '/assets/images/reports/3.webp',
      color: '#1B8354'

    },
    {
      title: this.en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
      description: this.en === 'ar' ? 'تقرير النشرة الإخبارية الدورية للربع الثاني 2023 - معهد الابتكار' : 'Newsletter for Q2 2023 - Innovation Institute',
      fileUrl: 'https://swa-cdn.swa.gov.sa/Reports/النشرة الإخبارية الدورية للربع الثاني من عام 2023.pdf',
      date: '2023',
      img: "/assets/images/reports/4.webp",
      color: '#DBA102'

    },
    // {
    //   title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
    //   description:
    //     this.en === 'ar'
    //       ? 'تاريخ ومستقبل تقنية التناضح العكسي'
    //       : 'The History and Future of Reverse Osmosis Technology',
    //   fileUrl:
    //     this.en === 'ar'
    //       ? 'https://swa-cdn.swa.gov.sa/Reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf'
    //       : 'https://swa-cdn.swa.gov.sa/Reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf',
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

        'https://swa-cdn.swa.gov.sa/Reports/Capital_cost_elements_in_the_desalination.pdf',
      date: '2023',
      img: '/assets/images/reports/6.webp',
      color: '#1B8354'

    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير التعاون الدولي'
          : 'International Cooperation Report',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/تقرير التعاون الدولي.pdf',
      date: '2023',
      img: '/assets/images/reports/7.webp',
      color: '#1B8354'

    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تقرير استمرارية الأعمال في صناعة التحلية 2023'
          : 'Business Continuity Report in Desalination Industry 2023',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/تقرير استمرارية الأعمال.pdf',
      date: '2023',
      img: '/assets/images/reports/8.webp',
      color: '#1B8354'

    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'خفض الانبعاثات الكربونية في قطاع المياه'
          : 'Carbon Emission Reduction in the Water Sector',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/خفض الانبعاثات الكربونية في قطاع المياه.pdf',
      date: '2023',
      img: '/assets/images/reports/9.webp',
      color: '#1B8354'

    },
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تجربة المؤسسة في رفع ثقافة السلامة'
          : 'The Institution’s Experience in Raising Safety Culture',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/تجربة المؤسسة في رفع ثقافة السلامة.pdf',
      date: '2023',
      img: '/assets/images/reports/10.webp',
      color: '#1B8354'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'المنظومة المتكاملة لتحلية مياه البحر، وتوليد الطاقة، والعديد من الموارد'
          : 'Integrated Desalination, Power Generation, and Resource Systems',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/Integrated seawater hub A nexus of sustainable water, energy, and resource generation.pdf',
      date: '2023',
      img: '/assets/images/reports/search_1.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات'
          : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات.pdf',
      date: '2023',
      img: '/assets/images/reports/search_2.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري'
          : 'Emergence of Pathogenic Bacteria in Biofilm Reactors',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
      date: '2023',
      img: '/assets/images/reports/search_3.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم'
          : 'Role of Substrate Layer in Calcium Carbonate Dissolution',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم.pdf',
      date: '2023',
      img: '/assets/images/reports/search_4.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'ظهور جسيمات اكسوبوليمر الخارجية الشفافة وتفاعلها'
          : 'Emergence and Interaction of Transparent Exopolymer Particles',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
      date: '2023',
      img: '/assets/images/reports/search_5.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه'
          : 'Potential Use of Solar Energy in Desalination Satellite Plants for the General Corporation for Desalination',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه.pdf',
      date: '2023',
      img: '/assets/images/reports/search_6.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'السيطرة على المواد الضارة في التناضح العكسي لتحلية المياه وإعادة استخدام الممارسات الحالية والتقنيات الناشئة الصديقة للبيئة'
          : 'Controlling Harmful Substances in Reverse Osmosis Desalination and Reusing Current Practices and Emerging Environmentally Friendly Technologies',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/السيطرة على المواد الضارة في التناضح العكسي.pdf',
      date: '2023',
      img: '/assets/images/reports/search_7.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه: التقدم والتحديات والآفاق المستقبلية'
          : 'Corrosion Inhibitors for Acid Cleaning of Desalination Heat Exchangers: Progress, Challenges, and Future Prospects',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه التقدم والتحديات والآفاق المستقبلية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_8.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور'
          : 'Disinfection of Reverse Osmosis Water in Jubail Production System Using Chlorine Dioxide',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور.pdf',
      date: '2023',
      img: '/assets/images/reports/search_9.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'دراسة مقارنة عن التلوث الحيوي (Biofouling)'
          : 'Comparative Study on Biofouling',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/دراسة مقارنة عن التلوث الحيوي (Biofouling) البكتيري والطحلبي في مرحلة المعالجة.pdf',
      date: '2023',
      img: '/assets/images/reports/search_10.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'التحليل النظري والتجريبي لتقنية التناضح العكسي المعزز'
          : 'Theoretical and Experimental Analysis of Enhanced Reverse Osmosis',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/Theoretical and Experimental Analysis of Osmotically Assisted Reverse.pdf',
      date: '2023',
      img: '/assets/images/reports/search_11.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية'
          : 'Overview of Water Desalination Operations and Coastal Environments',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_12.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح'
          : 'Evaluation of Water Source Suitability for Reverse Osmosis Systems',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح.pdf',
      date: '2023',
      img: '/assets/images/reports/search_13.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل'
          : 'Development of Green Anti-Corrosion Agent for Water Systems Cleaning',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل.pdf',
      date: '2023',
      img: '/assets/images/reports/search_14.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج'
          : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج.pdf',
      date: '2023',
      img: '/assets/images/reports/search_15.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة'
          : 'Effect of Chlorine Addition in Cooling Water on Various Corrosions',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة.pdf',
      date: '2023',
      img: '/assets/images/reports/search_16.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'توصيف وتحديد الجزيئات العضوية في منظومة التحلية الحرارية'
          : 'Characterization and Identification of Organic Molecules in Thermal Desalination System',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/توصيف وتحديد الجزيئات العضوية في مقياس منظومة إنتاج التحلية الحرارية.pdf',
      date: '2023',
      img: '/assets/images/reports/search_17.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
      description:
        this.en === 'ar'
          ? 'آفاق تحسين أداء منظومات الإنتاج بتقنية التناضح العكسي لمياه البحر'
          : 'Improving the Performance of Water Production Systems Using Reverse Osmosis Technology',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/The Evolution of Water Reverse Osmosis Technology.pdf',
      date: '2023',
      img: '/assets/images/reports/search_18.webp',
      color: '#80519F'

    },
    {
      title: this.en === 'ar' ? 'الإرشادات' : 'Guides',
      description: this.en === 'ar'
        ? 'الدليل الإرشادي للإفصاح عن ممارسات الاستدامة (ESG) في قطاع المياه'
        : 'Guidelines for ESG Sustainability Practices Disclosure in the Water Sector',
      fileUrl: 'https://swa-cdn.swa.gov.sa/Reports/The_Guidance_Manual_for_Disclosure_of_Sustainability_Practices(ESG).pdf',
      date: '2024',
      img: '/assets/images/reports/Sustainability.webp',
      color: '#1848a8'
    }, {
      title: this.en === 'ar' ? 'الإرشادات' : 'Guides',
      description: this.en === 'ar'
        ? 'الدليل الاسترشادي للالتزام البيئي في قطاع المياه'
        : 'Guidelines for Environmental Compliance in the Water Sector',
      fileUrl: 'https://swa-cdn.swa.gov.sa/Reports/Guidance_Manual_for_Environmental_Compliance_in_the_Water_Sector.pdf',
      date: '2024',
      img: '/assets/images/reports/Environmental-Compliance-in-the-Water.webp',
      color: '#1848a8'
    }
    ,
    {
      title: this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
      description:
        this.en === 'ar'
          ? 'تعدين مياه الرجيع الملحي'
          : 'Seawater Desalination Brine Mining',
      fileUrl:
        'https://swa-cdn.swa.gov.sa/Reports/Brine_Mining_Report.pdf',
      date: '2025',
      img: '/assets/images/reports/SeawaterDesalinationBrineMining.jpg',
      color: '#1B8354'
    },
  ];
}
