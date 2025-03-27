import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import { RouterModule, ActivatedRoute } from "@angular/router";
import { Router } from "@angular/router";
import { UrlService } from "../../../../core/services/url.service";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";

@Component({
  selector: 'app-dga-related-sectors',
  templateUrl: './dga-related-sectors.component.html',
  styleUrls: ['./dga-related-sectors.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaButtonComponent]
})
export class DgaRelatedSectorsComponent implements OnInit {
  en = $localize`:@@en:en`;
  currentSector: Sector_2 | undefined;

  isBodyOverlapped: boolean = false;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  language: string = $localize`:@@en:en`;
  pageName: ILocalizedItem = { en: 'Water sector system', ar: 'منظومـة قطـاع الميـاه' };

  tabs = [
    { en: 'Production', ar: 'الإنتاج', slug: 'swcc', isActive: true },
    { en: 'Water Transmission', ar: 'النقل', slug: 'wttco', isActive: false },
    { en: 'Distribution and Treatment', ar: 'التوزيع والمعالجة', slug: 'nwc', isActive: false },
    { en: 'Reuse Water', ar: 'إعادة الاستخدام', slug: 'sio', isActive: false },
    { en: 'Water Sector Privatization', ar: 'تخصيص قطاع المياه', slug: 'swpc', isActive: false },
  ]

  currentTab = 0;

  sectorTypes: SectorType[] = [
    new SectorType(1, "Water Sector Privatization", "تخصيص قطاع المياه"),
    new SectorType(2, "Reuse Water", "إعادة الاستخدام"),
    new SectorType(3, "Distribution and Treatment", "التوزيع والمعالجة"),
    // new SectorType(4, "Water Transmission and storage", "النقل والخزن"),
    new SectorType(4, "Water Transmission", "النقل"),
    new SectorType(5, "Production", "الإنتاج")
  ];

  sectors: Sector_2[] = [
    new Sector_2(
      1,
      this.sectorTypes[3], // النقل والخزن (Transport and Storage)
      "Water Transmission Company",
      "شركة نقل المياه",
      "It was established according to Cabinet Resolution No. (32), dated 11 Muharram 1441 AH, corresponding to September 10, 2019 AD. The establishment of the company is considered one of the results of the privatization program to achieve Saudi Vision 2030, and to achieve the objectives of the National Water Strategy, to be a pioneer in the water transmission and strategic storage sector, through the management, operation, and maintenance of water transmission, storage, and support systems in various regions of the Kingdom.",
      "تم تأسيسـها وفــق قـــرار مجلـــس الـــوزراء رقــم (32)، بتـاريــخ 11 محـــرم 1441هــ المـوافــق 10 سبتمبــر 2019 م، ويعـتـبـر تأسيس الشركة أحد نتائج برنامج الـتخصيــص لتحقيق رؤيـة السعودية 2030، وبما يحقق أهداف الاستراتيجية الوطنية للمياه، لتكون رائدة في قطاع نقل المياه والخزن الاستراتيجي، من خلال إدارة وتشغيل وصيانة أنظمة نقل وتخزين وإسناد المياه في مختلف مناطق المملكة.",
      "https://www.wttco.com",
      "../../assets/images/related-sectors/1-new.png",
      "assets/images/related-sectors/1-new.png",
      "wttco",
      ["Water Transmission systems", "Water storage"],
      // ["أنظمة نقل المياه", "خزن المياه"],
      ["أنظمة نقل المياه"],
      ["Water Transmission involves the extraction of water from various sources, whether desalination or ground water, and then transporting it through transportation systems rely on large pipes called main pipelines that transport large quantities of water over long distances. Powerful pumps are usually used to move water through the pipes, especially when the distances are long or when there are differences in elevation between the water source and the consumers. Sometimes, open channels or underground pipes are used for transportation."],
      // "It is a tank or a group of tanks that are established at the beginning of the supply chain at the production units (desalination plants, groundwater purification plants, dams, or well fields) and are part of its components to ensure the stability of its production, and to ensure the supply of the transportation system in the event of production fluctuations due to any normal emergency, and its levels change according to the operational status of the station, and its capacity is suitable for the station's production for a period of one to one and a half days at most."],
      ["تتم عمليات نقل المياه العذبة من مصادرها المختلفة، سواءً كانت مياه  تحلية مياه البحر أو المصادر الطبيعية. وتعتمد أنظمة النقل على أنابيب ضخمة تُسمى الأنابيب الرئيسية التي تنقل كميات كبيرة من المياه عبر مسافات طويلة. يتم عادة استخدام مضخات قوية لتحريك المياه عبر الأنابيب، خاصة عندما تكون المسافات طويلة أو عندما يكون هناك اختلافات في الارتفاع بين مصدر المياه والمستفيدين. في بعض الأحيان، تُستخدم قنوات مفتوحة أو أنابيب تحت الأرض في أنظمة نقل المياه."]
      // "هو خزان أو مجموعة خزانات تنشئ في بداية سلسلة منظومة الإمداد عند وحدات الإنتاج ( محطات التحلية، أو محطات التنقية للمياه الجوفية والسدود، أو حقول الآبار) وتعد جزء من مكوناتها لضمان استقرار إنتاجها، وضمان إمداد منظومة النقل في حالة تذبذب الإنتاج لأي طارئ اعتيادي، وتتغير مناسيبها وفق الحالة التشغيلية للمحطة، وتكون سعتها مناسبة لإنتاج المحطة لمدة يوم إلى يوم ونصف على أقصى تقدير."],
    ),
    new Sector_2(
      2,
      this.sectorTypes[4], // الإنتاج (Production)
      "Water Desalination",
      "تحليــة الميــاه",
      "It is the interim operational arm of the Saudi Water Authority, specializing in managing the affairs of operating and maintaining desalinated water production systems, and groundwater and surface water purification units.",
      "هي الذراع التشغيلية المرحلية للهيئة السعودية للمياه، تختص بإدارة شؤون تشغيل وصيانة منظومات إنتاج المياه المحلاة، ووحدات تنقية المياه الجوفية والسطحية.",
      "https://www.swcc.gov.sa/ar",
      "../../assets/images/related-sectors/2.png",
      "assets/images/related-sectors/2.png",
      "swcc",
      ["Seawater Desalination", "Purification of ground and surface water"],
      ["تحلية مياه البحر", "تنقية المياه الجوفية والسطحية"],
      ["Seawater desalination is the process of removing salts and other minerals from seawater or brackish water to produce fresh water suitable for human consumption, agricultural use, or industrial applications. The process begins with the withdrawal of seawater or brackish water. Pretreatment includes modifying the physical, chemical, and biological properties of the water to make it suitable for desalination. The desalination process is carried out through various techniques, including thermal techniques, the most important of which is multi-stage instant distillation (MSF), where seawater is heated, causing it to evaporate rapidly (boiling) in a series of stages at gradually lower pressures. The vapor then condenses into fresh water, and multi-effect distillation (MED), which is similar to multi-stage instant distillation but uses horizontal tubes and vapor pressure. <br> With the development of technologies, the desalination industry has evolved from thermal techniques to environmentally friendly reverse osmosis techniques, which are techniques that rely on semi-permeable thin membranes to separate water from dissolved salts, the most important of which is reverse osmosis (RO), where high pressure is applied to push seawater through a membrane that prevents salt and mineral molecules, allowing water molecules to pass. Among the membrane technologies is nanofiltration technology, which is similar to reverse osmosis but uses membranes with smaller pores to filter out smaller molecules. <br> Desalination technologies continued to evolve as the research arm of the Saudi Water Authority, Water Technologies Innovation Institute & Research Advancement (WTIIRA) worked to develop water desalination methods, including <br> Forward osmosis, an innovative process for desalinating feed water using a chemical draw solution that has a very high osmotic pressure on one side of a semi-permeable membrane. Due to the high osmotic pressure of the draw solution, fresh water is drawn from the feed seawater to dilute the draw solution.",
        "<strong>Groundwater: </strong> <br> It is the water that is found beneath the surface of the earth within porous geological formations known as underground reservoirs or aquifers. Groundwater is formed when some of the rainwater or streams and rivers seep into the ground, penetrating the soil and rock layers until it reaches the water saturation level. This water is stored in the spaces between rocks, gravel and sand. Groundwater is an important source of fresh water, especially in dry or rainy areas. It is often extracted by drilling wells. This water is a renewable resource, but its depletion or overuse can lead to a significant decrease in it and it takes a long time to replenish. Groundwater depends on the quality of the soil and rocks through which it passes; it may be contaminated if exposed to chemical or biological pollutants. <br> <br> <strong> Surface water: </strong> <br> Refers to the water that collects on the surface of the earth and includes rivers, lakes, streams, and ponds. This water is the main source of fresh water in many areas, and is used for drinking, irrigation, and power generation. Surface water is rapidly replenished by rainfall and snowmelt, but it is also subject to pollution from human activities such as industry, agriculture, and urban expansion. Many ecosystems depend on surface water, which provides the necessary environment for organisms that live in lakes and rivers."],
      ["تحلية مياه البحر هي عملية إزالة الأملاح والمعادن الأخرى من مياه البحر أو المياه المالحة لإنتاج مياه عذبة صالحة للاستهلاك البشري أو الاستخدام الزراعي أو التطبيقات الصناعية. <br><br>تبدأ العملية بسحب مياه البحر أو المياه المالحة. وتتضمن المعالجة تعديل الخصائص الفيزيائية والكيميائية والبيولوجية للمياه لجعلها مناسبة لتحلية المياه. وتتم عملية تحلية المياه من خلال تقنيات مختلفة منها التقنيات الحرارية ومن أهمها التقطير الفوري متعدد المراحل (MSF) حيث يتم تسخين مياه البحر، مما يؤدي إلى تبخرها بسرعة (الفوران) في سلسلة من المراحل عند ضغوط منخفضة تدريجيًا. ثم يتكثف البخار إلى مياه عذبة و التقطير متعدد التأثيرات (MED) والذي يشبه التقطير الفوري متعدد المراحل ولكنه يستخدم أنابيب أفقية وضغط بخار. <br><br> ومع تطور التقنيات تطورت صناعة التحلية من التقنيات الحرارية إلى تقنيات التناضح العكسي الصديقة للبيئة وهي تقنيات تعتمد على الأغشية رقيقة شبه منفذة لفصل المياه عن الأملاح المذابة ومن أهمها التناضح العكسي (RO) يتم تطبيق ضغط مرتفع لدفع مياه البحر عبر غشاء يمنع جزيئات الملح والمعادن، مما يسمح لجزيئات الماء بالمرور. ومن ضمن تقنيات الأغشية تقنية ترشيح النانو يشبه التناضح العكسي ولكنه يستخدم أغشية ذات مسام أصغر لتصفية الجزيئات الأصغر. <br><br>واستمر تطور تقنيات صناعة التحلية حيث عمل الذراع البحثي للهيئة السعودية للمياه (وتيرا) على  تطوير أساليب تحلية المياه ومنها التناضح الأمامي وهي عملية مبتكرة لتحلية مياه التغذية باستخدام محلول سحب كيميائي يتمتع بضغط أسموزي مرتفع للغاية على جانب واحد من غشاء شبه نافذ. ونظرًا للضغط الأسموزي العالي لمحلول السحب، يتم سحب المياه العذبة من مياه البحر المغذية لتخفيف محلول السحب.",
        "<strong> المياه الجوفية:</strong> <br> هي المياه التي توجد تحت سطح الأرض داخل التكوينات الجيولوجية المسامية والتي تُعرف بالخزانات الجوفية أو الأحواض المائية. تتشكل المياه الجوفية عندما يتسرب جزء من مياه الأمطار أو الجداول والأنهار إلى الأرض، ويخترق الطبقات الترابية والصخرية حتى يصل إلى مستوى التشبع بالماء. هذه المياه تُخزن في الفراغات بين الصخور والحصى والرمال. <br> المياه الجوفية تعد مصدرًا مهمًا للمياه العذبة، خاصة في المناطق الجافة أو القليلة الأمطار. ويتم استخراجها غالبًا عبر حفر الآبار. تعد هذه المياه موردًا متجددًا، ولكن استنزافها أو استخدامها بشكل مفرط يمكن أن يؤدي إلى تناقصها بشكل كبير ويستغرق وقتًا طويلاً للتجدد. تعتمد المياه الجوفية على جودة التربة والصخور التي تمر من خلالها؛ حيث إنها قد تتلوث إذا تعرضت لملوثات كيميائية أو بيولوجية. <br> <br> <strong> المياه السطحية:</strong> <br>تشير إلى المياه التي تتجمع على سطح الأرض وتشمل الأنهار، البحيرات، الجداول، والبرك. هذه المياه تُعد المصدر الرئيسي للمياه العذبة في العديد من المناطق، ويتم استخدامها للشرب، الري، وتوليد الطاقة. <br> المياه السطحية تتجدد بسرعة من خلال هطول الأمطار وذوبان الثلوج، لكنها أيضًا عرضة للتلوث بفعل الأنشطة البشرية مثل الصناعة، الزراعة، والتوسع الحضري. تعتمد الكثير من الأنظمة البيئية على المياه السطحية، حيث توفر البيئة اللازمة للكائنات الحية التي تعيش في البحيرات والأنهار."],
    ),
    new Sector_2(
      3,
      this.sectorTypes[2], // التوزيع والمعالجة (Distribution and Treatment)
      "National Water Company",
      "شركة المياه الوطنية",
      "The National Water Company was established in 2008, specializing in providing water and sanitation services according to the latest international standards through the combined efforts of national cadres and elite operators of this vital facility. The company dedicates its efforts to connecting all its customers to water and sanitation networks, preserving natural water resources, and protecting the environment.",
      "تأسست شركة المياه الوطنية عام 2008، وتختص في تقديم خدمات المياه والصرف الصحي وفق أحدث المعايير العالمية بتضافر جهود الكوادر الوطنية مع نخبة من مشغلي هذا المرفق الحيوي، حيث تقوم الشركة بتكريس جهودها لربط جميع عملائها بشبكات المياه والصرف الصحي، والحفاظ على موارد المياه الطبيعية وحماية البيئة.",
      "https://www.nwc.com.sa/AR/Pages/default.aspx",
      "../../assets/images/related-sectors/6.png",
      "assets/images/related-sectors/6.png",
      "nwc",
      ["Water Distribution Systems", "Sewage Treatment"],
      ["أنظمة توزيع المياه", "معالجة الصرف الصحي"],
      ["After fresh water is transported, it is transferred to a local distribution network that includes smaller pipes that deliver water to homes, public buildings, and facilities. The distribution network is divided into several zones to facilitate control of the flow of water and ensure that it reaches all consumers efficiently. Valves are usually used to control the flow of water and stop it when necessary. The design of the distribution network depends on factors such as population density, the geography of the area, and the different uses of water. The pipes used for distribution are often made of materials such as cast iron or reinforced plastic to withstand the pressure of the water and ensure that they do not leak.",
        "Wastewater treatment is the process of purifying wastewater (water used in homes, industrial facilities, and public utilities) and recycling or disposing of it in an environmentally safe manner. This process is essential to protect water resources from pollution and ensure clean and healthy water for human and environmental use."],
      ["بعد نقل المياه العذبة، تنتقل إلى شبكة توزيع محلية تشمل أنابيب أصغر توصل المياه إلى المنازل والمباني العامة والمرافق. تُقسم شبكة التوزيع إلى عدة مناطق لتسهيل التحكم في تدفق المياه وضمان وصولها بكفاءة إلى كل المستهلكين. عادة ما يتم استخدام صمامات للتحكم في تدفق المياه وإيقافها عند الضرورة. يعتمد تصميم شبكة التوزيع على عوامل مثل كثافة السكان، جغرافيا المنطقة، والاستخدامات المختلفة للمياه. كما أن الأنابيب المستخدمة في التوزيع تُصنع غالبًا من مواد مثل الحديد الزهر أو البلاستيك المقوى لتحمل ضغط المياه وضمان عدم تسربها.",
        "معالجة الصرف الصحي هي عملية تهدف إلى تنقية المياه العادمة (المياه المستخدمة في المنازل، المنشآت الصناعية، والمرافق العامة) وإعادة تدويرها أو تصريفها بطريقة آمنة للبيئة. تُعد هذه العملية ضرورية لحماية الموارد المائية من التلوث وضمان توفير مياه نظيفة وصحية للاستخدام البشري والبيئي."],
    ),
    new Sector_2(
      4,
      this.sectorTypes[1], // إعادة الاستخدام (Reuse)
      "General Irrigation Corporation",
      "المؤسسة العامة للري",
      "The General Irrigation Corporation was established in 2017, aiming to achieve growth and sustainability in irrigation, maximize the utilization of treated water in all its uses (agricultural, industrial, and urban), and ensure its delivery to the largest segment of customers across the Kingdom. It also seeks to develop and maintain dam management, ensuring water security and supporting sustainable development in the country.",
      "المؤسسة العامة للري تأسست عام 2017 م، تهدف إلى تحقيق النمو والاستدامة في مجال الري، وتعظيم الاستفادة من المياه المعالجة بجميع استخداماتها (الزراعية، والصناعية، والحضرية)، وضمان وصولها إلى أكبر شريحة من العملاء في أنحاء المملكة. كما تسعى إلى تطوير إدارة السدود والمحافظة عليها، بما يضمن الأمن المائي ويدعم التنمية المستدامة في البلاد.",
      "https://www.sio.gov.sa",
      "../../assets/images/related-sectors/4.png",
      "assets/images/related-sectors/4.png",
      "sio",
      ["Irrigation"],
      ["الري"],
      ["Water reuse in irrigation is a sustainable practice that contributes to enhancing water resource management and reducing waste. This process relies on using treated or previously used water to irrigate crops and gardens, which helps conserve natural water resources and reduce pressure on fresh water sources. This stage aims to conserve water resources, achieve environmental sustainability, enhance agriculture and green spaces, support economic development, and adapt to climate change. This stage is used in agricultural, industrial, and environmental uses."],
      ["إعادة استخدام المياه في الري هي إحدى الممارسات المستدامة التي تسهم في تعزيز إدارة الموارد المائية وتقليل الهدر. تعتمد هذه العملية على استخدام المياه المعالجة أو المستخدمة سابقًا في ري المحاصيل والحدائق، مما يساعد على الحفاظ على الموارد المائية الطبيعية وتقليل الضغط على مصادر المياه العذبة تهدف هذه المرحلة على الحفاظ على الموارد المائية و تحقيق الاستدامة البيئية وتعزيز الزراعة والمساحات الخضراء ودعم التنمية الاقتصادية والتكيف مع التغيرات المناخية، ويستفاد من هذه المرحلة في الاستخدامات الزراعية والصناعية والبيئية. "],
    ),
    new Sector_2(
      5,
      this.sectorTypes[0],
      " Saudi Water Partnership Company",
      "الشركة السعودية لشراكات المياه",
      "Established in 2003, the Saudi Water Partnership Company plays the role of the water sector privatization arm in offering projects for desalinated, purified, treated, and untreated water plants, all other types of water, strategic water storage projects, water transmission line projects, dam projects, signing and managing related agreements, and purchasing and selling all types of water wholesale (not including selling to the consumer) in partnership with the private sector.",
      "تأسست الشركة السعودية لشراكات المياه عام 2003م؛ حيث تلعب دور ذراع تخصيص قطاع المياه في طرح مشاريع محطات المياه المحلاة والمنقاة والمعالجة وغير المعالجة وجميع أنواع المياه الأخرى ومشاريع الخزن الاستراتيجي للمياه ومشاريع خطوط نقل المياه ومشاريع السدود وتوقيع وإدارة الاتفاقيات المرتبطة بذلك وشراء جميع أنواع المياه وبيعها بالجملة (ولا يشمل بيعها للمستهلك) بالشراكة مع القطاع الخاص",
      "https://www.swpc.sa",
      "../../assets/images/related-sectors/5.png",
      "assets/images/related-sectors/5.png",
      "swpc",
      ["Saudi Water Partnership Company"],
      ["الشركة السعودية لشراكات المياه"],
      ["Established in 2003, the Saudi Water Partnership Company plays the role of the water sector privatization arm in offering projects for desalinated, purified, treated, and untreated water plants, all other types of water, strategic water storage projects, water transmission line projects, dam projects, signing and managing related agreements, and purchasing and selling all types of water wholesale (not including selling to the consumer) in partnership with the private sector. The company aims to provide high-quality water services and ensure the purchase of water and its services at an acceptable cost through transparent competitions, while maintaining environmental and financial sustainability."],
      ["تأسست الشركة السعودية لشراكات المياه عام 2003م؛ حيث تلعب دور ذراع تخصيص قطاع المياه في طرح مشاريع محطات المياه المحلاة والمنقاة والمعالجة وغير المعالجة وجميع أنواع المياه الأخرى ومشاريع الخزن الاستراتيجي للمياه ومشاريع خطوط نقل المياه ومشاريع السدود وتوقيع وإدارة الاتفاقيات المرتبطة بذلك وشراء جميع أنواع المياه وبيعها بالجملة (ولا يشمل بيعها للمستهلك) بالشراكة مع القطاع الخاص. وتهدف الشركة إلى تقديم خدمات مياه عالية الجودة وضمان شراء المياه وخدماتها بتكلفة مقبولة من خلال المنافسات الشفافة، مع المحافظة على الاستدامة البيئية والمالية."]
    )
  ];

  constructor(private route: ActivatedRoute, private router: Router, private metaService: Meta, private urlService: UrlService, private titleService: Title) {
    this.initializeSectors();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.currentSector = this.sectors.find(sector => sector.slug === slug);

      if (!this.currentSector) {
        this.router.navigate(['/home']);
      }
      this.setMetaTags();

    });
  }

  private initializeSectors(): void {
    this.sectors = this.sectors.map(sector => {
      const matchingSectorType = this.sectorTypes.find(type => type.id === sector.type.id);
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

    const title = this.en === 'en'
      ? `Saudi Water Authority | ${this.currentSector.title}`
      : `الهيئة السعودية للمياه | ${this.currentSector.titleAr}`;

    const description = this.en === 'en'
      ? this.trimDescription(this.currentSector.description)
      : this.trimDescription(this.currentSector.descriptionAr);

    const image = this.urlService.urlWithoutLang + this.currentSector.imageDefalut;

    this.titleService.setTitle(title);
    this.metaService.updateTag({ rel: 'canonical', href: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'keywords', content: `${this.currentSector.title}, ${this.currentSector.titleAr}, Saudi Water Authority, SWA, الهيئة السعودية للمياه` });
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: image });
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: image });
  }

  trimDescription(description: string): string {
    return description.length > 160 ? description.substring(0, 157) + '...' : description;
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
  ) { }
}

export class SectorType {
  constructor(
    public id: number,
    public title: string,
    public titleAr: string
  ) { }
}
