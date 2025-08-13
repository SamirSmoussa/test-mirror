import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, ViewChild, Inject, PLATFORM_ID } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Meta, Title } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { UrlService } from "../../../../core/services/url.service";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { ContentComponent } from "../../../../_shared/dga-components/components-list/content/content.component";

@Component({
  selector: 'app-dga-laborateies-watiira',
  templateUrl: './dga-laborateies-watiira.component.html',
  styleUrls: ['./dga-laborateies-watiira.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent, FormsModule]
})
export class DgaLaborateiesWatiiraComponent {
  @ViewChild('swiperRef') swiper!: any;

  currentLang: string = 'ar';
  isBrowser: boolean;
  en: string = $localize`:@@en:en`;
  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;

  fullUrlWithoutPath = '';
  lang: any;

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
  pageName: ILocalizedItem = {
    en: 'Centeral Laboratories ​',
    ar: 'المختبرات المركزية​',
  };

  Establishment = [
    {
      en: 'In 1987, a research and development center was established on the same site as the power and desalination plants in Jubail. This landmark move was in recognition of the complex nature of the desalination industry and its rapid growth in capacity. The R&D Center has unique infrastructure and facilities and is considered a center of excellence promoting the technological development of the desalination industry globally.',

      ar: 'في عام 1987، تم إنشاء مركز البحث والتطوير في نفس موقع محطات الطاقة والتحلية في الجبيل. كانت هذه الخطوة البارزة اعترافًا بالطبيعة المعقدة لصناعة التحلية ونموها المتسارع في السعة. يتمتع مركز البحث والتطوير ببنية تحتية ومرافق فريدة، ويُعتبر مركزًا للتميز يعزز التطور التكنولوجي لصناعة التحلية على مستوى العالم.',
    },
    {
      en: 'The Water Technologies Innovation Institute and Research Advancements (WTIIRA), the research arm of the Saudi Water Authority, has played a pivotal role in serving the authority through its diverse research activities, significantly contributing to the sustainability of the desalination and water industry. The institute has carried out numerous applied research projects to enhance the cost-effectiveness of environmentally friendly desalination technologies. Additionally, the institute has collaborated with desalination plants under the Saline Water Conversion Corporation (SWCC) to improve material consumption and address operational issues, resulting in significant financial savings.',

      ar: 'لقد لعب معهد الابتكار وتطوير أبحاث تقنيات المياه (WTIIRA)، الجناح البحثي للهيئة السعودية للمياه، دورًا محوريًا في خدمة الهيئة من خلال أنشطته البحثية المتنوعة، مما ساهم بشكل كبير في تعزيز استدامة صناعة التحلية والمياه. وقد نفذ المعهد العديد من مشاريع الأبحاث التطبيقية لزيادة فعالية التكلفة لتقنيات التحلية الصديقة للبيئة. كما تعاون المعهد مع محطات تحلية المياه التابعة للمؤسسة العامة لتحلية المياه المالحة (SWCC) لتحسين استهلاك المواد ومعالجة المشكلات التشغيلية، مما أسفر عن تحقيق وفورات مالية كبيرة.',
    },
    {
      en: "The institute's activities contribute to the development of desalination technologies. Its research efforts also include solving problems faced by desalination plants, as well as evaluating and testing materials and equipment. The scope of the diverse research activities also covers analytical services that ensure the safety of the produced water in terms of chemical, microbial, and physical properties, in compliance with drinking water quality standards.",

      ar: 'تساهم أنشطة المعهد في تطوير تقنيات التحلية. تشمل الجهود البحثية أيضًا حل المشكلات التي تواجهها محطات التحلية بالإضافة إلى تقييم واختبار المواد والمعدات. يشمل نطاق الأنشطة البحثية المتنوعة أيضًا الخدمات التحليلية التي تضمن سلامة المياه المنتجة من حيث الصفات الكيميائية والميكروبية والفيزيائية بما يتوافق مع معايير جودة مياه الشرب.',
    },
    {
      en: 'The institute has published more than 250 research papers presented in scientific journals and at local and international conferences, and has secured 46 registered and granted patents. It has also won several national and international awards. Additionally, the institute has participated in collaborative research and development programs in the field of seawater desalination with a wide range of organizations, companies, and industries at the national, regional, and international levels.',

      ar: 'نشر المعهد أكثر من 250 ورقة بحثية تم تقديمها في مجلات علمية ومؤتمرات محلية ودولية، وحصل على 46 براءة اختراع مسجلة وممنوحة، وفاز بعدد من الجوائز الوطنية والدولية. بالإضافة إلى ذلك، شارك المعهد في برامج بحث وتطوير تعاونية في مجال تحلية مياه البحر مع مجموعة متنوعة من المنظمات والشركات والصناعات الوطنية والإقليمية والدولية.',
    },
  ];

  OurMessage = [
    {
      en: 'Leading innovation in water technologies and green technologies in a way that ensures sustainability, high efficiency, cost-effectiveness, and continuity in the Kingdom and around the world.',
      ar: 'قيادة الابتكار في تقنيات المياه والتقنيات الخضراء بطريقة تضمن الاستدامة، والكفاءة العالية، وانخفاض التكلفة، والاستمرارية في المملكة وحول العالم.',
    },
    {
      en: 'Driving advanced research, technological development, and innovative activities at a global level with the aim of providing cutting-edge solutions for water and green technologies to achieve water security goals and long-term sustainability.',
      ar: 'دفع الأبحاث المتقدمة والتطوير التكنولوجي والأنشطة الابتكارية على مستوى عالمي بهدف تقديم حلول متقدمة للمياه والتقنيات الخضراء لتحقيق أهداف الأمن المائي والاستدامة طويلة الأجل.',
    },
  ];



  analytical_services = [
    {
      en: 'Water',
      ar: 'المياه',
      icon: '../../assets/images/dga-icons/water-pump (1).svg'

    },
    {
      en: 'Chemicals​',
      ar: 'المواد الكيميائية',
      icon: '../../assets/images/dga-icons/test-tube-02.svg'

    },
    {
      en: 'Salt Deposits',
      ar: 'الرواسب الملحية',
      icon: '../../assets/images/dga-icons/submerge (1).svg'

    },
    {
      en: 'Metal Alloys',
      ar: 'السبائك المعدنية',
      icon: '../../assets/images/dga-icons/gold.svg'

    },
    {
      en: 'Soil',
      ar: 'التربة',
      icon: '../../assets/images/dga-icons/island.svg'

    },

    {
      en: 'Polymers',
      ar: 'البوليمرات',
      icon: '../../assets/images/dga-icons/test-tube-01.svg'

    },
    {
      en: 'Disinfectant Products',
      ar: 'منتجات التعقيم',
      icon: '../../assets/images/dga-icons/test-tube-03.svg'

    },
  ];

  certificates: any[] = [

    {
      image: '../../assets/images/dga-image/certificates-v2.webp',
      title: ' Saudi Accreditation Center (SAAC)​',
      titleAr: ' المركز السعودي للاعتماد (SAAC)',
    },
    {
      image: '../../assets/images/wtiira/certificates-v1.png',
      title: 'International Accreditation Service (IAS)​',
      titleAr: 'خدمة الاعتماد الدولية (IAS)',
    },


  ];

  numbers = [
    {
      ar: 'مشاريع البحوث التطبيقية',
      en: ' Applied Research Projects',
      value: 220,
      img: '../../assets/svg/scientific.png',
    },
    {
      ar: 'براءات الاختراع الممنوحة والمودعة',
      en: 'IP Granted and Filed',
      value: 46,
      img: '../../assets/svg/certificate.svg',
    },
    {
      ar: 'عروض المؤتمرات',
      en: 'Presentations',
      value: 325,
      img: '../../assets/svg/video-call.svg',
    },
    {
      ar: 'أوراق علمية منشورة',
      en: 'Publiched scientific papers',
      value: 199,
      img: '../../assets/svg/research.svg',
    },
    {
      ar: 'مشاريع التقييم',
      en: 'Evaluation Projects',
      value: 122,
      img: '../../assets/svg/check-list.svg',
    },
    {
      ar: 'استكشاف الأخطاء وإصلاحها وتحليل المشاريع',
      en: 'troubleshooting and fixing projects',
      value: 419,
      img: '../../assets/svg/evaluation.svg',
    },
    {
      ar: 'اتفاقية البحوث المحلية والعالمية',
      en: 'domestic and global research agreement',
      value: 220,
      img: '../../assets/svg/deal.svg',
    },
  ];

  clickCount: number = 0;

  // title: ILocalizedItem = {
  //   en: 'Laboratories of the Water Technology Innovation and Research Institute',
  //   ar: 'مختبرات  ابتكار تقنيات المياه والأبحاث',
  // };

  // description: ILocalizedItem = {
  //   en: 'Explore the advanced laboratories at the Water Technology Innovation and Research Institute, where cutting- edge technologies in water treatment and desalination are developed.',
  //   ar: 'استكشف مختبرات معهد ابتكار تقنيات المياه والأبحاث، حيث يتم تطوير أحدث التقنيات في معالجة المياه وتحلية المياه.',
  // };

  // keywords: ILocalizedItem = {
  //   en: 'Saudi Water Authority, SWA, Vision 2030, water technology, desalination, water research, laboratories',
  //   ar: 'الهيئة السعودية للمياه, SWA, الرؤية 2030, تقنيات المياه, تحلية المياه, أبحاث المياه, المختبرات',
  // };
  Tabs = [
    {
      en: 'Chemistry and Quality Lab',
      ar: 'مختبر الكيمياء والجودة',
      isActive: true
    },
    {
      en: 'Environmental and Biology Lab',
      ar: 'مختبر البيئة والأحياء',
      isActive: false
    },
    {
      en: 'Advanced Materials and Corrosion Lab',
      ar: 'مختبر المواد المتقدمة والتآكل',
      isActive: false
    },
    {
      en: 'Reverse Osmosis Laboratory​',
      ar: 'مختبر التناضح العكسي​',
      isActive: false
    },
    {
      en: 'Thermal Analysis Laboratory​​',
      ar: 'مختبر التحليل الحراري​',
      isActive: false
    },
    {
      en: 'Mobile Lab',
      ar: 'المختبر المتنقل',
      isActive: false
    }
  ];
  currentTab = 0;



  tabData = [
    {
      descAr: `
      <p>
      يتميز مختبر الكيمياء والجودة بتجهيزه بمجموعة متكاملة من أدوات البحث المستخدمة في العلوم الأساسية، التي تهدف إلى فهم الظواهر الكيميائية والفيزيائية في نظام المياه، حيث يوفر المختبر جميع أنواع التحليلات، سواءً الكمية أو النوعية؛ لمراقبة جودة المياه المنتجة من مختلف المصادر وعلى طول سلسلة الإمداد، كما يسهم في مراقبة التلوث البيئي، ويدعم الأقسام الأخرى في وتيرا من خلال إجراء تحليلات بحثية، بالإضافة إلى تقديم خدمات التحليل التجاري للعملاء الآخرين.​
      </p>
      `,
      descEn: `
      <p>
      The Chemistry and Quality Laboratory is equipped with a full range of research tools used in basic sciences aimed at understanding chemical and physical phenomena in the water system. The laboratory provides all types of analyses, both quantitative and qualitative, to monitor the water quality of all water sources and on the supply chain, monitor environmental pollution, support other departments at WTIIRA by conducting research analyses, and provide commercial analysis for other clients.​
      </p>
      `,

      Areas: [
        {
          en: 'Chromatography (IC).',
          ar: 'كروماتوغرافيا الأيونات (IC).',
        },
        {
          en: 'Gas Chromatography with Centrifugation and Recovery.',
          ar: 'مطياف الكتلة الغازية المقترن بجهاز الطرد والاسترجاع.',
        },
        {
          en: 'Inductively Coupled Plasma Atomic Emission Spectrometry (ICP-OES).',
          ar: 'مطياف الانبعاث الذري بالبلازما المقترنة (ICP-OES).',
        },
        {
          en: 'Inductively Coupled Plasma Mass Spectrometry (ICP-MS).',
          ar: 'مطياف الكتلة بالبلازما المقترنة (ICP-MS).',
        },
        {
          en: 'Inductively Coupled Plasma Atomic Emission Spectrometry (ICP-OES) – High Dissolved Solids (TDS).',
          ar: 'مطياف الانبعاث الذري بالبلازما المقترنة (ICP-OES) – بتركيز عالٍ للمواد الصلبة الذائبة (TDS).',
        },
        {
          en: 'Nuclear Magnetic Resonance (NMR).',
          ar: 'مطياف الرنين المغناطيسي النووي (NMR).',
        },
        {
          en: 'Polymer Chromatography (GPC).',
          ar: 'كروماتوغرافيا البلمرة (GPC).',
        },
        {
          en: 'Multiparameter Instrument.',
          ar: 'جهاز متعدد المعايير.',
        },
        {
          en: 'Capillary Electrophoresis (CE).',
          ar: 'الرحلان الكهربائي الشعري (CE).',
        },
        {
          en: 'Extraction System.',
          ar: 'نظام الاستخلاص.',
        },
        {
          en: 'Physiometry and Conductivity Meter.',
          ar: 'مقياس الحموضة والتوصيل.',
        },
        {
          en: 'Turbidity Meter.',
          ar: 'مقياس التعكر.',
        },
        {
          en: 'UV Spectrometer.',
          ar: 'مطياف الأشعة فوق البنفسجية (UV).',
        },
      ],

      img: '../../assets/images/wtiira/laborateis-watiira1.jpg',
    },
    {
      descAr: `
      <p>
      يقوم مختبر البيئة والأحياء بدراسة التأثير المتبادل بين منظومات انتاج المياه والبيئات المحيطة بها، كما يقوم بدراسة التلوث البيولوجي، وتحديد أسبابه وسبل السيطرة عليه، ودراسة جودة المياه؛ للتأكد من سلامتها من الميكروبات، ومتابعة الظواهر الطبيعية المفاجئة مثل: ( المد الأحمر وانتشار قناديل البحر وإجراء تحليل السمية الميكروبية). يركز مختبر البيئة والأحياء على دراسة وتحليل التلوث البيولوجي؛ بهدف تحديد الأسباب وتنفيذ إجراءات السيطرة عليه، ودراسة جودة المياه للتأكد من سلامتها من التهديدات الميكروبية، كما يدعم المختبر المشاريع البحثية المتعلقة بالبيئة والأحياء.​
      </p>
      `,
      descEn: `
      <p>
     The Environment and Biology Laboratory studies the interaction between water production plants and the surrounding environments. It also studies biological pollution, identifies its causes and control methods, studies water quality to ensure it is free of microbes, monitors sudden natural phenomena such as red tides and jellyfish outbreaks, and conducts microbial and water toxicity analyses. The lab provides the analysis for biological pollution to identify its causes and implement control measures. The lab also supports all environment and biology researchers.​
      </p>
      `,

      Areas: [
        {
          en: 'LC-OCD-OND System.',
          ar: 'نظام LC-OCD-OND.',
        },
        {
          en: 'Steam Sterilizer.',
          ar: 'جهاز التعقيم بالبخار.',
        },
        {
          en: 'Heated Incubator.',
          ar: 'حاضنة مُسخّنة.',
        },
        {
          en: 'Photobioreactor.',
          ar: 'مفاعل حيوي ضوئي.',
        },
        {
          en: 'Microscope.',
          ar: 'مجهر.',
        },
      ],


      img: '../../assets/images/wtiira/laborateis-watiira2.jpg',
    },
    {
      descAr: `
      <p>
     يقوم مختبر المواد والتآكل بدراسة سلوك التآكل للمواد المختلفة وتحديد آليته وحساب معدله. كما يقوم هذا المختبر بتقييم أداء طرق الحماية من التآكل بما في ذلك المواد المضافة والمثبطات والطلاءات على آلية التآكل للمواد المختلفة. يتم تحديد الخصائص المعدنية من خلال الفحوصات الدقيقة وقياس التركيب والصلابة.​
      </p>
      `,
      descEn: `
      <p>
The Advanced Materials and Corrosion Laboratory studies the corrosion behaviour of various materials, identifies its mechanism, and calculates its rate. This laboratory also evaluates the performance of corrosion protection methods, including additives, inhibitors, and coatings on the corrosion mechanism of various materials. Metallurgical properties are determined through microscopic examinations and measurements of composition and hardness.​
</p>
      `,

      Areas: [
        {
          en: 'Scanning Electron Microscope (SEM/EDX).',
          ar: 'جهاز المجهر الإلكتروني الماسح SEM/EDX.',
        },
        {
          en: 'Voltage MeterX-ray Diffraction (XRD)​.',
          ar: 'جهاز حيود الأشعة السينية XRD.',
        },
        {
          en: 'X-ray Fluorescence (XRF)​.',
          ar: 'جهاز فلوريسنت الأشعة السينية XRF.',
        },
        {
          en: 'Ion Spray MeterHardness Tester​.',
          ar: 'جهاز رش الأيونات.',
        },
        {
          en: 'Hardness Tester.',
          ar: 'جهاز اختبار الصلابة.',
        },
        {
          en: 'Electrochemical/ Galvanostat Autolab.',
          ar: 'جهاز قياس الجهد.',
        },
      ],


      img: '../../assets/images/wtiira/laborateis-watiira3.jpg',
    },

    {
      descAr: `
      <p>
      يقدم المختبر خدمات متخصصة في تطوير واختبار أنواع مختلفة من أغشية معالجة وتحلية المياه، حيث تُدرس كفاءة الأغشية في عمليات الفصل والتنقية، ويُحلل مقاومتها للتلوث البيولوجي والكيميائي، ويُختبر محاليلها لتحسين أدائها في ظل ظروف تشغيلية مختلفة. كما يقدم المختبر الخدمات التحليلية الخاصة باختبار وتقييم المعالجة الأولية في المنظومات التي تعمل بتقنية التناضح العكسي. المختبر مجهز بأحدث الأجهزة والتقنيات التي تمكن الباحثين من تطوير وتقييم الأغشية وتقنيات المعالجة الأولية.​​
      </p>
      `,
      descEn: `
      <p>
This laboratory specializes in developing and testing various types of water treatment and desalination membranes. It studies membrane efficiency in separation and purification, analyzes resistance to biological and chemical fouling, and tests solutions to improve performance under different operational conditions. It also provides analytical services related to testing and evaluating pre-treatment in reverse osmosis systems. The lab is equipped with the latest devices and technologies that enable researchers to develop and evaluate membranes and pre-treatment techniques.
</p>
      `,

      Areas: [
        {
          en: 'Contact angle.​',
          ar: 'Contact angle.​',
        },
        {
          en: 'Jar test.​',
          ar: 'Jar test.​',
        },
        {
          en: 'Fourier Transform Infrared Spectroscopy (FTIR)​',
          ar: 'مطياف الأشعة تحت الحمراء بتقنية تحويل فورية.​',
        },
        {
          en: 'Gas adsorption porosimetery​',
          ar: 'مقياس مسامية الامتزاز الغازي.​',
        },
        {
          en: 'Mercury porosimetery​',
          ar: 'جهاز قياس مسامية الزئبق.​',
        },

      ],


      img: '../../assets/images/wtiira/laborateis-watiira4.jpg',
    },

    {
      descAr: `
      <p>
      يقدم المختبر الخدمات التحليلية لدعم دراسة تأثير الحرارة على أداء المواد والأغشية، وتحليل التحولات الحرارية، وتطوير مواد تتحمل الظروف الحرارية القاسية لتحسين كفاءة الأنظمة. كما يقوم المختبر بدراسة وتقييم موانع الترسب التجارية ودعم الباحثين والمطورين في هذا المجال من خلال توفير أحدث الأجهزة والتقنيات التحليلية الخاصة بتحليل التركيب الكيميائي لهذه المواد وتوفير الأدوات والمواد الكيميائية التي يحتاجها الباحثين لتطوير وصناعة المواد العضوية المستخدمة في تحسين عمليات المعالجة في منظومات الإنتاج.​
      </p>
      `,
      descEn: `
      <p>This lab offers analytical services supporting the study of heat effects on materials and membranes, analyzes thermal transitions, and develops materials that withstand harsh thermal conditions to improve system efficiency. It also studies and evaluates commercial scale inhibitors, supporting researchers and developers by providing advanced analytical devices to analyze chemical composition and supplying the tools and chemicals needed for developing and manufacturing organic materials used to improve treatment processes in production systems.​

​
</p>
      `,

      Areas: [
        {
          en: 'Differential Scanning Calorimeter (DSC).',
          ar: 'محلل حراري (DSC).',
        },
        {
          en: 'Temperature Gravity Analyzer (TGA).',
          ar: 'جهاز تحليل الوزن الجزيئي (TGA).',
        },
        {
          en: 'Microscope.',
          ar: 'مجهر.',
        },
        {
          en: 'Melting Point Meter.',
          ar: 'جهاز قياس درجة الانصهار.',
        },
        {
          en: 'Dynamic Mechanical Analysis (P-MAC)',
          ar: 'جهاز حلقة المقياس الديناميكي P-MAC.',
        },
        {
          en: 'Pressurized glass thermal reactor',
          ar: 'مفاعل حراري زجاجي تحت الضغط.',
        },
      ],


      img: '../../assets/images/wtiira/laborateis-watiira5.jpg',
    },



    {
      descAr: `
         صُمم المختبر المتنقل وصُنع بهدف تحسين جودة المياه، وتحقيق الاستدامة البيئية، وهو وسيلةً مبتكرةً لإجراء التحاليل الكيميائية والبيولوجية لعينات المياه من جميع قطاعات المياه، حيث يُقدم خدماتٍ للعملاء الخارجيين، بالإضافة إلى مشاركته في الفعاليات الوطنية المختلفة.​
        `,
      descEn: `
         The mobile laboratory was designed and built with the goal of improving water quality and achieving environmental sustainability. It is an innovative means of conducting chemical and biological analyses of water samples from all water sectors. It also provides services to external clients and participates in various national events, and contains the following equipment’s: ​
        `,

      Areas: [
        {
          en: 'Total Organic Carbon Meter.',
          ar: 'جهاز قياس مجموع الكربون العضوي.',
        },
        {
          en: 'Ion Chromatography.',
          ar: 'جهاز كروماتوغرافيا الأيونات.',
        },
        {
          en: 'Automatic Titration Meter.',
          ar: 'جهاز المعايرة التلقائية.',
        },
        {
          en: 'UV-Vis Spectrometer.',
          ar: 'جهاز مطياف الأشعة فوق البنفسجية والمرئية.',
        },
        {
          en: 'pH Meter.',
          ar: 'جهاز قياس الرقم الهيدروجيني.',
        },
        {
          en: 'Conductivity Meter.',
          ar: 'جهاز قياس الموصلية.',
        },
        {
          en: 'Turbidity Meter.',
          ar: 'جهاز قياس العكارة.',
        },
        {
          en: 'Bacteria Counter.',
          ar: 'جهاز عداد البكتيريا.',
        },
        {
          en: 'Microscope.',
          ar: 'جهاز المجهر.',
        },
        {
          en: 'Multi-parameter Meter.',
          ar: 'جهاز قياس متعدد المعاملات.',
        },
        {
          en: 'Particle Size Counter.',
          ar: 'جهاز عداد حجم الجسيمات.',
        },
        {
          en: 'Cellular Float.',
          ar: 'جهاز العوامة الخلوية.',
        },
      ],



      img: '../../assets/images/wtiira/laborateis-watiira6.jpeg',
    },
  ];
  content = this.tabData[0];
  selectTabs = this.Tabs[0];
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private metaService2: Meta,
    private titleService: Title,
    private urlService: UrlService,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngAfterViewInit(): void {
    this.swiper?.nativeElement?.initialize();
  }
  screenWidth = 0;

  ngOnInit(): void {
    this.setMetaTags();
    if (this.isBrowser) {
      this.screenWidth = window.innerWidth;
    }
    // this.metaService.setMetaTags(
    //   {
    //     en: 'Laboratories of the Water Technology Innovation and Research Institute',
    //     ar: 'مختبرات  ابتكار تقنيات المياه والأبحاث'
    //   },
    //   {
    //     en: 'Explore the advanced laboratories at the Water Technology Innovation and Research Institute, where cutting- edge technologies in water treatment and desalination are developed.',
    //     ar: 'استكشف مختبرات معهد ابتكار تقنيات المياه والأبحاث، حيث يتم تطوير أحدث التقنيات في معالجة المياه وتحلية المياه.'
    //   },
    //   {
    //     en: 'Saudi Water Authority, SWA, Laboratories of the Water Technology Innovation and Research Institute',
    //     ar: 'الهيئة السعودية للمياه, SWA, مختبرات  ابتكار تقنيات المياه والأبحاث' ,
    //   },
    //   this.language
    // );

    this.totalSlides = this.certificates.length;

    this.updateProgressBar();


  }

  scrollLeft() {
    // if (this.currentSlideIndex > 0) {
    //     this.currentSlideIndex--;
    //     this.swiper.nativeElement?.swiper.slideNext();
    //     this.updateProgressBar();
    // }


    this.clickCount++;
    if (this.clickCount >= this.certificates.length - this.getColumn()) {
      this.isMoreNext = false;
      this.isMorePrevious = true;
    } else {
      this.isMorePrevious = true;
    }
    this.swiper.nativeElement?.swiper.slideNext();
  }

  scrollRight() {
    // if (this.currentSlideIndex < this.totalSlides) {
    //     this.currentSlideIndex++;
    //     this.swiper.nativeElement?.swiper.slidePrev();
    //     this.updateProgressBar();
    // }

    this.clickCount--;
    if (this.clickCount <= 0) {
      this.isMorePrevious = false;
      this.isMoreNext = true;
    } else {
      this.isMoreNext = true;
    }
    this.swiper.nativeElement?.swiper.slidePrev();
  }

  updateProgressBar() {
    // const progressBar: any = document.getElementById('progress-bar');
    //const progressPercentage = (this.currentSlideIndex / this.totalSlides) * 100;
    // progressBar.style.width = `${progressPercentage}%`;
    //rogressBar.style.width = 100 / this.totalSlides + '%';
  }
  getColumn() {
    if (this.screenWidth >= 768) {
      return 3;
    } else if (this.screenWidth >= 640) {
      return 2;
    } else {
      return 1;
    }
  }
  selectTab(tab: any, index: number) {
    this.selectTabs = tab;
    this.Tabs.forEach((tab, i) => {
      tab.isActive = i === index;
    });
    this.content = this.tabData[index];
  }

  setMetaTags() {
    const title =
      this.language === 'en' ? 'SWA | ' + this.pageName.en : 'الهيئة السعودية للمياه | ' + this.pageName.ar;
    const description =
      this.language === 'en'
        ? 'Explore the advanced laboratories at the Water Technology Innovation and Research Institute, where cutting- edge technologies in water treatment and desalination are developed.'
        : 'استكشف مختبرات معهد ابتكار تقنيات المياه والأبحاث، حيث يتم تطوير أحدث التقنيات في معالجة المياه وتحلية المياه.';
    const defaultImage =
      this.urlService.urlWithoutLang +
      'assets/images/default_patents_image.png';
    // Set the page title
    this.titleService.setTitle(title);

    // Set basic meta tags
    this.metaService2.updateTag({
      name: 'keywords',
      content:
        this.language === 'language'
          ? 'Saudi Water Authority, SWA, Vision 2030, water technology, desalination, water research, laboratories'
          : 'الهيئة السعودية للمياه, SWA, الرؤية 2030, تقنيات المياه, تحلية المياه, أبحاث المياه, المختبرات',
    });

    this.metaService2.updateTag({ name: 'description', content: description });

    // Set Oplanguage Graph meta tags
    this.metaService2.updateTag({
      property: 'og:type',
      contlanguaget: 'website',
    });
    this.metaService2.updateTag({
      property: 'og:url',
      contlanguaget: this.urlService.fullUrl,
    });
    this.metaService2.updateTag({ property: 'og:title', contlanguaget: title });
    this.metaService2.updateTag({
      property: 'og:description',
      contlanguaget: description,
    });
    // this.metaService2.updateTag({
    //   property: 'og:image',
    //   contlanguaget: defaultImage,
    // });

    // Set Twitter card meta tags
    // this.metaService2.updateTag({
    //   name: 'twitter:card',
    //   contlanguaget: 'summary_large_image',
    // });
    // this.metaService2.updateTag({
    //   name: 'twitter:url',
    //   contlanguaget: this.urlService.fullUrl,
    // });
    this.metaService2.updateTag({ name: 'twitter:title', contlanguaget: title });
    this.metaService2.updateTag({
      name: 'twitter:description',
      contlanguaget: description,
    });
    // this.metaService2.updateTag({
    //   name: 'twitter:image',
    //   contlanguaget: defaultImage,
    // });
  }
  trackByFn(index: number, tab: any): any {
    return tab.id || index;
  }
}
