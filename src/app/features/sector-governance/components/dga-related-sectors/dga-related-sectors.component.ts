import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { UrlService } from '../../../../core/services/url.service';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-dga-related-sectors',
  templateUrl: './dga-related-sectors.component.html',
  styleUrls: ['./dga-related-sectors.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    DgaButtonComponent,
    ContentComponent,
  ],
})
export class DgaRelatedSectorsComponent implements OnInit {
  en = $localize`:@@en:en`;
  currentSector: Sector_2 | undefined;

  isBodyOverlapped: boolean = false;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  language: string = $localize`:@@en:en`;
  pageName: ILocalizedItem = {
    en: 'Water sector system',
    ar: 'منظومـة قطـاع الميـاه',
  };

  tabs = [
    { en: 'Production', ar: 'الإنتاج', slug: 'swcc', isActive: true },
    { en: 'Water Transmission', ar: 'النقل', slug: 'wttco', isActive: false },
    {
      en: 'Distribution and Treatment',
      ar: 'التوزيع والمعالجة',
      slug: 'nwc',
      isActive: false,
    },
    { en: 'Reuse Water', ar: 'إعادة الاستخدام', slug: 'sio', isActive: false },
    {
      en: 'Water Sector Privatization',
      ar: 'تخصيص قطاع المياه',
      slug: 'swpc',
      isActive: false,
    },
  ];

  currentTab = 0;

  sectorTypes: SectorType[] = [
    new SectorType(1, 'Water Sector Privatization', 'تخصيص قطاع المياه'),
    new SectorType(2, 'Reuse Water', 'إعادة الاستخدام'),
    new SectorType(3, 'Distribution and Treatment', 'التوزيع والمعالجة'),
    // new SectorType(4, "Water Transmission and storage", "النقل والخزن"),
    new SectorType(4, 'Water Transmission', 'النقل'),
    new SectorType(5, 'Production', 'الإنتاج'),
  ];

