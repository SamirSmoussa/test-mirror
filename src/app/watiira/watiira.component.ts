import { Component, CUSTOM_ELEMENTS_SCHEMA, Inject, PLATFORM_ID, ViewChild } from '@angular/core';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { ContentComponent } from "../components-list/content/content.component";
import { PageContainerComponent } from "../_shared/components/page-container/page-container.component";
import { register } from 'swiper/element/bundle';

// Register Swiper custom elements
register();


@Component({
  selector: 'app-watiira',
  templateUrl: './watiira.component.html',
  styleUrls: ['./watiira.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, ContentComponent, PageContainerComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class WatiiraComponent {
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
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
    },
    {
      title: {
        en: 'Water Technology Innovation and Research', ar: 'ابتكار تقنيات المياه والأبحاث'
      },
      link: { path: '/watiira' },
    },

  ];
  pageName: ILocalizedItem = { en: 'About Institute ', ar: 'نبذة عن المعهد والتأسيس' };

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
      ar: 'قيادة الابتكار في تقنيات المياه والتقنيات الخضراء بطريقة تضمن الاستدامة، والكفاءة العالية، وانخفاض التكلفة، والاستمرارية في المملكة وحول العالم.'
    }
    , {
      en: 'Driving advanced research, technological development, and innovative activities at a global level with the aim of providing cutting-edge solutions for water and green technologies to achieve water security goals and long-term sustainability.',
      ar: 'دفع الأبحاث المتقدمة والتطوير التكنولوجي والأنشطة الابتكارية على مستوى عالمي بهدف تقديم حلول متقدمة للمياه والتقنيات الخضراء لتحقيق أهداف الأمن المائي والاستدامة طويلة الأجل.'
    }
  ]

  cards: any[] = [
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Forward osmosis',
      titleAr: 'التناضح الأمامي',
      descriptionAr:
        'إثبات المبدأ وإدخال الابتكار لربط التناضح بالطاقة الشمسية في المحطات التجريبية لتقليل التكاليف التشغيلية والرأسمالية بنسبة تصل إلى 50%.',
      descriptionEn:
        'Proof of principle and introduction of innovation to connect osmosis to solar energy in pilot plants to reduce operational and capital costs by up to 50%.'
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Bromine and magnesium mineral gas in experimental stations',
      titleAr: 'غاز البروم والمغنيسيوم المعدني في المحطات التجريبية',
      descriptionAr: 'تطبيق البحث والتكنولوجيا الابتكارية لاستعادة معدن المغنيسيوم وغاز البروم بدرجات نقاء عالية.',
      descriptionEn: 'Apply innovative research and technology to recover magnesium metal and bromine gas with high purity.'
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Capture carbon dioxide',
      titleAr: 'التقاط ثاني أكسيد الكربون',
      descriptionAr: 'تطبيق البحوث والدراسات الاقتصادية لتقنية التقاط ثاني أكسيد الكربون لإنتاج 200 طن يوميًا بنقاوة عالية لثاني أكسيد الكربون السائل.',
      descriptionEn:
        'Applying economic research and studies to carbon dioxide capture technology to produce 200 tons per day of high purity liquid carbon dioxide.'
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Innovative membrane coating',
      titleAr: 'طلاء الأغشية المبتكر',
      descriptionAr: 'استخدام مواد طلاء مبتكرة لتقليل احتمال التلوث وزيادة انتقائية الأغشية ذات أحجام المسام المختلفة، بدءًا من الترشيح الفائق إلى التحلية باستخدام التناضح العكسي.',
      descriptionEn:
        'Use of innovative coating materials to reduce the potential for contamination and increase the selectivity of membranes with different pore sizes, from ultrafiltration to reverse osmosis desalination.'
    },
    {
      image: '../../assets/images/vision/2.jpg',
      title: 'Cultivation of microalgae using brine water from reverse osmosis desalination',
      titleAr: 'مزراعة الطحالب الدقيقة باستخدام مياه محلول ملحي من التحلية باستخدام التناضح العكسي',
      descriptionAr:
        'عرض تجريبي لزراعة الطحالب الدقيقة المتحملة للملوحة (Dunaliella Salina) باستخدام المحلول الملحي الناتج عن التحلية بالتناضح العكسي (SWRO) واستكشاف استخراج المنتجات القيمة المحتملة مثل البيتا كاروتين والدهون من الكتلة الحيوية للطحالب الدقيقة.',
      descriptionEn:
        'Demonstration of the cultivation of salt-tolerant microalgae (Dunaliella Salina) using brine generated by desalination reverse osmosis (SWRO) and exploring the extraction of potential valuable products such as beta-carotene and lipids from microalgal biomass.'
    },

  ];

  numbers = [
    {
      ar: 'مشاريع البحوث التطبيقية',
      en: ' Applied Research Projects',
      value: 220,
      img: '../../assets/svg/scientific.png'

    },
    {
      ar: 'براءات الاختراع الممنوحة والمودعة',
      en: 'IP Granted and Filed',
      value: 46,
      img: '../../assets/svg/certificate.svg'

    },
    {
      ar: 'عروض المؤتمرات',
      en: 'Presentations',
      value: 325,
      img: '../../assets/svg/video-call.svg'
    },
    {
      ar: 'أوراق علمية منشورة',
      en: 'Publiched scientific papers',
      value: 199,
      img: '../../assets/svg/research.svg'
    },
    {
      ar: 'مشاريع التقييم',
      en: 'Evaluation Projects',
      value: 122,
      img: '../../assets/svg/check-list.svg'
    },
    {
      ar: 'استكشاف الأخطاء وإصلاحها وتحليل المشاريع',
      en: 'troubleshooting and fixing projects',
      value: 419,
      img: '../../assets/svg/evaluation.svg'
    },
    {
      ar: 'اتفاقية البحوث المحلية والعالمية',
      en: 'domestic and global research agreement',
      value: 220,
      img: '../../assets/svg/deal.svg'
    },

  ]

  clickCount: number = 0;

  title: ILocalizedItem = {
    en: 'Water Technology Innovation and Research Institute | Wtiira',
    ar: 'Wtiira | ابتكار تقنيات المياه والأبحاث',
  };
  description: ILocalizedItem = {
    en: 'Water Technology Innovation and Research Institute | Wtiira',
    ar: 'Wtiira | ابتكار تقنيات المياه والأبحاث',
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
