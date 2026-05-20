import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, Inject, PLATFORM_ID, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { register } from 'swiper/element/bundle';
import { WaterAcademyPartnerComponent } from './components/water-academy-partner/water-academy-partner.component';

register();

@Component({
  selector: 'app-water-academy',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent, DgaButtonComponent, WaterAcademyPartnerComponent],
  templateUrl: './water-academy.component.html',
  styleUrl: './water-academy.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]

})
export class WaterAcademyComponent {
  @ViewChild('swiperRef') swiper!: any;
  @ViewChild('swiperRef2') swiper2!: any;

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
    ar: 'الذراع التدريبي للهيئة السعودية للمياه – مهمتنا بناء القدرات وتطوير الكفاءات في قطاع المياه عبر تزويد الأفراد بالمعرفة، وتمكين الشركات بقوى عاملة متخصصة وفعّالة تدعم الابتكار وتواكب أحدث التقنيات والمعايير الدولية.',
    en: 'The training arm of the Saudi Water Authority - Our mission is to build capacity and develop competencies in the water sector by providing individuals with knowledge and empowering companies with a professional, specialized, and efficient workforce that supports innovation and keeps pace with the latest technologies and international standards.',
  };
  description2: ILocalizedItem = {
    ar: 'ننطلق من رؤية طموحة لإعداد جيل من المتخصصين المؤهلين لقيادة التحول وتطوير مستقبل صناعة المياه، متمكنين بأحدث المعارف التقنية والمهارات التطبيقية، وقادرين على استشراف المستقبل وتوظيف الحلول المبتكرة التي تلبي التحديات المتزايدة للموارد المائية.',
    en: 'It stems from an ambitious vision: to prepare a generation of qualified specialists to lead the transformation and develop the future of the water industry, equipped with the latest technical knowledge and applied skills, and capable of anticipating the future and implementing innovative solutions that meet the growing challenges of water resources.',
  };
  description3: ILocalizedItem = {
    ar: 'وتشمل برامج الأكاديمية مجالات تدريبية واسعة تغطي: المياه، البيئة، القيادة، الذكاء الاصطناعي، والطاقة المتجددة، إلى جانب نطاق تخصصي في سلسلة قيمة المياه يشمل: الإنتاج والنقل، الجمع والمعالجة، التخزين والتوزيع، وإعادة الاستخدام.',
    en: "The Academy's programs cover a wide range of training areas, including water, environment, leadership, artificial intelligence, and renewable energy, as well as a specialized scope in the water value chain, including production and transportation, collection and treatment, storage and distribution, and reuse.",
  };
  description4: ILocalizedItem = {
    ar: 'برامجنا مصممة وفق أعلى المعايير الدولية وتستهدف الفنيين والمهندسين والقياديين، وتوفر مسارات تطوير متخصصة تلبي الطموح',
    en: 'Providing training programs designed according to the highest international standards, targeting technicians, engineers, and leaders, and offering specialized development paths that meet ambition.',
  };

  waterGuardianPointLabel: ILocalizedItem = {
    ar: 'النقطة الأولى — مبادرة حافظ المياه',
    en: 'Point 1 — Water Guardian Initiative',
  };
  waterGuardianTitle: ILocalizedItem = {
    ar: 'مبادرة حافظ المياه',
    en: 'Water Guardian Initiative',
  };
  waterGuardianSubtitle: ILocalizedItem = {
    ar: 'تأهيل الكفاءات الوطنية وتمكينها من تنفيذ مهام رقابية عبر نموذج العمل الحر',
    en: 'Qualifying National Talent and Enabling Them to Perform Inspection Tasks Through a Freelance Model',
  };
  waterGuardianParagraph1: ILocalizedItem = {
    ar: 'تهدف مبادرة حافظ المياه إلى تأهيل الكفاءات الوطنية وتمكينها من العمل الحر في مجال الرقابة على خدمات وأنشطة المياه، بما يدعم كفاءة الرقابة الميدانية، ويفتح فرصاً مهنية مرنة في قطاع المياه.',
    en: 'The Water Guardian Initiative aims to qualify national talent and enable them to work under a freelance model in inspecting water services and activities. This contributes to enhancing the efficiency of field inspection and creating flexible professional opportunities in the water sector.',
  };
  waterGuardianParagraph2: ILocalizedItem = {
    ar: 'وتنطلق المبادرة من أكاديمية المياه بوصفها المنصة التأهيلية المعتمدة؛ إذ يُعدّ إتمام البرامج التدريبية المتخصصة التي تقدمها الأكاديمية الخطوة الأولى للانضمام إلى المبادرة، والحصول على الاعتماد اللازم لممارسة المهام الرقابية.',
    en: 'The initiative is anchored in the Water Academy as the accredited qualification platform. Completing the Academy’s specialized training programs is the first and essential step toward joining the initiative and obtaining the required accreditation to perform inspection tasks.',
  };

  trainingProgramsPointLabel: ILocalizedItem = {
    ar: 'النقطة الثانية — برامج التدريب',
    en: 'Point 2 — Training Programs',
  };
  trainingProgramsTitle: ILocalizedItem = {
    ar: 'برامج التدريب',
    en: 'Training Programs',
  };
  trainingProgramsParagraph1: ILocalizedItem = {
    ar: 'تقدم أكاديمية المياه برامج تدريبية وتأهيلية متخصصة تغطي مجالات الرقابة والجودة، والتشغيل والصيانة، وإدارة الأصول، والتنظيم والحوكمة، وسلاسل إمداد المياه. وتهدف هذه البرامج إلى تأهيل المتدربين للعمل باحترافية وكفاءة عالية في قطاع المياه.',
    en: 'The Water Academy offers specialized training and qualification programs covering inspection and quality, operations and maintenance, asset management, regulation and governance, and water supply chains. These programs aim to qualify trainees to work professionally and efficiently in the water sector.',
  };
  trainingProgramsParagraph2: ILocalizedItem = {
    ar: 'للاطلاع على البرامج المتاحة والتسجيل، تواصل مع أكاديمية المياه.',
    en: 'To explore available programs and register, please contact the Water Academy.',
  };

  keywords: ILocalizedItem = {
    en: 'Water Academy, Saudi Water Authority, training, capacity building, innovation, water sector, sustainable development, international standards, professional workforce, knowledge empowerment, technical training, future of water',
    ar: 'أكاديمية المياه، الهيئة السعودية للمياه، تدريب، بناء القدرات، ابتكار، قطاع المياه، تنمية مستدامة، معايير دولية، قوة عاملة مهنية، تمكين معرفي، تدريب تقني، مستقبل المياه',
  };
  private observer?: IntersectionObserver;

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
      desc: { en: 'To become the world’s leading source for professionals in the water industry.', ar: ' المصـــــــدر العالمــــــــي الرئيـــســـــــــي لمحترفــــــــي صناعــــــة الميـــــــاه.' },
      img: '../../../../../assets/images/water-academy/vision.jpg'
    },
    {
      id: 2,
      title: { en: 'Our Mission', ar: 'رسالتنا' },
      desc: { en: 'To bring water security to the world by developing and empowering professional water specialists to design, implement, and operate innovative water supply solutions characterized by sustainability and operational efficiency.', ar: 'جلــــــــــب الأمـــــــــــن المـــــــائي إلى العــــــــالم عــــــــبر تطويـــــــــــر أخصــــــــــائي المـيــــــــــــاه المحترفـــــــــين وتـمـكـيـنـهـــــــــــــــم مــن تصميـــــــــــــم وتـنفـيـــــــــذ وتشغيـــــــل حلـــول نوعيـــــة لإمـدادات الميـــــاه تمتــــــاز بالاستدامــــــــة والكفاءة التشغيلية.' },
      img: '../../../../../assets/images/water-academy/mission.jpg'
    },
    // {
    //   id: 3,
    //   title: { en: 'Our Direction', ar: 'توجهنا ' },
    //   desc: { en: 'At the Water Academy, we believe it is our mission to lead the way toward achieving global water security by developing and qualifying professional water specialists, and empowering them to design, implement, and operate innovative water supply solutions that are both sustainable and cost-efficient. Through this, we aim to contribute to the Kingdom’s economic and environmental growth and support the realization of Saudi Vision 2030 goals. ', ar: 'في أكاديميــة الميــاه، نؤمن بأن مهمتنــا هي قيادة الطريــق نحــو تحقيــق الأمــن المائي على مستوى العــالم، وذلك من خلال تطويــر وتأهيل أخصائيّ الميــاه المـحترفين، وتمكينهـم مـن تصميـم وتنفيـذ وتشـغيل حلـول نوعيـة لإمـدادات الميـاه تتسم بالاسـتدامة والكفاءة من حيث التكلفة. نهدف من خلال ذلك إلى الإسهام في النمـو الاقتصـادي والبـيئي للمملكـة، ودعم تحقيـق مستهدفات رؤية السعودية 2030.' },
    //   img: '../../../../../assets/images/water-academy/direction.jpg'
    // }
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
        en: 'Training Halls',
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
      value: 80,
      type: {
        en: 'Testing Stations at the Testing Center',
        ar: 'وحدة اختبار في مركز الاختبارات'
      }
    },
    {
      id: 6,
      icon: "../../../../../assets/images/dga-icons/building-02.svg",
      value: 700,
      type: {
        en: 'Seat Auditorium Capacity',
        ar: 'سعة مقاعد المسرح'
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
      value: 7,
      type: {
        en: 'Food and Beverage Services',
        ar: 'خدمات مأكولات ومشروبات'
      }
    },

    {
      id: 9,
      icon: "../../../../../assets/images/dga-icons/Trainers.png",
      value: 160,
      type: {
        en: 'Residential Rooms for Trainees',
        ar: 'غرفة سكنية للمتدربين'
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


  InstitutionalAccreditation = [
    {
      ar: 'شهادة المواصفة الدولية ISO 21001 لمؤسسات التدريب',
      en: 'ISO 21001 Certification for Educational and Training Organizations'
    },
    {
      ar: 'اعتماد من هيئة الاعتماد الدولي للتعليم والتدريب المستمر IACET ',
      en: 'Accreditation from the International Association for Continuing Education and Training (IACET) '
    },
    {
      ar: 'اعتماد من هيئة تقويم التعليم والتدريب – مركز مسار',
      en: 'Accreditation from the Education & Training Evaluation Commission – Masar Center '
    }
  ]
  InstitutionalAccreditationPartner = [
    "../../../../../assets/images/water-academy/ISO545.webp",
    "../../../../../assets/images/water-academy/IACET.png",
    "../../../../../assets/images/water-academy/msar.jpg",
  ]



  ProgrammaticAccreditation = [
    {
      ar: 'مدينة الملك عبد الله للطاقة الذرية والمتجددة K.A. CARE ',
      en: 'King Abdullah City for Atomic and Renewable Energy (K.A. CARE) '
    },
    {
      ar: 'اعتماد دولي من City &Guilds للتدريب على أنظمة التناضح العكسي',
      en: 'International Accreditation from City & Guilds for Training on Reverse Osmosis Systems '
    },
    {
      ar: 'اعتماد دولي من ABB للتدريب على أنظمة التحكم التوزيعي  ',
      en: 'International Accreditation from ABB for Training on Distributed Control Systems (DCS) '
    },
    {
      ar: 'اعتماد من المعهد القانوني لإدارة البيئة والمياه CIWEM ',
      en: 'Accreditation from the Chartered Institution of Water and Environmental Management (CIWEM), the leading royal professional body dedicated to the sustainable management of the environment worldwide '
    },
    {
      ar: 'اعتماد من المركز السعودي لكفاءة الطاقة – كفاءة ',
      en: 'Accreditation from the Saudi Energy Efficiency Center (SEEC)'
    },

  ]
  ProgrammaticAccreditationParts = [
    "../../../../../assets/images/water-academy/CARE.png",
    "../../../../../assets/images/water-academy/City&Guilds.png",
    "../../../../../assets/images/water-academy/abb.webp",
    "../../../../../assets/images/water-academy/CIWEM.webp",
    "../../../../../assets/images/water-academy/kafah.svg",
  ]
  Approvals = [
    "../../../../../assets/images/water-academy/approve-1.svg",
    "../../../../../assets/images/water-academy/approve-2.svg",
    "../../../../../assets/images/water-academy/approve-3.svg",
    "../../../../../assets/images/water-academy/approve-4.svg",
    "../../../../../assets/images/water-academy/approve-5.svg",
    "../../../../../assets/images/water-academy/approve-6.svg",
    "../../../../../assets/images/water-academy/approve-7.svg",
    "../../../../../assets/images/water-academy/approve-8.svg",

  ]
  Licensing = [
    {
      ar: 'الأمانة العامة لمجلس التعاون الخليجي ',
      en: 'The General Secretariat of the Gulf Cooperation Council (GCC) '
    },
    {
      ar: 'المؤسسة العامة للتدريب التقني والمهني TVTC',
      en: 'Technical and Vocational Training Corporation (TVTC) '
    },
    {
      ar: 'المركز الوطني للرقابة على الالتزام البيئي',
      en: 'اNational Center for Environmental Compliance (NCEC) '
    },
    {
      ar: 'اعتماد مقدم خدمات للاختبارات الهندسية والفنية والتشغيلية من PROMETRIC ',
      en: 'Service Provider Accreditation for Engineering, Technical, and Operational Testing by PROMETRIC '
    },
    {
      ar: 'اعتماد مقدم خدمات الاختبارات للقوى العاملة لدى مقاولي سوق العمل من شركة تكامل للخدمات التجارية التابعة لوزارة الموارد البشرية والاجتماعية ',
      en: 'Service Provider Accreditation for Workforce Testing for Labor Market Contractors by Takamol Holding, a Subsidiary of the Ministry of Human Resources and Social Development '
    },
    {
      ar: 'اعتماد مقدم خدمات الاختبارات من الشركة العربية للامتحانات الإلكترونية PROEXAM ',
      en: 'Accredited Testing Service Provider by the Arab Company for Electronic Exams (PROEXAM) '
    },
    {
      ar: 'اعتماد مقدم الخدمات التدريبية والاختبارات للقوى العاملة لدى مقاولي الشركة السعودية للكهرباء – SEC  ',
      en: 'Accredited Training and Testing Service Provider for Workforce Contractors of the Saudi Electricity Company (SEC) '
    },
    {
      ar: 'رخصة المركز الوطني للتعليم الالكتروني  ',
      en: 'License from the National eLearning Center (NeLC) '
    }
  ]


  Roles = [
    {
      ar: 'بناء القدرات وتطوير الكفاءات في قطــاع الميــاه.',
      en: '- Building capabilities and develop competencies across the water sector.'
    },
    {
      ar: 'تمكين الشركات بقوى عاملة مهنية متخصصة وفعالة.',
      en: '-Empowering companies with a specialized, professional workforce.'
    },
    {
      ar: 'دعم الابتكار وتواكب أحدث التقنيــات والمعايير الدولية. ',
      en: '-Supporting innovation and aligns with the latest technologies and international standards.'
    }
  ]


  communicationChannels: ILocalizedItem = {
    en: 'Communication channels',
    ar: 'قنـوات التواصـل',
  };
  contactMsg: ILocalizedItem = {
    en: 'You can contact the Water Academy through the following channels:',
    ar: 'يمكنك التواصل مع أكاديمية المياه عبر الوسائل التالية:',
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private elRef: ElementRef,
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
    if (!this.isBrowser) return;

    // Use setTimeout to ensure DOM is fully rendered
    setTimeout(() => {
      this.initializeSwipers();
      this.setupIntersectionObserver();
    }, 100);
  }

  ngOnDestroy(): void {
    this.stopSwiperAutoplay();
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  // Function to initialize Swiper instances
  initializeSwipers(): void {
    this.initializeSingleSwiper(this.swiper, 'swiper');
    this.initializeSingleSwiper(this.swiper2, 'swiper2');
  }

  // Helper function to initialize individual swiper
  initializeSingleSwiper(swiperRef: any, swiperName: string): void {
    try {
      if (swiperRef?.nativeElement) {
        // Check if swiper is already initialized
        if (!swiperRef.nativeElement.swiper) {
          // Initialize if not already initialized
          if (typeof swiperRef.nativeElement.initialize === 'function') {
            swiperRef.nativeElement.initialize();
          }
        }
      }
    } catch (error) {
      console.warn(`${swiperName} initialization error:`, error);
      // Fallback: try to initialize after a short delay
      setTimeout(() => {
        try {
          if (swiperRef?.nativeElement?.initialize) {
            swiperRef.nativeElement.initialize();
          }
        } catch (retryError) {
          console.warn(`${swiperName} retry initialization failed:`, retryError);
        }
      }, 500);
    }
  }

  // Setup intersection observer
  setupIntersectionObserver(): void {
    const section = document.querySelector('#swiper-section');

    if (!section) return;

    this.observer = new IntersectionObserver(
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

    this.observer.observe(section);
  }

  // Function to start Swiper autoplay
  startSwiperAutoplay(): void {
    this.startSingleSwiperAutoplay(this.swiper, 'swiper');
    this.startSingleSwiperAutoplay(this.swiper2, 'swiper2');
  }

  // Helper function to start individual swiper autoplay
  startSingleSwiperAutoplay(swiperRef: any, swiperName: string): void {
    try {
      if (swiperRef?.nativeElement?.swiper) {
        const swiperInstance = swiperRef.nativeElement.swiper;

        // Enable autoplay if it exists
        if (swiperInstance.autoplay) {
          swiperInstance.autoplay.start();
        }

        // Alternative method if the above doesn't work
        if (swiperInstance.params?.autoplay) {
          swiperInstance.params.autoplay.enabled = true;
          if (swiperInstance.autoplay?.start) {
            swiperInstance.autoplay.start();
          }
        }
      }
    } catch (error) {
      console.warn(`Error starting ${swiperName} autoplay:`, error);
    }
  }

  // Function to stop Swiper autoplay
  stopSwiperAutoplay(): void {
    this.stopSingleSwiperAutoplay(this.swiper, 'swiper');
    this.stopSingleSwiperAutoplay(this.swiper2, 'swiper2');
  }

  // Helper function to stop individual swiper autoplay
  stopSingleSwiperAutoplay(swiperRef: any, swiperName: string): void {
    try {
      if (swiperRef?.nativeElement?.swiper) {
        const swiperInstance = swiperRef.nativeElement.swiper;

        // Stop autoplay if it exists
        if (swiperInstance.autoplay) {
          swiperInstance.autoplay.stop();
        }

        // Alternative method if the above doesn't work
        if (swiperInstance.params?.autoplay) {
          swiperInstance.params.autoplay.enabled = false;
          if (swiperInstance.autoplay?.stop) {
            swiperInstance.autoplay.stop();
          }
        }
      }
    } catch (error) {
      console.warn(`Error stopping ${swiperName} autoplay:`, error);
    }
  }

  openLink(link: string) {
    if (this.isBrowser) {
      window.open(link, '_blank');
    }
  }

  cards = [
    {
      img: 'assets/images/water-academy/logos-2/1.png',
      title_1_En: 'Service Provider License/Accreditation',
      title_1_Ar: 'ترخيص/اعتماد مقدم الخدمات',
      line1: 'الأمانة العامة لمجلس التعاون الخليجي',

      title_2_En: 'Institutional Accreditation',
      title_2_Ar: 'اعتماد مؤسسي',
      line2: 'شهادة المواصفة الدولية 21001 ISO لمؤسسات التدريب',

      title_3_En: 'Program Accreditation',
      title_3_Ar: 'اعتماد برامجي',
      line3: 'مدينة الملك عبد الله للطاقة الذرية والمتجددة K.A. CARE',
    },

    {
      img: 'assets/images/water-academy/logos-2/technical.png',
      title_1_En: 'Service Provider License/Accreditation',
      title_1_Ar: 'ترخيص/اعتماد مقدم الخدمات',
      line1: 'المؤسسة العامة للتدريب التقني والمهني TVTC',

      title_2_En: 'Institutional Accreditation',
      title_2_Ar: 'اعتماد مؤسسي',
      line2: 'اعتماد من هيئة الاعتماد الدولي للتعليم والتدريب المستمر IACET',

      title_3_En: 'Program Accreditation',
      title_3_Ar: 'اعتماد برامجي',
      line3: 'اعتماد دولي من City &Guilds للتدريب على أنظمة التناضح العكسي',
    },
    
    {
      img: 'assets/images/water-academy/logos-2/complince.png',
      title_1_En: 'Service Provider License/Accreditation',
      title_1_Ar: 'ترخيص/اعتماد مقدم الخدمات',
      line1: 'المركز الوطني للرقابة على الالتزام البيئي',

      title_2_En: 'Institutional Accreditation',
      title_2_Ar: 'اعتماد مؤسسي',
      line2: "اعتماد من هيئة تقويم التعليم والتدريب - مركز مسار",

      title_3_En: 'Program Accreditation',
      title_3_Ar: 'اعتماد برامجي',
      line3: 'اعتماد دولي من ABB للتدريب على أنظمة التحكم التوزيعي',
    },

    {
      img: 'assets/images/water-academy/logos-2/prometric.png',
      title_1_En: 'Service Provider License/Accreditation',
      title_1_Ar: 'ترخيص/اعتماد مقدم الخدمات',
      line1: 'اعتماد مقدم خدمات للاختبارات الهندسية والفنية والتشغيلية من PROMETRIC',

      title_2_En: 'Institutional Accreditation',
      title_2_Ar: 'اعتماد مؤسسي',
      line2: '',

      title_3_En: 'Program Accreditation',
      title_3_Ar: 'اعتماد برامجي',
      line3: 'اعتماد من المعهد القانوني لإدارة البيئة والمياه CIWEM',
    },

    {
      img: 'assets/images/water-academy/logos-2/takamol.png',
      title_1_En: 'Service Provider License/Accreditation',
      title_1_Ar: 'ترخيص/اعتماد مقدم الخدمات',
      line1: 'اعتماد مقدم خدمات الاختبارات للقوى العاملة لدى مقاولي سوق العمل من شركة تكامل للخدمات التجارية التابعة لوزارة الموارد البشرية والاجتماعية',

      title_2_En: 'Institutional Accreditation',
      title_2_Ar: 'اعتماد مؤسسي',
      line2: '',

      title_3_En: 'Program Accreditation',
      title_3_Ar: 'اعتماد برامجي',
      line3: 'اعتماد من المركز السعودي لكفاءة الطاقة - كفاءة',
    },

    {
      img: 'assets/images/water-academy/logos-2/proexam.png',
      title_1_En: 'Service Provider License/Accreditation',
      title_1_Ar: 'ترخيص/اعتماد مقدم الخدمات',
      line1: 'اعتماد مقدم خدمات الاختبارات من الشركة العربية للامتحانات الإلكترونية PROEXAM',

      title_2_En: 'Institutional Accreditation',
      title_2_Ar: 'اعتماد مؤسسي',
      line2: '',

      title_3_En: 'Program Accreditation',
      title_3_Ar: 'اعتماد برامجي',
      line3: '',
    },

    {
      img: 'assets/images/water-academy/logos-2/electricty.png',
      title_1_En: 'Service Provider License/Accreditation',
      title_1_Ar: 'ترخيص/اعتماد مقدم الخدمات',
      line1: 'اعتماد مقدم الخدمات التدريبية والاختبارات للقوى العاملة لدى مقاولي الشركة السعودية للكهرباء - SEC',

      title_2_En: 'Institutional Accreditation',
      title_2_Ar: 'اعتماد مؤسسي',
      line2: '',

      title_3_En: 'Program Accreditation',
      title_3_Ar: 'اعتماد برامجي',
      line3: '',
    },
    
    {
      img: 'assets/images/water-academy/logos-2/elearningcenter.png',
      title_1_En: 'Service Provider License/Accreditation',
      title_1_Ar: 'ترخيص/اعتماد مقدم الخدمات',
      line1: 'رخصة المركز الوطن للتعليم الالكتروني',

      title_2_En: 'Institutional Accreditation',
      title_2_Ar: 'اعتماد مؤسسي',
      line2: '',

      title_3_En: 'Program Accreditation',
      title_3_Ar: 'اعتماد برامجي',
      line3: '',
    },
    
  ];

  // مصفوفة حالة الفتح لكل كارد (false = مغلق)
  open: boolean[] = this.cards.map(() => false);

  toggle(index: number) {
    this.open[index] = !this.open[index];
  }
}
