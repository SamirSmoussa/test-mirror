import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, Inject, PLATFORM_ID, ViewChild } from '@angular/core';
import { Router, RouterModule ,ActivatedRoute} from '@angular/router';
import { UrlService } from '../../../src/services/url.service';
import { Meta } from '@angular/platform-browser';
import { Title } from '@angular/platform-browser';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { ContentComponent } from "../components-list/content/content.component";
import { DgaPageContainerComponent } from "../_shared/dga-components/dga-page-container/dga-page-container.component";
import { register } from 'swiper/element/bundle';
import { DgaCardInfoComponent } from '../_shared/dga-components/dga-card-info/dga-card-info.component';
import { IInvestmentitem } from '../_shared/_models/IInvestmentItem.interface';


// Register Swiper custom elements
register();

@Component({
  selector: 'app-dga-investment-items',
  standalone: true,
  templateUrl: './dga-investment-items.component.html',
  styleUrl: './dga-investment-items.component.scss',
  imports: [CommonModule, RouterModule, ContentComponent, DgaPageContainerComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})


export class DgaInvestmentItemsComponent {
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  en = $localize`:@@en:en`;

  fullUrlWithoutPath = '';
  lang: any;

  itemId:number=1;

  model: IInvestmentitem={id: 5,
    title: {en: "Centrifugal Pumps",ar: "مضخات الطرد المركزي"},
    breif: {en: "Investment to expand local manufacturing of pumps in KSA could have a cumulative GDP impact of SAR 1.5 Bn and create upto 1000 jobs by 2033",ar: "يمكن أن يكون للاستثمار في توسيع التصنيع المحلي للمضخات في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 1.5 مليار ريال سعودي وخلق ما يصل إلى 1000 فرصة عمل بحلول عام 2033"},
    properties: [
      {en: "-High pressure",ar: "–عالية الضغط "},
      {en: "-Single/Multi-stage",ar: "–أحادية/متعددة المراحل "},
      {en: "-Vertical & horizontal",ar: "–عمودية وأفقية "},
      {en: "-All applications in water sector and beyond",ar: "–مناسبة لجميع التطبيقات في قطاع المياه وما بعده."}
    ],
    img: "assets/images/investment/Centrifugal-pumps.jpg",
    ksa2023: {en: "2.6 Bn",ar: "2.6 مليار"},
    ksaCAGR: {en: "6%",ar: "6%"},
    ksa2033: {en: "4.2 Bn",ar: "4.2 مليار"},
    ME2023: {en: "10 Bn",ar: "10 مليار"},
    MECAGR: {en: "6%",ar: "6%"},
    ME2033: {en: "5.7 Bn",ar: "5.7 مليار"},
    annualIncome2023: {en: "619",ar: "619"},
    annualIncome2033: {en: "172",ar: "172"},
    annualIncometext: {en: "Centrifugal pump manufacturing with an end-to-end localized value chain focused on high pressure applications across industries and sectors, targeting KSA & MENA markets",ar: "تصنيع المضخات الطاردة المركزية بسلسلة قيمة محلية متكاملة، مع التركيز على تطبيقات الضغط العالي عبر الصناعات والقطاعات المختلفة، واستهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)."},
    maxLimit2023: {en: "137",ar: "137"},
    maxLimit2033: {en: "84",ar: "84"},
    maxLimitText: {en: "Max. commitment2 for potential offtake based on SWCC’s replacement demand (OPEX) for pumps & spares",ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على المضخات وقطع الغيار بناءً على احتياجات الاستبدال (النفقات التشغيلية - OPEX) الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC)."},
    capitalInvest: {en: "75-80 Mn",ar: "75-80 MN"},
    currentNetValue: {en: "Positive",ar: "ايجابي"},
    imports: {en: "523 Mn",ar: "523 مليون ريال"},
    totalInput: {en: "1.5 Bn",ar: "1.5 مليار ريال"},
    oppertunities: {en: "1127",ar: "1127"},
    governmentalIncome: {en: "185 Mn",ar: "185 مليون ريال"},
  };

  items:IInvestmentitem[]=[
    {
      id: 1,
      title: {en: "Dual Media Filter (DMF)",ar: "مرشح الوسائط المزدوجة"},
      breif: {en: "Investment to develop local manufacturing of DMFs in KSA could have a cumulative GDP impact of SAR 26 Mn and create upto 73 jobs by 2033",ar: "يمكن أن يكون للاستثمار في تطوير التصنيع المحلي لمحركاتDMF  في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 26 مليون ريال سعودي وخلق ما يصل إلى 73 فرصة عمل بحلول عام 2033"},
      properties: [
        {en: "-Pressure dual media type",ar: "–نوع مرشح الضغط ذو الوسائط المزدوجة"},
        {en: "-Water desalination  applications",ar: "–مخصص لتطبيقات تحلية المياه"}
      ],
      img: "assets/images/investment/DMF.jpg",
      ksa2023: {en: "659 Bn",ar: "٦٥٩ مليار"},
      ksaCAGR: {en: "",ar: ""},
      ksa2033: {en: "",ar: ""},
      ME2023: {en: "205 Mn",ar: "٢٠٥ مليار"},
      MECAGR: {en: "",ar: ""},
      ME2033: {en: "",ar: ""},
      annualIncome2023: {en: "444",ar: "444"},
      annualIncome2033: {en: "",ar: ""},
      annualIncometext: {en: "DMF manufacturing with end- to- end localized value chain focused on pressure type DMFs in water sector, targeting KSA and MENA markets ",ar: "تصنيع مرشحات الوسائط المزدوجة (DMF) بسلسلة قيمة محلية متكاملة تركز على مرشحات الضغط من نوع DMF في قطاع المياه، مع استهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)."},
      maxLimit2023: {en: "435",ar: "435"},
      maxLimit2033: {en: "",ar: ""},
      maxLimitText: {en: "Max. commitment2 for potential offtake based on SWCC/SWPC capital projects demand for DMFs",ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على مرشحات الوسائط المزدوجة (DMFs) بناءً على مشاريع رأس المال الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC) وشركة المياه الوطنية (SWPC)."},
      capitalInvest: {en: "15–20 Mn",ar: "15–20 Mn"},
      currentNetValue: {en: "Positive",ar: "ايجابي"},
      imports: {en: "66 Mn",ar: "66 مليون ريال"},
      totalInput: {en: "26 Mn",ar: "26 مليون ريال"},
      oppertunities: {en: "73",ar: "73"},
      governmentalIncome: {en: "111",ar: "111"},
    },
    {
      id: 2,
      title: {en: "Energy Recovery Device (ERD)",ar: "جهاز استعادة الطاقة"},
      breif: {en: "Investment to develop local manufacturing of ERDs in KSA could have a cumulative GDP impact of SAR 137 Mn and create upto 45 jobs by 2033",ar: "يمكن أن يكون للاستثمار في تطوير التصنيع المحلي لأجهزة ERD  في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 137 مليون ريال سعودي وخلق ما يصل إلى 45 فرصة عمل بحلول عام 2033."},
      properties: [
        {en: "-Isobaric type ERDs",ar: "–أجهزة استرجاع الطاقة من نوع متساوي الضغط "},
        {en: "-All applications in water sector",ar: "–لجميع التطبيقات في قطاع المياه."}
      ],
      img: "assets/images/investment/ERD.jpg",
      ksa2023: {en: "303 Bn",ar: "٣٠٣ مليار"},
      ksaCAGR: {en: "",ar: ""},
      ksa2033: {en: "",ar: ""},
      ME2023: {en: "466 Bn",ar: "٤٦٦ مليار"},
      MECAGR: {en: "",ar: ""},
      ME2033: {en: "",ar: ""},
      annualIncome2023: {en: "247",ar: "247"},
      annualIncome2033: {en: "",ar: ""},
      annualIncometext: {en: "ERD manufacturing with end- to- end localized value chain focused on isobaric type ERDs in water sector, targeting KSA and MENA markets ",ar: "تصنيع أجهزة استرجاع الطاقة (ERD) بسلسلة قيمة محلية متكاملة، مع التركيز على أجهزة استرجاع الطاقة من نوع متساوي الضغط في قطاع المياه، واستهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)."},
      maxLimit2023: {en: "198",ar: "198"},
      maxLimit2033: {en: "",ar: ""},
      maxLimitText: {en: "Max. commitment2 for potential offtake based on SWCC/SWPC capital projects demand for ERDs",ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على أجهزة استرجاع الطاقة (ERDs) بناءً على مشاريع رأس المال الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC) وشركة نقل وتقنيات المياه (SWPC)."},
      capitalInvest: {en: "25–30 Mn",ar: "25–30 Mn"},
      currentNetValue: {en: "Positive",ar: "ايجابي"},
      imports: {en: "31 Mn",ar: "31 مليون ريال"},
      totalInput: {en: "137 Mn",ar: "137 مليون ريال"},
      oppertunities: {en: "45",ar: "45"},
      governmentalIncome: {en: "57 Mn",ar: "57 مليون ريال"},
    },
    {
      id: 3,
      title: {en: "Valves",ar: "الصمامات"},
      breif: {en: "Investment to expand local manufacturing of valves in KSA could have a cumulative GDP impact of SAR 1.45 Bn and create upto 1400 jobs by 2033",ar: "يمكن أن يكون للاستثمار في توسيع التصنيع المحلي للصمامات في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 1.45 مليار ريال سعودي وخلق ما يصل إلى 1400 فرصة عمل بحلول عام 2033"},
      properties: [
        {en: "-Ball valve",ar: " صمام الكرة-"},
        {en: "-Gate valve",ar: "صمام البوابة-"},
        {en: "-Check valve",ar: "صمام الفحص-"},
        {en: "-Butterfly valves",ar: "صمامات الفراشة-"},
        {en: "-Applications in water sector and beyond",ar: "التطبيقات في قطاع المياه وما بعده-"}
      ],
      img: "assets/images/investment/Valves.jpg",
      ksa2023: {en: "5.2 Bn",ar: "5.2 مليار"},
      ksaCAGR: {en: "6%",ar: "6%"},
      ksa2033: {en: "9.2 Bn",ar: "9.2 مليار"},
      ME2023: {en: "7.8 Bn",ar: "7.8 مليار"},
      MECAGR: {en: "5%",ar: "5%"},
      ME2033: {en: "12.5 Bn",ar: "12.5 مليار"},
      annualIncome2023: {en: "199",ar: "199"},
      annualIncome2033: {en: "713",ar: "713"},
      annualIncometext: {en: "Valve manufacturing with an end-to-end localized value chain focused on applications across industries and sectors, targeting KSA and MENA markets",ar: "تصنيع الصمامات بسلسلة قيمة محلية شاملة تركز على التطبيقات عبر الصناعات والقطاعات، وتستهدف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال أفريقيا"},
      maxLimit2023: {en: "46",ar: "46"},
      maxLimit2033: {en: "17",ar: "17"},
      maxLimitText: {en: "Max. commitment2 for potential offtake based on SWCC’s replacement demand (OPEX) for valves & spares",ar: "الالتزام الأقصى2 للشراء المحتمل بناءً على طلب الاستبدال (OPEX) الخاص بمؤسسة تحلية المياه المالحة للصمامات وقطع الغيار"},
      capitalInvest: {en: "180–185Mn",ar: "180–185Mn"},
      currentNetValue: {en: "Positive",ar: "ايجابي"},
      imports: {en: "650 Mn",ar: "650 مليون ريال"},
      totalInput: {en: "1.45 Bn",ar: "1.45 مليار ريال"},
      oppertunities: {en: "1366",ar: "1366"},
      governmentalIncome: {en: "192 Mn",ar: "192 مليون ريال"},
    },
    {
      id: 4,
      title: {en: "Electric motors",ar: "المحركات الكهربائية"},
      breif: {en: "Investment to expand local manufacturing of electric motors in KSA could have a cumulative GDP impact of SAR 680 Mn and create upto 593 jobs by 2033",ar: "الاستثمار في توسيع التصنيع المحلي للمحركات الكهربائية في المملكة العربية السعودية يمكن أن يكون له تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 680 مليون ريال سعودي وخلق ما يصل إلى 593 فرصة عمل بحلول عام 2033"},
      properties: [
        {en: "-Medium & high voltage",ar: " –جهد متوسط وعالي"},
        {en: "-3-Ph squirrel case induction motor ",ar: "–محرك حثي ثلاثي الطور ذو قفص مضلع "},
        {en: "-Applications in water sector and beyond",ar: "–مخصص للتطبيقات في قطاع المياه وما بعده."}
      ],
      img: "assets/images/investment/Electric-motors.jpg",
      ksa2023: {en: "0.8 Bn",ar: "0.8 مليار"},
      ksaCAGR: {en: "2%",ar: "2%"},
      ksa2033: {en: "1.1 Bn",ar: "1.1 مليار"},
      ME2023: {en: "2.9 Bn",ar: "2.9 مليار"},
      MECAGR: {en: "2%",ar: "2%"},
      ME2033: {en: "3.5 Bn",ar: "3.5 مليار"},
      annualIncome2023: {en: "63",ar: "63"},
      annualIncome2033: {en: "260",ar: "260"},
      annualIncometext: {en: "Electric motor manufacturing with an end-to-end localized value chain focused on high voltage applications across industries and sectors, targeting KSA and MENA markets",ar: "تصنيع المحركات الكهربائية بسلسلة قيمة محلية متكاملة، مع التركيز على تطبيقات الجهد العالي عبر الصناعات والقطاعات المختلفة، واستهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)."},
      maxLimit2023: {en: "46",ar: "46"},
      maxLimit2033: {en: "64",ar: "64"},
      maxLimitText: {en: "Max. commitment3 for potential offtake based on SWCC’s replacement demand (OPEX) for electric motors & spares",ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على المحركات الكهربائية وقطع الغيار بناءً على احتياجات الاستبدال (النفقات التشغيلية - OPEX) الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC)."},
      capitalInvest: {en: "125–130Mn",ar: "125–130Mn"},
      currentNetValue: {en: "Positive",ar: "ايجابي"},
      imports: {en: "240 Mn",ar: "240 مليون ريال"},
      totalInput: {en: "680 Mn",ar: "680 مليون ريال"},
      oppertunities: {en: "593",ar: "593"},
      governmentalIncome: {en: "61 Mn",ar: "61 مليون ريال"},
    },
    {
      id: 5,
      title: {en: "Centrifugal Pumps",ar: "مضخات الطرد المركزي"},
      breif: {en: "Investment to expand local manufacturing of pumps in KSA could have a cumulative GDP impact of SAR 1.5 Bn and create upto 1000 jobs by 2033",ar: "يمكن أن يكون للاستثمار في توسيع التصنيع المحلي للمضخات في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 1.5 مليار ريال سعودي وخلق ما يصل إلى 1000 فرصة عمل بحلول عام 2033"},
      properties: [
        {en: "-High pressure",ar: "–عالية الضغط "},
        {en: "-Single/Multi-stage",ar: "–أحادية/متعددة المراحل "},
        {en: "-Vertical & horizontal",ar: "–عمودية وأفقية "},
        {en: "-All applications in water sector and beyond",ar: "–مناسبة لجميع التطبيقات في قطاع المياه وما بعده."}
      ],
      img: "assets/images/investment/Centrifugal-pumps.jpg",
      ksa2023: {en: "2.6 Bn",ar: "2.6 مليار"},
      ksaCAGR: {en: "6%",ar: "6%"},
      ksa2033: {en: "4.2 Bn",ar: "4.2 مليار"},
      ME2023: {en: "10 Bn",ar: "10 مليار"},
      MECAGR: {en: "6%",ar: "6%"},
      ME2033: {en: "5.7 Bn",ar: "5.7 مليار"},
      annualIncome2023: {en: "619",ar: "619"},
      annualIncome2033: {en: "172",ar: "172"},
      annualIncometext: {en: "Centrifugal pump manufacturing with an end-to-end localized value chain focused on high pressure applications across industries and sectors, targeting KSA & MENA markets",ar: "تصنيع المضخات الطاردة المركزية بسلسلة قيمة محلية متكاملة، مع التركيز على تطبيقات الضغط العالي عبر الصناعات والقطاعات المختلفة، واستهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)."},
      maxLimit2023: {en: "137",ar: "137"},
      maxLimit2033: {en: "84",ar: "84"},
      maxLimitText: {en: "Max. commitment2 for potential offtake based on SWCC’s replacement demand (OPEX) for pumps & spares",ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على المضخات وقطع الغيار بناءً على احتياجات الاستبدال (النفقات التشغيلية - OPEX) الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC)."},
      capitalInvest: {en: "75-80 Mn",ar: "75-80 MN"},
      currentNetValue: {en: "Positive",ar: "ايجابي"},
      imports: {en: "523 Mn",ar: "523 مليون ريال"},
      totalInput: {en: "1.5 Bn",ar: "1.5 مليار ريال"},
      oppertunities: {en: "1127",ar: "1127"},
      governmentalIncome: {en: "185 Mn",ar: "185 مليون ريال"},
    },

  ];


  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Investment opportunities', ar:  'الفرص الإستثمارية' },
    },
    {
      title: { en: 'Localization', ar:  ' مجال التوطين' },
    },
  ];


  pageName: ILocalizedItem = this.model.title;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef,
    private metaService: Meta,
    private titleService: Title,
    private route: ActivatedRoute
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if(params['id']!= null && params['id']>0){ 
        this.itemId = params['id'];
        this.model= this.items.find(x=>x.id==params['id'])??this.model;

        this.previousRoutes = [
          { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
          {
            title: { en: 'Investment Chances', ar:  'الفرص الإستثمارية' },
          },
          {
            title: { en: 'Localization', ar:  ' مجال التوطين' },
          },
        ];

        this.pageName = this.model.title;


      }

      
    });
    this.setMetaTags();
  }


  @ViewChild('swiperRef') swiper!: any;
  @ViewChild('swiperRef2') swiper2!: any;
  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;
  run_slide = false;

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
    this.swiper2?.nativeElement?.initialize();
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

  setMetaTags() {
    const title = (this.en === 'en' ? 'Saudi Water Authority | Investment opportunities' : 'الهيئة السعودية للمياه |  نبذة عن الفرص الإستثمارية');
    const description = (this.en === 'en' ? 'Investment opportunities Page | Saudi Water Authority' : 'الصفحة الفرص الإستثمارية | الهيئة السعودية للمياه');
    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);
    this.metaService.updateTag({ rel: 'canonical', href: this.urlService.fullUrl });

    this.metaService.updateTag({ name: 'keywords', content: (this.en === 'en' ? 'Saudi Water Authority, SWA, Investment opportunities' : 'الهيئة السعودية للمياه, SWA, الفرص الإستثمارية ') });
    this.metaService.updateTag({ name: 'description', content: description });

    this.metaService.updateTag({ property: 'twitter:card', content: description });

    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });

  }
}
