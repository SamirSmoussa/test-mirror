import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, Inject, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";

@Component({
  selector: 'app-dga-pilot-plant',
  templateUrl: './dga-pilot-plant.component.html',
  styleUrls: ['./dga-pilot-plant.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent]
})
export class DgaPilotPlantComponent {
  en = $localize`:@@en:en`;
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
  isBrowser: boolean;
  pageName: ILocalizedItem = { en: 'Pilot Plant', ar: 'المحطة التجريبية' };

  Tabs = [
    {
      en: 'Pre-treatment and reverse osmosis',
      ar: 'المعالجة المسبقة والتناضح العكسي',
      isActive: true
    },
    {
      en: 'Zero Liquid Discharge (ZLD)',
      ar: 'صفر تفريغ سائل (ZLD)',
      isActive: false
    },
    {
      en: 'Advanced technology units',
      ar: 'وحدات التكنولوجيا المتقدمة',
      isActive: false
    },

  ];
  currentTab = 0;


  tabData = [
    {
      data: [
        {
          titleAr: 'وحدة المعالجة المسبقة لمرشح الوسائط المزدوجة (DMF)',
          titleEn: 'Dual Media Filter (DMF) Pretreatment Unit',
          infoAr: 'سنة التشغيل 2023 - السعة 100 م³/ساعة',
          infoEn: 'Year of Operation 2023 - Capacity 100 m³/hour',
          descAr: `
      <p>
      الغرض الرئيسي من مرشحات الوسائط المزدوجة (DMFs) هو تقليل مستوى SDI (مؤشر كثافة الطمي) قبل أن يتجه ماء البحر نحو وحدة التناضح العكسي (RO). تحتوي مياه البحر عادةً على إجمالي المواد الصلبة العالقة (TSS) التي يمكن أن تؤثر سلبًا على عملية التناضح العكسي. تشمل المواد الصلبة العالقة جزيئات صغيرة، مثل الطمي والطين والحصى والمواد العضوية والطحالب والكائنات الحية الدقيقة الأخرى. من خلال إزالة المواد الصلبة العالقة، يمكننا تقليل انخفاض الضغط العالي وضمان فعالية معدات الترشيح في مجرى النهر مثل المرشحات الدقيقة وأغشية التناضح العكسي.
      </p>
      `,
          descEn: `
      <p>
      The main purpose of Dual Media Filters (DMFs) is to reduce the SDI (Silt Density Index) level before seawater proceeds to the Reverse Osmosis (RO) unit. Seawater typically contains Total Suspended Solids (TSS) that can negatively impact the reverse osmosis process. Suspended solids include small particles such as silt, clay, gravel, organic matter, algae, and other microorganisms. By removing suspended solids, we can reduce high-pressure drops and ensure the effectiveness of filtration equipment such as microfilters and reverse osmosis membranes.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدة غشاء التناضح العكسي 1',
          titleEn: 'Reverse osmosis membrane unit 1',
          infoAr: 'سنة التشغيل 2011 - السعة 10 م3/ساعة',
          infoEn: 'Year of Operation: 2011 - Capacity: 10 m³/hour',
          descAr: `
      <p>
     ترمز (RO) تعني التناضح العكسي، وهو ما يعني الترشيح العكسي ضد الضغط الأسموزي. يعمل غشاء التناضح العكسي كغربال جزيئي لإزالة ما يصل إلى 99.5% من المواد الصلبة والميكروبات والجزيئات الصغيرة والمركبات العضوية ذات الأوزان الجزيئية التي تزيد عن 300 ميكرون أو الجسيمات التي يزيد حجمها عن 0.001 ميكرون. ويستخدم غشاء شبه نافذ لفصل جزيئات الماء عن المواد العالقة والمذابة الأخرى عن طريق تطبيق الضغط للتغلب على الضغط الأسموزي.
      </p>
      `,
          descEn: `
      <p>
      RO stands for Reverse Osmosis, which means reverse filtration against osmotic pressure. A reverse osmosis membrane acts as a molecular sieve, removing up to 99.5% of solids, microbes, small particles, and organic compounds with molecular weights greater than 300 microns or particles larger than 0.001 microns. A semipermeable membrane is used to separate water molecules from suspended and dissolved materials by applying pressure to overcome osmotic pressure.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
      ],
    },
    {
      data: [
        {
          titleAr: 'وحدة الترشيح النانوية 1',
          titleEn: 'Nanofiltration unit 1',
          infoAr: 'سنة التشغيل 2010 - السعة 20 م3/ساعة',
          infoEn: 'Year of Operation 2010 - Capacity 20 m³/hour',
          descAr: `
      <p>
      يتم تصنيف غشاء الترشيح النانوي (NF) على أنه عملية غشائية مدفوعة بالضغط، حيث يقع بين غشاء التناضح العكسي (RO) وغشاء الترشيح الفائق (UF) من حيث حجم المسام. يبلغ حجم المسام في نطاق 0.1-1 نانومتر مع حد وزن جزيئي (MWCO) من 200 إلى 1000 دالتون. تم اعتماد الترشيح النانوي واستخدامه بشكل متكرر في تحلية المياه بسبب أدائه الممتاز في إزالة المواد العضوية والبكتيريا من الماء. علاوة على ذلك، تم التعرف على خاصيته لفصل الأيونات ثنائية التكافؤ من مياه البحر باعتبارها ميزة عملية حيوية في استخراج محلول ملحي من مياه البحر.
      </p>
      `,
          descEn: `
      <p>
      Nanofiltration (NF) membranes are classified as a pressure-driven membrane process, falling between reverse osmosis (RO) and ultrafiltration (UF) in terms of pore size. The pore size ranges from 0.1 to 1 nanometer with a molecular weight cut-off (MWCO) between 200 and 1000 daltons. Nanofiltration has been widely adopted and used in water desalination due to its excellent performance in removing organic compounds and bacteria from water. Additionally, its ability to separate divalent ions from seawater is recognized as a crucial practical advantage in brine extraction from seawater.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'تركيز محلول ملحي لغشاء MBC',
          titleEn: 'Brine concentration of MBC membrane',
          infoAr: 'سنة التشغيل 2021 - السعة 6 م3/ساعة',
          infoEn: 'Year of Operation: 2021 - Capacity: 6 m³/hour',
          descAr: `
نظام تركيز المحلول الملحي الغشائي (MBC) هو تقنية مبتكرة تم استخدامها مؤخرًا من قبل WTIIRA لتركيز محلول ملحي SWRO من 78 جم / لتر إلى 250 جم / لتر وتعزيز استخراج المحلول الملحي لإنتاج المعادن والفلزات. تتضمن عملية MBC استخدام غشاء التناضح العكسي بمساعدة التناضح (OARO) في نظام متعدد المراحل مع إعادة تدوير داخلي للنفاذية لتعزيز تركيز أحادي التكافؤ في المحلول الملحي المركز النهائي. لقد ثبت أن العملية أكثر موثوقية واقتصادية مقارنة بعملية التركيز الحراري. تشمل المزايا الإضافية لعملية MBC زيادة استرداد المنتج وعمر الغشاء وتقليل استهلاك المواد الكيميائية لمحطة تحلية المياه الأم.
      `,
          descEn: `
      <p>
      The Membrane-Based Concentration (MBC) system is an innovative technology recently employed by WTIIRA to concentrate SWRO brine from 78 g/L to 250 g/L and enhance brine extraction for the production of minerals and metals. The MBC process involves the use of an Osmotically Assisted Reverse Osmosis (OARO) membrane in a multi-stage system with internal recycling of permeability to enhance the concentration of monovalent ions in the final concentrated brine. The process has been proven to be more reliable and economical compared to thermal concentration methods. Additional benefits of the MBC process include increased product recovery, longer membrane lifespan, and reduced chemical consumption for the main water desalination plant.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'جهاز التبلور الفراغي',
          titleEn: 'Vacuum crystallization device',
          infoAr: 'سنة التشغيل 2023 - السعة 220 كجم/دورة',
          infoEn: 'Year of Operation: 2021 - Capacity: 220 kg/cycle',
          descAr: `
          هذه الوحدة التجريبية عبارة عن جهاز بلورة حراري صغير الحجم مناسب لتركيز المحلول الملحي وبلورة ملح كلوريد الصوديوم (NaCl) بدرجة نقاء عالية (99.8%). يقوم بتطهير تيار يسمى المرارة بتركيز معدني عالي. يمكن استخدام المرارة لاستخراج عدد من المعادن والمواد الكيميائية مثل البروم والكالسيوم والمغنيسيوم والبوتاسيوم والليثيوم والروبيديوم وما إلى ذلك. تتضمن عملية التبلور إعادة ضغط البخار الميكانيكي (MVR) والدوران القسري.
      `,
          descEn: `
      <p>
      This experimental unit is a compact thermal crystallizer designed for concentrating brine and crystallizing sodium chloride (NaCl) to a high purity level (99.8%). It purifies a stream known as the brine with a high mineral concentration. The brine can be used to extract various minerals and chemicals such as bromine, calcium, magnesium, potassium, lithium, rubidium, and more. The crystallization process involves mechanical vapor recompression (MVR) and forced circulation.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدة استخلاص البروم',
          titleEn: 'Bromine extraction unit',
          infoAr: 'سنة التشغيل 2024 - الطاقة 6 كجم/يوم',
          infoEn: 'Year of Operation: 2024 - Capacity: 6 kg/day',
          descAr: `
          هذه الوحدة التجريبية عبارة عن مصنع صغير لاستخراج البروم وهو مناسب لاستخراج البروم السائل النقي (99.8%) من تيار تطهير البلورات (المر). يعتمد المصنع على العملية الباردة مع التهوية التي تقلل بشكل كبير من كمية متطلبات البخار. وهو يشمل جميع الميزات الأساسية لإنتاج البروم مثل نزع البروم والامتصاص والتحرير والتكثيف والتنقية.
      `,
          descEn: `
      <p>
      This experimental unit is a small-scale plant designed for bromine extraction. It is suitable for extracting pure liquid bromine (99.8%) from the brine stream (bittern). The plant relies on a cold process with ventilation, which significantly reduces the amount of steam required. It includes all essential features for bromine production, such as bromine removal, absorption, liberation, condensation, and purification
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
      ],
    },

    {
      data: [
        {
          titleAr: 'جهاز التخمير',
          titleEn: 'Fermentation device',
          infoAr: 'سنة التشغيل 2023',
          infoEn: 'Year of operation 2023',
          descAr: `
      <p>
      المخمر هو جهاز يمكنه توفير بيئة نمو ثابتة مثالية للكائنات الحية الدقيقة مثل البكتيريا والفطريات، لتعظيم إنتاج المنتجات الحيوية القيمة. يتم استخدامه لإنتاج ببتيد مضاد للميكروبات، للتحكم في التلوث البيولوجي الغشائي. الببتيد المنتج عبارة عن مواد طبيعية مضادة للميكروبات، والتي قد تقلل من استهلاك المواد الكيميائية، مما يوفر حلاً أكثر ملاءمة للبيئة للتحكم في التلوث البيولوجي الغشائي. علاوة على ذلك، يمكن استخدامه بطريقة لاهوائية لتحويل النفايات العضوية في محطات تحلية المياه (مثل الطحالب والأعشاب البحرية وقناديل البحر) إلى طاقة متجددة (الغاز الحيوي).
      </p>
      `,
          descEn: `
      <p>
     The fermenter is a device that provides an ideal and stable growth environment for microorganisms such as bacteria and fungi, to maximize the production of valuable bioproducts. It is used for producing antimicrobial peptides to control membrane biofouling. The peptides produced are natural antimicrobial agents, which may reduce the consumption of chemicals, offering a more environmentally friendly solution for controlling membrane biofouling. Additionally, it can be used in an anaerobic manner to convert organic waste in desalination plants (such as algae, seaweed, and jellyfish) into renewable energy (biogas).
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدة إنتاج كربونات الكالسيوم',
          titleEn: 'Calcium carbonate production unit',
          infoAr: 'سنة التشغيل 2023',
          infoEn: 'Year of operation 2023',
          descAr: `
منشأة إنتاج كربونات الكالسيوم الفاتريتي التي تستخدم محلول ملحي لتحلية مياه البحر لإنتاج كربونات الكالسيوم الفاتريتي عالية النقاء ذات الجسيمات الدقيقة والتي تتمتع بقيمة اقتصادية عالية. في هذا النظام، يلعب محلول ملحي SWRO دورًا مهمًا كمذيب. باستخدام نفايات صناعة الأسمنت (CKD = غبار أفران الأسمنت) كمصدر للكالسيوم والاستفادة من ثاني أكسيد الكربون (CO2) من الصناعة، والتي تعد جزءًا من الجهود المبذولة لحماية البيئة. يعتبر هذا أول مصنع تجريبي في العالم لإنتاج كربونات الكالسيوم الفاتريتي باستخدام محلول ملحي بسعة 50 طنًا / سنة.
      `,
          descEn: `
      <p>
      The facility for producing calcium carbonate from brine uses seawater desalination to produce high-purity, fine-particle calcium carbonate with significant economic value. In this system, the SWRO brine solution plays a crucial role as a solvent. It utilizes cement industry waste (CKD = Cement Kiln Dust) as a source of calcium and benefits from carbon dioxide (CO2) from the industry, which is part of the environmental protection efforts. This is the world's first pilot plant for producing calcium carbonate from brine with a capacity of 50 tons/year.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'التناضح المتأخر للضغط (PRO)',
          titleEn: 'Delayed pressure osmosis (PRO)',
          infoAr: 'سنة التشغيل 2023 - السعة 220 كجم/دورة',
          infoEn: 'Year of Operation: 2023 - Capacity: 220 kg/batch',
          descAr: `
          نظام PRO هو نظام لاستعادة الطاقة يستخدم محلول ملحي لتحلية المياه. يأتي مفهوم تشغيل النظام من اختلاف الملوحة (تدرج الملوحة) في تيارات مختلفة في محطات تحلية المياه. تُستخدم وحدة PRO
لإنتاج الضغط الهيدروليكي باستخدام محلول ملحي وتيارات نفايات أخرى من محطة تحلية المياه لإنتاج الكهرباء. تُستخدم وحدة على نطاق المختبر في محطة تجريبية كدليل على المفهوم لدراسة جدوى النطاق الواسع. تحتوي على غشاء ومضختين منفصلتين. يمكن أن يصل الحد الأقصى لضغط المحلول المختلف إلى 30 بار.
      `,
          descEn: `
      <p>
      System PRO is an energy recovery system that utilizes saline solutions for water desalination. The system operates based on salinity gradients (differences in salinity) between different streams in desalination plants. The PRO unit generates hydraulic pressure using saline solutions and other waste streams from the desalination plant to produce electricity. A laboratory-scale unit is used as a proof of concept in a pilot plant to study the feasibility of scaling up. It includes a membrane and two separate pumps, with a maximum pressure differential of up to 30 bar.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
      ],
    },
  ];
  content = this.tabData[0];
  selectTabs = this.Tabs[0];

  // logos = [
  //   'assets/images/water-sector-governance/logos/1.svg',
  //   'assets/images/water-sector-governance/logos/2.svg',
  //   'assets/images/water-sector-governance/logos/3.svg',
  //   'assets/images/water-sector-governance/logos/4.svg',
  //   'assets/images/water-sector-governance/logos/1.svg',
  //   'assets/images/water-sector-governance/logos/2.svg',
  //   'assets/images/water-sector-governance/logos/3.svg',
  //   'assets/images/water-sector-governance/logos/4.svg',
  //   'assets/images/water-sector-governance/logos/1.svg',
  //   'assets/images/water-sector-governance/logos/2.svg',
  //   'assets/images/water-sector-governance/logos/3.svg',
  //   'assets/images/water-sector-governance/logos/4.svg',
  //   'assets/images/water-sector-governance/logos/1.svg',
  //   'assets/images/water-sector-governance/logos/2.svg',
  //   'assets/images/water-sector-governance/logos/3.svg',
  //   'assets/images/water-sector-governance/logos/4.svg',
  //   'assets/images/water-sector-governance/logos/1.svg',
  //   'assets/images/water-sector-governance/logos/2.svg',
  //   'assets/images/water-sector-governance/logos/3.svg',
  //   'assets/images/water-sector-governance/logos/4.svg',
  //   'assets/images/water-sector-governance/logos/1.svg',
  //   'assets/images/water-sector-governance/logos/2.svg',
  //   'assets/images/water-sector-governance/logos/3.svg',
  //   'assets/images/water-sector-governance/logos/4.svg',
  // ];


  title: ILocalizedItem = {
    en: 'Pilot Plant | Water Technology Innovation and Research Institute',
    ar: 'مختبرات ومحطة معهد ابتكار تقنيات المياه والأبحاث',
  };

  description: ILocalizedItem = {
    en: 'Discover the advanced laboratories and experimental station at the Water Technology Innovation and Research Institute, focusing on water treatment, desalination, and cutting- edge technology development.',
    ar: 'استكشف المختبرات والمحطة التجريبية في معهد ابتكار تقنيات المياه والأبحاث، حيث يتم التركيز على معالجة المياه وتحلية المياه وتطوير التقنيات المتقدمة.',
  };

  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Vision 2030, water technology, desalination, water research, experimental station, laboratories, zero liquid discharge',
    ar: 'الهيئة السعودية للمياه, SWA, الرؤية 2030, تقنيات المياه, تحلية المياه, أبحاث المياه, المحطة التجريبية, المختبرات, تصريف السوائل الصفرية',
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.title,
      this.description,
      this.keywords,
      this.language
    );
  }

  selectTab(tab: any, index: number) {
    this.selectTabs = tab;
    this.Tabs.forEach((tab, i) => {
      tab.isActive = i === index;
    });
    this.content = this.tabData[index];
  }
}
