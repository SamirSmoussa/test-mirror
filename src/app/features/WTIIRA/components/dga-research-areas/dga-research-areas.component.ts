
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
      مجموعة البحث في الابتكار في العمليات والمنتجات هي الرائدة في تطوير وتحسين العمليات ضمن قطاع تحلية المياه ومعالجتها. مهمتنا هي دمج الأبحاث الرائدة مع الحلول العملية، مما يعزز الكفاءة التشغيلية والتميز.<br><br>
      تتمتع خبرتنا بنطاق واسع، يشمل نمذجة العمليات والمحاكاة، والتي تعد أساسية لتحسين أداء النظام والتحكم في العمليات، لضمان ظروف تشغيل مثالية. نحن نركز على تحسين العمليات وكفاءة المعدات، مع الهدف المتمثل في تقليل التكاليف والآثار البيئية مع إعطاء الأولوية لكفاءة الطاقة.<br><br>
      في مجال التكنولوجيا، نحن نتصدر في تطوير تكنولوجيا الأغشية المتقدمة، وهي ضرورية لتنقية المياه بشكل فعال ومستدام من خلال أنظمة التناضح العكسي (RO). نحن أيضًا نستكشف الإمكانيات المثيرة للذكاء الاصطناعي وتعلم الآلة لتحسين عمليات التحلية.<br><br>
      تمتد أعمالنا إلى تصميم أنظمة RO القابلة للتخصيص والتكيف وابتكار أنظمة الأغشية الهجينة، التي تجمع بين RO وتقنيات أخرى لتحقيق كفاءة متفوقة. أحد المحاور الرئيسية هو تطوير الأغشية القابلة لإعادة التدوير، لتعزيز الاستدامة وتحديد معايير جديدة في الصناعة. في الابتكار في العمليات والمنتجات، نحن لا نتخيل فقط مستقبل معالجة المياه – بل نعمل بنشاط على تشكيله.
      </p>
      `,
      descEn: `
      <p>
      The Research Group in Process and Product Innovation is a leader in the development and optimization of processes within the water desalination and treatment sector. Our mission is to integrate pioneering research with practical solutions, enhancing operational efficiency and excellence.<br><br>
      Our expertise spans a wide range of areas, including process modeling and simulation, which are essential for improving system performance and process control to ensure optimal operating conditions. We focus on process optimization and equipment efficiency, with the goal of reducing costs and environmental impacts while prioritizing energy efficiency.<br><br>
      In the field of technology, we are at the forefront of developing advanced membrane technology, which is crucial for effective and sustainable water purification through reverse osmosis (RO) systems. We are also exploring exciting possibilities with artificial intelligence and machine learning to enhance desalination processes.<br><br>
      Our work extends to designing customizable and adaptable RO systems, as well as innovating hybrid membrane systems that combine RO with other technologies to achieve superior efficiency. One of our key focuses is developing recyclable membranes to promote sustainability and set new industry standards. At Process and Product Innovation, we don’t just envision the future of water treatment – we actively work to shape it.
      </p>
      `,

      Areas: [
        {
          en: 'Development of water desalination and treatment processes.',
          ar: 'تطوير عمليات تحلية ومعالجة المياه.',
        },
        {
          en: 'Process modeling and simulation.',
          ar: 'نمذجة ومحاكاة العمليات.',
        },
        {
          en: 'Process control.',
          ar: 'التحكم في العمليات.',
        },
        {
          en: 'Operational optimization.',
          ar: 'تطبيقات الذكاء الاصطناعي والتعلم الآلي.',
        },
        {
          en: 'Equipment efficiency.',
          ar: 'كفاءة المعدات.',
        },
        {
          en: 'Energy efficiency.',
          ar: 'كفاءة الطاقة.',
        },
        {
          en: 'Applications of artificial intelligence and machine learning.',
          ar: 'تطبيقات الذكاء الاصطناعي والتعلم الآلي.',
        },
      ],

      img: '../../assets/images/dga-image/Innovation.webp',
    },

    {
      descAr: `
      <p>
      تتقدم مجموعة البحث في الطاقة المتجددة والنظيفة المخصصة لأغراض التحلية في مواجهة تحديات ندرة المياه العالمية من خلال وسائل مستدامة.<br><br>
      تركز المجموعة على نهج متعدد الأبعاد، حيث تستكشف التطبيقات المبتكرة لمصادر الطاقة المتجددة مثل الطاقة الشمسية والرياح لتزويد عمليات التحلية بالطاقة، مما يضمن تحويل مياه البحر إلى مياه عذبة بشكل نظيف وفعال. يتم استغلال الطاقة الشمسية من خلال تقنيات الفوتوفولطية والحرارية الشمسية المتقدمة، بينما تُستخدم الطاقة الريحية لتشغيل محطات التحلية، مما يوفر بديلاً موثوقاً وصديقاً للبيئة لمصادر الطاقة التقليدية.<br><br>
      بالإضافة إلى ذلك، تستكشف المجموعة إمكانيات الهيدروجين كحامل للطاقة النظيفة لعمليات التحلية، مستكشفة التآزر بين إنتاج الهيدروجين وعمليات تحلية المياه. الهدف الشامل للبحث ليس فقط تقديم حل مستدام لمشكلة ندرة المياه، بل أيضاً المساهمة في تقليل انبعاثات ثاني أكسيد الكربون، بما يتماشى مع الجهود العالمية لمكافحة تغير المناخ. من خلال دمج تقنيات الطاقة النظيفة المختلفة، تسعى مجموعة البحث إلى خلق تحول نموذجي نحو ممارسات تحلية صديقة للبيئة وكفؤة من حيث الطاقة.<br><br>
      </p>

    `,
      descEn: `
    <p>
    The Renewable and Clean Energy Research Group dedicated to desalination is advancing in addressing global water scarcity challenges through sustainable means.<br><br>
    The group focuses on a multi-dimensional approach, exploring innovative applications of renewable energy sources like solar and wind power to fuel desalination processes, ensuring that seawater is converted into fresh water in a clean and efficient manner. Solar energy is harnessed through advanced photovoltaic and solar thermal technologies, while wind energy is used to power desalination plants, providing a reliable and eco-friendly alternative to traditional energy sources.<br><br>
    Additionally, the group is exploring the potential of hydrogen as a clean energy carrier for desalination operations, investigating the synergy between hydrogen production and desalination processes. The overarching goal of the research is not only to offer a sustainable solution to water scarcity but also to contribute to reducing carbon dioxide emissions, in line with global efforts to combat climate change. By integrating various clean energy technologies, the research group aims to create a paradigm shift toward environmentally friendly and energy-efficient desalination practices.<br><br>
    </p>
  `,
      Areas: [
        {
          en: 'Solar-powered water desalination.',
          ar: 'تحلية المياه بالطاقة الشمسية.',
        },
        {
          en: 'Wind-powered water desalination.',
          ar: 'طاقة الرياح تعمل على تحلية المياه.',
        },
        {
          en: 'Production and use of green hydrogen.',
          ar: 'إنتاج واستخدام الهيدروجين الأخضر.',
        },
        {
          en: 'Development and improvement of solar-powered water desalination systems.',
          ar: 'تطوير وتحسين نظام تحلية المياه بالطاقة الشمسية.',
        },
        {
          en: 'Carbon capture technologies.',
          ar: 'تقنيات احتجاز الكربون.',
        },
        {
          en: 'Hybridization of different green energy sources with water desalination.',
          ar: 'تهجين الطاقة الخضراء المختلفة مع تحلية المياه.',
        },
        {
          en: 'Innovative green energy technologies.',
          ar: 'تقنيات الطاقة الخضراء المبتكرة.',
        },
      ],
      img: '../../assets/images/dga-image/Renewable.webp',
    },
    {
      descAr: `
