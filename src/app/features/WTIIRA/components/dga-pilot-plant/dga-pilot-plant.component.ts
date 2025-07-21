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
      title: { en: 'About SWA', ar: 'عن الهيئة' },
    },
    {
      title: {
        en: 'The Water Technologies Innovation Institute and Research Advancements (WTIIRA)', ar: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة '
      },
      link: { path: '/wtiira' }

    },

  ];
  isBrowser: boolean;
  pageName: ILocalizedItem = { en: 'Pilot Plants', ar: 'المحطات التجريبية' };

  Tabs = [
    {
      en: 'Pretreatment and Reverse Osmosis',
      ar: 'وحدات المعالجة الأولية والتناضح العكسي',
      isActive: true
    },
    {
      en: 'Zero liquid Discharge (ZLD)',
      ar: 'وحدات صفر رجيع ملحي',
      isActive: false
    },
    {
      en: 'Renewable and Clean Energy Units',
      ar: 'وحدات الطاقة المتجددة والطاقة النظيفة',
      isActive: false
    },
    {
      en: 'Advanced Technology Units',
      ar: 'وحدات التقنية المتقدمة',
      isActive: false
    },

  ];
  currentTab = 0;


  tabData = [
    {
      data: [
        {
          titleAr: 'وحدة الفلترة ثنائية الوسائط(DMF)',
          titleEn: 'Dual Media Filter (DMF) Unit',
          infoAr: 'سنة التشغيل 2023 - الطاقة الاستيعابية 100 م³/ساعة',
          infoEn: 'Commissioning year: 2023 - Capacity: 100 m³/hou',
          descAr: `
      <p>
      الهدف الرئيسي من استخدام الفلاتر ثنائية الوسائط (DMF) هو تقليل مؤشر كثافة الرواسب (SDI) قبل أن تنتقل مياه البحر إلى وحدة التحلية العكسية (RO).
تحتوي مياه البحر عادةً على مواد عالقة كلية (TSS) يمكن أن تؤثر سلبًا على عملية التحلية بالأغشية. وتشمل هذه المواد العالقة جزيئات دقيقة مثل: الطمي، الطين، الرمل، المواد العضوية، الطحالب، والكائنات الدقيقة الأخرى.
من خلال إزالة هذه المواد العالقة، يتم تقليل فرق الضغط العالي وضمان فعالية المعدات التالية في سلسلة المعالجة، مثل الفلاتر الدقيقة وأغشية التحلية العكسية.
      </p>
      `,
          descEn: `
      <p>
      The main purpose of the dual media filters (DMFs) is to reduce the level of SDI (Silt Density Index) before the seawater goes  towards the reverse osmosis (RO) unit. Seawater usually contains Total Suspended Solids (TSS) that can negatively impact the RO process. Suspended solids include small particles, such as silt, clay, grit, organic matters, algae and other microorganisms. By removing the suspended solids we can reduce the high-pressure drop and guarantee the effectiveness of downstream filtration equipment such as precision filters, reverse osmosis membranes.

      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدات التناضح العكسي',
          titleEn: 'Reverse Osmosis Unit1​',
          infoAr: 'سنة التشغيل 2011 - السعة 10 م3/ساعة',
          infoEn: 'Commissioning year: 2011 - Capacity: 10 m³/hour​​',
          descAr: `
      <p>
     يشير مصطلح RO إلى "التناضح العكسي"، وهو عملية ترشيح تتم بعكس اتجاه الضغط الأسموزي.
تعمل أغشية التناضح العكسي كمنخل جزيئي، حيث تزيل ما يصل إلى 99.5٪ من المواد الصلبة، والميكروبات، والجزيئات الصغيرة، والمركبات العضوية ذات الأوزان الجزيئية الأكبر من 300 ميكرون، أو الجزيئات التي يزيد حجمها عن 0.001 ميكرون.
يُستخدم غشاء شبه نفاذ للفصل بين جزيئات الماء والمواد الأخرى المذابة أو المعلقة، وذلك من خلال تطبيق ضغط أعلى من الضغط الأسموزي.


      </p>
      `,
          descEn: `
      <p>
     RO stands for Reverse Osmosis, which means reverse filtration against osmotic pressure. RO membrane acts as a molecular sieve to remove up to 99.5% of the solids, microbes, small molecules and organic compounds of molecular weights greater than 300 microns or particles of >0.001 microns in size. It uses semi-permeable membrane to separate water molecules from other suspended and dissolved substances by applying pressure to overcome osmotic pressure.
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
          titleEn: 'Nano filtration unit 1',
          infoAr: 'سنة التشغيل 2010 - السعة 20 م3/ساعة',
          infoEn: 'Commissioning year: 2010 - Capacity 20 m³/hour',
          descAr: `
      <p>
      تُصنّف أغشية الترشيح بالنانو (NF) على أنها تقنية تعتمد على الضغط، وتقع من حيث حجم المسام بين أغشية التحلية العكسية (RO) وأغشية الترشيح الفائق (UF).
يبلغ حجم المسام فيها ما بين 0.1 إلى 1 نانومتر، وتتميز بحد فصل الوزن الجزيئي (MWCO) يتراوح بين 200 إلى 1000 دالتون.
تم اعتماد تقنية الترشيح بالنانو واستخدامها على نطاق واسع في تطبيقات التحلية، نظرًا لأدائها المتميز في إزالة المركبات العضوية والبكتيريا من المياه.
علاوة على ذلك، فإن قدرة NF على فصل الأيونات الثنائية من مياه البحر تُعد من المميزات الأساسية في عمليات استخراج المعادن من الرجيع الملحي.

      </p>
      `,
          descEn: `
      <p>
     A nanofiltration (NF) membrane is classified as a pressure-driven membrane process, falling between a reverse osmosis (RO) and ultrafiltration (UF) membrane in pore size. It has pore size in the range of 0.1–1 nm with molecular weight cut-off (MWCO) from 200 to 1000 Da. Nanofiltration has been adopted and frequently used in desalination due to its excellent performance in removing organics and bacteria from water. Moreover, its property to separate divalent ions from seawater has been recognized as the vital process feature in seawater brine mining.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدة تركيز الرجيع  الملحي بالأغشية',
          titleEn: 'Membrane Brine Concentrator (MBC) Unit',
          infoAr: 'سنة التشغيل 2021 - السعة 0.5 م3/ساعة',
          infoEn: 'Commissioning year: 2021 - Capacity: 0.5 m³/hour',
          descAr: `
      <p>
     يُعد نظام تركيز الرجيع بالأغشية (MBC) تقنية مبتكرة تم اعتمادها مؤخرًا من قبل WTIIRA بهدف تركيز الرجيع الناتج من وحدة التحلية العكسية (SWRO) من 78 جم/لتر حتى 250 جم/لتر، مما يُعزز من عمليات استخراج المعادن والعناصر من الرجيع الملحي.
تستخدم عملية MBC أغشية التناضح العكسي بمساعدة أسموزية (OARO) ضمن نظام متعدد المراحل، يتضمن إعادة تدوير داخلي للنفاذية، وذلك بهدف تعزيز تركيز الأيونات الأحادية في الرجيع النهائي المُركّز.
وقد أثبتت هذه التقنية أنها أكثر موثوقية وكفاءة من حيث التكلفة مقارنة بطرق التركيز الحراري التقليدية. من المزايا الإضافية لعملية MBC أيضًا: زيادة معدل استرجاع المنتجات، إطالة عمر الأغشية، وتقليل استهلاك المواد الكيميائية في محطة التحلية الرئيسية.

      </p>
      `,
          descEn: `
      <p>
      Membrane Brine Concentrator (MBC) system is an innovative technology which is recently employed by WTIIRA to concentrate the SWRO brine from 78 g/L up to 250 g/L and promote the brine mining for production of metals and minerals. The MBC process involves the use of Osmotically Assisted RO (OARO) membrane in multistage system with internal recirculation of permeate to enhance monovalent concentration in the final concentrated brine. The process has been proved to be more reliable and economical compared to the thermal concentration process. Additional advantages of the MBC process include increase in product recovery, membrane life and reduction in chemical consumption for the parent desalination plant
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدة البلورة',
          titleEn: 'Crystallizer Unit',
          infoAr: 'سنة التشغيل 2023 - السعة 220 كجم/دورة',
          infoEn: 'Commissioning year: 2021 - Capacity: 220 kg/cycle',
          descAr: `
      <p>
      هذه الوحدة التجريبية عبارة عن وحدة بلورة حرارية صغيرة تُدار بنظام الدُفعات، وتُستخدم لتركيز الرجيع الملحي وتبلور ملح كلوريد الصوديوم (NaCl) بدرجة نقاء عالية تصل إلى 99.8٪.
تُنتج الوحدة تيارًا يُعرف باسم "البترن"، وهو تيار غني بالمعادن يمكن استخدامه لاستخلاص مجموعة متنوعة من المعادن والعناصر الكيميائية، مثل البروم، الكالسيوم، المغنيسيوم، البوتاسيوم، الليثيوم، والروبيديوم.
تشمل عملية البلورة نظام إعادة ضغط البخار ميكانيكيًا (MVR) ونظام دوران بالقوة لضمان تبخير وتبلور فعّال ومُحكم.
      </p>
      `,
          descEn: `
      <p>
      This pilot unit is a small batch type thermal crystallizer which is suitable to concentrate brine and crystallize sodium chloride (NaCl) salt at high purity (99.8%). It purges a stream called bittern at high mineral concentration. The bittern can be used to extract a number of metals and chemicals such as bromine, calcium, magnesium, potassium, Lithium, Rubidium etc. The crystallization process includes mechanical vapour re-compression (MVR) and forced circulation.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدة التحليل الكهربائي العكسي',
          titleEn: 'Reverse Electrodialysis (RED) Unit',
          infoAr: 'سنة التشغيل 2025',
          infoEn: 'Commissioning year: 2025',
          descAr: `
      <p>
      تُعد تقنية التحليل الكهربائي العكسي (RED) من تقنيات الأغشية المستخدمة لإنتاج الكهرباء عبر "الخلط المُتحكم به" لمحاليل ذات تركيزات ملحية مختلفة، أي بين محلول مخفف ومحلول مركز.
بفضل وجود أغشية تبادل الأيونات (IEMs) يمكن إنتاج طاقة متجددة من خلال تحويل فرق التركيز الملحي، الذي عادةً ما يتبدد في حالة الخلط التلقائي غير المُتحكم، إلى تيار أيوني، ومن ثم تحويله في المرحلة الثانية إلى تيار كهربائي عند الأقطاب.
في تقنية RED، يتم ترتيب أغشية تبادل الأنيونات (AEM) وأغشية تبادل الكاتيونات (CEM) بشكل متناوب داخل خلية RED، وتُملأ الغرف الناتجة بشكل متناوب بمحلول عالي التركيز (مثل الرجيع الملحي) ومحلول منخفض التركيز (مثل الماء أو مياه البحر).
      </p>
      `,
          descEn: `
      <p>
      Reverse electrodialysis (RED) is a membrane technology for the production of electricity via the “controlled mixing” of solutions at different salt concentrations, i.e., a diluted solution and a concentrated solution. The presence of ion-exchange membranes (IEMs) allows the production of renewable energy by converting the salinity gradient, which would be dissipated during a spontaneous (i.e., uncontrolled) mixing process, into an ionic current and, in a second step, into electricity at the electrodes. In RED, Anion (AEM) and cation (CEM) exchange membranes are arranged alternatingly within a RED cell and the resulting chambers filled alternatingly with high-concentration (brine) and low-concentration solution (water/seawater).
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدة التبخير المعزز بالحمل الحراري',
          titleEn: 'Convection Enhanced Evaporation  Unit',
          infoAr: 'سنة التشغيل 2024',
          infoEn: 'Commissioning year: 2024',
          descAr: `
      <p>
      تُعد وحدة التبخير المعزز بالحمل الحراري نظامًا تجريبيًا قادرًا على معالجة الرجيع الملحي الناتج من وحدة SWRO، أو من NF، أو من MBC، وتركيزه حتى يتم الوصول إلى مستويات عالية جدًا من المواد الذائبة الكلية (TDS) تتجاوز 300,000 جزء في المليون.
في هذا النظام، يتم رفع نسبة المغنيسيوم إلى الكالسيوم (Mg/Ca) عبر إزالة الأيونات الثنائية التكافؤ في بداية العملية. تتراكم الأملاح على الصواني الهوائية، بينما يتدفق الرجيع عالي التركيز إلى الخزان. وإذا كان تيار التغذية نقيًا، فإن الأملاح الناتجة تكون نقية أيضًا.
كما يمكن استخدام هذه الوحدة في تطبيقات التخلص الكامل من السوائل (ZLD) ضمن معالجة مياه الصرف. وبما أنها تعتمد على مروحة ونظام صوانٍ مصمم ديناميكيًا هوائيًا لخلق فرق ضغط وتعزيز عملية التبخير، فإنها يمكن أن تُربط بسهولة مع نظام الطاقة الشمسية الكهروضوئية (PV) لتصبح نظامًا متكاملًا يعمل بالكامل بالطاقة المتجددة.
      </p>
      `,
          descEn: `
      <p>
     The convection enhanced evaporation demo unit is capable of utilizing SWRO brine, NF reject or MBC brine and concentrating it until very high TDS (>300,000 ppm) is achieved.
In this system, Mg/Ca ratio is increased by initial removal of divalent ions. Salt deposition occurs on the trays and the highly concentrated brine flows to the tank. If the feed stream is pure, the salt obtained is pure.
It can also be used for ZLD applications in wastewater treatment. As it uses a fan and an aerodynamically designed tray system to induce pressure drop and enhance evaporation, it can be easily coupled to a PV system to make it a completely renewable energy based system.

      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },

        {
          titleAr: 'وحدة استخلاص البرومين',
          titleEn: 'Bromine Extraction Unit',
          infoAr: 'سنة التشغيل 2025 - الطاقة الإنتاجية 6 كجم/يوم',
          infoEn: 'Commissioning year: 2025 - Capacity 6 kg/day',
          descAr: `
      <p>
      تُعد هذه الوحدة التجريبية منشأة صغيرة مخصصة لاستخلاص البرومين السائل النقي بنسبة نقاء تبلغ 99.8% من مياه البترن الناتجة من تيار طرد وحدة البلورة.
تعتمد عملية الاستخلاص على تقنية نفخ الهواء البارد، ما يُسهم في تقليل الحاجة إلى البخار وبالتالي تخفيض الانبعاثات غير المباشرة للغازات الدفيئة.
تتضمن الوحدة كافة المكونات الأساسية لمنشآت إنتاج البرومين، مثل:
إزالة البرومين، الامتصاص، الإطلاق، التكثيف، والتنقية.
      </p>
      `,
          descEn: `
      <p>
     This pilot unit is a small capacity bromine extraction plant which is suitable to extract pure liquid bromine (99.8%) from seawater bittern obtained from crystallizer purge stream.  The extraction process is based on cold air-blowing which greatly reduces the steam requirement and indirect greenhouse gas emission. The unit includes all essential features of bromine production plant such as bromine stripping, absorption, liberation, condensation and purification.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },

        {
          titleAr: 'وحدة استخلاص المغنيسوم',
          titleEn: 'Magnesium Extraction Unit',
          infoAr: 'سنة التشغيل 2025 - الطاقة الإنتاجية 0.2 كجم/يوم',
          infoEn: 'Commissioning year: 2025 - Capacity 0.2 kg/day',
          descAr: `
      <p>
      تُعد هذه الوحدة التجريبية نظامًا متقدمًا لاستخلاص معدن المغنيسيوم من أكسيد المغنيسيوم (MgO) باستخدام عملية اختزال حراري تعتمد على الكربون كمادة مختزلة. تتم عملية الاختزال في درجات حرارة عالية تصل إلى 1800 درجة مئوية، داخل بيئة محكمة ومصممة خصيصًا لضمان أقصى كفاءة وتحكم في التفاعلات الحرارية.
تتميز هذه التقنية بأنها أكثر كفاءة وأقل إصدارًا للانبعاثات مقارنة بتقنية Pidgeon التقليدية. كما أن المعدات والمواد المستخدمة في بناء الوحدة مصممة لتحمّل الظروف الشديدة مثل الحرارة العالية والتفاعل الكيميائي المباشر.
      </p>
      `,
          descEn: `
      <p>
    This pilot unit is a very small capacity magnesium extraction plant which is suitable to extract pure magnesium (99.8%) from the magnesium enriched brine.  The unit is based on a new carbothermic (CT) process using  magnesium oxide (MgO) from seawater brine. Carbon is used to reduce MgO into Mg metal at elevated temperature (1800oC). The CT process is highly efficient compared to the currently dominant Pidgeon process in terms of energy consumption, greenhouse gas emission, waste generation and overall operating cost.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },

        {
          titleAr: 'وحدة انتاج كربونات الكالسيوم',
          titleEn: 'Calcium Carbonate Production Unit',
          infoAr: 'سنة التشغيل 2024',
          infoEn: 'Commissioning year: 2024',
          descAr: `
      <p>
     تُعد وحدة إنتاج كربونات الكالسيوم من نوع الفاتيريت (Vaterite) وحدة تجريبية تستخدم الرجيع الملحي الناتج من تحلية مياه البحر لإنتاج جسيمات دقيقة وعالية النقاء من كربونات الكالسيوم الفاتيريتية، والتي تتميز بقيمة اقتصادية عالية.
في هذا النظام، يلعب الرجيع الملحي الناتج من وحدة التحلية العكسية (SWRO) دورًا رئيسيًا كمذيب. يتم استخدام نفايات صناعة الأسمنت المعروفة بغبار فرن الأسمنت (CKD) كمصدر للكالسيوم، بالإضافة إلى ثاني أكسيد الكربون (CO₂) المُستخلص من الانبعاثات الصناعية، وذلك كجزء من جهود الحفاظ على البيئة وتقليل الأثر الكربوني
تُعتبر هذه الوحدة أول منشأة تجريبية من نوعها في العالم لإنتاج كربونات الكالسيوم الفاتيريتية (CaCO₃) باستخدام الرجيع الملحي، بطاقة إنتاجية تبلغ 50 طن في السنة.
      </p>
      `,
          descEn: `
      <p>
   A  vaterite calcium carbonate production facility that utilizes seawater desalination brine  for the production of high-purity fine particle vaterite-type calcium carbonate which has high economic value.
In this system, SWRO brine plays an important role as solvent. Using the cement industry waste (CKD = Cement Kiln Dust) as a Calcium source and utilizing Carbon Dioxide (CO2) from industry, which are part of the efforts to protect the environment.
This is considered the World’s first demonstration pilot plant for the production of Vaterite CaCO3  using brine with a capacity of 50 ton/year.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
      ],
    },

    {
      data: [
        {
          titleAr: 'المجمع الشمسي المكافئ باستخدام الماء كسائل ناقل للحرارة',
          titleEn: 'Parabolic trough with water as the heat transfer fluid',
          infoAr: 'سنة التشغيل 2022 - الطاقة الإنتاجية 20 كيلوواط',
          infoEn: 'Commissioning year: 2022 - Capacity: 20 kW',
          descAr: `
      <p>
      تعتمد هذه الوحدة على الماء كسائل ناقل للحرارة، وتحقق كفاءة حرارية تقارب 45%. تكمن ميزة استخدام الماء في خفض التكلفة الرأسمالية لمجمع الطاقة الشمسية، إلا أن هناك حدًا لدرجة الحرارة عند 200 °C بسبب قيود الضغط العالي.
تُعدّ هذه الوحدة التجريبية فريدة من نوعها كونها نظامًا هجينًا يجمع بين مجمعي حرارة بدرجات حرارة منخفضة وعالية بهدف تقليل النفقات الرأسمالية.
      </p>
      `,
          descEn: `
      <p>
      The unit is based on water as the heat transfer fluid with thermal efficiency near 45%. The advantage of using water is that it decreases the capital cost of the solar collector solar energy; however, there is a temperature limitation at
200 oC due to high-pressure restrictions. This pilot is unique since it is a hybrid system between two different low and high temperature collectors to reduce CAPEX.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },

        {
          titleAr: 'المجمع الشمسي المكافئ باستخدام الزيت كسائل ناقل للحرارة',
          titleEn: 'Parabolic trough with oil as the heat transfer fluid',
          infoAr: 'سنة التشغيل 2023 - الطاقة الإنتاجية 20 كيلوواط',
          infoEn: 'Commissioning year: 2023 - Capacity: 20 kW',
          descAr: `
      <p>
      يستخدم نظام المجمع الشمسي المكافئ بطاقة 20 كيلوواط الزيت كسائل ناقل للحرارة، ويُظهر تكنولوجيا متقدمة في مجال الطاقة الشمسية الحرارية. تقوم المرايا المكافئة بتركيز أشعة الشمس على أنبوب استقبال، مما يؤدي إلى تسخين الزيت المتدفق إلى درجات حرارة عالية.
يُستخدم السائل المسخّن في توليد الطاقة الحرارية اللازمة لتشغيل تقنيات التحلية المختلفة. ويُسهم استخدام الزيت في تعزيز الكفاءة الحرارية، مما يضمن تحويلًا مثاليًا للطاقة. يُمثل هذا النظام نهجًا مبسطًا وفعّالًا لإنتاج الطاقة النظيفة والمتجددة، بما يتماشى مع أهداف الاستدامة العالمية.

      </p>
      `,
          descEn: `
      <p>
      The 20 kW parabolic trough system utilizes oil as its heat transfer fluid, showcasing an advanced solar thermal technology. The parabolic mirrors concentrate sunlight onto a receiver tube, heating the circulating oil to high temperatures. This heated fluid is then employed to generate enough thermal energy for different desalination technologies. The incorporation of oil enhances thermal efficiency, ensuring optimal energy conversion. This system represents a streamlined and efficient approach to clean, renewable energy generation, aligning with global sustainability goals.

      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },

        {
          titleAr: 'وحدة فريسنل الخطية',
          titleEn: 'Linear Fresnel',
          infoAr: 'سنة التشغيل 2023 - الطاقة الإنتاجية 20 كيلوواط',
          infoEn: 'Commissioning year: 2023 - Capacity: 20 kW',
          descAr: `
      <p>
      تُجسّد وحدة فريسنل الخطية المخصصة للتحلية نموذجًا مبتكرًا لدمج تقنيات الطاقة الشمسية من أجل إنتاج المياه المستدامة. تستخدم هذه الوحدة سلسلة من المرايا المسطّحة لتركيز ضوء الشمس على أنبوب استقبال خطي، مما يُولد حرارة بدرجة عالية.
تُستخدم الطاقة الحرارية الناتجة لتشغيل عملية تحلية المياه، حيث يتم تبخير مياه البحر ثم تكثيفها لإنتاج مياه عذبة. وبفضل حجمها المتوسط وكفاءتها، تُعدّ وحدة فريسنل بطاقة 20 كيلوواط خيارًا واعدًا للتحلية اللامركزية، إذ تسهم في تحسين كفاءة الطاقة وتعزيز استدامة المياه في المناطق التي تعاني من شحّ مصادر المياه العذبة

      </p>
      `,
          descEn: `
      <p>
      The linear Fresnel system adapted for desalination exemplifies an innovative integration of solar technology for sustainable water production. Utilizing a series of flat mirrors to concentrate sunlight onto a linear receiver, this system generates high-temperature heat. The thermal energy is then applied to power a desalination process, where seawater is evaporated and subsequently condensed to produce fresh water. With its modest scale and efficiency, the 20 kW linear Fresnel system offers a promising solution for decentralized desalination, contributing to both energy efficiency and water sustainability in regions with limited freshwater resources.

      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },

        {
          titleAr: 'محطة تجريبية للهيدروجين الأخضر',
          titleEn: 'Green Hydrogen pilot plant',
          infoAr: 'سنة التشغيل 2024 - الطاقة الإنتاجية  30 Nm³/ ساعة',
          infoEn: 'Commissioning year: 2024 - Capacity: 30 Nm3/h',
          descAr: `
      <p>
      تم تصميم هذه المحطة التجريبية لإنتاج الهيدروجين الأخضر، باستخدام محلل كهربائي من نوع غشاء تبادل البروتونات (PEM)، بطاقة إنتاجية متوقعة تبلغ حوالي 30 Nm3/ساعة.
تُعد هذه المبادرة المبتكرة خطوة رائدة في تطوير منظومة الطاقة بالمؤسسة، إذ تسهم في التحول نحو أساليب إنتاج أكثر نظافة ووعيًا بيئيًا. المشروع يسير وفق الجدول الزمني المحدد، ومن المتوقع اكتماله بحلول ديسمبر 2024، ليعلن انطلاقة جديدة لإنتاج الهيدروجين الأخضر ضمن إطار عمل المؤسسة العامة لتحلية المياه المالحة (SWCC).
      </p>
      `,
          descEn: `
      <p>
      The pilot plant is designed to produce green hydrogen, utilizing a Proton Exchange Membrane (PEM) electrolyzer with a projected capacity of around 30 Nm3/hr. This groundbreaking initiative is expected to revolutionize the corporation's energy landscape, fostering a transition towards cleaner and more environmentally responsible production methods. The project is on track for completion by December 2024, promising to usher in a new era of green hydrogen production within the SWCC framework.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },

        {
          titleAr: 'نظام كهروضوئي مقترن بثلاثة أنواع من البطاريات',
          titleEn: 'Photovoltaic system coupled with three types of batteries',
          infoAr: 'سنة التشغيل 2025',
          infoEn: 'Commissioning year: 2025 ',
          descAr: `
      <p>
     في هذا المشروع، يتم تركيب نظام طاقة شمسية كهروضوئية (PV) بسعة 53 كيلوواط جنبًا إلى جنب مع ثلاثة أنواع مختلفة من بطاريات التخزين: فاناديوم، ليثيوم، ورصاص. هذا النظام مصمم لتشغيل محطة تجريبية للتناضح العكسي (RO) من خلال تشغيل مضختين تعملان بجهد 480 فولت، كل منهما تسحب تيارًا بقوة 60 أمبير.
يهدف التنفيذ إلى تحسين كفاءة تخزين وتوريد الطاقة، وضمان تشغيل مستمر وموثوق لعملية تنقية المياه. وتتمحور الفكرة الأساسية لتشغيل محطة التناضح العكسي التجريبية باستخدام الألواح الكهروضوئية المقترنة بأنواع مختلفة من البطاريات حول إدارة الطاقة بكفاءة. يتم استخدام أنواع مختلفة من البطاريات (الرصاص الحمضي، الليثيوم أيون، والفاناديوم) لتخزين الطاقة الفائضة التي يتم إنتاجها بواسطة الألواح الكهروضوئية.
      </p>
      `,
          descEn: `
      <p>
     In this project, a photovoltaic (PV) solar energy system with a capacity of 53 kilowatts is being installed alongside three different types of storage batteries: Vanadium, Lithium, and Lead. This system is designed to power an experimental reverse osmosis (RO) station by operating two pumps that run on 480 volts, each drawing 60 amperes of current. The implementation aims to optimize energy storage and supply efficiency, ensuring continuous and reliable operation for the water purification process. The key principle of powering a reverse osmosis (RO) pilot plant using photovoltaic (PV) panels combined with different battery types revolves around efficient energy management. Different battery types ( lead-acid, lithium-ion, and vanadium) are used to store the excess energy produced by the PV panels.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
      ],
    },

    {
      data: [
        {
          titleAr: 'جهاز التخمير (Fermenter)',
          titleEn: 'Fermentation Unit',
          infoAr: 'سنة التشغيل 2023',
          infoEn: 'Commissioning year : 2023',
          descAr: `
      <p>
      جهاز التخمير هو وحدة تُوفّر بيئة نمو ثابتة ومثالية للكائنات الدقيقة مثل البكتيريا والفطريات، بهدف تعظيم إنتاج المواد الحيوية القيّمة. يُستخدم لإنتاج الببتيدات المضادة للميكروبات، والتي تُستخدم للحد من التلوث الحيوي لأغشية التحلية.
الببتيدات المنتجة تُعتبر مواد طبيعية مضادة للميكروبات، وقد تُساهم في تقليل استهلاك المواد الكيميائية، مما يوفّر حلًا أكثر صداقة للبيئة في التحكم بالتلوث الحيوي للأغشية.
بالإضافة إلى ذلك، يمكن تشغيل الجهاز بطريقة لاهوائية لتحويل النفايات العضوية في محطات التحلية (مثل الطحالب، والأعشاب البحرية، وقناديل البحر) إلى طاقة متجددة على شكل غاز الميثان الحيوي (Biomethane).
      </p>
      `,
          descEn: `
      <p>
    Fermenter is a device that can provide the optimal constant growth environment for microorganisms such as bacteria and fungi, to maximize the production of valuable bio-products. It is used to produce anti-microbial peptide, for membrane biofouling control. The produced peptide are natural anti-microbial substances, which may reduce the chemical consumption, providing a more environmental friendly membrane biofouling control solution. Moreover, it can be used in anaerobic way to convert organic waste in desalination plants (like algae, seaweed and jelly fish) into renewable energy (biomethane).

      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'وحدة التناضح المسترد',
          titleEn: 'pressure retarded osmosis (PRO) Unit',
          infoAr: 'سنة التشغيل 2023',
          infoEn: 'Commissioning year 2023',
          descAr: `
      <p>
      يُعد نظام PRO من أنظمة استرداد الطاقة التي تستخدم المحلول الملحي الناتج عن عمليات التحلية. يقوم مبدأ التشغيل على فرق الملوحة (تدرج الملوحة) بين التدفقات المختلفة داخل محطات التحلية، ويُستخدم هذا الفرق لإنتاج ضغط هيدروليكي باستخدام المحلول الملحي وتدفقات أخرى، بهدف توليد الكهرباء.
تُستخدم وحدة اختبار صغيرة على مستوى المختبر ضمن المحطة التجريبية لإثبات المفهوم ودراسة جدوى التطبيق على نطاق أوسع.
يتكوّن النظام من غشاء ومضختين منفصلتين، ويمكن أن يصل فرق الضغط بين المحاليل إلى 30 بار.
      </p>
      `,
          descEn: `
      <p>
      A PRO system is an energy recovery system that utilizes desalination brine. The operation concept of the system is coming from salinity difference (salinity gradient) in different streams in desalination plants. The PRO unit is used to produce hydraulic pressure using brine and other waste streams from the desalination plant to produce electricity.
A bench-scale unit  is used in pilot plant as a proof of concept  to study the feasibility of the large scale.
It is contains membrane and two separated pumps. The maximum pressure different solution can reach up to 30 bar.
      </p>
      `,
          img: '../../assets/images/related-sectors/5.png',
        },
        {
          titleAr: 'المفاعل الضوئي الحيوي',
          titleEn: 'Photobioreactor',
          infoAr: 'سنة التشغيل 2023',
          infoEn: 'Commissioning year 2023',
          descAr: `
      <p>
      المفاعل الضوئي الحيوي هو نظام يُوفّر بيئة نمو ثابتة للطحالب الدقيقة البحرية، بهدف تعظيم إنتاج الكتلة الحيوية. يُستخدم في زراعة الطحالب الدقيقة المتحملة للملوحة باستخدام المحلول الملحي الناتج من وحدات SWRO، مع الاستفادة من ثاني أكسيد الكربون (CO2) كمصدر للكربون، لتحويل مخلفات التحلية (CO2 والمحلول الملحي) إلى كتلة حيوية ذات قيمة.
تحتوي الكتلة الحيوية المنتجة على البروتينات، والسكريات المتعددة، والدهون، والصبغات، ما يجعلها مادة أولية قيّمة لتغذية الأحياء المائية (كالربيان والأسماك)، بالإضافة إلى استخدامها كمواد طبيعية خام في صناعات المكملات الغذائية، والصناعات الصيدلانية، والتجميلية.
      </p>
      `,
          descEn: `
      <p>
      Photobioreactor is a system that can provide constant growth environments for marine microalgae, to maximize the production of biomass. It is used to grow halotolerant microalgae in SWRO brine utilizing CO2 as carbon source, to convert the desalination waste streams (CO2 and brine) into valuable biomass. The produced biomass contains protein, polysaccharides, lipids and pigments, which can be used as feed stock for aquaculture industry (shrimp and fish), as natural raw materials for food supplemental, pharmaceutical and cometic industries.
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
    en: 'Pilot Plant',
    ar: 'مختبرات ومحطة معهد ابتكار تقنيات المياه والأبحاث',
  };

  description: ILocalizedItem = {
    en: 'Discover the advanced laboratories and experimental station at the Water Technology Innovation and Research Institute, focusing on water treatment, desalination, and cutting- edge technology development.',
    ar: 'استكشف المختبرات والمحطات التجريبية في معهد ابتكار تقنيات المياه والأبحاث، حيث يتم التركيز على معالجة المياه وتحلية المياه وتطوير التقنيات المتقدمة.',
  };

  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Vision 2030, water technology, desalination, water research, experimental station, laboratories, zero liquid discharge',
    ar: 'الهيئة السعودية للمياه, SWA, الرؤية 2030, تقنيات المياه, تحلية المياه, أبحاث المياه, المحطات التجريبية, المختبرات, تصريف السوائل الصفرية',
  };

  aboutUs = {
    en: `<p>
      Inspired by a spirit of innovation and driven by environmental and water-related challenges, the Water Technologies Innovation and Advanced Research Institute (WETERA) was established as a world-class national platform for research and development in water technologies and sustainable environmental solutions.<br>
      To realize this ambitious vision, the Institute established a specialized experimental infrastructure in Jubail Industrial City, Eastern Province, in 1407H (1987G), serving as a hub for applied research in water desalination.<br>
      WETERA has developed extensive expertise and advanced research capabilities that enable the study and evaluation of various water treatment and desalination technologies. Through pilot-scale operational models and precise system simulations, the Institute tests a broad range of treatment methods and evaluates technical solutions for practical application. It also develops innovative operational models, including technologies for mineral extraction from brine and beyond.<br>
      These pilot plants serve as WETERA's practical field arm, supporting the testing, evaluation, and qualification of industrial products—such as chemicals, membranes, equipment, and emerging technologies—for deployment across more than 32 desalination plants operated by the Saudi Water Authority's operational arm.<br>
      The facilities also include seawater pre-treatment units, thermal desalination systems, reverse osmosis units, and renewable energy modules. A specialized team in operations and maintenance ensures the adaptability to reconfigure and redesign systems to suit various research and testing scenarios.
    </p>`,
    ar: `<p>
      بروح الابتكار، وانطلاقًا من التحديات البيئية والمائية، تأسس معهد ابتكار تقنيات المياه والأبحاث المتقدمة (وتيرا) ليكون منصة وطنية رائدة على مستوى العالم في أبحاث وتطوير تقنيات المياه والحلول البيئية المستدامة.<br>
      وفي سبيل تحقيق هذه الرؤية الطموحة، أنشأ المعهد بنية تحتية تجريبية متخصصة، تضم مجموعة من المحطات في مدينة الجبيل بالمنطقة الشرقية عام 1407هـ (1987م)، لتكون مركزًا للأبحاث التطبيقية في مجال تحلية المياه.<br>
      يمتلك "وتيرا" خبرات تراكمية وبنية بحثية متقدمة تتيح له دراسة وتقييم مختلف تقنيات المعالجة والتحلية، من خلال نماذج تشغيل تجريبي ومحاكاة دقيقة لأداء الأنظمة والحلول. وتغطي هذه الأعمال مختلف طرق المعالجة وتحلية المياه، إلى جانب اختبار الحلول التقنية لأغراض التقييم العملي، وتطوير نماذج تشغيل مبتكرة، تشمل تقنيات استخلاص المعادن من الرجيع الملحي وغيرها.<br>
      وتُعد المحطات التجريبية الذراع التطبيقي الميداني للمعهد، حيث تمكّنه من اختبار وتقييم واعتماد المنتجات الصناعية، مثل المواد الكيميائية، والأغشية، والمعدات، والتقنيات الجديدة، لاستخدامها في أكثر من 32 محطة تحلية تابعة للذراع التشغيلي للهيئة السعودية للمياه.<br>
      كما تضم المحطات التجريبية وحدات لمعالجة مياه البحر قبل التحلية، ووحدات "تحلية حرارية" و "تحلية بالتناضح العكسي"، إضافة إلى منظومات الطاقة المتجددة، وفريقًا متخصصًا في التشغيل والصيانة يمتلك القدرة على تعديل وإعادة تصميم الوحدات لتناسب سيناريوهات الاختبار البحثي المختلفة.
    </p>`,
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
