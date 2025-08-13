import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, ViewChild, Inject, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaCardInfoComponent } from "../../../../_shared/dga-components/dga-card-info/dga-card-info.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { ContentComponent } from "../../../../_shared/dga-components/components-list/content/content.component";

@Component({
  selector: 'app-dga-watiira',
  templateUrl: './dga-watiira.component.html',
  styleUrls: ['./dga-watiira.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent, DgaCardInfoComponent]
})
export class DgaWatiiraComponent {
  @ViewChild('swiperRef') swiper!: any;

  currentLang: string = 'ar';
  isBrowser: boolean;
  en = $localize`:@@en:en`;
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
      link: { path: '/wtiira' },
    },

  ];
  pageName: ILocalizedItem = { en: 'WTIIRA institute ', ar: 'نبذة عن معهد وتيرا' };

  Establishment = [
    {
      en: 'In 1987, a research and development center was established on the same site as the power and desalination plants in Jubail. This landmark move was in recognition of the complex nature of the desalination industry and its rapid growth in capacity. The R&D Center has unique infrastructure and facilities and is considered a center of excellence promoting the technological development of the desalination industry globally.',

      ar: 'في عام 1987، تم إنشاء مركز البحث والتطوير في نفس موقع محطات الطاقة والتحلية في الجبيل. كانت هذه الخطوة البارزة اعترافًا بالطبيعة المعقدة لصناعة التحلية ونموها المتسارع في السعة. يتمتع مركز البحث والتطوير ببنية تحتية ومرافق فريدة، ويُعتبر مركزًا للتميز يعزز التطور التكنولوجي لصناعة التحلية على مستوى العالم.'
    },
    {
      en: 'The Water Technologies Innovation and Research Institute (WTIIRA), the research arm of the Saudi Water Authority, has played a pivotal role in serving the authority through its diverse research activities, significantly contributing to the sustainability of the desalination and water industry. The institute has carried out numerous applied research projects to enhance the cost-effectiveness of environmentally friendly desalination technologies. Additionally, the institute has collaborated with desalination plants under the Saline Water Conversion Corporation (SWCC) to improve material consumption and address operational issues, resulting in significant financial savings.',

      ar: 'لقد لعب معهد الابتكار وتطوير أبحاث تقنيات المياه (WTIIRA)، الجناح البحثي للهيئة السعودية للمياه، دورًا محوريًا في خدمة الهيئة من خلال أنشطته البحثية المتنوعة، مما ساهم بشكل كبير في تعزيز استدامة صناعة التحلية والمياه. وقد نفذ المعهد العديد من مشاريع الأبحاث التطبيقية لزيادة فعالية التكلفة لتقنيات التحلية الصديقة للبيئة. كما تعاون المعهد مع محطات تحلية المياه التابعة للمؤسسة العامة لتحلية المياه المالحة (SWCC) لتحسين استهلاك المواد ومعالجة المشكلات التشغيلية، مما أسفر عن تحقيق وفورات مالية كبيرة.'
    },
    {
      en: "The institute's activities contribute to the development of desalination technologies. Its research efforts also include solving problems faced by desalination plants, as well as evaluating and testing materials and equipment. The scope of the diverse research activities also covers analytical services that ensure the safety of the produced water in terms of chemical, microbial, and physical properties, in compliance with drinking water quality standards.",

      ar: "تساهم أنشطة المعهد في تطوير تقنيات التحلية. تشمل الجهود البحثية أيضًا حل المشكلات التي تواجهها محطات التحلية بالإضافة إلى تقييم واختبار المواد والمعدات. يشمل نطاق الأنشطة البحثية المتنوعة أيضًا الخدمات التحليلية التي تضمن سلامة المياه المنتجة من حيث الصفات الكيميائية والميكروبية والفيزيائية بما يتوافق مع معايير جودة مياه الشرب."
    },
    {
      en: 'The institute has published more than 250 research papers presented in scientific journals and at local and international conferences, and has secured 46 registered and granted patents. It has also won several national and international awards. Additionally, the institute has participated in collaborative research and development programs in the field of seawater desalination with a wide range of organizations, companies, and industries at the national, regional, and international levels.',

      ar: 'نشر المعهد أكثر من 250 ورقة بحثية تم تقديمها في مجلات علمية ومؤتمرات محلية ودولية، وحصل على 46 براءة اختراع مسجلة وممنوحة، وفاز بعدد من الجوائز الوطنية والدولية. بالإضافة إلى ذلك، شارك المعهد في برامج بحث وتطوير تعاونية في مجال تحلية مياه البحر مع مجموعة متنوعة من المنظمات والشركات والصناعات الوطنية والإقليمية والدولية.'
    }
  ]

  OurMessage = [
    {
      en: "Leading innovation in water technologies and green technologies in a way that ensures sustainability, high efficiency, cost-effectiveness, and continuity in the Kingdom and around the world.",
      ar: 'قيادة الابحاث في تقنيات المياه والتقنيات الخضراء بطريقة تضمن الاستدامة، والكفاءة العالية، وانخفاض التكلفة، والاستمرارية في المملكة وحول العالم.'
    }
    , {
      en: 'Driving advanced research, technological development, and innovative activities at a global level with the aim of providing cutting-edge solutions for water and green technologies to achieve water security goals and long-term sustainability.',
      ar: 'دفع الأبحاث المتقدمة والتطوير التكنولوجي والأنشطة الابتكارية على مستوى عالمي بهدف تقديم حلول متقدمة للمياه والتقنيات الخضراء لتحقيق أهداف الأمن المائي والاستدامة طويلة الأجل.'
    }
  ]

  cards: any[] = [
    {
      img: '../../assets/images/dga-icons/file-search.svg',
      title: { en: 'Capture carbon dioxide', ar: 'التقاط ثاني أكسيد الكربون' },
      content: {
        en: 'Applying economic research and studies to carbon dioxide capture technology to produce 200 tons per day of high purity liquid carbon dioxide.',
        ar: 'تطبيق البحوث والدراسات الاقتصادية لتقنية التقاط ثاني أكسيد الكربون لإنتاج 200 طن يوميًا بنقاوة عالية لثاني أكسيد الكربون السائل.'
      }
    },
    {
      img: '../../assets/images/dga-icons/paint-bucket.svg',
      title: { en: 'Innovative membrane coating', ar: 'طلاء الأغشية المبتكر' },
      content: {
        en: 'Use of innovative coating materials to reduce the potential for contamination and increase the selectivity of membranes with different pore sizes, from ultrafiltration to reverse osmosis desalination.',
        ar: 'استخدام مواد طلاء مبتكرة لتقليل احتمال التلوث وزيادة انتقائية الأغشية ذات أحجام المسام المختلفة، بدءًا من الترشيح الفائق إلى التحلية باستخدام التناضح العكسي.'
      }
    },
    {
      img: '../../assets/images/dga-icons/filter.svg',
      title: { en: 'Cultivation of microalgae with SWRO solution', ar: 'زراعة الطحالب الدقيقة بمحلول SWRO' },
      content: {
        en: 'Demonstration of the cultivation of salt-tolerant microalgae (Dunaliella Salina) using brine generated by desalination reverse osmosis (SWRO) and exploring the extraction of potential valuable products such as beta-carotene and lipids from microalgal biomass.',
        ar: 'عرض تجريبي لزراعة الطحالب الدقيقة المتحملة للملوحة (Dunaliella Salina) باستخدام المحلول الملحي الناتج عن التحلية بالتناضح العكسي (SWRO) واستكشاف استخراج المنتجات القيمة المحتملة مثل البيتا كاروتين والدهون من الكتلة الحيوية للطحالب الدقيقة.'
      }
    },
    {
      img: '../../assets/images/dga-icons/nano-technology.svg',
      title: { en: 'Forward osmosis', ar: 'التناضح الأمامي' },
      content: {
        en: 'Proof of principle and introduction of innovation to connect osmosis to solar energy in pilot plants to reduce operational and capital costs by up to 50%.',
        ar: 'إثبات المبدأ وإدخال الابتكار لربط التناضح بالطاقة الشمسية في المحطات التجريبية لتقليل التكاليف التشغيلية والرأسمالية بنسبة تصل إلى 50%.',
      }
    },

    {
      img: '../../assets/images/dga-icons/labs.svg',
      title: { en: 'Bromine and magnesium mineral gas in experimental stations', ar: 'غاز البروم والمغنيسيوم المعدني في المحطات التجريبية' },
      content: {
        en: 'Apply innovative research and technology to recover magnesium metal and bromine gas with high purity.',
        ar: 'تطبيق البحث والتكنولوجيا الابتكارية لاستعادة معدن المغنيسيوم وغاز البروم بدرجات نقاء عالية.'
      }
    },



  ];

  Strategic_Objectives: any[] = [
    {
      img: '../../assets/images/dga-icons/file-search.svg',
      title: { en: 'Building an open ecosystem for research and innovation to achieve sustainable water resource management.​', ar: 'بناء نظام بيئي مفتوح للبحث والابتكار؛ لتحقيق إدارة مستدامة للمياه' },
    },

    {
      img: '../../assets/images/dga-icons/agreement-01.svg',
      title: { en: 'Enhancing research and industrial collaboration and engaging stakeholders.​', ar: 'تعزيز التعاون البحثي والصناعي، وإشراك أصحاب المصلحة' },
    },

    {
      img: '../../assets/images/dga-icons/nano-technology.svg',
      title: { en: 'Developing innovative water technologies and solutions to achieve competitive technical, economic, and environmental goals.​', ar: 'تطوير تقنيات وحلول ابتكارية للمياه؛ للوصول لمستهدفات تنافسية فنية واقتصادية وبيئية' },
    },

  ];


  numbers = [
    {
      ar: 'مشاريع تطبيقية​',
      en: 'Applied Projects​',
      value: 228,
      img: '../../assets/images/dga-icons/file-search.svg'

    },
    {
      ar: 'براءة اختراع',
      en: 'Patents',
      value: 74,
      img: '../../assets/images/dga-icons/certificate-01.svg'

    },

    {
      ar: 'ورقة علمية​',
      en: 'Published Scientific Papers',
      value: 339,
      img: '../../assets/images/dga-icons/labs.svg'
    },
    {
      ar: ' مشروع مقيم​',
      en: 'Evaluated Projects​',
      value: "122+",
      img: '../../assets/images/dga-icons/check-list.svg'
    },

    {
      ar: 'اتفاقية تعاون​',
      en: 'Cooperation Agreements​',
      value: "28+",
      img: '../../assets/images/dga-icons/agreement-01.svg'
    },
    {
      ar: 'مشاريع استشارية',
      en: 'Consulting projects',
      value: 419,
      img: '../../assets/images/dga-icons/chart-line-data-02.svg'
    },
    {
      ar: 'عروض المؤتمرات',
      en: 'Conference Presentations​',
      value: 325,
      img: '../../assets/images/dga-icons/co-present.svg'
    },

  ]


  values = [
    {
      en: 'Passion',
      ar: 'الشغف',
      icon: '../../assets/images/dga-icons/hand-prayer.svg'

    },
    {
      en: 'Accountability',
      ar: 'المسؤولية',
      icon: '../../assets/images/dga-icons/list-setting.svg'
    },

    {
      en: 'Collaboration',
      ar: 'التعاون',
      icon: '../../assets/images/dga-icons/user-group.svg'

    },

    {
      en: 'Entrepreneurial',
      ar: 'روح المبادرة',
      icon: '../../assets/images/dga-icons/user-shield-01.svg'

    },

  ];
  clickCount: number = 0;

  title: ILocalizedItem = {
    en: 'About WTIIRA',
    ar: ' عن معهد ابتكار تقنيات المياه والأبحاث',
  };
  description: ILocalizedItem = {
    en: 'About Water Water Technologies Innovation Institute and Research Advancements (WTIIRA)​',
    ar: 'حول معهد تقنيات المياه والأبحاث',
  };
  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Vision, 2030',
    ar: 'الهيئة السعودية للمياه, SWA, الرؤية, 2030',
  };
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);



  }

  ngAfterViewInit(): void {
    this.swiper?.nativeElement?.initialize();
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.title,
      this.description,
      this.keywords,
      this.language
    );

    this.totalSlides = this.cards.length;

    this.updateProgressBar();
  }

  scrollLeft() {
    // if (this.currentSlideIndex > 0) {
    //     this.currentSlideIndex--;
    //     this.swiper.nativeElement?.swiper.slideNext();
    //     this.updateProgressBar();
    // }
    this.clickCount++;
    if (this.clickCount >= this.cards.length - this.getColumn()) {
      this.isMoreNext = false;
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
    const screenWidth = window.innerWidth;
    if (screenWidth >= 768) {
      return 3;
    } else if (screenWidth >= 640) {
      return 2;
    } else {
      return 1;
    }
  }
}