<p>
تعدين المياه المالحة هو استخراج المواد المفيدة (العناصر أو المركبات الكيميائية) التي تذوب بشكل طبيعي في المياه المالحة لمياه البحر. تعتبر المحاليل الملحية مصادر مهمة للملح الشائع (NaCl)، والكالسيوم، والمغنيسيوم، والبوتاسيوم، والبروم، ومواد أخرى.<br><br>
يدعم استخراج المياه المالحة جهود تقليل النفايات واستعادة الموارد لتحقيق اقتصاد دائري من خلال موازنة تكاليف تحلية المياه، والإنتاج التنافسي للمعادن القيمة، وتطوير صناعة صديقة للبيئة، وتحقيق أنظمة بيئية مستدامة للمعادن والمياه العذبة.<br><br>
تهتم مجموعة تعدين المياه المالحة بتطوير طرق مبتكرة لاستخراج الأملاح والمعادن القيمة من مياه البحر المالحة من خلال تطوير وتحسين الأبحاث المتقدمة في عمليات الأغشية (NF-RO-MBC)، والغسيل الكلوي الكهربائي، والبلورة، وغيرها من التقنيات المتقدمة، ونحن نسعى جاهدين لتحقيق تحسين العمليات التي تضمن المسؤولية البيئية واستدامة الموارد وكفاءتها.
</p>
`,
      descEn: `
