import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl, FormArray } from '@angular/forms';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { ConsumptionCalculator } from '../services/consumption-calculate.service';
import { CalculationResult, MonthlyBilling, MonthlyBreakdown, WaterInputModel } from '../../../_shared/_models/consumption-calculate';
import { CheckboxInputConsumptionComponent } from '../../../_shared/_forms/checkbox-input-consumption/checkbox-input-consumption.component';
import { ChartConsumptionComponent } from '../chart-consumption/chart-consumption.component';

@Component({
  selector: 'app-consumption-calculate-villa',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, DropdownInputComponent, TextInputModernComponent2, CheckboxInputConsumptionComponent, DgaButtonComponent, ChartConsumptionComponent],
  templateUrl: './consumption-calculate-villa.component.html',
  styleUrl: './consumption-calculate-villa.component.scss'
})
export class ConsumptionCalculateVillaComponent {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  tableData: Array<{
    Month: string;
    Residence: number;
    CarWashing: number;
    Days: number;
    GreenLandscape: number;
    OpenSpace: number;
    SwimmingPool: number;
    Total: number;
  }> = [];
  summary = {
    avgBill: 0,
    totalConsumption: 0,
    avgConsumption: 0,
    totalFixedCharges: 0,
    totalVariableCharges: 0,
    totalWastewaterCharges: 0,
    summerIncreasePercent: 0,
    winterDecreasePercent: 0,
  };

  form: FormGroup;
  submitting = false;
  result?: CalculationResult;

  regionOptions: Array<{ value: string; label: string }> = [];
  cityOptions: Array<{ value: string; label: string }> = [];

  // Separate variables for Area (Region) and City selection
  selectedRegion: string | null = null;
  selectedCity: string | null = null;

  // Saudi Arabia regions and cities (base data with bilingual labels)
  private saRegionsBase: Array<{ value: string; labelAr: string; labelEn: string }> = [
    { value: 'riyadh', labelAr: 'الرياض', labelEn: 'Riyadh' },
    { value: 'makkah', labelAr: 'مكة المكرمة', labelEn: 'Makkah' },
    { value: 'madinah', labelAr: 'المدينة المنورة', labelEn: 'Madinah' },
    { value: 'eastern', labelAr: 'المنطقة الشرقية', labelEn: 'Eastern Province' },
    { value: 'asir', labelAr: 'عسير', labelEn: 'Asir' },
    { value: 'tabuk', labelAr: 'تبوك', labelEn: 'Tabuk' },
    { value: 'hail', labelAr: 'حائل', labelEn: 'Hail' },
    { value: 'northern-borders', labelAr: 'الحدود الشمالية', labelEn: 'Northern Borders' },
    { value: 'jazan', labelAr: 'جازان', labelEn: 'Jazan' },
    { value: 'najran', labelAr: 'نجران', labelEn: 'Najran' },
    { value: 'al-bahah', labelAr: 'الباحة', labelEn: 'Al Bahah' },
    { value: 'al-jawf', labelAr: 'الجوف', labelEn: 'Al Jawf' },
    { value: 'qassim', labelAr: 'القصيم', labelEn: 'Qassim' },
  ];

