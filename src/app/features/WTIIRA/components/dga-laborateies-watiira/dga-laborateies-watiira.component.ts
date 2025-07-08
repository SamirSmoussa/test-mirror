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
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
    },
    {
      title: {
        en: 'Water Technology Innovation and Research', ar: 'ابتكار تقنيات المياه والأبحاث'
      },
      link: { path: '/wtiira' }

    },

  ];
  pageName: ILocalizedItem = {
    en: 'Water Technologies Innovation Institute and Research Advancements (WTIIRA) Laboratories ',
    ar: 'مختبرات  ابتكار تقنيات المياه والأبحاث',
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

  values = [
    {
      en: 'Accuracy',
      ar: 'الدقة',
      icon: '../../assets/images/dga-icons/list-setting.svg'
    },
    {
      en: 'Trust',
      ar: 'الثقة',
      icon: '../../assets/images/dga-icons/hand-prayer.svg'

    },
    {
      en: 'Honesty',
      ar: 'الصدق',
      icon: '../../assets/images/dga-icons/user-shield-01.svg'

    },
    {
      en: 'Commitment',
      ar: 'الالتزام',
      icon: '../../assets/images/dga-icons/security-validation.svg'

    },
    {
      en: 'Responsibility',
      ar: 'المسؤولية',
      icon: '../../assets/images/dga-icons/user-group.svg'

    },
  ];

  analytical_services = [
    {
      en: 'Water',
      ar: 'المياه',
      icon: '../../assets/images/dga-icons/water-pump (1).svg'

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
      en: 'Chemicals',
      ar: 'المواد الكيميائية',
      icon: '../../assets/images/dga-icons/test-tube-02.svg'

    },
    {
      en: 'Polymers',
      ar: 'البوليمرات',
      icon: '../../assets/images/dga-icons/test-tube-01.svg'

    },
    {
      en: 'Disinfectant Products',
      ar: 'منتجات المطهرات',
      icon: '../../assets/images/dga-icons/test-tube-03.svg'

    },
  ];

  certificates: any[] = [

    {
      image: '../../assets/images/dga-image/certificates-v2.webp',
      title: 'Saudi Accreditation Center SAAC',
      titleAr: 'مركز الاعتماد السعودي SAAC',
    },
    {
      image: '../../assets/images/wtiira/certificates-v1.png',
      title: 'International Accreditation Service IAS',
      titleAr: 'خدمة الاعتماد الدولي IAS',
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
      يحتوي مختبر الكيمياء على مجموعة كاملة من أدوات البحث المستخدمة في العلوم الأساسية التي تهدف إلى فهم الظواهر الكيميائية والبيولوجية في نظام المياه. كما يغطي مختبر الكيمياء البحوث التطبيقية التي تركز على تطوير وتحسين المعالجات الهندسية. يوفر مختبر الأبحاث جميع أنواع التحليلات، الكمية والنوعية، لمراقبة جودة مياه المنتج من جميع محطات تحلية المياه وخطوط الأنابيب التابعة لمؤسسة المياه الجوفية، ومراقبة التلوث البيئي، ودعم الأقسام الأخرى في WTIRA من خلال إجراء تحليلات بحثية، وتوفير تحليل تجاري للعملاء الآخرين.
      </p>
      `,
      descEn: `
      <p>
      The Chemistry Laboratory is equipped with a full range of research tools used in fundamental sciences aimed at understanding the chemical and biological phenomena in water systems. The laboratory also covers applied research focused on developing and improving engineering treatments. The research lab provides all types of analyses, both quantitative and qualitative, to monitor the quality of water produced from all desalination plants and pipelines belonging to the Groundwater Authority, monitor environmental pollution, and support other departments within WT IRA by conducting research analyses and providing commercial analysis for other clients.
      </p>
      `,

      Areas: [
        {
          en: 'Ion Chromatography',
          ar: 'كروماتوغرافيا الأيونات',
        },
        {
          en: 'Gas Chromatography-Mass Spectrometry with Purge and Trap',
          ar: 'مطياف الكتلة الغازية مع جهاز الطرد والاسترجاع',
        },
        {
          en: 'Inductively Coupled Plasma Optical Emission Spectrometry (ICP-OES)',
          ar: 'مطياف الانبعاث الذري بالبلازما المقترن (ICP-OES)',
        },
        {
          en: 'Inductively Coupled Plasma Mass Spectrometry (ICP-MS)',
          ar: 'مطياف الكتلة البلازماي المقترن (ICP-MS)',
        },
        {
          en: 'Excellence in Titration',
          ar: 'التفوق في المعايرة',
        },
        {
          en: 'ICP-OES/High TDS Concentration',
          ar: 'ICP-OES/ تركيز عالي للمواد الصلبة الذائبة (TDS)',
        },
        {
          en: 'Nuclear Magnetic Resonance (NMR)',
          ar: 'الرنين المغناطيسي النووي (NMR)',
        },
        {
          en: 'Gel Permeation Chromatography (GPC)',
          ar: 'كروماتوغرافيا البلمرة (GPC)',
        },
        {
          en: 'Multi-Parameter Analyzer',
          ar: 'جهاز متعدد المعايير',
        },
        {
          en: 'Capillary Electrophoresis',
          ar: 'الرحلان الكهربي الشعري',
        },
        {
          en: 'Extraction System',
          ar: 'نظام الاستخلاص',
        },
        {
          en: 'pH and Conductivity Meter',
          ar: 'مقياس الحموضة والتوصيل',
        },
        {
          en: 'Turbidity Meter',
          ar: 'مقياس التعكر',
        },
        {
          en: 'UV Spectrophotometer',
          ar: 'مطياف الأشعة فوق البنفسجية',
        },
      ],

      img: '../../assets/images/dga-image/Chemistry.webp',
    },
    {
      descAr: `
      <p>
      يقوم مختبر الأحياء البحرية بدراسة التأثير المتبادل بين محطات التحلية والبيئات المحيطة بها، كما يقوم بدراسة التلوث البيولوجي وتحديد أسبابه وسبل السيطرة عليه ودراسة جودة المياه للتأكد من سلامتها من الميكروبات، ومتابعة الظواهر الطبيعية المفاجئة مثل المد الأحمر وانتشار قناديل البحر وإجراء تحليل السمية الميكروبية والمياه. يركز مختبر البيئة والأحياء البحرية على دراسة التأثير المتبادل بين محطات التحلية والبيئات المحيطة بها. تحليل التلوث البيولوجي بهدف تحديد الأسباب وتنفيذ إجراءات السيطرة عليه. دراسة جودة المياه للتأكد من سلامتها من التهديدات الميكروبية. مراقبة الظواهر الطبيعية المفاجئة مثل المد الأحمر وانتشار قناديل البحر. علاوة على ذلك، إجراء تحليل شامل للسمية الميكروبية والمياه.
      </p>
      `,
      descEn: `
      <p>
      The Marine Biology Laboratory studies the interaction between desalination plants and their surrounding environments, as well as biological pollution, its causes, and control measures. It also examines water quality to ensure its safety from microbial threats and monitors sudden natural phenomena such as red tide and jellyfish outbreaks. Additionally, the laboratory conducts microbial toxicity and water analysis.
<br><br>
The Environmental and Marine Biology Laboratory focuses on studying the reciprocal impact between desalination plants and their surrounding environments. It analyzes biological pollution to determine its causes and implement control measures. The lab examines water quality to ensure it is free from microbial threats and monitors sudden natural phenomena like red tides and jellyfish blooms. Furthermore, it performs comprehensive microbial toxicity and water analysis.
      </p>
      `,

      Areas: [
        {
          en: 'LC-OCD-OND System',
          ar: 'نظام LC-OCD-OND',
        },
        {
          en: 'Autoclave (Sterilizer)',
          ar: 'جهاز التعقيم (الأوتوكلاف)',
        },
        {
          en: 'Heated Incubator',
          ar: 'الحاضنة المسخنة',
        },
        {
          en: 'Photobioreactor',
          ar: 'مفاعل حيوي ضوئي',
        },
        {
          en: 'Particle Analyzer',
          ar: 'محلل الجسيمات',
        },
        {
          en: 'Microscope',
          ar: 'المجهر',
        },
        {
          en: 'Total Organic Carbon (TOC) Analyzer',
          ar: 'جهاز قياس الكربون العضوي الكلي (TOC)',
        },
      ],

      img: '../../assets/images/dga-image/Environmental.webp',
    },
    {
      descAr: `
      <p>
      يقوم مختبر المواد والتآكل بدراسة سلوك التآكل للمواد المختلفة وتحديد آليته وحساب معدله. كما يقوم هذا المختبر بتقييم أداء طرق الحماية من التآكل بما في ذلك المواد المضافة والمثبطات والطلاءات على آلية التآكل للمواد المختلفة. يتم تحديد الخصائص المعدنية من خلال الفحوصات الدقيقة وقياس التركيب والصلابة.
      </p>
      `,
      descEn: `
      <p>
The Materials and Corrosion Laboratory studies the corrosion behavior of various materials, determining its mechanisms and calculating corrosion rates. This lab also evaluates the effectiveness of corrosion protection methods, including additives, inhibitors, and coatings, on the corrosion mechanisms of different materials. The metallic properties are identified through detailed testing, compositional analysis, and hardness measurements.
</p>
      `,

      Areas: [
        {
          en: 'Scanning Electron Microscope with Energy Dispersive X-ray Analysis (SEM-EDX)',
          ar: 'المجهر الإلكتروني الماسح مع التحليل الطاقي بالأشعة السينية (SEM-EDX)',
        },
        {
          en: 'Optical Emission Spectrometer - Fixed Metal',
          ar: 'مطياف الانبعاث الضوئي - المعدن الثابت',
        },
        {
          en: 'X-ray Fluorescence Spectrometer (XRF)',
          ar: 'مطياف الأشعة السينية الفلورية (XRF)',
        },
        {
          en: 'X-ray Diffraction (XRD)',
          ar: 'حيود الأشعة السينية (XRD)',
        },
        {
          en: 'Total Carbon and Sulfur Analyzer',
          ar: 'مقياس الكربون والكبريت الكلي',
        },
        {
          en: 'Surface Grinding Machine',
          ar: 'آلة طحن السطح',
        },
        {
          en: 'Electrochemical/ Galvanostat Autolab',
          ar: 'جهاز الجهد الإحصائي/الجلفانوستات أوتولاب',
        },
        {
          en: 'Ion Spraying Device',
          ar: 'جهاز الرش الأيوني',
        },
        {
          en: 'Hardness Tester',
          ar: 'جهاز اختبار الصلابة',
        },
        {
          en: 'Differential Scanning Calorimeter (DSC)',
          ar: 'محلل حراري (DSC)',
        },
        {
          en: 'Metallurgical Microscope',
          ar: 'المجهر المعدني',
        },
        {
          en: 'EcoMet 250',
          ar: 'جهاز EcoMet 250',
        },
      ],

      img: '../../assets/images/dga-image/Materials.webp',
    },
    {
      descAr: `
          المختبر المتنقل تم تصميمه وتصنيعه بهدف تحسين جودة المياه المنتجة وتحقيق الاستدامة البيئية، ويعتبر وسيلة مبتكرة لإجراء التحاليل الكيميائية والبيولوجية للمياه المنتجة ومياه البحر في كافة مصانع شركة مياه الشرب والصرف الصحي، كما يقدم خدماته للعملاء الخارجيين بالإضافة إلى المشاركة في الفعاليات الوطنية المختلفة.
          يعتبر المختبر المتنقل جزءاً من إستراتيجية الشركة لتحقيق أهدافها في تحسين جودة المياه المنتجة والحفاظ على البيئة، ويحتوي على وحدة متنقلة مجهزة بأحدث التقنيات والأجهزة العلمية لتحليل جودة المياه بدقة وموثوقية عالية.<br><br>
          المختبر المتنقل قادر على إجراء التحاليل الكيميائية والبيولوجية المختلفة للمياه في الموقع بشكل سريع ودقيق، ويقوم فريق المختبر بإجراء الاختبارات المختلفة باستخدام تقنيات متقدمة، مما يساهم في تقييم جودة المياه وضمان توفر المياه النظيفة بشكل مستدام. يعزز المختبر المتنقل القدرة على تلبية احتياجات العملاء بشكل أكثر فعالية، ويساعد على تحسين جودة المياه من خلال تلبية المواصفات والمعايير المعمول بها. ويعتبر المختبر المتنقل إضافة هامة ومبتكرة في مجال تحلية المياه، حيث يمكنه العمل في مواقع مختلفة وتقديم الخدمات التحليلية اللازمة بشكل مرن وفعال.
        `,
      descEn: `
          The Mobile Laboratory has been designed and manufactured with the aim of improving the quality of produced water and achieving environmental sustainability. It is an innovative tool for conducting chemical and biological analyses of produced and seawater at all drinking water and sanitation company facilities. Additionally, it provides services to external clients and participates in various national events.<br><br>
          The mobile laboratory is part of the company's strategy to achieve its goals of enhancing water quality and environmental preservation. It is equipped with the latest technologies and scientific instruments for precise and reliable water quality analysis.<br><br>
          The mobile laboratory can perform a range of chemical and biological analyses on-site quickly and accurately. The laboratory team conducts various tests using advanced techniques, contributing to the evaluation of water quality and ensuring the sustainable availability of clean water. The mobile laboratory enhances the ability to meet customer needs more effectively and helps improve water quality by meeting existing specifications and standards. It represents a significant and innovative addition to the field of water desalination, offering flexible and effective analytical services at different locations.
        `,

      Areas1: [
        {
          en: 'Reducing equipment Transmission costs',
          ar: 'تقليل تكاليف نقل المعدات',
        },
        {
          en: 'Accelerating delivery times',
          ar: 'تسريع عملية التسليم',
        },
        {
          en: 'Reaching remote areas',
          ar: 'الوصول إلى المناطق النائية',
        },
        {
          en: 'Collecting more data',
          ar: 'جمع المزيد من البيانات',
        },
        {
          en: 'Ensuring quality control and making on-site decisions',
          ar: 'ضمان التحكم في جودة العمل واتخاذ القرارات المناسبة في الموقع',
        },
        {
          en: 'Performing advanced tests with high precision and reliability',
          ar: 'إجراء اختبارات متقدمة بدقة وموثوقية عالية',
        },
        {
          en: 'Expanding the customer base and exploring new opportunities',
          ar: 'توسيع قاعدة العملاء واستكشاف آفاق جديدة',
        },
        {
          en: 'Enhancing efficiency and speed in project execution',
          ar: 'تعزيز الكفاءة والسرعة في تنفيذ المشروع',
        },
        {
          en: 'Analyzing samples that are difficult to transport to the main laboratory',
          ar: 'تحليل العينات التي يصعب نقلها إلى المختبر الرئيسي',
        },
        {
          en: 'Immediate response to environmental or natural hazards at various locations',
          ar: 'الاستجابة الفورية للحوادث أو المخاطر البيئية أو الطبيعية في مواقع مختلفة',
        },
      ],
      Areas2: [
        {
          en: 'TOC Analyzer',
          ar: 'جهاز TOC',
        },
        {
          en: 'Ion Chromatography',
          ar: 'كروماتوغرافيا الأيونات',
        },
        {
          en: 'Automatic Titrator',
          ar: 'جهاز المعايرة التلقائية',
        },
        {
          en: 'IJV-VIS Spectrophotometer',
          ar: 'مطياف IJV-VIS',
        },
        {
          en: 'pH Meter',
          ar: 'جهاز قياس الأس الهيدروجيني',
        },
        {
          en: 'Conductivity Meter',
          ar: 'جهاز قياس الموصلية',
        },
        {
          en: 'Turbidity Meter',
          ar: 'جهاز قياس العكارة',
        },
        {
          en: 'Bacteria Counter',
          ar: 'عداد البكتيريا',
        },
        {
          en: 'Microscope',
          ar: 'ميكروسكوب',
        },
        {
          en: 'Multi-Parameter Meter',
          ar: 'جهاز قياس متعدد المعلمات',
        },
        {
          en: 'Particle Size Counter',
          ar: 'عداد حجم الجسيمات',
        },
        {
          en: 'Cytobuoy',
          ar: 'جهاز Cytobuoy',
        },
      ],

      img: '../../assets/images/related-sectors/5.png',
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
      this.language === 'en'
        ? 'Laboratories of the Water Technology Innovation and Research Institute'
        : 'مختبرات  ابتكار تقنيات المياه والأبحاث | مختبرات';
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