<p>
Brine mining involves extracting valuable materials (elements or chemical compounds) that naturally dissolve in seawater. Saline solutions are significant sources of common salt (NaCl), calcium, magnesium, potassium, bromine, and other materials.<br><br>
Brine extraction supports efforts to reduce waste and recover resources, contributing to a circular economy. This is achieved by balancing the costs of water desalination with competitive production of valuable minerals, developing environmentally friendly industries, and creating sustainable ecosystems for minerals and freshwater.<br><br>
The Brine Mining Group focuses on developing innovative methods to extract salts and valuable minerals from seawater brine by advancing and improving research in membrane processes (NF-RO-MBC), electrodialysis, crystallization, and other advanced technologies. We strive to enhance processes that ensure environmental responsibility, resource sustainability, and efficiency.
</p>
`,

      Areas: [
        {
          en: 'Development and improvement of BC systems.',
          ar: 'تطوير وتحسين أنظمة BC.',
        },
        {
          en: 'Nanofiltration process.',
          ar: 'عملية الترشيح بالنانو.',
        },
        {
          en: 'Electroseparation.',
          ar: 'الفصل الكهربائي.',
        },
        {
          en: 'Crystallization.',
          ar: 'بلورة.',
        },
        {
          en: 'Extraction of salts and minerals (magnesium, bromine, lithium, potassium, rubidium, sodium chloride).',
          ar: 'استخلاص الأملاح والمعادن (المغنيسيوم، البروم، الليثيوم، البوتاسيوم، الروبيديوم، وكلوريد الصوديوم).',
        },
      ],
      img: '../../assets/images/dga-image/Economic.webp',
    },
    {
      descAr: `
<p>
ينصب تركيز مجموعة الاستدامة والمواد المتقدمة على شقين، وهو ما ينعكس في اسم المجموعة. وينصب التركيز الأول على تطوير مواد فعالة ومستدامة للجيل القادم من تقنيات تحلية المياه، مع إعطاء الأولوية لتطوير أغشية SWRO وNF.<br><br>
يتضمن هذا العمل تخليق البوليمرات المرتبطة بالأغشية وتقنيات معالجة البوليمرات، بالإضافة إلى المواد الأخرى اللازمة لتحلية المياه بكفاءة. المحور الثاني للمجموعة هو الاستدامة البيئية لعمليات تحلية المياه، والتي تتضمن مجموعة من المشاريع في مجال المراقبة البيئية واستراتيجيات التخفيف من الأثر البيئي لمجاري النفايات الناتجة عن تحلية المياه.<br><br>
قامت المجموعة بتطوير مجموعة واسعة من التقنيات بما في ذلك مثبطات التآكل، ومضادات التكلس الجديدة، وطرق استخراج الكائنات الحية القيمة من البحار.
</p>
`,
      descEn: `
<p>
The Sustainability and Advanced Materials Group focuses on two main areas, as reflected in the group's name. The first focus is on developing effective and sustainable materials for the next generation of water desalination technologies, with a priority on advancing SWRO and NF membranes.<br><br>
This work involves the synthesis of membrane-associated polymers and polymer processing techniques, as well as other materials necessary for efficient water desalination. The second focus of the group is on the environmental sustainability of desalination processes, which includes a range of projects in environmental monitoring and strategies to mitigate the environmental impact of wastewater generated from desalination.<br><br>
The group has developed a wide array of technologies, including corrosion inhibitors, new anti-scaling agents, and methods for extracting valuable biological entities from the seas.
</p>
`,
      Areas: [
        {
          en: 'Marine and Biological Sciences.',
          ar: 'العلوم البحرية والبيولوجية.',
        },
        {
          en: 'Polymer Chemistry.',
          ar: 'كيمياء البوليمرات.',
        },
        {
          en: 'Biofouling Studies.',
          ar: 'دراسات الحشف الحيوي.',
        },
        {
          en: 'Corrosion and Materials Science.',
          ar: 'التآكل وعلوم المواد.',
        },
        {
          en: 'Environmental Assessments.',
          ar: 'التقييمات البيئية.',
        },
        {
          en: 'Water Quality.',
          ar: 'جودة المياه.',
        },
      ],
      img: '../../assets/images/dga-image/Sustainable.webp',
    },
  ];
  isBrowser: boolean;

  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
    },

    {
      title: {
        en: 'Water Technology Innovation and Research', ar: 'ابتكار تقنيات المياه والأبحاث'
      },
      link: { path: '/wtiira' }

    },

  ];
  pageName: ILocalizedItem = { en: 'Research areas', ar: 'مجالات البحث' };

  Tabs = [
    {
      en: 'Innovation in processes and products',
      ar: 'الابتكار في العمليات والمنتجات',
      isActive: true
    },
    {
      en: 'Renewable and green energy',
      ar: 'الطاقة المتجددة والخضراء',
      isActive: false
    },
    {
      en: 'Economic',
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
    en: 'Research Areas | Water Treatment and Desalination Technologies',
    ar: 'مجالات البحث | تقنيات معالجة المياه وتحلية المياه',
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