  private saCitiesBase: Array<{ value: string; region: string; labelAr: string; labelEn: string }> = [
    { value: 'riyadh-city', region: 'riyadh', labelAr: 'مدينة الرياض', labelEn: 'Riyadh' },
    { value: 'al-kharj', region: 'riyadh', labelAr: 'الخرج', labelEn: 'Al Kharj' },
    { value: 'makkah-city', region: 'makkah', labelAr: 'مكة المكرمة', labelEn: 'Makkah City' },
    { value: 'jeddah', region: 'makkah', labelAr: 'جدة', labelEn: 'Jeddah' },
    { value: 'medina', region: 'madinah', labelAr: 'المدينة المنورة', labelEn: 'Medina' },
    { value: 'dammam', region: 'eastern', labelAr: 'الدمام', labelEn: 'Dammam' },
    { value: 'khobar', region: 'eastern', labelAr: 'الخبر', labelEn: 'Khobar' },
    { value: 'dhahran', region: 'eastern', labelAr: 'الظهران', labelEn: 'Dhahran' },
    { value: 'abha', region: 'asir', labelAr: 'أبها', labelEn: 'Abha' },
    { value: 'khamis-mushait', region: 'asir', labelAr: 'خميس مشيط', labelEn: 'Khamis Mushait' },
    { value: 'tabuk-city', region: 'tabuk', labelAr: 'تبوك', labelEn: 'Tabuk' },
    { value: 'hail-city', region: 'hail', labelAr: 'حائل', labelEn: 'Hail' },
    { value: 'arar', region: 'northern-borders', labelAr: 'عرعر', labelEn: 'Arar' },
    { value: 'jazan-city', region: 'jazan', labelAr: 'جازان', labelEn: 'Jazan' },
    { value: 'najran-city', region: 'najran', labelAr: 'نجران', labelEn: 'Najran' },
    { value: 'al-bahah-city', region: 'al-bahah', labelAr: 'الباحة', labelEn: 'Al Bahah' },
    { value: 'sakaka', region: 'al-jawf', labelAr: 'سكاكا', labelEn: 'Sakaka' },
    { value: 'buraydah', region: 'qassim', labelAr: 'بريدة', labelEn: 'Buraydah' },
  ];

  // Mapped options based on current language
  get saRegionsOptions(): Array<{ value: string; label: string }> {
    const isAr = this.language === 'ar';
    return this.saRegionsBase.map(r => ({ value: r.value, label: isAr ? r.labelAr : r.labelEn }));
  }

  get saCityOptionsFiltered(): Array<{ value: string; label: string }> {
    const isAr = this.language === 'ar';
    return this.saCitiesBase
      .filter(c => !this.selectedRegion || c.region === this.selectedRegion)
      .map(c => ({ value: c.value, label: isAr ? c.labelAr : c.labelEn }));
  }

  months = [
    { key: 'Jan', ar: 'يناير', en: 'January' },
    { key: 'Feb', ar: 'فبراير', en: 'February' },
    { key: 'Mar', ar: 'مارس', en: 'March' },
    { key: 'Apr', ar: 'أبريل', en: 'April' },
    { key: 'May', ar: 'مايو', en: 'May' },
    { key: 'Jun', ar: 'يونيو', en: 'June' },
    { key: 'Jul', ar: 'يوليو', en: 'July' },
    { key: 'Aug', ar: 'أغسطس', en: 'August' },
    { key: 'Sep', ar: 'سبتمبر', en: 'September' },
    { key: 'Oct', ar: 'أكتوبر', en: 'October' },
    { key: 'Nov', ar: 'نوفمبر', en: 'November' },
    { key: 'Dec', ar: 'ديسمبر', en: 'December' },
  ];

  monthsColumns: { key: string; ar: string; en: string }[][] = [];

  // VAT breakdown data (placeholder values) and totals
  vatRate = 0.15;
  billingRows: Array<{ labelAr: string; labelEn: string; beforeVat: number }> = [
    { labelAr: 'ري المساحات الخضراء', labelEn: 'Green Landscape', beforeVat: 120 },
    { labelAr: 'مساحة حوض السباحة', labelEn: 'Swimming Pool', beforeVat: 80 },
    { labelAr: 'المساحة المفتوحة', labelEn: 'Open Space Area', beforeVat: 40 },
    { labelAr: 'عدد الأشجار', labelEn: 'Number of Trees', beforeVat: 35 },
    { labelAr: 'غسيل السيارات شهرياً', labelEn: 'Car Wash Monthly', beforeVat: 21 },
  ];

  get totalBeforeVat(): number {
    return this.billingRows.reduce((sum, r) => sum + r.beforeVat, 0);
  }

  get totalTax(): number {
    return +(this.totalBeforeVat * this.vatRate).toFixed(2);
  }

  get totalAfterVat(): number {
    return +(this.totalBeforeVat + this.totalTax).toFixed(2);
  }

  // Separate state for interest months selection (not part of reactive form)
  interestSelection: Record<string, boolean> = {};
  selectedInterestMonths: string[] = [];

