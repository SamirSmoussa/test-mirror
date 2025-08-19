
import * as AOS from 'aos';
import { RouterModule } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';

@Component({
  selector: 'app-dga-research-areas',
  templateUrl: './dga-research-areas.component.html',
  styleUrls: ['./dga-research-areas.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent]
})
export class DgaResearchAreasComponent {
  tabData = [
    {
      descAr: `
      <p>
      مجموعة بحثية تركز على تطوير العمليات والتحسين المستمر لإيجاد حلول مبتكرة تعزز الكفاءة التشغيلية والتميز في أنظمة المياه. تعمل المجموعة البحثية على تقنيات الأغشية المتقدمة والابتكارات الرقمية والمواد ثنائية الأبعاد المتطورة في عمليات معالجة المياه، بما في ذلك تحلية المياه، ومعالجة مياه الصرف الصحي، وإعادة استخدام المياه، وتطبيقات المياه الزراعية، ونقل المياه.​
      </p>
      `,
      descEn: `
      <p>
      A research group with focus on process development and continuous improvement, aiming to deliver innovative solutions that enhance operational efficiency and excellence in water systems. Through the integration of advanced membrane technologies, digital innovations, and two-dimensional (2D) materials, the group addresses key challenges across a wide range of water treatment processes, including desalination, wastewater treatment, water reuse, agricultural applications, and water transmission.
      </p>
      `,

      Objectives: [
        {
          en: 'Improving processes efficiency using advanced technologies, automation, and robotics.​',
          ar: 'تحسين العمليات التشغيلية باستخدام التقنيات المتقدمة والأتمتة والروبوتات.',
        },
        {
          en: 'Developing novel membrane technologies through innovative materials and advanced coating methods.​',
          ar: 'تطوير تقنيات الأغشية من خلال تطوير مواد مبتكرة وطرق طلاء متطورة.',
        },
        {
          en: 'Integrate 2D materials to significantly enhance membrane performance.​',
          ar: 'دمج مواد ثنائية الأبعاد لتحسين أداء الأغشية بشكل ملحوظ.',
        },
        {
          en: 'Expand the scope of water treatment and reuse applications.​',
          ar: 'تطوير نطاق تطبيقات معالجة المياه وإعادة استخدامها.',
        },
        {
          en: 'Innovate in water transmission and distribution technologies to improve reliability and reduce water loss.​',
          ar: 'الابتكار في تقنيات نقل وتوزيع المياه لتحسين الموثوقية وتقليل هدر المياه.',
        },
      ],

      Areas: [
        {
          en: 'Process optimization and efficiency improvement​',
          ar: 'تحسين العمليات وكفاءتها.',
        },
        {
          en: 'Advanced membrane technologies​',
          ar: 'تقنيات الأغشية المتقدمة.',
        },
        {
          en: 'Integration of two-dimensional (2D) materials​',
          ar: 'دمج المواد ثنائية الأبعاد (2D).',
        },
        {
          en: 'Water reuse and agricultural applications​',
          ar: 'إعادة استخدام المياه والتطبيقات الزراعية.',
        },
        {
          en: 'Emerging contaminants and wastewater treatment​',
          ar: 'الملوثات الناشئة ومعالجة مياه الصرف الصحي.',
        },
        {
          en: 'AI-supported monitoring and prediction of processes and operations​',
          ar: 'المراقبة والتنبؤ بالعمليات التشغيلية المدعومة بالذكاء الاصطناعي.',
        },
      ],

      img: '../../assets/images/wtiira/research-areas1.jpg',
    },

    {
      descAr: `
      <p>
      تعمل المجموعة البحثية على تطوير حلول متقدمة؛ لتوظيف مصادر الطاقة المتجددة في تشغيل، ومعالجة، وتوزيع المياه. ويشمل ذلك تحلية المياه، ومعالجة مياه الصرف، وإعادة استخدام المياه في القطاعات الزراعية والصناعية والحضرية، من خلال الاستفادة من الطاقة الشمسية الكهروضوئية، والطاقة الشمسية المركزة، والطاقة الحرارية الجوفية، وطاقة الرياح؛ بهدف خفض الانبعاثات، وتقليل التكاليف، وتحقيق الاستدامة التشغيلية. كما أن المجموعة تعمل على تطوير وتحسين طرق التقاط ثاني أكسيد الكربون، وإعادة استخدامه؛ لتقليل البصمة الكربونية في صناعة المياه.​
      </p>

    `,
      descEn: `
    <p>
    A research group focused on developing advanced innovative solutions to integrate renewable energy sources in the operation, treatment, and distribution of water. This includes applying solar photovoltaics, concentrated solar power, geothermal, and wind energy to desalination, wastewater treatment, and water reuse across agricultural, industrial, and urban sector, with the goal of reducing emissions, lowering costs, and enhancing operational sustainability. Furthermore, the group also focuses on developing and optimizing technologies for carbon dioxide capture and reuse to reduce the carbon footprint in water industry.
   </p>
  `,

      Objectives: [
        {
          en: 'Innovate renewable energy solutions to power water facilities and operate related processes.​',
          ar: 'ابتكار حلول للطاقة المتجددة؛ لتغذية مرافق المياه، وتشغيل العمليات المرتبطة بها.',
        },
        {
          en: 'Develop new concepts for hybrid systems that combine different energy sources and storage methods.​',
          ar: 'تطوير مفاهيم جديدة للأنظمة الهجينة، التي تجمع بين مصادر الطاقة المختلفة وطرق تخزينها.',
        },
        {
          en: 'Develop carbon capture systems to reduce the carbon footprint and utilize wasted energy in the water industry.​',
          ar: 'تطوير أنظمة التقاط الكربون؛ للتقليل من البصمة الكربونية، والاستفادة من الطاقة المهدرة في صناعة المياه.',
        },
        {
          en: 'Study models for integrating renewable energy with smart grids to achieve higher efficiency and stability.​',
          ar: 'دراسة نماذج تكامل الطاقة المتجددة مع الشبكات الذكية؛ لتحقيق كفاءة واستقرار أعلى.',
        },
        {
          en: 'Utilize data analytics tools to enhance monitoring, control, and improve operational decision-making.​',
          ar: 'الاستفادة من أدوات تحليل البيانات؛ لتعزيز المراقبة والتحكم، وتحسين القرارات التشغيلية.',
        },
      ],
      Areas: [
        {
          en: 'Concentrated Solar Power and Photovoltaics​',
          ar: 'الطاقة الشمسية المركزة والكهروضوئية.',
        },
        {
          en: 'Geothermal and Wind Energy',
          ar: 'الطاقة الحرارية الجوفية وطاقة الرياح.',
        },
        {
          en: 'Clean Energy Storage and Efficiency​',
          ar: 'تخزين وكفاءة الطاقة النظيفة.',
        },
        {
          en: 'Carbon Dioxide Capture and Carbon Footprint Reduction​',
          ar: 'التقاط ثاني أكسيد الكربون وتقليل البصمة الكربونية. ',
        },
      ],
      img: '../../assets/images/wtiira/research-areas4.jpg',
    },
    {
      descAr: `
<p>
يساهم تبني مبادئ الاقتصاد الدائري في تحويل النفايات الناتجة عن قطاع المياه، مثل مياه الصرف والرجيع الملحي من تقنيات معالجة المياه، إلى مصادر قيمة، من خلال إعادة استخدام الموارد واستخلاص المعادن. يهدف هذا النهج إلى تقليل الفاقد، وخفض الأثر البيئي، وتحسين كفاءة استخدام الموارد، مما يعزز من استدامة النظام المائي، ويخلق فرصاً اقتصادية إضافية بما يتماشى مع أهداف المملكة في تحقيق الأمن المائي، والتحول نحو الاقتصاد الأخضر.​
</p>
`,
      descEn: `
<p>
A research group focused on embracing circular economy principles contribute to transforming waste streams generated by the water sector, such as wastewater and brine from water treatment processes, into valuable resources through reuse and metal recovery. This approach aims to minimize waste, reduce environmental impact, and improve resource use efficiency, thereby enhancing the sustainability of the water system and creating additional economic opportunities in line with the Kingdom’s goals to achieve water security and transition towards a green economy.
</p>
`,

      Objectives: [
        {
          en: 'Extract valuable metals and minerals such as magnesium, calcium, and bromine from brine resulting from seawater desalination.​',
          ar: 'استخراج المعادن الثمينة مثل المغنيسيوم والكالسيوم والبروميين من مياه الرجيع الناتجة عن تحلية مياه البحر.',
        },
        {
          en: 'Develop new technologies to separate and concentrate elements using membranes and crystallization methods to improve resource recovery.​',
          ar: 'تطوير تقنيات جديدة تعمل على فصل وتركيز العناصر عن طريق استخدام الأغشية وطرق التبلور لتحسين استخلاص الموارد.',
        },
        {
          en: 'Apply circular economy practices that make water systems more adaptable and sustainable in the long term.​',
          ar: 'تطبيق ممارسات الاقتصاد الدائري التي تجعل أنظمة المياه أكثر قدرة على التكيف والاستمرارية على المدى الطويل.',
        },
        {
          en: 'Convert waste and residues into usable materials instead of disposal, reducing environmental impact.​',
          ar: 'تحويل مخلفات المياه والنفايات إلى مواد يمكن استخدامها بدلاً من التخلص منها، مما يقلل الأثر البيئي.',
        },
        {
          en: 'Use systems such as Nanofiltration (NF), Reverse Osmosis (RO), and Membrane Brine Concentration (MBC) to separate important ions from brine, facilitating precise and efficient metals and minerals extraction.​',
          ar: 'استخدام أنظمة مثل الترشيح النانوي( (NF، والتناضح العكسي (RO)، نظام التركيز الملحي (MBC) لفصل الأيونات المهمة من المياه، مما يسهل استخراج المعادن بشكل دقيق وفعّال.',
        },
      ],

      Areas: [
        {
          en: 'Ion Separation Using Membrane Technology​',
          ar: 'فصل الأيونات باستخدام التقنية الغشائية.',
        },
        {
          en: 'Utilization of Sludge from Wastewater Treatment​',
          ar: 'استخدام الحمأة الناتجة عن معالجة مياه الصرف الصحي.',
        },
        {
          en: 'Electrodialysis​',
          ar: 'الترشيح الكهربائي التناضحي.',
        },
        {
          en: 'Crystallization Techniques and Brine Concentration​',
          ar: 'تقنيات التبلور وتركيز رجيع المياه.',
        },
        {
          en: 'Waste-to-Energy Conversion​',
          ar: 'تحويل النفايات إلى طاقة.',
        },
        {
          en: 'Reuse and Recycling of Reverse Osmosis Membranes​',
          ar: 'إعادة استخدام وتدوير أغشية التناضح العكسي.',
        },
      ],
      img: '../../assets/images/wtiira/research-areas3.jpg',
    },
    {
      descAr: `
<p>
​مجموعة بحثية تركز على استخدام وتطبيقات المواد المتقدمة في قطاع المياه، بما يشمل المعالجة، النقل، وإعادة الاستخدام. تساهم هذه المجموعة في ضمان الالتزام بمعايير جودة المياه، وتطبيق أساليب مستدامة تعزز من كفاءة العمليات التشغيلية في مختلف قطاعات المياه والحد من الأثر البيئي المرتبط بها.
</p>
`,
      descEn: `
<p>
A research group focused on the development and applications of advanced materials across the water sector, including treatment, transportation, and reuse. This group plays a key role in ensuring compliance with water quality standards and promoting sustainable practices that enhance operational efficiency while minimizing the associated environmental impact across diverse water-related applications.​
</p>
`,

      Objectives: [
        {
          en: 'Develop innovative, clean, reliable, and sustainable solutions that keep pace with the changing needs of the water sector.​',
          ar: 'تطوير حلول مبتكرة، نظيفة، موثوقة ومستدامة تواكب الاحتياجات المتغيرة لقطاع المياه.',
        },
        {
          en: 'Implement and integrate advanced technologies to address technical challenges throughout the entire water chain, from source to end consumer.​',
          ar: 'تنفيذ وتطبيق تقنيات متقدمة تساهم في التغلب على التحديات الفنية ضمن سلسلة المياه الكاملة من المصدر وحتى المستهلك النهائي.',
        },
        {
          en: 'Develop and evaluate environmentally friendly and adaptable technologies aimed in enhancing sustainability of water desalination, wastewater treatment, and related processes.​',
          ar: 'اختبار وتطوير تقنيات صديقة للبيئة وذات قدرة على التكيّف، بهدف تعزيز استدامة عمليات تحلية المياه ومعالجة مياه الصرف الصحي وغيرها.',
        },
        {
          en: 'Support local innovative materials, such as scale inhibitors, corrosion inhibitors, and biomass for use in industrial water-related applications.​',
          ar: 'دعم المحتوى المحلي لمواد مبتكرة مثل مثبطات التكلّس، ومضادات التآكل، والكتلة الحيوية، لاستخدامها في التطبيقات الصناعية المرتبطة بالمياه.',
        },
      ],

      Areas: [
        {
          en: 'Water Quality​',
          ar: 'جودة المياه​.',
        },
        {
          en: 'Marine Biology and Environment​',
          ar: 'الأحياء والبيئة البحرية.',
        },
        {
          en: 'Wastewater Treatment​',
          ar: 'معالجة مياه الصرف. ',
        },
        {
          en: 'Electrochemical Technologies for Water Desalination and Treatment​',
          ar: 'التقنيات الكهروكيميائية لتحلية ومعالجة المياه.',
        },
        {
          en: 'Development of Engineering Materials Related to Water​',
          ar: 'تطوير المواد الهندسية المرتبطة بالمياه.',
        },
        {
          en: 'Development of Corrosion Protection Methods in the Water Industry​',
          ar: 'تطوير طرق الحماية من التآكل في صناعة المياه.',
        },
      ],
      img: '../../assets/images/wtiira/research-areas2.png',
    },
  ];
  isBrowser: boolean;

  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
    },

    {
      title: {
        en: 'The Water Technologies Innovation Institute and Research Advancements (WTIIRA)', ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة '
      },
      link: { path: '/wtiira' }

    },

  ];
  pageName: ILocalizedItem = { en: 'Research areas', ar: 'مجالات البحث' };

  Tabs = [
    {
      en: 'Processes Innovation',
      ar: 'ابتكار العمليات',
      isActive: true
    },
    {
      en: 'Clean and Renewable Energy',
      ar: 'الطاقة النظيفة والمتجددة​',
      isActive: false
    },
    {
      en: 'Circular Economy',
      ar: 'الاقتصاد الدائري',
      isActive: false
    },
    {
      en: 'Sustainable',
      ar: 'الاستدامة والمواد المتقدمة',
      isActive: false
    }
  ];
  currentTab = 0;


  content = this.tabData[0];
  selectTabs = this.Tabs[0];

  title: ILocalizedItem = {
    en: 'Research Areas',
    ar: 'مجالات البحث',
  };

  description: ILocalizedItem = {
    en: 'Explore the various research areas focused on innovative water treatment and desalination technologies, including pre-treatment, reverse osmosis, renewable energy, and more.',
    ar: 'استكشف مجالات البحث المختلفة التي تركز على تقنيات معالجة المياه وتحلية المياه المبتكرة، بما في ذلك المعالجة المسبقة، والتناضح العكسي، والطاقة المتجددة، والمزيد.',
  };

  keywords: ILocalizedItem = {
    en: 'research areas, water treatment, desalination technologies, reverse osmosis, renewable energy, water research, innovative water processes, brine management',
    ar: 'مجالات البحث، معالجة المياه، تقنيات تحلية المياه، التناضح العكسي، الطاقة المتجددة، أبحاث المياه، عمليات المياه المبتكرة، إدارة المحلول الملحي',
  };
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.title,
      this.description,
      this.keywords,
      this.language
    );
  }




  selectTab(tab: any, index: number) {
    this.selectTabs = tab;
    this.Tabs.forEach((tab, i) => {
      tab.isActive = i === index;
    });
    this.content = this.tabData[index];
  }

}
