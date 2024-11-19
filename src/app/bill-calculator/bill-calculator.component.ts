import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PageContainerComponent } from "../_shared/components/page-container/page-container.component";
interface IBill {
  nameEn: any;
  nameAr: any;
  beforeVAT: any;
  vat: any;
  vatValue: any;
  afterVAT: any;
}
@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent, FormsModule, ReactiveFormsModule],
  selector: 'app-bill-calculator',
  templateUrl: './bill-calculator.component.html',
  styleUrls: ['./bill-calculator.component.scss'],
  animations: [
    trigger('inOutAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1s ease-out', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        style({ opacity: 1 }),
        animate('1s ease-in', style({ opacity: 0 })),
      ]),
    ]),
  ],
})
export class BillCalculatorComponent {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];
  pageName: ILocalizedItem = { en: 'Water Bill Calculator', ar: 'حاسبة فاتورة المياه' };

  headerContent: ILocalizedItem = {
    en: 'Water Bill Calculator helps users estimate their water bill based on their consumption, as it calculates costs according to consumption and applicable tariffs, making it easier to manage water expenses.',
    ar: 'حاسبة فاتورة المياه تساعد المستخدمين في تقدير فاتورة المياه بناءً على استهلاكهم، حيث تحسب التكاليف وفقًا للاستهلاك والتعريفات المطبقة، مما يسهل إدارة نفقات المياه.',
  };
  enterUnit = false;
  calcForm: FormGroup;
  submitForm = false;
  result = false;
  showLogo = false;
  CustomerCategory = [
    {
      ar: 'سكني',
      en: 'Residential',
      value: 'Residential',
    },
    {
      ar: 'غير سكني',
      en: 'Non-Residential',
      value: 'Non-Residential'
    },
    {
      ar: 'حكومي',
      en: 'Governmental',
      value: 'Governmental',
    },
  ];

  MeterSize = [
    {
      ar: '0-20',
      en: '0-20',
      value: 20,
    },
    {
      ar: '25-40',
      en: '25-40',
      value: 40,
    },
    {
      ar: '50 أو أكثر',
      en: '50 or more',
      value: 50,
    },
  ];

  UnitsOptions = [
    {
      ar: 'وحدة واحدة',
      en: 'One unit',
      value: 1,
    },
    {
      ar: 'وحدتين',
      en: 'Two units',
      value: 2,
    },
    {
      ar: '3 وحدات',
      en: '3 units',
      value: 3,
    },
  ];


  wastewaterConnectionOptions = [
    {
      ar: 'نعم',
      en: 'Yes',
      value: true,
    },
    {
      ar: 'لا',
      en: 'No',
      value: false,
    },
  ];

  // calc var
  variableWaterCharges = 0;
  fixedCharges = 0;
  totalBill = 0;
  totalBillWithVAT = 0;
  totalVAT = 0;
  beforeVAT = 0.15;
  afterVAT = 1.15;
  adjustedSlabSize = 0;
  vat = '15%';
  adjustedSlabText = '';
  bills: IBill[] = [];


  // SEO
  title: ILocalizedItem = {
    en: 'Water Bill Calculator',
    ar: 'حاسبة فاتورة المياه',
  };
  description: ILocalizedItem = {
    en: 'The Water Bill Calculator helps users estimate their water bill based on their consumption. It calculates costs according to applied tariffs, making it easier to manage water expenses.',
    ar: 'حاسبة فاتورة المياه تساعد المستخدمين في تقدير فاتورة المياه بناءً على استهلاكهم، حيث تحسب التكاليف وفقًا للاستهلاك والتعريفات المطبقة، مما يسهل إدارة نفقات المياه.',
  };
  keywords: ILocalizedItem = {
    en: 'Water Bill Calculator, Water Consumption, Tariffs, Expenses, Saudi Arabia',
    ar: 'حاسبة فاتورة المياه, استهلاك المياه, التعريفات, النفقات, السعودية',
  };
  isBrowser: boolean;



  constructor(private fb: FormBuilder, private metaService: MetaTagsService, @Inject(PLATFORM_ID) private platformId: Object,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    this.calcForm = this.fb.group({
      category: ['', Validators.required],
      meterSize: ['', Validators.required],
      units: [1, Validators.required],
      Connection: ['', Validators.required],
      BillingCycle: ['', Validators.required],
      WaterConsumption: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.title,
      this.description,
      this.keywords,
      this.language
    );
  }

  selectCategory(category: string): void {
    if (category === 'Residential') {
      this.UnitsOptions = [
        {
          ar: 'وحدة واحدة',
          en: 'One unit',
          value: 1
        },
        {
          ar: 'وحدتين',
          en: 'Two units',
          value: 2
        },
        {
          ar: '3 وحدات',
          en: '3 units',
          value: 3
        },
      ];
    } else {
      this.UnitsOptions = [
        {
          ar: 'وحدة واحدة',
          en: 'One unit',
          value: 1
        },
      ];
    }
  }



  onSubmit() {
    this.submitForm = true;
    if (this.calcForm.valid) {
      this.submitForm = false;
      this.showLogo = true;
      parseFloat(this.calcForm.value.meterSize);
      this.calculateBill();
      this.result = true;
      setTimeout(() => {
        this.showLogo = false;
      }, 2000);
    }
  }
  clear() {
    this.result = false
    this.showLogo = false
    this.submitForm = false
    this.calcForm.reset()

  }

  calculateFixedCharges(
    category: string,
    meterSize: number,
    wastewaterConnection: any,
    days = 30
  ) {
    let fixedCharge = 0;
    const factor = days / 30;

    if (category === 'Residential') {
      if (meterSize <= 20) {
        fixedCharge = 5 * factor;
      } else if (meterSize >= 25 && meterSize <= 40) {
        fixedCharge = 10 * factor;
      } else if (meterSize >= 50) {
        fixedCharge = 15 * factor;
      }
    } else if (category === 'Non-Residential') {
      if (meterSize <= 20) {
        fixedCharge = 5 * factor;
      } else if (meterSize >= 25 && meterSize <= 40) {
        fixedCharge = 10 * factor;
      } else if (meterSize >= 50) {
        fixedCharge = 15 * factor;
      }
    } else if (category === 'Governmental') {
      fixedCharge = 1000 * factor;
      if (wastewaterConnection) {
        fixedCharge += 500 * factor;
      }
    }

    return fixedCharge;
  }

  calculateVariableWaterCharges(
    category: string,
    consumption: number,
    units = 1,
    days = 30
  ) {
    let totalVariableWaterCharge = 0;
    const unitConsumption = consumption / units;

    if (category === 'Governmental') {
      return {
        totalVariableWaterCharge: consumption * 6,
        adjustedSlabSize: 15,
      }; // 6 riyal per cubic meter for governmental
    }

    const factor = days / 30;
    const baseSlabSize = 15;
    const adjustedSlabSize = baseSlabSize * factor;

    const slabs = [
      { size: adjustedSlabSize, rate: 0.1 },
      { size: adjustedSlabSize, rate: 1 },
      { size: adjustedSlabSize, rate: 3 },
      { size: adjustedSlabSize, rate: 4 },
      { size: Infinity, rate: 6 },
    ];

    for (let i = 0; i < units; i++) {
      let remainingConsumption = unitConsumption;
      for (const slab of slabs) {
        if (remainingConsumption > slab.size) {
          totalVariableWaterCharge += slab.size * slab.rate;
          remainingConsumption -= slab.size;
        } else {
          totalVariableWaterCharge += remainingConsumption * slab.rate;
          break;
        }
      }
    }

    return { totalVariableWaterCharge, adjustedSlabSize };
  }

  calculateWastewaterCharges(variableWaterCharges: number, wastewaterConnection: any) {

    return wastewaterConnection ? variableWaterCharges * 0.5 : 0;
  }

  calculateTotalBill(
    category: any,
    meterSize: any,
    consumption: number,
    units = 1,
    wastewaterConnection = false,
    days = 30
  ) {
    const fixedCharges = this.calculateFixedCharges(
      category,
      meterSize,
      wastewaterConnection,
      days
    );
    const { totalVariableWaterCharge, adjustedSlabSize } =
      this.calculateVariableWaterCharges(category, consumption, units, days);
    const variableWaterCharges = totalVariableWaterCharge;
    const wastewaterCharges = this.calculateWastewaterCharges(
      variableWaterCharges,
      wastewaterConnection
    );

    const totalBill = fixedCharges + variableWaterCharges + wastewaterCharges;
    const totalBillWithVAT = totalBill * 1.15;

    // Use `adjustedSlabSize` as `segmentSize` for segment calculation
    const segmentSize = adjustedSlabSize;
    const unitConsumption = consumption / units;
    let segment = '';
    if (unitConsumption <= segmentSize) {
      segment = `0-${segmentSize.toFixed(2)}  - <b>First Segment</b>`;
    } else if (unitConsumption <= 2 * segmentSize) {
      segment = `${segmentSize.toFixed(2)}-${(2 * segmentSize).toFixed(
        2
      )}  - <b>Second Segment</b>`;
    } else if (unitConsumption <= 3 * segmentSize) {
      segment = `${(2 * segmentSize).toFixed(2)}-${(3 * segmentSize).toFixed(
        2
      )}  - <b>Third Segment</b>`;
    } else if (unitConsumption <= 4 * segmentSize) {
      segment = `${(3 * segmentSize).toFixed(2)}-${(4 * segmentSize).toFixed(
        2
      )}  - <b>Fourth Segment</b>`;
    } else {
      segment = `${(4 * segmentSize).toFixed(2)}+  - <b>Fifth Segment</b>`;
    }

    return { fixedCharges, variableWaterCharges, wastewaterCharges, totalBill, totalBillWithVAT, segment, consumption, days, adjustedSlabSize };

  }

  calculateBill() {
    const {
      fixedCharges,
      variableWaterCharges,
      wastewaterCharges,
      totalBill,
      totalBillWithVAT,
      segment,
      consumption: verifiedConsumption,
      days: calculatedDays,
      adjustedSlabSize,
    } = this.calculateTotalBill(
      this.calcForm.value.category,
      this.calcForm.value.meterSize,
      this.calcForm.value.WaterConsumption,
      this.calcForm.value.units,
      this.calcForm.value.Connection,
      this.calcForm.value.BillingCycle
    );

    this.variableWaterCharges = variableWaterCharges;
    this.fixedCharges = fixedCharges;
    this.totalBill = totalBill;
    this.totalBillWithVAT = totalBillWithVAT;
    this.totalVAT = totalBill * 0.15;
    this.adjustedSlabSize = adjustedSlabSize;
    this.adjustedSlabText =
      adjustedSlabSize > 15
        ? `${adjustedSlabSize.toFixed(2)} Cubic Meters (Adjusted Slab Size)`
        : `${adjustedSlabSize.toFixed(2)} Cubic Meters`;
    this.totalVAT = totalBill * 0.15;

    this.bills = [
      {
        nameAr: 'استهلاك المياه',
        nameEn: 'Water Consumption',
        beforeVAT: this.variableWaterCharges.toFixed(2),
        vat: this.vat,
        vatValue: (this.variableWaterCharges * this.beforeVAT).toFixed(2), // VAT value (SAR)
        afterVAT: (this.variableWaterCharges * this.afterVAT).toFixed(2),
      },
      {
        nameEn: 'Sewer Service',
        nameAr: 'خدمة الصرف الصحي',
        beforeVAT: wastewaterCharges.toFixed(2), // Before VAT (SAR)
        vat: '15%', // VAT percentage
        vatValue: (wastewaterCharges * this.beforeVAT).toFixed(2), // VAT value (SAR)
        afterVAT: (wastewaterCharges * this.afterVAT).toFixed(2), // After VAT (SAR)
      },
      {
        nameEn: 'Meter Tariff Fees',
        nameAr: 'رسوم العداد',
        beforeVAT: fixedCharges.toFixed(2), // Before VAT (SAR)
        vat: '15%', // VAT percentage
        vatValue: (fixedCharges * this.beforeVAT).toFixed(2), // VAT value (SAR)
        afterVAT: (fixedCharges * this.afterVAT).toFixed(2), // After VAT (SAR)
      },
      {
        nameEn: 'Total',
        nameAr: 'الإجمالي',
        beforeVAT: totalBill.toFixed(2),  // Total before VAT
        vat: this.vat,  // Leave VAT percentage empty as it's already calculated
        vatValue: (totalBill * this.beforeVAT).toFixed(2),  // VAT value (SAR)
        afterVAT: (totalBill * this.afterVAT).toFixed(2),  // Total after VAT (SAR)
      }


    ]





  }
}
