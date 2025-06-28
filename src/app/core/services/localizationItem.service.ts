import { Injectable } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Observable, of } from 'rxjs';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';

export interface Localizationitem {
  id: number;
  title: ILocalizedItem;
  breif: ILocalizedItem;
  properties: ILocalizedItem[];
  img: string;
  ksa2023: ILocalizedItem;
  ksaCAGR: ILocalizedItem;
  ksa2033: ILocalizedItem;
  ME2023: ILocalizedItem;
  MECAGR: ILocalizedItem;
  ME2033: ILocalizedItem;
  annualIncome2023: ILocalizedItem;
  annualIncome2033: ILocalizedItem;
  annualIncometext: ILocalizedItem;
  maxLimit2023: ILocalizedItem;
  maxLimit2033: ILocalizedItem;
  maxLimitText: ILocalizedItem;
  capitalInvest: ILocalizedItem;
  currentNetValue: ILocalizedItem;
  imports: ILocalizedItem;
  totalInput: ILocalizedItem;
  oppertunities: ILocalizedItem;
  governmentalIncome: ILocalizedItem;

}

@Injectable({
  providedIn: 'root',
})
export class LocalizationItemService {
  en = $localize`:@@en:en`;

  private localizationItems: Localizationitem[] = [
    {
      id: 1,
      title: { en: "Dual Media Filter (DMF)", ar: "مرشح الوسائط المزدوجة" },
      breif: { en: "Investment to develop local manufacturing of DMFs in KSA could have a cumulative GDP impact of SAR 26 Mn and create upto 73 jobs by 2033", ar: "يمكن أن يكون للاستثمار في تطوير التصنيع المحلي لمحركاتDMF  في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 26 مليون ريال سعودي وخلق ما يصل إلى 73 فرصة عمل بحلول عام 2033" },
      properties: [
        { en: "- Pressure dual media type", ar: "– نوع مرشح الضغط ذو الوسائط المزدوجة" },
        { en: "- Water desalination  applications", ar: "– مخصص لتطبيقات تحلية المياه" }
      ],
      img: "assets/images/investment/DMF.jpg",
      ksa2023: { en: "659 Bn", ar: "٦٥٩ مليار" },
      ksaCAGR: { en: "", ar: "" },
      ksa2033: { en: "", ar: "" },
      ME2023: { en: "205 Mn", ar: "٢٠٥ مليار" },
      MECAGR: { en: "", ar: "" },
      ME2033: { en: "", ar: "" },
      annualIncome2023: { en: "444", ar: "444" },
      annualIncome2033: { en: "", ar: "" },
      annualIncometext: { en: "DMF manufacturing with end- to- end localized value chain focused on pressure type DMFs in water sector, targeting KSA and MENA markets ", ar: "تصنيع مرشحات الوسائط المزدوجة (DMF) بسلسلة قيمة محلية متكاملة تركز على مرشحات الضغط من نوع DMF في قطاع المياه، مع استهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)." },
      maxLimit2023: { en: "435", ar: "435" },
      maxLimit2033: { en: "", ar: "" },
      maxLimitText: { en: "Max. commitment2 for potential offtake based on SWCC/SWPC capital projects demand for DMFs", ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على مرشحات الوسائط المزدوجة (DMFs) بناءً على مشاريع رأس المال الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC) وشركة المياه الوطنية (SWPC)." },
      capitalInvest: { en: "15–20 Mn", ar: "15–20 Mn" },
      currentNetValue: { en: "Positive", ar: "ايجابي" },
      imports: { en: "66 Mn", ar: "66 مليون ريال" },
      totalInput: { en: "26 Mn", ar: "26 مليون ريال" },
      oppertunities: { en: "73", ar: "73" },
      governmentalIncome: { en: "111", ar: "111" },
    },
    {
      id: 2,
      title: { en: "Energy Recovery Device (ERD)", ar: "جهاز استعادة الطاقة" },
      breif: { en: "Investment to develop local manufacturing of ERDs in KSA could have a cumulative GDP impact of SAR 137 Mn and create upto 45 jobs by 2033", ar: "يمكن أن يكون للاستثمار في تطوير التصنيع المحلي لأجهزة ERD  في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 137 مليون ريال سعودي وخلق ما يصل إلى 45 فرصة عمل بحلول عام 2033." },
      properties: [
        { en: "- Isobaric type ERDs", ar: "– أجهزة استرجاع الطاقة من نوع متساوي الضغط " },
        { en: "- All applications in water sector", ar: "– لجميع التطبيقات في قطاع المياه" }
      ],
      img: "assets/images/investment/ERD.jpg",
      ksa2023: { en: "303 Bn", ar: "٣٠٣ مليار" },
      ksaCAGR: { en: "", ar: "" },
      ksa2033: { en: "", ar: "" },
      ME2023: { en: "466 Bn", ar: "٤٦٦ مليار" },
      MECAGR: { en: "", ar: "" },
      ME2033: { en: "", ar: "" },
      annualIncome2023: { en: "247", ar: "247" },
      annualIncome2033: { en: "", ar: "" },
      annualIncometext: { en: "ERD manufacturing with end- to- end localized value chain focused on isobaric type ERDs in water sector, targeting KSA and MENA markets ", ar: "تصنيع أجهزة استرجاع الطاقة (ERD) بسلسلة قيمة محلية متكاملة، مع التركيز على أجهزة استرجاع الطاقة من نوع متساوي الضغط في قطاع المياه، واستهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)." },
      maxLimit2023: { en: "198", ar: "198" },
      maxLimit2033: { en: "", ar: "" },
      maxLimitText: { en: "Max. commitment2 for potential offtake based on SWCC/SWPC capital projects demand for ERDs", ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على أجهزة استرجاع الطاقة (ERDs) بناءً على مشاريع رأس المال الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC) وشركة نقل وتقنيات المياه (SWPC)." },
      capitalInvest: { en: "25–30 Mn", ar: "25–30 Mn" },
      currentNetValue: { en: "Positive", ar: "ايجابي" },
      imports: { en: "31 Mn", ar: "31 مليون ريال" },
      totalInput: { en: "137 Mn", ar: "137 مليون ريال" },
      oppertunities: { en: "45", ar: "45" },
      governmentalIncome: { en: "57 Mn", ar: "57 مليون ريال" },
    },
    {
      id: 3,
      title: { en: "Valves", ar: "الصمامات" },
      breif: { en: "Investment to expand local manufacturing of valves in KSA could have a cumulative GDP impact of SAR 1.45 Bn and create upto 1400 jobs by 2033", ar: "يمكن أن يكون للاستثمار في توسيع التصنيع المحلي للصمامات في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 1.45 مليار ريال سعودي وخلق ما يصل إلى 1400 فرصة عمل بحلول عام 2033" },
      properties: [
        { en: "- Ball valve", ar: " - صمام الكرة" },
        { en: "- Gate valve", ar: "- صمام البوابة" },
        { en: "- Check valve", ar: "- صمام الفحص" },
        { en: "- Butterfly valves", ar: "- صمامات الفراشة" },
        { en: "- Applications in water sector and beyond", ar: "- التطبيقات في قطاع المياه وما بعده" }
      ],
      img: "assets/images/investment/Valves.jpg",
      ksa2023: { en: "5.2 Bn", ar: "5.2 مليار" },
      ksaCAGR: { en: "6%", ar: "6%" },
      ksa2033: { en: "9.2 Bn", ar: "9.2 مليار" },
      ME2023: { en: "7.8 Bn", ar: "7.8 مليار" },
      MECAGR: { en: "5%", ar: "5%" },
      ME2033: { en: "12.5 Bn", ar: "12.5 مليار" },
      annualIncome2023: { en: "199", ar: "199" },
      annualIncome2033: { en: "713", ar: "713" },
      annualIncometext: { en: "Valve manufacturing with an end-to-end localized value chain focused on applications across industries and sectors, targeting KSA and MENA markets", ar: "تصنيع الصمامات بسلسلة قيمة محلية شاملة تركز على التطبيقات عبر الصناعات والقطاعات، وتستهدف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال أفريقيا" },
      maxLimit2023: { en: "46", ar: "46" },
      maxLimit2033: { en: "17", ar: "17" },
      maxLimitText: { en: "Max. commitment2 for potential offtake based on SWCC’s replacement demand (OPEX) for valves & spares", ar: "الالتزام الأقصى2 للشراء المحتمل بناءً على طلب الاستبدال (OPEX) الخاص بمؤسسة تحلية المياه المالحة للصمامات وقطع الغيار" },
      capitalInvest: { en: "180–185Mn", ar: "180–185Mn" },
      currentNetValue: { en: "Positive", ar: "ايجابي" },
      imports: { en: "650 Mn", ar: "650 مليون ريال" },
      totalInput: { en: "1.45 Bn", ar: "1.45 مليار ريال" },
      oppertunities: { en: "1366", ar: "1366" },
      governmentalIncome: { en: "192 Mn", ar: "192 مليون ريال" },
    },
    {
      id: 4,
      title: { en: "Electric motors", ar: "المحركات الكهربائية" },
      breif: { en: "Investment to expand local manufacturing of electric motors in KSA could have a cumulative GDP impact of SAR 680 Mn and create upto 593 jobs by 2033", ar: "الاستثمار في توسيع التصنيع المحلي للمحركات الكهربائية في المملكة العربية السعودية يمكن أن يكون له تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 680 مليون ريال سعودي وخلق ما يصل إلى 593 فرصة عمل بحلول عام 2033" },
      properties: [
        { en: "- Medium & high voltage", ar: " – جهد متوسط وعالي" },
        { en: "- 3-Ph squirrel case induction motor ", ar: "– محرك حثي ثلاثي الطور ذو قفص مضلع " },
        { en: "- Applications in water sector and beyond", ar: "– مخصص للتطبيقات في قطاع المياه وما بعده" }
      ],
      img: "assets/images/investment/Electric-motors.jpg",
      ksa2023: { en: "0.8 Bn", ar: "0.8 مليار" },
      ksaCAGR: { en: "2%", ar: "2%" },
      ksa2033: { en: "1.1 Bn", ar: "1.1 مليار" },
      ME2023: { en: "2.9 Bn", ar: "2.9 مليار" },
      MECAGR: { en: "2%", ar: "2%" },
      ME2033: { en: "3.5 Bn", ar: "3.5 مليار" },
      annualIncome2023: { en: "63", ar: "63" },
      annualIncome2033: { en: "260", ar: "260" },
      annualIncometext: { en: "Electric motor manufacturing with an end-to-end localized value chain focused on high voltage applications across industries and sectors, targeting KSA and MENA markets", ar: "تصنيع المحركات الكهربائية بسلسلة قيمة محلية متكاملة، مع التركيز على تطبيقات الجهد العالي عبر الصناعات والقطاعات المختلفة، واستهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)." },
      maxLimit2023: { en: "46", ar: "46" },
      maxLimit2033: { en: "64", ar: "64" },
      maxLimitText: { en: "Max. commitment3 for potential offtake based on SWCC’s replacement demand (OPEX) for electric motors & spares", ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على المحركات الكهربائية وقطع الغيار بناءً على احتياجات الاستبدال (النفقات التشغيلية - OPEX) الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC)." },
      capitalInvest: { en: "125–130Mn", ar: "125–130Mn" },
      currentNetValue: { en: "Positive", ar: "ايجابي" },
      imports: { en: "240 Mn", ar: "240 مليون ريال" },
      totalInput: { en: "680 Mn", ar: "680 مليون ريال" },
      oppertunities: { en: "593", ar: "593" },
      governmentalIncome: { en: "61 Mn", ar: "61 مليون ريال" },
    },
    {
      id: 5,
      title: { en: "Centrifugal Pumps", ar: "مضخات الطرد المركزي" },
      breif: { en: "Investment to expand local manufacturing of pumps in KSA could have a cumulative GDP impact of SAR 1.5 Bn and create upto 1000 jobs by 2033", ar: "يمكن أن يكون للاستثمار في توسيع التصنيع المحلي للمضخات في المملكة العربية السعودية تأثير تراكمي على الناتج المحلي الإجمالي بقيمة 1.5 مليار ريال سعودي وخلق ما يصل إلى 1000 فرصة عمل بحلول عام 2033" },
      properties: [
        { en: "- High pressure", ar: "– عالية الضغط " },
        { en: "- Single/Multi-stage", ar: "– أحادية/متعددة المراحل " },
        { en: "- Vertical & horizontal", ar: "– عمودية وأفقية " },
        { en: "- All applications in water sector and beyond", ar: "– مناسبة لجميع التطبيقات في قطاع المياه وما بعده" }
      ],
      img: "assets/images/investment/Centrifugal-pumps.jpg",
      ksa2023: { en: "2.6 Bn", ar: "2.6 مليار" },
      ksaCAGR: { en: "6%", ar: "6%" },
      ksa2033: { en: "4.2 Bn", ar: "4.2 مليار" },
      ME2023: { en: "10 Bn", ar: "10 مليار" },
      MECAGR: { en: "6%", ar: "6%" },
      ME2033: { en: "5.7 Bn", ar: "5.7 مليار" },
      annualIncome2023: { en: "619", ar: "619" },
      annualIncome2033: { en: "172", ar: "172" },
      annualIncometext: { en: "Centrifugal pump manufacturing with an end-to-end localized value chain focused on high pressure applications across industries and sectors, targeting KSA & MENA markets", ar: "تصنيع المضخات الطاردة المركزية بسلسلة قيمة محلية متكاملة، مع التركيز على تطبيقات الضغط العالي عبر الصناعات والقطاعات المختلفة، واستهداف أسواق المملكة العربية السعودية ومنطقة الشرق الأوسط وشمال إفريقيا (MENA)." },
      maxLimit2023: { en: "137", ar: "137" },
      maxLimit2033: { en: "84", ar: "84" },
      maxLimitText: { en: "Max. commitment2 for potential offtake based on SWCC’s replacement demand (OPEX) for pumps & spares", ar: "الحد الأقصى للالتزام المطلوب لتلبية الطلب المحتمل على المضخات وقطع الغيار بناءً على احتياجات الاستبدال (النفقات التشغيلية - OPEX) الخاصة بالمؤسسة العامة لتحلية المياه المالحة (SWCC)." },
      capitalInvest: { en: "75-80 Mn", ar: "75-80 MN" },
      currentNetValue: { en: "Positive", ar: "ايجابي" },
      imports: { en: "523 Mn", ar: "523 مليون ريال" },
      totalInput: { en: "1.5 Bn", ar: "1.5 مليار ريال" },
      oppertunities: { en: "1127", ar: "1127" },
      governmentalIncome: { en: "185 Mn", ar: "185 مليون ريال" },
    },

  ];

  constructor(private sanitizer: DomSanitizer) { }

  sanitizeUrl(url: string): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }



  getLocalizationitemById(id: number): Observable<Localizationitem | undefined> {
    const localizationItem = this.localizationItems.find((item) => item.id === id);
    return of(localizationItem);
  }

  getAllLocalizationitems(): Observable<Localizationitem[]> {

    return of(this.localizationItems);
  }


}
