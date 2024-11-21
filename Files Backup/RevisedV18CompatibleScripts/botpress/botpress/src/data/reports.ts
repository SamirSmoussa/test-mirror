export interface ReportsItem {
    'Title English': string;
    'Title Arabic': string;
    'Description English': string;
    'Description Arabic': string;
    'File Url English': string;
    'File Url Arabic': string;
    Date: number;
  }
  
  export class ReportsData {
    private allReportsEn!:any[];
    private allReportsAr!:any[];

    constructor(){
        this.allReportsEn=this.getallReportsByLang("en");
        this.allReportsAr=this.getallReportsByLang("ar");
    }


    getallReportsByLang(en:string):any[]{
    return  [
        {
            title: en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
            description:
              en === 'ar'
                ? 'التقرير النصف سنوي ٢٠٢٤ | وتيرا'
                : '2024 Semi-Annual Report | Wateera',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/WTIIRA%20NL%202.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/WTIIRA%20NL%202.pdf',
            date: '2024',
            img: '/assets/images/reports/watera.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'تطبيقات الذكاء الاصطناعي في صناعة تحلية المياه'
                : 'AI Applications in The Desalination Industry',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/AIReport-SoftCopy.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/AIReport-SoftCopy.pdf',
            date: '2024',
            img: '/assets/images/reports/1.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية'
                : 'Standards for Unbottled Drinking Water Quality in Saudi Arabia',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/معايير جودة مياه الشُرب غير المعبأة في المملكة العربية السعودية.pdf',
            date: '2024',
            img: '/assets/images/reports/11.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'أنماط الابتكار في صناعة التحلية'
                : 'Innovation Patterns in the Desalination Industry',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/انماط الابتكار في صناعة التحلية.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/انماط الابتكار في صناعة التحلية.pdf',
            date: '2024',
            img: '/assets/images/reports/2.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'استهلاك الطاقة في صناعة تحلية المياه'
                : 'Energy Consumption in the Water Desalination Industry',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/استهلاك الطاقة في صناعة تحلية المياه.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/استهلاك الطاقة في صناعة تحلية المياه.pdf',
            date: '2024',
            img: '/assets/images/reports/3.webp',
          },
          {
            title: en === 'ar' ? 'التقارير السنوية' : 'Annual Reports',
            description: en === 'ar' ? 'تقرير النشرة الإخبارية الدورية للربع الثاني 2023 - معهد الابتكار' : 'Newsletter for Q2 2023 - Innovation Institute',
            fileUrl: en === 'ar' ? 'https://swa-cdn.swa.gov.sa/Reports/النشرة الإخبارية الدورية للربع الثاني من عام 2023.pdf' : 'https://swa-cdn.swa.gov.sa/Reports/النشرة الإخبارية الدورية للربع الثاني من عام 2023.pdf',
            date: '2023',
            img: "/assets/images/reports/4.webp"
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'تاريخ ومستقبل تقنية التناضح العكسي'
                : 'The History and Future of Reverse Osmosis Technology',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/تاريخ ومستقبل تقنية التناضح العكسي.pdf',
            date: '2023',
            img: '/assets/images/reports/5.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'تقرير عناصر التكلفة الرأسمالية لمنظومات إنتاج المياه'
                : 'Capital Cost Elements for Water Production Systems',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تقرير عناصر التكلفة الرأسمالية لمنظومات إنتاج المياه.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/Capital Cost Elements In the Desalination.pdf',
            date: '2023',
            img: '/assets/images/reports/6.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'تقرير التعاون الدولي'
                : 'International Cooperation Report',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تقرير التعاون الدولي.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/تقرير التعاون الدولي.pdf',
            date: '2023',
            img: '/assets/images/reports/7.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'تقرير استمرارية الأعمال في صناعة التحلية 2023'
                : 'Business Continuity Report in Desalination Industry 2023',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تقرير استمرارية الأعمال.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/تقرير استمرارية الأعمال.pdf',
            date: '2023',
            img: '/assets/images/reports/8.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'خفض الانبعاثات الكربونية في قطاع المياه'
                : 'Carbon Emission Reduction in the Water Sector',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/خفض الانبعاثات الكربونية في قطاع المياه.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/خفض الانبعاثات الكربونية في قطاع المياه.pdf',
            date: '2023',
            img: '/assets/images/reports/9.webp',
          },
          {
            title: en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports',
            description:
              en === 'ar'
                ? 'تجربة المؤسسة في رفع ثقافة السلامة'
                : 'The Institution’s Experience in Raising Safety Culture',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تجربة المؤسسة في رفع ثقافة السلامة.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/تجربة المؤسسة في رفع ثقافة السلامة.pdf',
            date: '2023',
            img: '/assets/images/reports/10.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'المنظومة المتكاملة لتحلية مياه البحر، وتوليد الطاقة، والعديد من الموارد'
                : 'Integrated Desalination, Power Generation, and Resource Systems',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/المنظومة المتكاملة لتحلية مياه البحر، وتوليد الطاقة، والعديد من الموارد.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/Integrated seawater hub A nexus of sustainable water, energy, and resource generation.pdf',
            date: '2023',
            img: '/assets/images/reports/search_1.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات'
                : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/نمذجة ومحاكاة عملية التقطير بضغط البخار الحراري متعدد التأثيرات.pdf',
            date: '2023',
            img: '/assets/images/reports/search_2.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري'
                : 'Emergence of Pathogenic Bacteria in Biofilm Reactors',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
            date: '2023',
            img: '/assets/images/reports/search_3.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم'
                : 'Role of Substrate Layer in Calcium Carbonate Dissolution',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/دور الطبقة الفرعية اللزجة في إذابة كربونات الكالسيوم.pdf',
            date: '2023',
            img: '/assets/images/reports/search_4.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'ظهور جسيمات اكسوبوليمر الخارجية الشفافة وتفاعلها'
                : 'Emergence and Interaction of Transparent Exopolymer Particles',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/ظهور البكتيريا المسببة للأمراض في البيوفيلم الصهاري.pdf',
            date: '2023',
            img: '/assets/images/reports/search_5.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه'
                : 'Potential Use of Solar Energy in Desalination Satellite Plants for the General Corporation for Desalination',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/احتمالية استخدام الطاقة الشمسية في محطات الأقمار الصناعية لتحلية المياه التابعة للمؤسسة العامة لتحلية المياه.pdf',
            date: '2023',
            img: '/assets/images/reports/search_6.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'السيطرة على المواد الضارة في التناضح العكسي لتحلية المياه وإعادة استخدام الممارسات الحالية والتقنيات الناشئة الصديقة للبيئة'
                : 'Controlling Harmful Substances in Reverse Osmosis Desalination and Reusing Current Practices and Emerging Environmentally Friendly Technologies',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/السيطرة على المواد الضارة في التناضح العكسي.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/السيطرة على المواد الضارة في التناضح العكسي.pdf',
            date: '2023',
            img: '/assets/images/reports/search_7.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه: التقدم والتحديات والآفاق المستقبلية'
                : 'Corrosion Inhibitors for Acid Cleaning of Desalination Heat Exchangers: Progress, Challenges, and Future Prospects',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه التقدم والتحديات والآفاق المستقبلية.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/مثبطات التآكل للتنظيف الحمضي للمبادلات الحرارية لتحلية المياه التقدم والتحديات والآفاق المستقبلية.pdf',
            date: '2023',
            img: '/assets/images/reports/search_8.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور'
                : 'Disinfection of Reverse Osmosis Water in Jubail Production System Using Chlorine Dioxide',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/تطهير مياه منتج التناضح العكسي في منظومة إنتاج الجبيل التابعة للمؤسسة العامة لتحلية المياه باستخدام ثاني أكسيد الكلور.pdf',
            date: '2023',
            img: '/assets/images/reports/search_9.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'دراسة مقارنة عن التلوث الحيوي (Biofouling)'
                : 'Comparative Study on Biofouling',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/دراسة مقارنة عن التلوث الحيوي (Biofouling) البكتيري والطحلبي في مرحلة المعالجة.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/دراسة مقارنة عن التلوث الحيوي (Biofouling) البكتيري والطحلبي في مرحلة المعالجة.pdf',
            date: '2023',
            img: '/assets/images/reports/search_10.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'التحليل النظري والتجريبي لتقنية التناضح العكسي المعزز'
                : 'Theoretical and Experimental Analysis of Enhanced Reverse Osmosis',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/التحليل النظري والتجريبي لتقنية للتناضح العكسي المعزز.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/Theoretical and Experimental Analysis of Osmotically Assisted Reverse.pdf',
            date: '2023',
            img: '/assets/images/reports/search_11.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية'
                : 'Overview of Water Desalination Operations and Coastal Environments',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/نظرة عامة حول عمليات تصريف تحلية المياه والبيئات الساحلية لشبه الجزيرة العربية.pdf',
            date: '2023',
            img: '/assets/images/reports/search_12.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح'
                : 'Evaluation of Water Source Suitability for Reverse Osmosis Systems',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/تقييم مدى ملاءمة مصدر المياه لموقع منظومة إنتاج التناضح العكسي المقترح.pdf',
            date: '2023',
            img: '/assets/images/reports/search_13.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل'
                : 'Development of Green Anti-Corrosion Agent for Water Systems Cleaning',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/تطوير مانع التآكل الأخضر لاستخدامه في التنظيف الحمضي لمنظومة إنتاج تحلية المياه بتقنية التقطير بالوميض متعدد المراحل.pdf',
            date: '2023',
            img: '/assets/images/reports/search_14.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج'
                : 'Modeling and Simulation of Multi-Effect Thermal Vapor Distillation',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/عرض توضيحي لتقنية تحلية المياه متعددة التأثير مع ضغط البخار الحراري ذات درجة الحرارة العالية في منطقة الخليج.pdf',
            date: '2023',
            img: '/assets/images/reports/search_15.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة'
                : 'Effect of Chlorine Addition in Cooling Water on Various Corrosions',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/تأثير إضافة الكلور في مياه التبريد على أنواع مجدافيات الأرجل (عوالق من القشريات) المختارة والمنقولة.pdf',
            date: '2023',
            img: '/assets/images/reports/search_16.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'توصيف وتحديد الجزيئات العضوية في منظومة التحلية الحرارية'
                : 'Characterization and Identification of Organic Molecules in Thermal Desalination System',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/توصيف وتحديد الجزيئات العضوية في مقياس منظومة إنتاج التحلية الحرارية.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/توصيف وتحديد الجزيئات العضوية في مقياس منظومة إنتاج التحلية الحرارية.pdf',
            date: '2023',
            img: '/assets/images/reports/search_17.webp',
          },
          {
            title: en === 'ar' ? 'الأوراق البحثية' : 'Research Papers',
            description:
              en === 'ar'
                ? 'آفاق تحسين أداء منظومات الإنتاج بتقنية التناضح العكسي لمياه البحر'
                : 'Improving the Performance of Water Production Systems Using Reverse Osmosis Technology',
            fileUrl:
              en === 'ar'
                ? 'https://swa-cdn.swa.gov.sa/Reports/آفاق تحسين أداء منظومات الإنتاج بتقنية التناضح العكسي لمياه البحر.pdf'
                : 'https://swa-cdn.swa.gov.sa/Reports/The Evolution of Water Reverse Osmosis Technology.pdf',
            date: '2023',
            img: '/assets/images/reports/search_18.webp',
          }

    ];
}
  
    getAllReportsEn(): any[] {
      return this.allReportsEn;
    }

    getAllReportsAr(): any[] {
        return this.allReportsAr;
      }
  }