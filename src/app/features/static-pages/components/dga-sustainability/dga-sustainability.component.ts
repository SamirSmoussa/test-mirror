import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { ICardWithList } from '../../../../_shared/_models/ICard.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';

@Component({
  selector: 'app-dga-sustainability',
  templateUrl: './dga-sustainability.component.html',
  styleUrls: ['./dga-sustainability.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent, DgaButtonComponent]
})
export class DgaSustainabilityComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
      // link: { path: '/home', fragment: 'aboutSWASection' },
    },
  ];

  headerContent: ILocalizedItem = {
    en: "'The Authority's electronic services enable the regulation of water production, transmission, and treatment processes, contributing to improved water distribution, enhanced sustainability in different regions, and meeting users' needs in a safe and efficient manner.'",
    ar: 'تتيح خدمات الهيئة الإلكترونية تنظيم عمليات إنتاج المياه، ونقلها، ومعالجتها بما يسهم في تحسين توزيع المياه، وتعزيز استدامتها في المناطق المختلفة، وتلبية احتياجات المستخدمين بشكل آمن وفعّال.'
  };

  pageName: ILocalizedItem = { en: ' Sustainability', ar: 'الاستدامــة ' };

  // section 1 data
  ourDirection: ILocalizedItem = {
    en: 'Our Direction',
    ar: 'توجهنا',
  };
  ourDirectionArticle: ILocalizedItem = {
    en: 'With strong determination and great ambitions, we are moving forward with the Saudi Water Authority towards its developmental and humanitarian goals, deriving its vision and mission from the directives of the wise leadership, so that the Kingdom of Saudi Arabia is a successful and pioneering model in the world at all levels. We at the Authority seek to enhance our role in sustainable development in the Kingdom, and we have devoted our efforts to preserving its resources, adhering to the best standards and practices, and developing initiatives and programs that raise the efficiency of investing these resources.',
    ar: 'بعزيمة قوية، وطموحات كبيرة نمضي بالهيئة السعودية للمياه إلى غاياتها التنموية، والإنسانية، مستمدة رؤيتها، ورسالتها من توجهات القيادة الرشيدة، بأن تكون المملكة العربية السعودية نموذجًا ناجحًا، ورائدًا في العالم على الأصعدة كافة. ونحن في الهيئة نسعى إلى تعزيز دورنا في التنمية المستدامة. وقد كرّسنا جهودنا للمحافظة على مواردها، والالتزام بأفضل المعايير، والممارسات، وعمل المبادرات، والبرامج التي ترفع من كفاءة استثمار هذه الموارد.',
  };
  ourApproach: ILocalizedItem = {
    en: 'Our Approach',
    ar: 'نهجنا',
  };
  ourApproachArticle: ILocalizedItem = {
    en: 'We continue to work to find innovative solutions and sustainable technologies that enhance our pioneering role in providing a sustainable and safe water supply for generations in the long term, while adhering to occupational safety and health, preserving ecosystems, contributing to the quality of life in the Kingdom, supporting energy efficiency, and addressing the global challenge of reducing carbon emissions. We have worked to draw a roadmap and an ambitious strategy in accordance with the standards of the environment, societal impact, and governance (ESG), which will contribute to achieving our goals of providing a reliable, unconventional, and sustainable water source, taking into account environmental protection and the responsible use of natural resources for a better sustainable future for future generations.',
    ar: 'نواصل العمل لإيجاد حلول مبتكرة، وتقنيات مستدامة تعزز دورنا الريادي في توفير إمداد مائي مستدام، وآمن للأجيال على المدى الطويل، مع الالتزام بالسلامة والصحة المهنية، والمحافظة على النظم البيئية، والإسهام في جودة الحياة في المملكة، ودعم كفاءة استهلاك الطاقة، والتصدي للتحدي العالمي بالحد من الانبعاثات الكربونية. وقد عملنا على رسم خارطة الطريق، والإستراتيجية الطموحة وفق معايير البيئة، والأثر المجتمعي، والحوكمة (ESG) التي ستساهم في تحقيق أهدافنا بتوفير مصدر مائي موثوق، غير تقليدي، ومستدام، آخذين بعين الاعتبار حماية البيئة، والاستخدام المسؤول للموارد الطبيعية لمستقبل أفضل، ومستدام ​ للأجيال القادمة.',
  };
  // section 2 data
  transparency: ILocalizedItem = {
    en: 'Transparency',
    ar: 'الشفافية',
  };
  transparencyArticle: ILocalizedItem = {
    en: 'We strive to ensure the application of transparency that frames our corporate governance, and we are committed to spreading the culture of disclosure, through the annual sustainability reports that we issue; to provide stakeholders with insights and ideas about our journey in enhancing sustainability practices, to reflect our efforts in managing our sustainable operations. Our concept of managing our operations is also constantly evolving, and this is reflected in our adoption of the best international standards in the field of environment, social responsibility, and governance (ESG) with transparency; to continue improving performance.',
    ar: 'نعمـل جاهديـن مـن أجل ضمان تطبيق الشـفافية التي تؤطر حوكمتنـا المؤسسية، ونلتزم بنشـر ثقافة الإفصاح، من خلال تقارير الاستدامة السنوية التي نصدرها؛ لتزويد أصحاب المصلحة بالرؤى، والأفكار حول رحلتنا في تعزيز ممارسات الاستدامة؛ لنعكس جهودنا في إدارة العمليات ذات الطابع المستدام، كما إن​ مفهومنا لإدارة العمليات يتطور باستمرار، من خلال تبنّي​ أفضل المعايير العالمية في مجال البيئة، والمسؤولية الاجتماعية، والحوكمة (ESG) بشفافية؛ لمواصلة تحسين الأداء.',
  };

  // section 3 data
  authoritySustainability: ILocalizedItem = {
    en: 'Sustainability in the Authority',
    ar: ' الاستدامة في الهيئة',
  };
  authoritySustainabilityArticle: ILocalizedItem = {
    en: 'As sustainability is one of our core values, we are proceeding based on an ambitious roadmap that meets the aspirations and leadership of the Authority globally; according to a sustainable strategy and approach, based on the main foundations of the Authority’s strategy, the Kingdom of Saudi Arabia’s Vision 2030, and the United Nations Sustainable Development Goals (SDG`s). We also realize our leading position in the water sector; therefore, we support the innovation of many advanced technologies in the water sector, and the development of operational processes; to achieve a balance between preserving the environment and meeting the growing needs for water. We have our significant contributions to increasing local content, adopting renewable energy, and working ambitiously to address climate change. We work to improve the efficiency of resource use, reduce their environmental impact, and encourage sustainable practices among stakeholders and the local community.',
    ar: 'كون الاستدامة إحدى قيمنا الأساسية، فإننا نسير بناءً على خارطة طريق طموحة، تلبي تطلّعات الهيئة، وريادتها عالميًّا وفق إستراتيجية ونهج مستدامين، يرتكزان على أسس رئيسة، هي: إستراتيجية​ الهيئة، ورؤية السعودية 2030م، وأهداف الأمم المتحدة للتنمية المستدامة (SDG`s)، كما إننا​ ندرك موقعنا الريادي في قطاع المياه؛ لذلك ندعم ابتكار العديد من التقنيات المتقدمة في قطاع المياه، وتطوير العمليات التشغيلية؛ لنحقق التوازن بين الحفاظ على البيئة، وتلبية الاحتياجات المتزايدة للمياه. ولدينا إسهامات كبيرة​ في زيادة المحتوى المحلي، وتبني الطاقة المتجددة، والعمل بطموح من أجل التصدي للتغير المناخي، ونعمل على تحسين كفاءة استخدام الموارد، وتقليل تأثيرها البيئي، وتشجيع الممارسات المستدامة لدى أصحاب المصلحة، والمجتمع المحلي.',
  };
  communicationChannels: ILocalizedItem = {
    en: 'Communication channels',
    ar: 'قنـوات التواصـل',
  };
  contactMsg: ILocalizedItem = {
    en: 'You can contact the Sustainability Sector through the following means:',
    ar: 'يمكنك التواصل مع قطـاع الاستدامــة عبر الوسائل التالية: ​',
  };
  cardtitle: ILocalizedItem = {
    en: 'Sustainability Pillars',
    ar: 'محاور الاستدامة',
  };
  // section 4 data
  cardsData: ICardWithList[] = [
    {
      title: { en: 'Environment', ar: 'البيئــــة' },
      list: [
        {
          en: 'Climate Change & Energy Efficiency.',
          ar: ' التغير المناخي، وكفاءة الطاقة. ​',
        },
        { en: 'Biodiversity & Land use.', ar: ' التنوع البيولوجي، واستخدام الأراضي. ​' },
        { en: 'Environmental Compliance.', ar: ' الالتزام البيئي.' },
        { en: 'Circular Economy.', ar: ' الاقتصاد الدائري.' },
        { en: 'Water Resources Management.', ar: ' إدارة الموارد المائية.' },
        { en: 'Water Quality & Facilities Safety.', ar: 'جودة المياه وسلامة إمداداتها​' },
        { en: 'Water Pollution Control & Wastewater Treatment.', ar: 'إدارة التلوث، ومعالجة المياه. ​' },
      ],
      img: '/assets/images/sustainability/card1.webp',
    },
    {
      title: { en: 'Social', ar: 'المجتمــع' },
      list: [
        { en: 'Beneficiary Interests.', ar: 'خدمات المستفيدين.' },
        { en: 'Occupational Health & Safety.', ar: ' السلامة، والصحة المهنية. ​' },
        { en: 'Equitable Access to Clean Water & Sanitation.', ar: ' الإمداد العادل للمياه النظيفة، والصرف الصحي. ​' },
        { en: 'Public Awareness and Capacity Building.', ar: ' التوعية، وبناء القدرات. ​' },
        { en: 'Social Inclusion and Workforce Empowerment.', ar: ' المساهمة المجتمعية، وتمكين القوى العاملة. ​' },
        { en: 'Stakeholder Engagement.', ar: ' إشراك أصحاب المصلحة.' },
      ],
      img: '/assets/images/sustainability/شفافية.jpg',
    },
    {
      title: { en: 'Governance', ar: 'الحوكمـــة' },
      list: [
        { en: 'Governance & Risk Management.', ar: ' الحوكمة المؤسسية، وإدارة المخاطر. ​' },
        { en: 'Policy Development and Regulatory Compliance.', ar: ' تطوير السياسات، والامتثال التنظيمي. ​' },
        { en: 'Transparency and Reporting.', ar: ' الشفافية، والإفصاح. ​' },
        { en: 'Innovation, Research and Development.', ar: ' البحث والابتكار والتطوير.' },
        { en: 'Public-Private Partnerships.', ar: 'مشاركة القطاع العام والخاص.' },
        { en: 'Sustainable Sourcing.', ar: ' التوريد المستدام.' },

      ],
      img: '/assets/images/sustainability/card33.jpg',
    },
  ];

  description: ILocalizedItem = {
    en: 'As sustainability is one of our core values, we are proceeding based on an ambitious roadmap that meets the aspirations and leadership of the Authority globally; according to a sustainable strategy and approach, based on the main foundations of the Authority’s strategy, the Kingdom of Saudi Arabia’s Vision 2030 ',
    ar: 'كون الاستدامة إحدى قيمنا الأساسية، فإننا نسير بناءً على خارطة طريق طموحة، تلبي تطلّعات الهيئة، وريادتها عالميًّا وفق إستراتيجية ونهج مستدامين، يرتكزان على أسس رئيسية هي إستراتيجية الهيئة، ورؤية المملكة العربية السعودية 2030م',
  };
  keywords: ILocalizedItem = {
    en: 'Sustainability, Water, Innovation, Climate, Energy, Community, Strategy',
    ar: 'استدامة، مياه، ابتكار، مناخ، طاقة، مجتمع، إستراتيجية',
  };
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

}