  sectors: Sector_2[] = [
    new Sector_2(
      1,
      this.sectorTypes[3], // النقل والخزن (Transport and Storage)
      'Water Transmission Company',
      'شركة نقل المياه',
      'Water transmission operations involve transporting water from various sources whether desalinated seawater or naturally sourced through advanced transmission systems that rely on extensive pipeline networks specially designed to efficiently carry large volumes of water over long distances. These systems include high-capacity pumping stations, which are utilized to ensure efficient and reliable water delivery to all beneficiary regions across the diverse geographical terrains of the Kingdom.',
      'تتم عمليات نقل المياه من مصادرها المختلفة، سواءً كانت محلاة من مياه البحر أو مستخرجة من مصادر طبيعية، عبر أنظمة نقل متقدمة تعتمد على شبكات أنابيب ضخمة صُمّمت خصيصًا لنقل كميات كبيرة من المياه لمسافات طويلة بكفاءة عالية. وتتضمن هذه الأنظمة محطات ضخ عالية القدرة، تُستخدم لضخ المياه بكفاءة وموثوقية عالية لجميع المناطق المستفيدة عبر مختلف التضاريس الجغرافية للمملكة.',
      'https://www.wttco.com',
      '../../assets/images/related-sectors/1-new.png',
      'assets/images/related-sectors/1-new.png',
      'wttco',
      ['Water Transmission systems', 'Water storage'],
      // ["أنظمة نقل المياه", "خزن المياه"],
      ['أنظمة نقل المياه'],
      [
        'Water Transmission involves the extraction of water from various sources, whether desalination or ground water, and then transporting it through transportation systems rely on large pipes called main pipelines that transport large quantities of water over long distances. Powerful pumps are usually used to move water through the pipes, especially when the distances are long or when there are differences in elevation between the water source and the consumers. Sometimes, open channels or underground pipes are used for transportation.',
      ],
      // "It is a tank or a group of tanks that are established at the beginning of the supply chain at the production units (desalination plants, groundwater purification plants, dams, or well fields) and are part of its components to ensure the stability of its production, and to ensure the supply of the transportation system in the event of production fluctuations due to any normal emergency, and its levels change according to the operational status of the station, and its capacity is suitable for the station's production for a period of one to one and a half days at most."],
      [
        'تتم عمليات نقل المياه العذبة من مصادرها المختلفة، سواءً كانت مياه  تحلية مياه البحر أو المصادر الطبيعية. وتعتمد أنظمة النقل على أنابيب ضخمة تُسمى الأنابيب الرئيسية التي تنقل كميات كبيرة من المياه عبر مسافات طويلة. يتم عادة استخدام مضخات قوية لتحريك المياه عبر الأنابيب، خاصة عندما تكون المسافات طويلة أو عندما يكون هناك اختلافات في الارتفاع بين مصدر المياه والمستفيدين. في بعض الأحيان، تُستخدم قنوات مفتوحة أو أنابيب تحت الأرض في أنظمة نقل المياه.',
      ]
      // "هو خزان أو مجموعة خزانات تنشئ في بداية سلسلة منظومة الإمداد عند وحدات الإنتاج ( محطات التحلية، أو محطات التنقية للمياه الجوفية والسدود، أو حقول الآبار) وتعد جزء من مكوناتها لضمان استقرار إنتاجها، وضمان إمداد منظومة النقل في حالة تذبذب الإنتاج لأي طارئ اعتيادي، وتتغير مناسيبها وفق الحالة التشغيلية للمحطة، وتكون سعتها مناسبة لإنتاج المحطة لمدة يوم إلى يوم ونصف على أقصى تقدير."],
    ),
    new Sector_2(
      2,
      this.sectorTypes[4], // الإنتاج (Production)
      'Water Desalination',
      'تحليــة الميــاه',
      'It is the interim operational arm of the Saudi Water Authority, specializing in managing the affairs of operating and maintaining desalinated water production systems, and groundwater and surface water purification units.',
      'هي الذراع التشغيلية المرحلية للهيئة السعودية للمياه، تختص بإدارة شؤون تشغيل وصيانة منظومات إنتاج المياه المحلاة، ووحدات تنقية المياه الجوفية والسطحية.',
      'https://www.swcc.gov.sa/ar',
      '../../assets/images/related-sectors/2.png',
      'assets/images/related-sectors/2.png',
      'swcc',
      ['Seawater Desalination', 'Purification of ground and surface water'],
      ['تحلية مياه البحر', 'تنقية المياه الجوفية والسطحية'],
      [
        'Seawater desalination is the process of removing salts and other minerals from seawater or brackish water to produce fresh water suitable for human consumption, agricultural use, or industrial applications. The process begins with the withdrawal of seawater or brackish water. Pretreatment includes modifying the physical, chemical, and biological properties of the water to make it suitable for desalination. The desalination process is carried out through various techniques, including thermal techniques, the most important of which is multi-stage instant distillation (MSF), where seawater is heated, causing it to evaporate rapidly (boiling) in a series of stages at gradually lower pressures. The vapor then condenses into fresh water, and multi-effect distillation (MED), which is similar to multi-stage instant distillation but uses horizontal tubes and vapor pressure. <br> With the development of technologies, the desalination industry has evolved from thermal techniques to environmentally friendly reverse osmosis techniques, which are techniques that rely on semi-permeable thin membranes to separate water from dissolved salts, the most important of which is reverse osmosis (RO), where high pressure is applied to push seawater through a membrane that prevents salt and mineral molecules, allowing water molecules to pass. Among the membrane technologies is nanofiltration technology, which is similar to reverse osmosis but uses membranes with smaller pores to filter out smaller molecules. <br> Desalination technologies continued to evolve as the research arm of the Saudi Water Authority, Water Technologies Innovation Institute & Research Advancement (WTIIRA) worked to develop water desalination methods, including <br> Forward osmosis, an innovative process for desalinating feed water using a chemical draw solution that has a very high osmotic pressure on one side of a semi-permeable membrane. Due to the high osmotic pressure of the draw solution, fresh water is drawn from the feed seawater to dilute the draw solution.',
        '<strong>Groundwater: </strong> <br> It is the water that is found beneath the surface of the earth within porous geological formations known as underground reservoirs or aquifers. Groundwater is formed when some of the rainwater or streams and rivers seep into the ground, penetrating the soil and rock layers until it reaches the water saturation level. This water is stored in the spaces between rocks, gravel and sand. Groundwater is an important source of fresh water, especially in dry or rainy areas. It is often extracted by drilling wells. This water is a renewable resource, but its depletion or overuse can lead to a significant decrease in it and it takes a long time to replenish. Groundwater depends on the quality of the soil and rocks through which it passes; it may be contaminated if exposed to chemical or biological pollutants. <br> <br> <strong> Surface water: </strong> <br> Refers to the water that collects on the surface of the earth and includes rivers, lakes, streams, and ponds. This water is the main source of fresh water in many areas, and is used for drinking, irrigation, and power generation. Surface water is rapidly replenished by rainfall and snowmelt, but it is also subject to pollution from human activities such as industry, agriculture, and urban expansion. Many ecosystems depend on surface water, which provides the necessary environment for organisms that live in lakes and rivers.',
      ],
      [
        'تحلية مياه البحر هي عملية إزالة الأملاح والمعادن الأخرى من مياه البحر أو المياه المالحة لإنتاج مياه عذبة صالحة للاستهلاك البشري أو الاستخدام الزراعي أو التطبيقات الصناعية. <br><br>تبدأ العملية بسحب مياه البحر أو المياه المالحة. وتتضمن المعالجة تعديل الخصائص الفيزيائية والكيميائية والبيولوجية للمياه لجعلها مناسبة لتحلية المياه. وتتم عملية تحلية المياه من خلال تقنيات مختلفة منها التقنيات الحرارية ومن أهمها التقطير الفوري متعدد المراحل (MSF) حيث يتم تسخين مياه البحر، مما يؤدي إلى تبخرها بسرعة (الفوران) في سلسلة من المراحل عند ضغوط منخفضة تدريجيًا. ثم يتكثف البخار إلى مياه عذبة و التقطير متعدد التأثيرات (MED) والذي يشبه التقطير الفوري متعدد المراحل ولكنه يستخدم أنابيب أفقية وضغط بخار. <br><br> ومع تطور التقنيات تطورت صناعة التحلية من التقنيات الحرارية إلى تقنيات التناضح العكسي الصديقة للبيئة وهي تقنيات تعتمد على الأغشية رقيقة شبه منفذة لفصل المياه عن الأملاح المذابة ومن أهمها التناضح العكسي (RO) يتم تطبيق ضغط مرتفع لدفع مياه البحر عبر غشاء يمنع جزيئات الملح والمعادن، مما يسمح لجزيئات الماء بالمرور. ومن ضمن تقنيات الأغشية تقنية ترشيح النانو يشبه التناضح العكسي ولكنه يستخدم أغشية ذات مسام أصغر لتصفية الجزيئات الأصغر. <br><br>واستمر تطور تقنيات صناعة التحلية حيث عمل الذراع البحثي للهيئة السعودية للمياه (وتيرا) على  تطوير أساليب تحلية المياه ومنها التناضح الأمامي وهي عملية مبتكرة لتحلية مياه التغذية باستخدام محلول سحب كيميائي يتمتع بضغط أسموزي مرتفع للغاية على جانب واحد من غشاء شبه نافذ. ونظرًا للضغط الأسموزي العالي لمحلول السحب، يتم سحب المياه العذبة من مياه البحر المغذية لتخفيف محلول السحب.',
        '<strong> المياه الجوفية:</strong> <br> هي المياه التي توجد تحت سطح الأرض داخل التكوينات الجيولوجية المسامية والتي تُعرف بالخزانات الجوفية أو الأحواض المائية. تتشكل المياه الجوفية عندما يتسرب جزء من مياه الأمطار أو الجداول والأنهار إلى الأرض، ويخترق الطبقات الترابية والصخرية حتى يصل إلى مستوى التشبع بالماء. هذه المياه تُخزن في الفراغات بين الصخور والحصى والرمال. <br> المياه الجوفية تعد مصدرًا مهمًا للمياه العذبة، خاصة في المناطق الجافة أو القليلة الأمطار. ويتم استخراجها غالبًا عبر حفر الآبار. تعد هذه المياه موردًا متجددًا، ولكن استنزافها أو استخدامها بشكل مفرط يمكن أن يؤدي إلى تناقصها بشكل كبير ويستغرق وقتًا طويلاً للتجدد. تعتمد المياه الجوفية على جودة التربة والصخور التي تمر من خلالها؛ حيث إنها قد تتلوث إذا تعرضت لملوثات كيميائية أو بيولوجية. <br> <br> <strong> المياه السطحية:</strong> <br>تشير إلى المياه التي تتجمع على سطح الأرض وتشمل الأنهار، البحيرات، الجداول، والبرك. هذه المياه تُعد المصدر الرئيسي للمياه العذبة في العديد من المناطق، ويتم استخدامها للشرب، الري، وتوليد الطاقة. <br> المياه السطحية تتجدد بسرعة من خلال هطول الأمطار وذوبان الثلوج، لكنها أيضًا عرضة للتلوث بفعل الأنشطة البشرية مثل الصناعة، الزراعة، والتوسع الحضري. تعتمد الكثير من الأنظمة البيئية على المياه السطحية، حيث توفر البيئة اللازمة للكائنات الحية التي تعيش في البحيرات والأنهار.',
      ]
    ),
    new Sector_2(
      3,
      this.sectorTypes[2], // التوزيع والمعالجة (Distribution and Treatment)
      'National Water Company',
      'شركة المياه الوطنية',
      'The National Water Company is a Saudi joint-stock company fully owned by the state through the Public Investment Fund. Established in 2008, it specializes in providing water and wastewater services according to the latest international standards. Harnessing the efforts of national cadres, the company is dedicated to connecting all its customers to water and wastewater networks while preserving natural water resources and protecting the environment.',
      'شركة مساهمة سعودية مملوكة بالكامل للدولة متمثلة في صندوق الاستثمارات العامة، أُسست عام 2008م وتختص في تقديم خدمات المياه والصرف الصحي، وفق أحدث المعايير العالمية بتضافر جهود الكوادر الوطنية، تكرس الشركة جهودها لربط جميع عملائها بشبكات المياه والصرف الصحي، والحفاظ على موارد المياه الطبيعية وحماية البيئة.',
      'https://www.nwc.com.sa/AR/Pages/default.aspx',
      '../../assets/images/related-sectors/6.png',
      'assets/images/related-sectors/6.png',
      'nwc',
      ['Water Distribution Systems', 'Sewage Treatment'],
      ['أنظمة توزيع المياه', 'معالجة الصرف الصحي'],
      [
        'The water distribution phase begins after production, where water is transferred and delivered to water distribution systems through receiving gates. It is then pumped to reservoirs and distribution networks to consumers requesting the service (households, public buildings, and facilities) in a manner that ensures efficient and high-quality delivery according to international standards. This process also ensures ease of control over supply operations and water flow following best global practices. <br> <br> Water distribution systems depend on several factors, including demand volume based on the population density of the serviced area and its geographical nature. Various types of pipes and accessories are used within these systems to ensure safe and hygienic water delivery to consumers.',
        'Wastewater treatment aims to convert sewage generated from urban use—including commercial wastewater—into water that is safe both health-wise and environmentally. This is achieved through collection networks that transport wastewater to treatment plants, where biological, physical, industrial, or natural methods are applied to remove pollutants. The treated water is then suitable for reuse in urban, industrial, or agricultural purposes, depending on its treatment level, or safely discharged into the environment. This process is essential for protecting water resources from pollution and ensuring the availability of water suitable for reuse.',
      ],
      [
        'تبدأ مرحلة توزيع المياه بعد الإنتاج، إذ يتم نقلها وتسليمها إلى أنظمة توزيع المياه عبر بوابات استلام، ثم تُضخ إلى خزانات وشبكات توزيع المياه إلى المستهلكين طالبي الخدمة (المنازل، والمباني العامة، والمرافق) بشكل يضمن وصولها بكفاءة وجودة عالية وفق المعايير العالمية، وبطرق تضمن سهولة التحكّم في عمليات الإمداد وتدفق المياه وفق أفضل الممارسات العالمية. <br> <br> تعتمد أنظمة توزيع المياه على عدة عوامل؛ منها حجم الطلب المبني على الكثافة السكانية للمنطقة المخدومة، وطبيعتها الجغرافية، وتستخدم نوعيات مختلفة من الأنابيب وملحقاتها ضمن أنظمة التوزيع، بهدف وصول المياه بشكل آمن وصحي إلى المستهلكين.',
        'هي عملية تهدف إلى تحويل مياه الصرف الصحي الناتجة عن الاستخدام الحضري -بما فيها مياه الصرف التجاري- إلى مياه آمنة صحيًا وبيئيًا، إذ يتم ذلك من خلال شبكات تجميع، ثم تُنقل إلى محطات المعالجة لمعالجتها بطرق حيوية وفيزيائية وصناعية، أو طبيعية لإزالة الملوثات، وتحويلها إلى مياه قابلة لإعادة الاستخدام للأغراض الحضرية، أو الصناعية، أو الزراعية، وفقًا لدرجة معالجتها أو تصريفها بطريقة آمنة للبيئة، وتُعد هذه العملية ضرورية لحماية الموارد المائية من التلوث، وضمان توفير مياه صالحة لإعادة الاستخدام.',
      ]
    ),
    new Sector_2(
      4,
      this.sectorTypes[1], // إعادة الاستخدام (Reuse)
      'General Irrigation Corporation',
      'المؤسسة العامة للري',
      'The organization adopts an ambitious vision aimed at ensuring the sustainability of water resources, improving usage efficiency, and preserving natural resources. This aligns with efforts to promote the use of non-conventional water sources, maximize the benefits of dam water, and expand their use to meet the needs of agricultural, industrial, and urban sectors. The organization is also working to develop water infrastructure and enhance its quality, with a strong focus on innovation, the adoption of modern irrigation systems, continuous improvement, and boosting overall effectiveness and efficiency.',
      'وتتبنى المؤسسة رؤية طموحة تهدف إلى استدامة الموارد المائية، وتحسين كفاءة الاستخدام، والحفاظ على الموارد الطبيعية. يأتي ذلك في إطار تعزيز استخدام المياه غير التقليدية والاستفادة من مياه السدود وتوسيع نطاقها لتلبية احتياجات القطاعات الزراعية والصناعية والحضرية. كما تعمل المؤسسة على تطوير البنية التحتية لشبكة المياه وتحسين جودتها، مع التركيز على الابتكار وتبني أنظمة الري الحديثة، والتحسين المستمر، وتعزيز فعاليتها، وكفاءتها. ',
      'https://www.sio.gov.sa',
      '../../assets/images/related-sectors/4.png',
      'assets/images/related-sectors/4.png',
      'sio',
      ['Introduction'],
      ['مقـــدمة'],
      [
        'The Saudi Irrigation Organization is a public governmental institution established by the Council of Ministers’ Resolution No. (542) dated 26/08/1438 AH, succeeding the Irrigation and Drainage Authority in Al-Ahsa, which was founded in 1392 AH to manage irrigation and drainage operations in the region. The organization enjoys legal personality and administrative and financial independence. It operates under the close affiliation of the Ministry of Environment, Water and Agriculture and is responsible for managing, operating, and developing irrigation activities across the Kingdom. All responsibilities and tasks related to irrigation have been transferred to the organization, which is diligently working to achieve its strategic objectives and advance the irrigation sector, reclaimed water use, and dam management in Saudi Arabia.',
      ],
      [
        'المؤسسة العــامة للــري مؤسسة حكــومية عـــامة استحـدثت بموجب قــرار مجلس الـوزراء رقم (542) وتاريخ ٢٦ / 08 / ١٤٣٨هـ لتحل محل هيئة الري والصرف بالأحساء التي أنشئت عام 1392هـ لإدارة أعمال تشغيل وصيانة الري والصرف بالأحساء، حيث تتسم المؤسسة بشخصيتها الاعتبارية والاستقلال الإداري والمالي، وترتبط ارتباطًا وثيقًا بوزارة البيئة والمياه والزراعة، وتتولى إدارة نشاط الري في عموم المملكة وتقوم بتشغيله وتطويره وتنقل إليها جميع المسئوليات والمهام المتعلقة بالري، وتسعى بجدية لتحقيق أهدافها الاستراتيجية وتطوير قطاع الري والمياه المجددة والسدود في المملكة.',
      ]
    ),
    new Sector_2(
      5,
      this.sectorTypes[0],
      ' Saudi Water Partnership Company',
      'الشركة السعودية لشراكات المياه',
      'Established in 2003, the Saudi Water Partnership Company plays the role of the water sector privatization arm in offering projects for desalinated, purified, treated, and untreated water plants, all other types of water, strategic water storage projects, water transmission line projects, dam projects, signing and managing related agreements, and purchasing and selling all types of water wholesale (not including selling to the consumer) in partnership with the private sector.',
      'تأسست الشركة السعودية لشراكات المياه عام 2003م؛ حيث تلعب دور ذراع تخصيص قطاع المياه في طرح مشاريع محطات المياه المحلاة والمنقاة والمعالجة وغير المعالجة وجميع أنواع المياه الأخرى ومشاريع الخزن الاستراتيجي للمياه ومشاريع خطوط نقل المياه ومشاريع السدود وتوقيع وإدارة الاتفاقيات المرتبطة بذلك وشراء جميع أنواع المياه وبيعها بالجملة (ولا يشمل بيعها للمستهلك) بالشراكة مع القطاع الخاص',
      'https://www.swpc.sa',
      '../../assets/images/related-sectors/5.png',
      'assets/images/related-sectors/5.png',
      'swpc',
      ['Saudi Water Partnership Company'],
      ['الشركة السعودية لشراكات المياه'],
      [
        'The supply chain in the Kingdom of Saudi Arabia relies on a network of stakeholders that play a vital role in ensuring the sustainability of water supplies across the country. This encompasses production, transmission, storage, and distribution systems, as well as wastewater treatment and reuse systems. In this context, the Saudi Water Partnerships Company plays a pivotal role in enhancing private sector participation within the water sector and its ecosystem. <br> <br> Aligned with Saudi Vision 2030, the Saudi Water Partnerships Company actively contributes to achieving the targets of the National Water Strategy. Its mission is to ensure the sustainability and security of water resources, protect the environment, provide reliable supply, deliver services that meet beneficiary satisfaction, and strengthen governance to support economic and social development. <br> <br>  The Company is a leading entity in the Kingdom’s water sector, wholly owned by the Ministry of Finance. It was established in 2003 as a Limited Liability Company pursuant to the Supreme Economic Council Resolution No. (23/5) dated 23/3/1423 AH, with the objective of activating public-private partnership (PPP) within the framework of the sector’s partnership system. <br> <br> The Company acts as the primary purchaser of all types of water, including desalinated, purified, and treated water. It is also responsible for issuing and managing contracts for water and wastewater projects, transmission lines, strategic storage facilities, and dams. Additionally, it contributes specialized consultancy services in privatization, project development, and contract management, supporting the development, efficiency, and sustainability of the water sector’s infrastructure.',
      ],
      [
        'تعتمد سلسلة التوريد في المملكة العربية السعودية على مجموعة من الجهات المعنية، التي تلعب دورًا كبيرًا في ضمان استدامة إمدادات المياه في المملكة، بدءًا من أنظمة الإنتاج والنقل والتخزين والتوزيع، وصولاً إلى أنظمة معالجة مياه الصرف الصحي واستخدام المياه المتجددة، وهنا يأتي دور الشركة السعودية لشراكات المياه في تعزيز مشاركة القطاع الخاص في قطاع المياه ونظامه البيئي.<br> <br>  بالمواكبة مع رؤية المملكة   2030 ينطلق  دور الشركة السعودية لشراكات المياه بالمساهمة الفعالة في تحقيق مستهدفات الاستراتيجية الوطنية للمياه من أجل ضمان استدامة وتأمين موارد المياه والمحافظة على البيئة وتوفير إمداد آمن، وتقديم خدمات ترتقي برضا المستفيدين، وتعزيز الحوكمة للمساهمة في تحقيق التنمية الاقتصادية والاجتماعية.<br> <br> وتُعد الشركة كيانًا رائدًا في قطاع المياه بالمملكة العربية السعودية، وتعود ملكيتها بالكامل إلى وزارة المالية، تأسست في عام2003م بوصفها شركة ذات مسؤولية محدودة، بموجب قرار المجلس الاقتصادي الأعلى رقم (23/5) وتاريخ 23/3/1423هـ، بهدف تفعيل الشراكة بين القطاعين العام والخاص ضمن إطار نظام الشراكة بين القطاعين (PPP). <br> <br> تضطلع الشركة بدور المشتري الرئيسي لجميع أنواع المياه من بينها (المياه المحلاة، والمنقاة، والمعالجة) وغيرها، كما تتولى مهام طرح وإدارة عقود مشروعات المياه والصرف الصحي ومشروعات خطوط النقل والخزن الاستراتيجي والسدود، إلى جانب مساهمتها في تقديم الخدمات الاستشارية المتخصصة في مجالات الخصخصة، وتطوير المشروعات وإدارة العقود، بما يدعم تطوير البنية التحتية لقطاع المياه ويعزز كفاءته واستدامته.',
      ]
    ),
  ];
  // section 1 data
  vision: ILocalizedItem = {
    en: 'Vision',
    ar: 'الرؤية',
  };
  visionArticle: ILocalizedItem = {
    en: 'Excellence in managing and developing the irrigation, water reuse, and dam sectors to achieve sustainability.',
    ar: 'التميز في إدارة وتطوير قطاعات الري وإعادة استخدام المياه المجددة والسدود لتحقيق الاستدامة.',
  };
  message: ILocalizedItem = {
    en: 'Mission',
    ar: 'الرسالة',
  };
  messageArticle: ILocalizedItem = {
    en: 'Expanding the use of sustainable water resources by developing an integrated network for water transmission and distribution, utilizing advanced technologies to enhance field efficiency and ensure a safe and continuous water supply for all sectors.',
    ar: 'التوسع باستخدام موارد المياه المستدامة عن طريق تطوير شبكة متكاملة لنقل وتوزيع المياه بالاعتماد على تقنيات جديدة لتعزيز الكفاءة الحقلية، وضمان توفير إمدادات مياه آمنة ومستمرة لجميع القطاعات.',
  };

