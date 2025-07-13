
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
      مجموعة بحثية مكرسة لأنشطة تطوير العمليات والتحسين تسعى لتقديم حلول مبتكرة تعزز الكفاءة التشغيلية والتميز في أنظمة المياه. من خلال دمج هذه الأنشطة، تهدف المجموعة إلى تحقيق أداء متفوق في عملياتها.​
      </p>
      `,
      descEn: `
      <p>
      A research group dedicated to process development and improvement activities, aiming to deliver innovative solutions that enhance operational efficiency and excellence in water systems. By integrating these efforts, the group seeks to achieve superior performance in its operations.​
      </p>
      `,

      Areas: [
        {
          en: 'Physical Processes​',
          ar: 'العمليات الفيزيائية​',
        },
        {
          en: 'Chemical Processes​',
          ar: 'العمليات الكيميائية​',
        },
        {
          en: 'Biological Processes​',
          ar: 'العمليات البيولوجية​',
        },
        {
          en: 'Membrane Processes​',
          ar: 'عمليات الأغشية​',
        },
      ],

      img: '../../assets/images/dga-image/Innovation.webp',
    },

    {
      descAr: `
      <p>
      مجموعة بحثية مخصصة لتشغيل أنظمة المياه بالطاقة المتجددة تهدف إلى تحقيق موثوقية عالية واستدامة مع القضاء على انبعاثات الغازات الدفيئة. يتمثل تركيزهم في تسخير حلول الطاقة النظيفة لضمان مستقبل مستدام لعمليات معالجة ونقل المياه.​
      </p>

    `,
      descEn: `
    <p>
    A research group dedicated to operating water systems using renewable energy, aiming to achieve high reliability and sustainability while eliminating greenhouse gas emissions. Their focus is on leveraging clean energy solutions to ensure a sustainable future for water treatment and transmission operations.​
   </p>
  `,
      Areas: [
        {
          en: 'Renewable Energy​',
          ar: 'الطاقة المتجددة​',
        },
        {
          en: 'Clean Fuels​',
          ar: 'الوقود النظيف​',
        },
        {
          en: 'Clean Power​',
          ar: 'الطاقة النظيفة​',
        },
        {
          en: 'Smart Infrastructure​',
          ar: 'البنية التحتية الذكية​',
        },
        {
          en: 'Energy Storage',
          ar: 'تخزين الطاقة​',
        },
      ],
      img: '../../assets/images/dga-image/Renewable.webp',
    },
    {
      descAr: `
<p>
مجموعة بحثية متخصصة في تقنيات استخراج المواد القيمة، مثل الأملاح والمعادن، وتركز على تلك المواد المذابة طبيعياً في المحلول الملحي. تكمن خبرتهم في تطوير طرق لاستخراج هذه الموارد الأساسية بكفاءة من المحاليل الملحية.​
</p>
`,
      descEn: `
<p>
A research group specialized in technologies for extracting valuable materials, such as salts and minerals, with a focus on substances naturally dissolved in brine. Their expertise lies in developing efficient methods to recover these essential resources from saline solutions.​
</p>
`,

      Areas: [
        {
          en: 'Brine Separation and Concentration​',
          ar: 'فصل وتركيز المحلول الملحي​',
        },
        {
          en: 'Extraction of Valuable Salts and Minerals​',
          ar: 'استخراج الأملاح والمعادن القيمة​',
        },
        {
          en: 'Industrial Waste Recycling​',
          ar: 'إعادة تدوير النفايات الصناعية​',
        },
        {
          en: 'Membrane Recycling and Recovery​',
          ar: 'إعادة تدوير واستعادة الأغشية​',
        },

      ],
      img: '../../assets/images/dga-image/Economic.webp',
    },
    {
      descAr: `
<p>
مجموعة بحثية تركز على استخدام المواد المتقدمة في صناعة المياه، وخاصة دراسة التفاعلات البيئية لقطاع تحلية المياه. يهدف عملهم إلى تعزيز الممارسات المستدامة والتخفيف من الأثر البيئي لعمليات تحلية المياه.​
</p>
`,
      descEn: `
<p>
A research group focused on the use of advanced materials in the water industry, particularly studying the environmental interactions of the desalination sector. Their work aims to promote sustainable practices and minimize the environmental impact of desalination operations.​
</p>
`,
      Areas: [
        {
          en: 'Water Quality​',
          ar: 'جودة المياه​',
        },
        {
          en: 'Marine Biology and Environment​',
          ar: 'البيولوجيا البحرية والبيئة​',
        },
        {
          en: 'Microalgae for Carbon Sequestration​',
          ar: 'الطحالب الدقيقة لعزل الكربون​',
        },
        {
          en: 'Membrane Fabrication and Development​',
          ar: 'تصنيع الغشاء وتطوره​',
        },
        {
          en: 'Mineral Studies​',
          ar: 'الدراسات المعدنية​',
        },
        {
          en: 'Corrosion Prevention and Control​',
          ar: 'منع التآكل والسيطرة عليه​',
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
        en: 'The Water Technologies Innovation Institute and Research Advancements (WTIIRA)', ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة '
      },
      link: { path: '/wtiira' }

    },

  ];
  pageName: ILocalizedItem = { en: 'Research areas', ar: 'مجالات البحث' };

  Tabs = [
    {
      en: 'Innovation in Processes​',
      ar: 'الابتكار في العمليات',
      isActive: true
    },
    {
      en: 'Clean and Renewable Energy',
      ar: 'الطاقة النظيفة والمتجددة​',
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