  chartCategories: string[] = [];
  chartSeriesData: { name: string; data: number[]; color?: string; barWidth?: number }[] = [];


  onToggleMonth(key: string, checked: boolean) {
    const ctrl = this.form.get('PoolChangeMonths');
    const current: string[] = Array.isArray(ctrl?.value) ? [...(ctrl!.value as string[])] : [];
    if (checked && !current.includes(key)) current.push(key);
    if (!checked && current.includes(key)) current.splice(current.indexOf(key), 1);
    ctrl?.setValue(current);
    ctrl?.markAsDirty();
    ctrl?.markAsTouched();
    // Keep local helpers in sync if referenced elsewhere
    this.interestSelection[key] = checked;
    this.selectedInterestMonths = current;
  }

  constructor(private fb: FormBuilder, private calcService: ConsumptionCalculator) {
    this.form = this.fb.group({
      NumPeople: [null, [Validators.required, Validators.min(5)]],
      LandscapeArea: [null, Validators.maxLength(5)],
      NumTrees: [null, Validators.maxLength(5)],
      PoolDimensionsM: this.fb.array([
        this.fb.control(null, Validators.maxLength(5)),
        this.fb.control(null, Validators.maxLength(5)),
        this.fb.control(null, Validators.maxLength(5)),
      ]),
      PoolChangeMonths: [],
      OpenSpaceArea: [null, Validators.maxLength(5)],
      OpenSpaceWashFreq: [null, Validators.maxLength(5)],
      NumCars: [null, Validators.maxLength(5)],
      CarWashFreq: [null, Validators.maxLength(5)],
      MeterSize: [null, Validators.maxLength(5)],
    });

    const monthsGroup = this.form.get('months');
    if (monthsGroup) {
      monthsGroup.addValidators(this.atLeastOneSelectedValidator());
    }

    this.monthsColumns = [
      ['Sep', 'Oct', 'Nov', 'Dec'].map((k) => this.months.find((m) => m.key === k)!),
      ['May', 'Jun', 'Jul', 'Aug'].map((k) => this.months.find((m) => m.key === k)!),
      ['Jan', 'Feb', 'Mar', 'Apr'].map((k) => this.months.find((m) => m.key === k)!),
    ];
  }

  get poolDimensions(): FormArray {
    return this.form.get('PoolDimensionsM') as FormArray;
  }