  strategicThemes = [
    {
      en: 'Resource sustainability',
      ar: 'استدامة الموارد',
    },
    {
      en: 'Service quality and availability',
      ar: 'الجودة وتوفر الخدمات',
    },
    {
      en: 'Social well-being',
      ar: 'الرفاه الاجتماعي',
    },
    {
      en: 'Economic contribution',
      ar: 'الإسهام الاقتصادي',
    },
    {
      en: 'Awareness',
      ar: 'التوعية',
    },
    {
      en: 'Safety',
      ar: 'السلامة',
    },
  ];

  coreValues = [
    {
      en: 'Responsibility',
      ar: 'المسؤولية',
    },
    {
      en: 'Efficiency',
      ar: 'الكفاءة',
    },
    {
      en: 'Customer focus',
      ar: 'التركيز على العملاء',
    },
    {
      en: 'Professionalism',
      ar: 'الاحترافية',
    },
    {
      en: 'Sustainability',
      ar: 'الاستدامة',
    },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private metaService: Meta,
    private urlService: UrlService,
    private titleService: Title
  ) {
    this.initializeSectors();
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const slug = params['slug'];
      this.currentSector = this.sectors.find((sector) => sector.slug === slug);

      if (!this.currentSector) {
        this.router.navigate(['/home']);
      }
      this.setMetaTags();
    });
  }

  private initializeSectors(): void {
    this.sectors = this.sectors.map((sector) => {
      const matchingSectorType = this.sectorTypes.find(
        (type) => type.id === sector.type.id
      );
      if (matchingSectorType) {
        sector.type = matchingSectorType;
      }
      return sector;
    });
  }

  selectAndChangeTab(slug: any, index: number) {
    // Update the route
    this.router.navigate([`/related-sectors/${slug}`]);

    // Set meta tags if necessary
    this.setMetaTags();

    // Update the active tab
    this.tabs.forEach((tab, i) => {
      tab.isActive = i === index;
    });

    // Update the current tab index
    this.currentTab = index;
  }
  setMetaTags() {
    if (!this.currentSector) return;

    const title =
      this.en === 'en'
        ? `Saudi Water Authority | ${this.currentSector.title}`
        : `الهيئة السعودية للمياه | ${this.currentSector.titleAr}`;

    const description =
      this.en === 'en'
        ? this.trimDescription(this.currentSector.description)
        : this.trimDescription(this.currentSector.descriptionAr);

    const image =
      this.urlService.urlWithoutLang + this.currentSector.imageDefalut;

    this.titleService.setTitle(title);
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });
    this.metaService.updateTag({
      name: 'keywords',
      content: `${this.currentSector.title}, ${this.currentSector.titleAr}, Saudi Water Authority, SWA, الهيئة السعودية للمياه`,
    });
    this.metaService.updateTag({ name: 'description', content: description });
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
    this.metaService.updateTag({ property: 'og:image', content: image });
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
    this.metaService.updateTag({ name: 'twitter:image', content: image });
  }

  trimDescription(description: string): string {
    return description.length > 160
      ? description.substring(0, 157) + '...'
      : description;
  }
}

// export class Sector {
//   constructor(
//     public id: number,
//     public type: SectorType,
//     public title: string,
//     public titleAr: string,
//     public description: string,
//     public descriptionAr: string,
//     public link: string,
//     public image?: string,
//     public imageDefalut?: string,
//     public slug?: string
//   ) { }
// }

export class Sector_2 {
  constructor(
    public id: number,
    public type: SectorType,
    public title: string,
    public titleAr: string,
    public description: string,
    public descriptionAr: string,
    public link: string,
    public image?: string,
    public imageDefalut?: string,
    public slug?: string,
    public sub_titles?: string[],
    public sub_titlesAr?: string[],
    public sub_descriptions?: string[],
    public sub_descriptionsAr?: string[]
  ) {}
}

export class SectorType {
  constructor(
    public id: number,
    public title: string,
    public titleAr: string
  ) {}
}
