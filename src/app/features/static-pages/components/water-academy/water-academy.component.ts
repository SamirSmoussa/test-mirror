import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, Inject, PLATFORM_ID, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { ICard } from '../../../../_shared/components/cards-slider/ICard.interface';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-water-academy',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent, DgaButtonComponent],
  templateUrl: './water-academy.component.html',
  styleUrl: './water-academy.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]

})
export class WaterAcademyComponent {
  @ViewChild('swiperRef') swiper!: any;

  language: string = $localize`:@@en:en`;
  isBrowser: boolean;
  en = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Affiliated Entities', ar: 'الجهات التابعة' },
    },
  ];


  pageName: ILocalizedItem = { en: 'Water Academy', ar: 'أكاديمية المياه' };

  description: ILocalizedItem = {
    ar: 'في أكاديميــة الميــاه -الذراع التدريبي للهيئة السعودية للمياه-، نحــن نلتزم بصناعة مســتقبل صناعــة الميــاه مــن خلال التــميز في التدريــب والابتــكار. وتتمثل مهمتنــا في بناء القدرات وتطوير الكفاءات في قطــاع الميــاه عبر تزويــد الأفــراد بالمعرفــة، وتمكين الشركات بقوة عاملة مهنية متخصصة وفعالة، تدعم الابتكار وتواكب أحدث التقنيــات والمعايير الدولية. ســواء كنــت مهندساً، فنياً، أو قائــداً بأي جهة محليــة أو دولية، فإننــا نوفر فرصــاً تدريبية شــاملة تمكّــن الأفراد مــن إحــداث تــأثير إيجــابي في المجتمــع، والبيئــة والاقتصــاد. انضم إلينا  في رحلتنــا نحو مســتقبل مســتدام يُلهم الأجيـال القادمة.',
    en: 'At the Water Academy — the training arm of the Saudi Water Authority — we are committed to shaping the future of the water industry through excellence in training and innovation. Our mission is to build capabilities and develop competencies across the water sector by equipping individuals with knowledge and empowering organizations with a specialized, professional workforce that drives innovation and aligns with the latest technologies and international standards. Whether you are an engineer, technician, or leader from a local or international entity, we offer comprehensive training opportunities that enable individuals to make a positive impact on society, the environment, and the economy.'
  };
  keywords: ILocalizedItem = {
    en: 'Water Academy, Saudi Water Authority, training, capacity building, innovation, water sector, sustainable development, international standards, professional workforce, knowledge empowerment, technical training, future of water',
    ar: 'أكاديمية المياه، الهيئة السعودية للمياه، تدريب، بناء القدرات، ابتكار، قطاع المياه، تنمية مستدامة، معايير دولية، قوة عاملة مهنية، تمكين معرفي، تدريب تقني، مستقبل المياه',
  };

  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;
  run_slide = false;


  firstSwiper = [
    {
      id: 1,
      title: { en: 'Our Vision', ar: 'رؤيتنا' },
      desc: { en: 'To become the world’s leading source for professionals in the water industry.', ar: 'أن نصبــــــــح المصـــــــدر العالمــــــــي الرئيـــســـــــــي لمحترفــــــــي صناعــــــة الميـــــــاه. ' },
      img: '../../../../../assets/images/water-academy/vision.jpg'
    },
    {
      id: 2,
      title: { en: 'Our Mission', ar: 'رسالتنا' },
      desc: { en: 'To bring water security to the world by developing and empowering professional water specialists to design, implement, and operate innovative water supply solutions characterized by sustainability and operational efficiency.', ar: 'أن نجلــــــــــب الأمـــــــــــن المـــــــائي إلى العــــــــالم عــــــــبر تطويـــــــــــر أخصــــــــــائي المـيــــــــــــاه المحترفـــــــــين وتـمـكـيـنـهـــــــــــــــم مــن تصميـــــــــــــم وتـنفـيـــــــــذ وتشغيـــــــل حلـــول نوعيـــــة لإمـدادات الميـــــاه تمتــــــاز بالاستدامــــــــة والكفـــاءة التـــشــغيــليــة.' },
      img: '../../../../../assets/images/water-academy/mission.jpg'
    },
    {
      id: 3,
      title: { en: 'Our Direction', ar: 'توجهنا ' },
      desc: { en: 'At the Water Academy, we believe it is our mission to lead the way toward achieving global water security by developing and qualifying professional water specialists, and empowering them to design, implement, and operate innovative water supply solutions that are both sustainable and cost-efficient. Through this, we aim to contribute to the Kingdom’s economic and environmental growth and support the realization of Saudi Vision 2030 goals. ', ar: 'في أكاديميــة الميــاه، نؤمن بأن مهمتنــا هي قيادة الطريــق نحــو تحقيــق الأمــن المائي على مستوى العــالم، وذلك من خلال تطويــر وتأهيل أخصائيّ الميــاه المـحترفين، وتمكينهـم مـن تصميـم وتنفيـذ وتشـغيل حلـول نوعيـة لإمـدادات الميـاه تتسم بالاسـتدامة والكفاءة من حيث التكلفة. نهدف من خلال ذلك إلى الإسهام في النمـو الاقتصـادي والبـيئي للمملكـة، ودعم تحقيـق مستهدفات رؤية السعودية 2030.' },
      img: '../../../../../assets/images/water-academy/direction.jpg'
    }
  ]

  Objectives = [
    {
      id: 1,
      title: {
        en: 'Preparing exceptional national',
        ar: 'تأهيـل كـوادر وطنية'
      },
      desc: {
        en: 'talent capable of leading the future of the water sector.',
        ar: 'مـتميزة قادرة على تولي زمام الريـادة في قطاع المياه.'
      },
      icon: "../../../../../assets/images/dga-icons/support.svg"
    },
    {
      id: 2,
      title: {
        en: 'Providing',
        ar: 'تقديـم حلـول'
      },
      desc: {
        en: 'innovative and novel solutions for water supply that promote sustainability and reliability.',
        ar: 'مبتكرة وجديدة لإمـدادات المياه تدعم الاستدامة والموثوقية.'
      },
      icon: "../../../../../assets/images/dga-icons/innovation.svg"
    },
    {
      id: 3,
      title: {
        en: 'Promoting water security concepts',
        ar: 'تعزيـز مفاهيـم الأمـن المائي'
      },
      desc: {
        en: 'at the local, regional, and international levels.',
        ar: 'علـى المسـتويات المحلـية والإقليمية والدولية.'
      },
      icon: "../../../../../assets/images/dga-icons/water-energy.svg"
    },
    {
      id: 4,
      title: {
        en: 'Leading knowledge content',
        ar: 'قيـادة المحتـوى المعـرفي'
      },
      desc: {
        en: 'across the entire water supply chain, including reverse osmosis and emerging technologies.',
        ar: 'بمختلف مراحل سلاسل الإمداد وبمجـال التناضـح العـكسي والتقنيـات الحديثة.'
      },
      icon: "../../../../../assets/images/dga-icons/clipboard.svg"
    },
    {
      id: 5,
      title: {
        en: 'Elevating the Academy\'s standards',
        ar: 'رفـع معـايير الأكاديميـة'
      },
      desc: {
        en: 'through prestigious international partnerships and accreditations.',
        ar: 'مـن خلال الشراكات والاعتمـادات الدولية المرموقة.'
      },
      icon: "../../../../../assets/images/dga-icons/document-validation.svg"
    },
    {
      id: 6,
      title: {
        en: 'Empowering',
        ar: 'دعم وتمكين القيادات'
      },
      desc: {
        en: 'water sector leaders locally and globally.',
        ar: 'في قطاع المياه محليًا ودوليًا.'
      },
      icon: "../../../../../assets/images/dga-icons/agreement-01.svg"
    },
    {
      id: 7,
      title: {
        en: 'Building strategic partnerships',
        ar: 'تأســيس شراكات استراتيجيــة'
      },
      desc: {
        en: 'with specialized institutions to foster collaboration and exchange of training expertise.',
        ar: 'مع الجهات المتخصصة لتعزيز التعاون وتبادل الــخبرات التدريبية.'
      },
      icon: "../../../../../assets/images/dga-icons/partnership.svg"
    },
    {
      id: 8,
      title: {
        en: 'Creating a professional and motivating environment',
        ar: 'تهيئـة بيئـة محفـزة'
      },
      desc: {
        en: 'that enhances the trainee experience.',
        ar: 'ومهنية ترتقي بتجربة المتدرب.'
      },
      icon: "../../../../../assets/images/dga-icons/user-group (1).svg"
    },
    {
      id: 9,
      title: {
        en: 'Launching the "Ajyal Academy" program',
        ar: 'إطلاق برنامـج "أكاديمية أجيـال"'
      },
      desc: {
        en: 'to raise water awareness among children and nurture a generation engaged in the sector\'s future.',
        ar: 'لتوعية الأطفال بقضايا المياه وإعداد جيل واعٍ ومشارك في مستقبل القطاع.'
      },
      icon: "../../../../../assets/images/dga-icons/future.svg"
    },
    {
      id: 10,
      title: {
        en: 'Establishing',
        ar: 'إنشـاء متحف'
      },
      desc: {
        en: 'the Water Academy Museum.',
        ar: 'أكاديمية المياه.'
      },
      icon: "../../../../../assets/images/dga-icons/museum.svg"
    },
    {
      id: 11,
      title: {
        en: 'Launching the Green Program',
        ar: 'إطلاق البرنامـج الأخضر'
      },
      desc: {
        en: 'to support environmental sustainability.',
        ar: 'للاسـتدامة البيئـة.'
      },
      icon: "../../../../../assets/images/dga-icons/green.svg"
    }
  ];

  values = [
    {
      en: 'Professionalism and commitment',
      ar: 'الاحترافيـــــة والالتــــــــــزام',
      icon: '../../assets/images/dga-icons/agreement-01.svg',
    },
    {
      en: 'Innovation, development, and sustainability',
      ar: 'الابتكــــــــــــــار والتطويـــــــر والاسـتدامة',
      icon: '../../assets/images/dga-icons/give-blood.svg',
    },
    {
      en: 'A safe and healthy environment ',
      ar: 'بــيـــــــــئــــــة سليـــــــمة وآمنـــــــــــة',
      icon: '../../assets/images/dga-icons/user-group (1).svg'
    },
    {
      en: 'Integrity ',
      ar: 'النزاهــــــــة',
      icon: '../../assets/images/dga-icons/certificate-01.svg',
    },
    {
      en: 'Transparency ',
      ar: 'الشفـــافيــــة ',
      icon: '../../assets/images/dga-icons/document-validation.svg',
    },
  ];

  facilities = [
    {
      id: 1,
      icon: "../../../../../assets/images/dga-icons/building-02.svg",
      value: 32,
      type: {
        en: 'Training Classrooms',
        ar: 'قاعة تدريبية'
      }
    },
    {
      id: 2,
      icon: "../../../../../assets/images/dga-icons/trining.svg",
      value: 60,
      type: {
        en: 'Trainers',
        ar: 'مدرب'
      }
    },
    {
      id: 3,
      icon: "../../../../../assets/images/dga-icons/Workshops.svg",
      value: 20,
      type: {
        en: 'Training Workshops',
        ar: 'ورشة تدريبية'
      }
    },
    {
      id: 4,
      icon: "../../../../../assets/images/dga-icons/Simulation.svg",
      value: 7,
      type: {
        en: 'Simulation Units',
        ar: 'مماثل تدريبي'
      }
    },
    {
      id: 5,
      icon: "../../../../../assets/images/dga-icons/lab2.svg",
      value: 1,
      type: {
        en: 'Testing Lab',
        ar: 'معمل للاختبارات'
      }
    },
    {
      id: 6,
      icon: "../../../../../assets/images/dga-icons/Facility.svg",
      value: 1,
      type: {
        en: 'Laboratory Facility',
        ar: 'معمل مختبرات'
      }
    },
    {
      id: 7,
      icon: "../../../../../assets/images/dga-icons/Firefighting.svg",
      value: 1,
      type: {
        en: 'Safety and Firefighting Training Field',
        ar: 'ميدان لتدريب السلامة والإطفاء'
      }
    },
    {
      id: 8,
      icon: "../../../../../assets/images/dga-icons/Restaurant.svg",
      value: 1,
      type: {
        en: 'Restaurant and Auditorium',
        ar: 'مطعم و مسرح'
      }
    },

    {
      id: 9,
      icon: "../../../../../assets/images/dga-icons/Trainers.png",
      value: 1,
      type: {
        en: 'Hospitality Services',
        ar: 'خدمات الضيافة'
      }
    }
  ];

  trainingAreas = [
    {
      ar: 'المــيــــــــاه',
      en: 'Water'
    },
    {
      ar: 'البيئـــــــة',
      en: 'Environment'
    },
    {
      ar: 'القيـادة',
      en: 'Leadership'
    },
    {
      ar: 'الـذكاء الاصطناعـي',
      en: 'Artificial Intelligence'
    },
    {
      ar: 'الطاقــة المتجـــــــددة',
      en: 'Renewable Energy'
    }
  ];

  Responsibility = [
    {
      ar: 'أكاديمية أجيال',
      en: 'Ajyal Academy'
    },
    {
      ar: 'شباب - الهيئة السعودية للمياه - القيادي',
      en: 'SWA Youth Leadership Program'
    },
    {
      ar: 'صيف الأكاديمية',
      en: 'Academy Summer Program'
    },
    {
      ar: 'مهندسي الأكاديمية',
      en: 'Academy Engineers Program'
    },
    {
      ar: 'سفراء الأكاديمية',
      en: 'Academy Ambassadors Program'
    }
  ];


  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService, private elRef: ElementRef,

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

  ngAfterViewInit(): void {
    // Initialize Swiper instances
    this.initializeSwipers();

    // Select the section to observe
    const section = document.querySelector('#swiper-section');

    // Create an IntersectionObserver to detect when the section is in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Section is in view, start Swiper autoplay
            this.startSwiperAutoplay();
          } else {
            // Section is out of view, stop Swiper autoplay
            this.stopSwiperAutoplay();
          }
        });
      },
      {
        threshold: 0.5 // Start autoplay when 50% of the section is visible
      }
    );

    // Observe the Swiper section
    if (section) {
      observer.observe(section);
    }
  }

  // Function to initialize Swiper instances
  initializeSwipers(): void {
    this.swiper?.nativeElement?.initialize();
  }

  // Function to start Swiper autoplay
  startSwiperAutoplay(): void {
    if (this.swiper?.nativeElement?.passedParams?.autoplay) {
      this.swiper.nativeElement.passedParams.autoplay.enabled = true;
      this.swiper.nativeElement.swiper.autoplay.start(); // Start autoplay
    }
  }

  // Function to stop Swiper autoplay
  stopSwiperAutoplay(): void {
    if (this.swiper?.nativeElement?.passedParams?.autoplay) {
      this.swiper.nativeElement.passedParams.autoplay.enabled = false;
      this.swiper.nativeElement.swiper.autoplay.stop(); // Stop autoplay
    }
  }
  OnDestroy(): void {
    // Stop Swiper autoplay
    this.stopSwiperAutoplay();

    // Disconnect the IntersectionObserver
    const section = document.querySelector('#swiper-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.startSwiperAutoplay();
          } else {
            this.stopSwiperAutoplay();
          }
        });
      },
      {
        threshold: 0.5 // Start autoplay when 50% of the section is visible
      }
    );
    if (section) {
      observer.disconnect();
    }
  }


  openLink(link: string) {
    if (this.isBrowser) {
      window.open(link, '_blank');
    }
  }

}
