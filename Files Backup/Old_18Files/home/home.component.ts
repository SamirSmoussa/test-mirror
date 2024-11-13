import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  HostListener,
  Inject,
  OnInit,
  PLATFORM_ID,
  QueryList,
  Renderer2,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Title } from '@angular/platform-browser';
import {
  CommonModule,
  NgOptimizedImage,
  isPlatformBrowser,
} from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
// import * as AOS from 'aos';
import { CountUp } from 'countup.js';
import Swiper from 'swiper';
import { SwiperOptions } from 'swiper/types';
import { SharedService } from '../../services/shared.service';
import { UrlService } from '../../services/url.service';
import { CountUpDirective } from '../directives/count-up-directive';
// import * as Aos from 'aos';
// import { SwiperModule } from 'swiper/angular';
import { register } from 'swiper/element/bundle';
import { LatestNewsSectionComponent } from '../news/latest-news-section/latest-news-section.component';

@Component({
  standalone: true,
  imports: [NgOptimizedImage, CommonModule, RouterLink, CountUpDirective, LatestNewsSectionComponent],
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HomeComponent implements OnInit {
  currentLang: string;
  hover: boolean = false;
  showFullText: boolean = false;
  delayHideFullText: boolean = false;
  isBrowser: boolean;
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isTabletScreen = false;
  is2kScreen = false;
  is4kScreen = false;

  isNumbersReached = false;
  activeSection = 0; // Default to first section
  isNumberSectionChanged = false;
  // authoritySection = 0; // there are 3 tabs

  isInitiatedPillsTab = false;

  sections = [
    {
      id: 1,
      name: this.en != 'en' ? 'الإنتاج' : 'Production',
      value: 'isProduction',
    },
    {
      id: 2,
      name: this.en != 'en' ? 'النقل' : 'Transmission',
      value: 'isTransmission',
    },
    { id: 3, name: this.en != 'en' ? 'الخزن' : 'Storage', value: 'isStorage' },
    {
      id: 4,
      name: this.en != 'en' ? 'التوزيع' : 'Distribution',
      value: 'isDistribution',
    },
    {
      id: 5,
      name: this.en != 'en' ? 'الصرف الصحي' : 'Sewerage',
      value: 'isSewerage',
    },
    // Add other sections as needed
  ];

  activeSectionNew: number = 1;
  delayedActiveSectionNew: number = 1;
  previousActiveSection: number = 0; // Track the previously active section

  sectionsNew = [
    {
      id: 1,
      name: this.en != 'en' ? 'الإنتاج' : 'Production',
      definition:
        this.en !== 'en'
          ? `<span class="font-bold text-[#3FBFFF]">ينقسم</span> الإنتاج إلى قسمين رئيسين، الأول الإنتاج من خلال تحلية مياه البحر باستخدام التقنيات الابتكارية والمساهمة في تحويل المياه عالية الملوحة إلى مياه عذبة قابلة للاستخدام، والقسم الثاني الإنتاج من خلال المصادر الطبيعية عن طريق تقنيات وحدات إنتاج تنقية مياه السدود والآبار.
`
          : `
        Production is divided into two main parts. The first part involves using innovative technologies to turn highly salty seawater into usable fresh water through desalination. Desalination also enhances the use of natural resources by purifying the water from dams and wells.
      `,
      details: [
        {
          title: this.en != 'en' ? 'التقنيات الحرارية' : 'Thermal Technologies',
          description:
            this.en != 'en'
              ? 'في هذه العملية يتم تسخين مياه البحر في سلسلة من الغرف ليتم تبخيرها وتكثيف الأبخرة حيث يتميز التبخير بطريقة التأثير متعدد المراحل بكفاءة عالية في إزالة الأملاح من مياه البحر. '
              : 'In this process, seawater is heated through several stages. At each stage, a specific amount of pure water is condensed. Flash evaporation: In this process, seawater is rapidly heated in a single vessel to produce pure water vapor. Pure water is evaporated as flash steam.',
        },
        {
          title:
            this.en != 'en'
              ? 'تقنية التناضح العكسي'
              : 'Reverse Osmosis Technology',
          description:
            this.en != 'en'
              ? 'عملية فصل الماء عن محلول ملحي مضغوط من خلال غشاء، حيث يتم ضغط مياه التغذية دون الحاجة إلى تسخين أو غليان أو تغيير في الحالة، وتصل كمية المياه المتخلص منها إلى (60%) من مياه التغذية اعتماداً على نسبة الأملاح.'
              : 'Reverse osmosis is a process that separates water from a pressurized brine solution using a membrane. The water feed is compressed without the need for heating, boiling, or change in state. The amount of discharged water can reach up to 60% of the water feed.',
        },
        {
          title:
            this.en != 'en'
              ? 'تنقية المياه الطبيعية'
              : 'Natural Water Purification',
          description:
            this.en != 'en'
              ? 'يتم الاعتماد على تقنيات التناضح العكسي في تنقية المياه الجوفية والسطحية، حيث أن نسبة الأملاح أقل من مياه البحر وبذلك تصل نسبة المياه المحلاة من مياه التغذية إلى (90%).'
              : 'Reverse osmosis technology is commonly used to purify ground and surface water due to the lower salt content compared to seawater. As a result, the rate of desalinated water from the water feed can reach up to 90%.',
        },
      ],
      importantNumbers: [
        {
          number: 40,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'مصانع الإنتاج' : 'Production Plants',
          description:
            this.en != 'en'
              ? ` منظومة إنتاج لتحلية مياه البحر
          (33) منظومة للقطاع العام 
         (8) منظومات للقطاع الخاص.
         `
              : `Production Structure of Desalination
          (33) Public Sector Plants
          (8) Private Sector Plants
          `,
        },
        {
          // number: "+11<span class='ps-2 text-[90%]'>M</span>",
          number: 11,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'مليون م3/يوم' : 'Million m3/day',
          description:
            this.en != 'en'
              ? ` قدرات إنتاج تحلية مياه البحر حيث يمثل قطاع تحلية المياه (7.5) مليون م3/يوم والقطاع الخاص يمثل (3.6) مليون م3/يوم.
          `
              : 'The total production capacity of desalination, where the public sector is responsible for (7.5M) m3/day and the private sector (3.6M) m3/day.',
        },
        {
          number: 139,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'وحدة تنقية' : 'Purification unit',
          description:
            this.en != 'en'
              ? `يزيد عدد وحدات تنقية المياه الجوفية والسطحية عن (139) وحدة تنقية تساهم في تعزيز إمدادات المياه لمختلف مناطق المملكة.
          `
              : 'The number of ground and surface water purification units exceeds (139), which contributes to enhancing water supplies for several regions of the Kingdom.',
        },
        {
          number: 4,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'مليون م3/يوم' : 'Million m3/day',
          description:
            this.en != 'en'
              ? `قدرات وحدات تنقية المياه الجوفية السطحية والتي تزيد عن (4) مليون م3/يوم.
          `
              : 'Total capacity of surface groundwater purification units exceeds (4M) m3/day.',
        },
        // {
        //   number: "2.4",
        //   unit: this.en != "en" ? "متر مكعب/يوم" : "kWh/m3 ",
        //   description: this.en != "en" ? `تعتبر أقل الأرقام لاستهلاك الكهرباء في إنتاج المياه بتقنية التناضح العكسي باستخدام الطاقة المتجددة.
        //   ` : "The lowest energy consumption for producing water using reverse osmosis technology powered by renewable energy."
        // }
      ],
    },
    {
      id: 2,
      name: this.en != 'en' ? 'النقل والخزن' : 'Transmission',
      definition:
        this.en !== 'en'
          ? `<span class="font-bold text-[#3FBFFF]">تتم عملية</span> نقل المياه المنتجة من خلال أنظمة نقل مياه رئيسية ذات سعات عالية بأنابيب تتجاوز أطوالها آلاف الكيلومترات موازية للقدرات الإنتاجية للإيصال لجميع مناطق المملكة ويتم تخزين هذه المياه عبر خزانات استراتيجية وتشغيلية ذات تقنيات متقدمة لإمداد آمن.
        `
          : `
        The process of transferring produced water is through water transmission systems with high capacities and pipe lengths exceeding thousands of kilometers, relative to the production capacity, to reach all regions of the Kingdom. The water is kept in specialized tanks equipped with advanced technology to ensure safe distribution.
        `,
      details: [
        {
          title:
            this.en != 'en' ? 'أنظمة نقل عملاقة' : 'Mega Transmission Systems',
          description:
            this.en != 'en'
              ? 'نقل المياه المحلاة لمسافات كبيرة وبكميات ضخمة وارتفاعات عالية تتجاوز 2000 متر عن سطح البحر.'
              : 'Efficiently transporting vast volumes of desalinated water across extensive distances and elevating it to high altitudes, surpassing 2000 meters above sea level, with unparalleled efficiency and reliability.',
        },
        {
          title:
            this.en != 'en'
              ? 'تعزيز الطاقة لنقل المياه'
              : 'Water Transmission Energy',
          description:
            this.en != 'en'
              ? 'بنية تحتية هائلة تعمل على إيصال مصادر الطاقة الكهربائية لمحطات الضخ في مناطق نائية على امتداد أنظمة نقل المياه.'
              : 'A robust infrastructure system designed to supply electrical power seamlessly to pumping stations situated in remote locales along the water transmission systems, to ensure uninterrupted operation and optimal performance.',
        },
        {
          title: this.en != 'en' ? 'الخزن الاستراتيجي' : 'Strategic Storage',
          description:
            this.en != 'en'
              ? 'منظومة خزن ضحمة تربط بين أنظمة نقل المياه المحلاة وشبكات التوزيع، تعزز من رفع عدد أيام الخزن الاستراتيجي للاستخدام الحضري لتحقيق مستهدفات 2030م.'
              : 'A comprehensive storage system seamlessly connecting with desalinated water transmission and distribution systems, substantially extending urban water reserves, achieving the objectives of 2030.',
        },
      ],
      importantNumbers: [
        {
          number: 19,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'مليون م3/يوم' : 'Millon m3/day',
          description:
            this.en != 'en'
              ? `قدرات أنظمة نقل المياه المحلاة كرقم قياسي جديد مسجل في موسوعة غينيس عام 2024م.
          `
              : `The total capacity of desalinated water transmission systems, setting a new Guinness World Record in 2024.
          `,
        },
        {
          number: 14,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'ألف كيلومتر' : 'A thousand Kilometer',
          description:
            this.en != 'en'
              ? `إجمالي أطوال خطوط أنابيب أنظمة نقل المياه المحلاة.
          `
              : `Total length of desalinated water transmission systems and pipelines.
          `,
        },
        {
          number: 25,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'مليون م3' : 'Million m3',
          description:
            this.en != 'en'
              ? `إجمالي قدرات الخزن الاستراتيجي المعزز للأمن المائي بالمملكة.
          `
              : `Total strategic storage capacity, enhancing water security in the Kingdom.
          `,
        },
        {
          number: 3.5,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'كيلو واط لكل ساعة' : 'Kilowatts per hour',
          description:
            this.en != 'en'
              ? `تعتبر أقل الأرقام لاستهلاك الكهرباء في نقل المياه لمسافات تتجاوز 450 كيلو متر.
          `
              : `The lowest energy consumption for water transmission over distances exceeding 450 km.
          `,
        },
      ],
    },
    {
      id: 3,
      name: this.en != 'en' ? 'التوزيع' : 'Distribution',
      definition:
        this.en !== 'en'
          ? ` <span class="font-bold text-[#3FBFFF]">يتم توزيع</span> المياه المستلمة في بوابات الاستلام من خلال شبكة المياه، وهذه الشبكة تعنى بإيصال المياه لمختلف مناطق المملكة ومحافظاتها والقرى التابعة لها لإمداد كافة المستفيدين وربطهم بالشبكة.
        `
          : `
        The water received at the receiving gates is distributed through the water system, which is responsible for delivering water to the Kingdom's various regions, governorates, and villages in order to supply all beneficiaries and connect them to the system.
        `,
      details: [
        {
          title:
            this.en != 'en'
              ? 'شبكات توزيع المياه'
              : 'Water Distribution Systems',
          description:
            this.en != 'en'
              ? 'إدارة وتشغيل وصيانة وتوسعة شبكات التوزيع التي تمتد داخل المدن والقرى والهجر لتسهيل حصول المستفيدين على مياه الشرب ورفع مستوى التغطية لخدمات المياه.'
              : 'Efficiently managing, operating, maintaining, and expanding sophisticated water distribution networks across cities, villages, and suburbs. This strategic framework ensures that all beneficiaries gain access to drinking water, significantly enhancing the scope and reliability of water services.',
        },
        {
          title: this.en != 'en' ? 'الاستهلاك' : 'Consumption',
          description:
            this.en != 'en'
              ? 'مياه الشرب في التجمعات السكانية المتصلة تلبي احتياجات السكان والأنشطة التجارية والحكومية. ويشهد الطلب على المياه زيادة ملحوظة نتيجة للحج والعمرة والمشاريع التنموية. هدفنا توفير 150 لترًا لكل فرد يوميًا، لضمان توفير مياه نظيفة وصالحة للشرب.'
              : 'Providing drinking water to satisfy residential, commercial and governmental needs. With the growing demand spurred by events like Hajj, Umrah, and the ongoing developmental initiatives, our mission is to supply 150L / individual daily, providing access to pristine water and preserving the sustainability of water and environmental resources.',
        },
        {
          title:
            this.en != 'en'
              ? 'البنية التقنية لشبكات التوزيع'
              : 'Technology Structure',
          description:
            this.en != 'en'
              ? 'شبكات توزيع المياه تشمل أنابيب النقل وصمامات التحكم والمحطات والمضخات وأنظمة المراقبة والتحكم والقراءة عن بعد وأجهزة الاستشعار، وتستخدم تقنيات متقدمة مثل نظم المعلومات الجغرافية لتحسين العمليات وضمان التوزيع الفعال والمستدام للمياه.'
              : 'A Water distribution infrastructure that is powered by high-capacity transmission pipelines, control valves, strategic stations, high-efficiency pumps, cutting-edge monitoring and control systems, and remote sensors. It also featured GIS advanced technology to enhance operations and guarantee efficient and sustainable distribution.',
        },
      ],
      importantNumbers: [
        {
          number: 120,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'ألف كيلومتر' : 'Thousand Kilometer',
          description:
            this.en != 'en'
              ? `إجمالي أطوال شبكات توزيع المياه.
          `
              : `Total lengths of water distribution systems.
          `,
        },
        {
          number: 99.7,
          numberPrefex: '',
          numberPostfex: '%',
          unit: this.en != 'en' ? 'م3/يوم' : 'M3/D',
          description:
            this.en != 'en'
              ? `نسبة العملاء مستخدمي العدادات الإلكترونية.
          `
              : `Rate of customers using electronic meters.
          `,
        },
        {
          number: 60,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'ألف توصيلة' : 'Thousand Connections',
          description:
            this.en != 'en'
              ? `جديدة لتعزيز خدمات التوزيع والصرف والصحي.
          `
              : `Recently added to enhance distribution, drainage and sanitation services.
          `,
        },
        {
          number: 20,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'متوسط ساعات الضخ' : 'Avrage Pumping Hours',
          description:
            this.en != 'en'
              ? `متوسط ساعات الضخ للأحياء المخدومة بشبكات التوزيع.
          `
              : `Average pumping hours in neighborhoods served by distribution systems.
          `,
        },
      ],
    },
    {
      id: 4,
      name: this.en != 'en' ? 'معالجة المياه' : 'Water Treatment',
      definition:
        this.en !== 'en'
          ? `<span class="font-bold text-[#3FBFFF]">يتم استخدام</span> نظام منفصل لنقل مياه الصرف الصحي ليتم معالجتها أو التخلص منها. لإعادة استخدامها في أغراض مفيدة مثل ري النباتات حيث تساهم هذه العملية في الحفاظ على المياه كجزء من التنمية المستدامة للمياه، مما يقلل الضغوط على الموارد المائية الطبيعية.
        `
          : `
        A separate system is used to transfer wastewater, which can then be treated or discarded. Using treated wastewater for plant irrigation conserves water, promotes sustainable water development, and reduces pressure on natural water sources.
        `,
      details: [
        {
          title: this.en != 'en' ? 'الصرف الصحي' : 'Sewage',
          description:
            this.en != 'en'
              ? 'جمع مياه الصرف الصحي من خلال شبكات تمتد داخل النطاق العمراني للوصول إلى المشتركين.'
              : 'Efficiently collecting wastewater via extensive networks spanning urban landscapes, ensuring seamless service to all connected subscribers.',
        },
        {
          title: this.en != 'en' ? 'البنية التحتية' : 'Infrastructure',
          description:
            this.en != 'en'
              ? 'المحافظة على البيئة من خلال بنية تحتية متكاملة لمنظومة الصرف الصحي داخل النطاق العمراني المساهم في تعظيم الاستفادة من المياه المعالجة في عمليات أخرى.'
              : 'Preserving the environment through a cohesive sanitation infrastructure within urban areas, which is also optimized for the reuse of treated water in several applications.',
        },
        {
          title:
            this.en != 'en'
              ? 'تقنية الثلاثية'
              : 'Trilogy Water Treatment System',
          description:
            this.en != 'en'
              ? 'هي نهج متكامل يستخدم ثلاث مراحل: ميكانيكية لإزالة الجسيمات الكبيرة، وكيميائية لإزالة الملوثات الكيميائية، وحيوية للتخلص من العوامل الحيوية، تحسن جودة المياه وتجعلها صالحة للشرب والاستخدامات الأخرى.'
              : 'A triple-stage integrated approach: mechanical filtration to eliminate large particulates, chemical processes to neutralize harmful substances, and biological treatments to eradicate microbial pathogens,  significantly enhancing water quality and rendering it safe for consumption and other uses.',
        },
      ],
      importantNumbers: [
        {
          number: 50,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'ألف كيلومتر' : 'Thousand Kilometer',
          description:
            this.en != 'en'
              ? `إجمالي أطوال شبكات الصرف الصحي.
          `
              : `Total lengths of the sewage systems.
          `,
        },
        {
          number: 33,
          numberPrefex: '+',
          numberPostfex: '',
          unit:
            this.en != 'en' ? 'ألف توصيلة جديدة' : 'Thousand New Connection',
          description:
            this.en != 'en'
              ? `توصيلة صرف صحي جديدة في عام 2023م.
          `
              : `New sewage connections in 2023.
          `,
        },
        {
          number: 500,
          numberPrefex: '+',
          numberPostfex: 'K',
          unit: this.en != 'en' ? 'مستفيدين جدد' : 'New Benficiares',
          description:
            this.en != 'en'
              ? `مستفيد جديد من شبكات الصرف الصحي في عام 2023م.
          `
              : `New beneficiaries of sewage systems in 2023.
          `,
        },
        {
          number: 3000,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'كيلومتر' : 'Kilometer',
          description:
            this.en != 'en'
              ? `دخول أطوال شبكات الصرف الصحي في عام 2023م.
          `
              : `Added to the total lengths of the sewage systems in 2023.
          `,
        },
      ],
    },
    {
      id: 5,
      name: this.en != 'en' ? 'إعادة الاستخدام' : 'Reuse',
      definition:
        this.en !== 'en'
          ? `<span class="font-bold text-[#3FBFFF]">إعادة تدوير المياه</span> هي عملية إعادة استخدام المياه.
        يتم تصفية مياه الصرف الصحي التي يتم تصريفها من المناطق الصناعية والسكنية ومعالجتها لتطبيقات مختلفة، مثل عمليات التنظيف واحتياجات الري للزراعة والعمليات الصناعية بالإضافة إلى تجديد إمدادات المياه.
       `
          : `
        Water recycling is the process of reusing water. The wastewater discharged from industrial and residential areas is filtered and treated for several applications, such as cleaning operations, irrigation, industrial processes, and replenishing water supplies.
        `,
      details: [
        {
          title: this.en != 'en' ? 'إعادة الاستخدام' : 'Reuse',
          description:
            this.en != 'en'
              ? 'إعادة استخدام المياه المعالجة لأغراض مختلفة تهدف إلى الاستدامة المائية، وتشمل الري الزراعي والاستخدامات الصناعية والتجديد المائي والتبريد، لتوفير المياه العذبة وتقليل الاعتماد على مصادر جديدة.'
              : 'Reusing treated water for several purposes is at the heart of water sustainability, such as irrigation, industrial applications, water renewal, and cooling, to provide fresh water and reduce dependence on new sources.',
        },
        {
          title: this.en != 'en' ? 'الجدوى الاقتصادية' : 'Economic Feasibility',
          description:
            this.en != 'en'
              ? 'إعادة استخدام المياه توفر المياه العذبة وتقلل التكاليف التشغيلية وتحقق الاستدامة المائية. بالإضافة إلى توليد الإيرادات من الاستخدام في الري والصناعة، وتقليل اعتماد المياه العذبة وتكاليف التنقية.'
              : 'Water reuse helps preserve fresh water, reduces operational costs, and achieves water sustainability. Furthermore, it generates revenue through its use in irrigation and industry, while also reducing dependence on fresh water and lowering purification costs.',
        },
        {
          title:
            this.en != 'en' ? 'السعودية الخضراء' : 'Saudi Green Initiative',
          description:
            this.en != 'en'
              ? 'مبادرة السعودية الخضراء تركز على إعادة استخدام المياه وتطوير تقنيات متقدمة لمعالجة واستخدام المياه في الري والصناعة. هدفها توفير المياه العذبة وتقليل الاعتماد على مصادر جديدة، وتحقيق الاستدامة المائية والحفاظ على الموارد المائية.'
              : 'The Saudi Green Initiative promotes water reuse and developing innovative technologies for treating and utilizing water in irrigation and industry, in order to provide fresh water, reduce dependence on new sources, achieve water sustainability, and preserve water resources.',
        },
      ],
      importantNumbers: [
        {
          number: 500,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'مليون متر مكعب' : 'Million m3',
          description:
            this.en != 'en'
              ? `كمية المياه المعاد استخدامها.
          `
              : `Total amount of reused water.
          `,
        },
        {
          number: 190,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'مليون متر مكعب' : 'Million m3',
          description:
            this.en != 'en'
              ? `كمية إمداد مياه الري.
          `
              : `Total capacity of irrigation water supply.
          `,
        },
        {
          number: 95,
          numberPrefex: '',
          numberPostfex: '%',
          unit:
            this.en != 'en'
              ? 'نسبة المياه المجددة للري'
              : 'Renewed Water Supply',
          description:
            this.en != 'en'
              ? `نسبة إمداد المياه المجددة للري للمستفيدين.
          `
              : `Rate of renewed water supply for irrigation to beneficiaries.
          `,
        },
        {
          number: 300,
          numberPrefex: '+',
          numberPostfex: '',
          unit: this.en != 'en' ? 'مليون متر مكعب' : 'Million m3',
          description:
            this.en != 'en'
              ? `كمية الاستخدامات الأخرى للمياه المعاد استخدامها.
          `
              : `Total Capacity of reused water utilized in other sectors.
          `,
        },
      ],
    },
    // Add other sections as needed
  ];

  tabs = [
    'الصفحة الرئيسية',
    'الزوار',
    'الفعال والخدمات',
    'الموقع الصحي والعالمية',
    'إعدادات الاستخدام',
  ];
  selectedTabIndex = 0;
  indicatorWidth = 130;

  @ViewChildren('tabItem') tabItems: QueryList<ElementRef> | undefined;
  // @ViewChildren('tabItemMobile') tabItemsMobile: QueryList<ElementRef> | undefined;

  fullUrlWithoutPath = '';
  constructor(
    private urlService: UrlService,
    private renderer: Renderer2,
    private sharedService: SharedService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private metaService: Meta,
    private titleService: Title,
    private el: ElementRef
  ) {
    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;
    let lang =
      this.el.nativeElement.ownerDocument.documentElement.getAttribute('lang');
    this.currentLang = lang;

    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  @ViewChild('numbers') targetElement: ElementRef | undefined;
  swiperEl: any;
  rolesNewTab = 0;

  ngAfterViewInit() {
    this.getCountElements();
    if (this.isBrowser) {
      // Register Swiper custom elements
      register();

      this.swiperEl = document.querySelector('swiper-container') as any;
      this.updateIndicator();
      const swiperParams = {
        slidesPerView: 1,
        // breakpoints: {
        //   640: {
        //     slidesPerView: 2,
        //   },
        //   1024: {
        //     slidesPerView: 3,
        //   },
        // },
        // scrollbar: {
        //   draggable: true,
        // },
        pagination: {
          clickable: true,
          // dynamicBullets: true,
          type: 'bullets',
        },
        mousewheel: {
          enabled: false,
          forceToAxis: false,
        },

        on: {
          init() {
            // ...
          },
          slideChange: () => {
            // console.log('Slide index changed to: ', this.swiperEl.swiper.activeIndex);
            this.rolesNewTab = this.swiperEl.swiper.activeIndex;
            // if (this.isBrowser && this.swiperEl != null) {
            //   console.log(this.swiperEl.swiper.activeIndex);
            // }
          },
        },
      };

      // now we need to assign all parameters to Swiper element
      Object.assign(this.swiperEl, swiperParams);

      // and now initialize it
      if (this.swiperEl.initialize) {
        this.swiperEl.initialize();
      } else {
        console.warn(
          'Swiper initialization method not found. Make sure Swiper is properly loaded.'
        );
      }
    }
    // this.updateIndicatorMobile();
  }

  selectTab(index: number): void {
    this.selectedTabIndex = index;
    this.updateIndicator();
    // this.updateIndicatorMobile();
  }

  updateIndicator() {
    const activeTabEl =
      this.tabItems?.toArray()[this.selectedTabIndex].nativeElement;
    const indicatorEl = document.querySelector('.indicator');
    const leftPosition =
      activeTabEl.offsetLeft +
      (activeTabEl.offsetWidth - this.indicatorWidth) / 2;
    this.renderer.setStyle(indicatorEl, 'left', `${leftPosition}px`);
    this.renderer.setStyle(indicatorEl, 'width', `${this.indicatorWidth}px`);
  }

  // updateIndicatorMobile() {
  //   const activeTabEl = this.tabItemsMobile?.toArray()[this.selectedTabIndex].nativeElement;
  //   const indicatorEl = document.querySelector('.indicatorMobile');
  //   const leftPosition = activeTabEl.offsetLeft + (activeTabEl.offsetWidth - this.indicatorWidth) / 2;
  //   this.renderer.setStyle(indicatorEl, 'left', `${leftPosition}px`);
  //   this.renderer.setStyle(indicatorEl, 'width', `${this.indicatorWidth}px`);
  // }

  // Function to set active section
  setActiveSectionNew(id: number) {
    this.previousActiveSection = this.activeSectionNew;
    this.activeSectionNew = id;

    this.selectTab(id - 1);

    // This is needed to delay removing html element which will trigger it to CountUp again, hacky solution
    setTimeout(() => {
      this.delayedActiveSectionNew = id;
    }, 600);
  }

  // Function to calculate translateX
  calcTranslateX(index: number): number {
    const activeIndex = this.sectionsNew.findIndex(
      (section) => section.id === this.activeSectionNew
    );

    var finalCalc = (index - activeIndex) * 220;

    // Reverse for RTL
    if (this.en != 'en') {
      finalCalc = -finalCalc;
    }

    return finalCalc; // Each item moves 100px per step difference from the active item
  }

  calcTranslateXOneTime(index: number): number {
    if (this.isInitiatedPillsTab) {
    }
    const activeIndex = this.sectionsNew.findIndex(
      (section) => section.id === this.activeSectionNew
    );

    var finalCalc = (index - 0) * 220;

    // Reverse for RTL
    if (this.en != 'en') {
      finalCalc = -finalCalc;
    }

    this.isInitiatedPillsTab == true;

    return finalCalc; // Each item moves 100px per step difference from the active item
  }

  getTransitionDelay(index: number, sectionId: number, type: string): string {
    const baseDelay = 30;
    let delayMultiplier = index;

    const section = this.sectionsNew.find(
      (section) => section.id === sectionId
    );
    const maxIndex = section?.details.length ? section.details.length - 1 : 0;

    // Check if navigating backwards
    if (this.previousActiveSection > this.activeSectionNew) {
      // Reverse the delay order if navigating backwards
      delayMultiplier = maxIndex - index;
    }

    return `${delayMultiplier * baseDelay}ms`;
  }

  get authoritySection() {
    return this.sharedService.getAuthoritySection();
  }

  setAuthoritySectionTab(number: number) {
    this.sharedService.setAuthoritySection(number);
  }

  activateNumberSection(number: number) {
    if (number >= 0 && number <= this.sections.length - 1) {
      if (this.activeSection != number) {
        this.isNumberSectionChanged = true;
      }
      this.activeSection = number;
      if (this.activeSection == 0) {
        // this.startCountUp('number1', 41)
        // this.startCountUp('number2', 7.5)
        // this.startCountUp('number3', 3.5)
        // this.startCountUp('number4', 140)
        // this.restartCountUp('number5', 129000)
        // this.restartCountUp('number6', 99.72)
      }
    }
  }

  activateNumberSectionNew(number: number) {
    if (number >= 1 && number <= this.sectionsNew.length) {
      if (this.activeSectionNew != number) {
        this.isNumberSectionChanged = true;
      }
      this.activeSectionNew = number;
      if (this.activeSectionNew == 0) {
        // this.startCountUp('number1', 41)
        // this.startCountUp('number2', 7.5)
        // this.startCountUp('number3', 3.5)
        // this.startCountUp('number4', 140)
        // this.restartCountUp('number5', 129000)
        // this.restartCountUp('number6', 99.72)
      }
    }
  }

  ngDoCheck() {
    if (this.isNumberSectionChanged) {
      this.getCountElements();
      // this.restartCountUp('number1', 41)
      // this.restartCountUp('number2', 7.5)
      // this.restartCountUp('number3', 3.5)
      // this.restartCountUp('number4', 140)
      this.isNumberSectionChanged = false;
    }
  }

  // triggerAOS() {
  //   Aos.refreshHard(); // Re-initializes AOS which can trigger the animation on click
  // }

  countUpInstances: { [key: string]: CountUp } = {};

  getCountElements() {
    setTimeout(() => {
      if (this.isBrowser) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // this.startCountUp('number1', 41)
              // this.startCountUp('number2', 7.5, 1);
              // this.startCountUp('number3', 3.5, 1)
              // this.startCountUp('number4', 140);
              // this.startCountUp('number5', 192000);
              // this.startCountUp('number6', 99.72, 1)

              // Production
              if (this.activeSection == 0) {
                this.startCountUp('number1', 41);
                this.startCountUp('number2', 7.5, 1);
                this.startCountUp('number3', 3.5, 1);
                this.startCountUp('number4', 140);
              }
              // Transportation
              if (this.activeSection == 1) {
                this.startCountUp('number7', 19.4, 1);
                this.startCountUp('number8', 14200);
              }
              // Storage
              if (this.activeSection == 2) {
                this.startCountUp('number11', 25.5, 1);
              }
              // Destribution
              if (this.activeSection == 3) {
                this.startCountUp('number5', 192000);
                this.startCountUp('number6', 99.72, 1);
              }

              // Sewers
              if (this.activeSection == 4) {
                this.startCountUp('number9', 18);
                this.startCountUp('number10', 646000);
              }
            }
          });
        });

        if (this.targetElement && this.targetElement.nativeElement) {
          observer.observe(this.targetElement.nativeElement);
        }
      }
    }, 30);
  }

  // initCountUp(id: string, endVal: number) {
  //   const options = { duration: 2.5 };
  //   const countUpInstance = new CountUp(id, endVal, options);
  //   if (!countUpInstance.error) {
  //     this.countUpInstances[id] = countUpInstance;
  //     // You can auto-start the animation here or wait for a specific event like scroll or click
  //     // countUpInstance.start();
  //   } else {
  //     console.error(countUpInstance.error);
  //   }
  // }

  startCountUp(id: string, endVal: number, decimals: number = 0) {
    // Start count up animation when clicking on the number
    const options = {
      duration: 2.5,
      decimalPlaces: decimals,
    };
    const countUpInstance = new CountUp(id, endVal, options);

    if (!countUpInstance.error) {
      this.countUpInstances[id] = countUpInstance;
      countUpInstance.start();
    } else {
      console.error(countUpInstance.error);
    }
  }

  restartCountUp(id: string, endVal: number, decimals: number = 0) {
    const options = {
      duration: 2.5,
      decimalPlaces: decimals,
    };
    const countUpInstance = new CountUp(id, endVal, options);

    if (!countUpInstance.error) {
      this.countUpInstances[id] = countUpInstance;
      countUpInstance.reset();
      countUpInstance.start();
    } else {
      console.error(countUpInstance.error);
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize(event.target.innerWidth);
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width < 768;
    this.isTabletScreen = width >= 768 && width <= 1192;
    this.is2kScreen = width >= 1920 && width < 2740;
    this.is4kScreen = width >= 2740;
  }

  ngOnInit() {
    this.setMetaTags();
    // Aos.init();
    // if (this.isBrowser) {
    //   AOS.init();
    // }

    // this.router.events.subscribe(event => {
    //   AOS.refresh();
    // });
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'Saudi Water Authority | Home'
        : 'الهيئة السعودية للمياه | الرئيسية';
    const description =
      this.en === 'en'
        ? 'Home Page | Saudi Water Authority'
        : 'الصفحة الرئيسية | الهيئة السعودية للمياه';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA'
          : 'الهيئة السعودية للمياه, SWA',
    });
    this.metaService.updateTag({ name: 'description', content: description });

    this.metaService.updateTag({
      property: 'twitter:card',
      content: description,
    });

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
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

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
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }

  setMetaTagsOld() {
    // const siteUrl = 'https://swa.atit.sa/';
    const siteUrl = 'https://swa.gov.sa/';
    this.titleService.setTitle(
      this.en === 'en' ? 'Saudi Water Authority' : 'الهيئة السعودية للمياه'
    );
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA'
          : 'الهيئة السعودية للمياه, SWA',
    });
    this.metaService.updateTag({
      name: 'description',
      content:
        this.en === 'en'
          ? 'Home Page | Saudi Water Authority'
          : 'الصفحة الرئيسية | الهيئة السعودية للمياه',
    });
    this.metaService.updateTag({
      property: 'og:image',
      content: siteUrl + 'assets/images/default_meta_image.png',
    });
  }

  toggleShowFullText() {
    if (this.showFullText) {
      this.showFullText = false;
      setTimeout(() => {
        this.delayHideFullText = false;
      }, 200);
    } else {
      this.delayHideFullText = true;

      this.showFullText = true;
    }
  }

  scrollToSection(sectionId: string, offset = 100) {
    // Default offset is 100px
    this.router.navigateByUrl('/').then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetPosition = element.offsetTop - offset; // Use the provided offset
          if (this.isBrowser) {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            });
          }
        }
      }, 0);
    });
  }
}