  private atLeastOneSelectedValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      const group = control as FormGroup;
      const hasOneSelected = Object.values(group.value || {}).some((v) => !!v);
      return hasOneSelected ? null : { atLeastOne: true };
    };
  }

  // // chart functionality 

  // options: EChartsCoreOption = {
  //   legend: {},
  //   tooltip: {},
  //   dataset: {
  //     // Provide a set of data.
  //     source: [
  //       ['product', '2015', '2016', '2017'],
  //       ['Matcha Latte', 43.3, 85.8, 93.7],
  //       ['Milk Tea', 83.1, 73.4, 55.1],
  //       ['Cheese Cocoa', 86.4, 65.2, 82.5],
  //       ['Walnut Brownie', 72.4, 53.9, 39.1],
  //     ],
  //   },
  //   // Declare an x-axis (category axis).
  //   // The category map the first column in the dataset by default.
  //   xAxis: { type: 'category' },
  //   // Declare a y-axis (value axis).
  //   yAxis: {},
  //   // Declare several 'bar' series,
  //   // every series will auto-map to each column by default.
  //   series: [{ type: 'bar' }, { type: 'bar' }, { type: 'bar' }],
  // };

  // mergeOptions?: EChartsCoreOption;

  // RandomDataset() {
  //   this.mergeOptions = {
  //     dataset: {
  //       source: [
  //         ['product', '2015', '2016', '2017'],
  //         ['Matcha Latte', ...this.getRandomValues()],
  //         ['Milk Tea', ...this.getRandomValues()],
  //         ['Cheese Cocoa', ...this.getRandomValues()],
  //         ['Walnut Brownie', ...this.getRandomValues()],
  //       ],
  //     },
  //   };
  // }

  // private getRandomValues() {
  //   const res: number[] = [];
  //   for (let i = 0; i < 3; i++) {
  //     res.push(Math.random() * 100);
  //   }
  //   return res;
  // }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const selectedMonths: string[] = Array.isArray(this.form.get('PoolChangeMonths')?.value)
      ? (this.form.get('PoolChangeMonths')!.value as string[])
      : [];

    // Build payload dynamically; omit any empty or undefined values
    const payload: Partial<WaterInputModel> = {};
    const addNum = (key: keyof WaterInputModel, controlName: string) => {
      const raw = this.form.get(controlName)?.value;
      const isEmptyString = typeof raw === 'string' && raw.trim() === '';
      if (raw === null || raw === undefined || isEmptyString) return;
      const num = Number(raw);
      if (!Number.isNaN(num)) (payload as Record<string, unknown>)[key as string] = num;
    };

    addNum('NumPeople', 'NumPeople');
    addNum('LandscapeArea', 'LandscapeArea');
    addNum('NumTrees', 'NumTrees');
    addNum('OpenSpaceArea', 'OpenSpaceArea');
    addNum('OpenSpaceWashFreq', 'OpenSpaceWashFreq');
    addNum('NumCars', 'NumCars');
    addNum('CarWashFreq', 'CarWashFreq');
    addNum('MeterSize', 'MeterSize');

    const poolDimsRaw = this.form.get('PoolDimensionsM')?.value;
    const poolDimsClean = Array.isArray(poolDimsRaw)
      ? (poolDimsRaw as unknown[])
        .map((v) => Number(v))
        .filter((v) => !Number.isNaN(v))
      : [];
    if (poolDimsClean.length > 0) {
      payload.PoolDimensionsM = poolDimsClean;
    }
    if (selectedMonths.length > 0) {
      payload.PoolChangeMonths = selectedMonths;
    }

    this.submitting = true;
    this.calcService.calculateConsumption(payload as WaterInputModel).subscribe({
      next: (res) => {
        this.result = res;
        this.populateTableAndSummary();
        this.submitting = false;
      },
      error: () => {
        this.submitting = false;
      },
    });
  }

  private populateTableAndSummary() {
    if (!this.result) {
      this.tableData = [];
      return;
    }

    const monthsEn = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const monthsAr = [
      'يناير',
      'فبراير',
      'مارس',
      'أبريل',
      'مايو',
      'يونيو',
      'يوليو',
      'أغسطس',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ];

    const getMonthLabel = (i: number) =>
      this.language === 'ar' ? monthsAr[i] : monthsEn[i];

    // Build strongly-typed rows from the API response, supporting arrays and name keys.
    const rAny = this.result as unknown as Record<string, unknown>;
    const monthlyRaw: unknown = (rAny['Monthly'] ?? rAny['monthly']) ?? {};
    const billingRaw: unknown = (rAny['MonthlyBilling'] ?? rAny['monthlyBilling']) ?? {};

    type Entry = { idx: number; monthlyItem: MonthlyBreakdown; billingItem?: MonthlyBilling };
    const entries: Entry[] = [];

    const isRecord = (val: unknown): val is Record<string, unknown> => !!val && typeof val === 'object' && !Array.isArray(val);

    if (Array.isArray(monthlyRaw)) {
      const mArr = monthlyRaw as MonthlyBreakdown[];
      for (let idx = 0; idx < mArr.length; idx++) {
        const monthlyItem = mArr[idx];
        if (!monthlyItem) continue;
        let billingItem: MonthlyBilling | undefined;
        if (Array.isArray(billingRaw)) {
          billingItem = (billingRaw as MonthlyBilling[])[idx];
        } else if (isRecord(billingRaw)) {
          const bRec = billingRaw as Record<string, MonthlyBilling>;
          billingItem = bRec[String(idx)] ?? bRec[idx as unknown as keyof typeof bRec];
        }
        entries.push({ idx, monthlyItem, billingItem });
      }
    } else if (isRecord(monthlyRaw)) {
      const mRec = monthlyRaw as Record<string, MonthlyBreakdown>;
      const monthIndexByName = new Map<string, number>();
      monthsEn.forEach((m, i) => monthIndexByName.set(m.toLowerCase(), i));
      monthsAr.forEach((m, i) => monthIndexByName.set(m.toLowerCase(), i));

      for (const key of Object.keys(mRec)) {
        const monthlyItem = mRec[key];
        if (!monthlyItem) continue;
        let idx = Number.parseInt(key, 10);
        if (Number.isNaN(idx)) {
          const mapped = monthIndexByName.get(key.toLowerCase());
          if (typeof mapped !== 'number') continue;
          idx = mapped;
        }
        let billingItem: MonthlyBilling | undefined;
        if (Array.isArray(billingRaw)) {
          billingItem = (billingRaw as MonthlyBilling[])[idx];
        } else if (isRecord(billingRaw)) {
          const bRec = billingRaw as Record<string, MonthlyBilling>;
          billingItem = bRec[key] ?? bRec[String(idx)] ?? bRec[idx as unknown as keyof typeof bRec];
        }
        entries.push({ idx, monthlyItem, billingItem });
      }
    }

    // Detect one-based indexing
    const idxs = entries.map((e) => e.idx);
    const isOneBased = idxs.includes(1) && !idxs.includes(0);

    const rows = entries.map((e) => {
      const monthIndex = Math.max(0, Math.min(11, isOneBased ? e.idx - 1 : e.idx));
      return {
        Month: getMonthLabel(monthIndex),
        Residence: e.monthlyItem.residence ?? 0,
        CarWashing: e.monthlyItem.carWashing ?? 0,
        Days: e.monthlyItem.days ?? 0,
        GreenLandscape: e.monthlyItem.greenLandscape ?? 0,
        OpenSpace: e.monthlyItem.openSpace ?? 0,
        SwimmingPool: e.monthlyItem.swimmingPool ?? 0,
        Total: e.monthlyItem.total ?? 0,
      };
    });
    // for deploy
    this.tableData = rows;
    this.chartCategories = this.tableData.map((r) => r.Month);
    this.chartSeriesData = [
      {
        name: this.language === 'ar' ? 'السكن' : 'Residence',
        data: this.tableData.map((r) => r.Residence),
        color: '#1B8354',
        barWidth: 64,
      },
      {
        name: this.language === 'ar' ? 'غسيل السيارات' : 'Car Wash',
        data: this.tableData.map((r) => r.CarWashing),
        color: '#166A45',
        barWidth: 64,
      },
      {
        name: this.language === 'ar' ? 'المساحة الخضراء' : 'Green Landscape',
        data: this.tableData.map((r) => r.GreenLandscape),
        color: '#54C08A',
        barWidth: 64,
      },
      {
        name: this.language === 'ar' ? 'مساحة حمام السباحة' : 'Swimming Pool',
        data: this.tableData.map((r) => r.SwimmingPool),
        color: '#E5E7EB',
        barWidth: 64,
      },
      {
        name: this.language === 'ar' ? 'الفناء المنزلي' : 'Courtyard',
        data: this.tableData.map((r) => r.OpenSpace),
        color: '#14573A',
        barWidth: 64,
      },
    ];

    const sAny = this.result as unknown as Record<string, unknown>;
    const toNum = (v: unknown) => (typeof v === 'number' ? v : Number(v) || 0);
    this.summary = {
      avgBill: toNum(sAny['AvgBill'] ?? sAny['avgBill']),
      totalConsumption: toNum(sAny['TotalConsumption'] ?? sAny['totalConsumption']),
      avgConsumption: toNum(sAny['AvgConsumption'] ?? sAny['avgConsumption']),
      totalFixedCharges: toNum(sAny['TotalFixedCharges'] ?? sAny['totalFixedCharges']),
      totalVariableCharges: toNum(sAny['TotalVariableCharges'] ?? sAny['totalVariableCharges']),
      totalWastewaterCharges: toNum(sAny['TotalWastewaterCharges'] ?? sAny['totalWastewaterCharges']),
      summerIncreasePercent: toNum(sAny['SummerIncreasePercent'] ?? sAny['summerIncreasePercent']),
      winterDecreasePercent: toNum(sAny['WinterDecreasePercent'] ?? sAny['winterDecreasePercent']),
    };
  }
}
