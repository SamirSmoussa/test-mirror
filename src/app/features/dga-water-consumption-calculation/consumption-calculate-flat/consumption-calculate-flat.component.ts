import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { ConsumptionCalculator } from '../services/consumption-calculate.service';
import { CalculationResult, MonthlyBilling, MonthlyBreakdown, WaterInputModel, WaterPayloadFlat } from '../../../_shared/_models/consumption-calculate';

@Component({
  selector: 'app-consumption-calculate-flat',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DgaButtonComponent, TextInputModernComponent2],
  templateUrl: './consumption-calculate-flat.component.html',
  styleUrl: './consumption-calculate-flat.component.scss'
})
export class ConsumptionCalculateFlatComponent {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  form: FormGroup;
  submitting = false;
  result?: CalculationResult;
  

  // Derived table and summary data
  tableData: Array<{
    Month: string;
    Residence: number;
    CarWashing: number;
    Total: number;
    Days: number;
    FixedCharges: number;
    VariableWaterCharges: number;
    WastewaterCharges: number;
    TotalAfterVat: number;
  }> = [];

  summary = {
    avgBill: 0,
    avgConsumption: 0,
    summerIncreasePercent: 0,
    winterDecreasePercent: 0,
  };

  constructor(private fb: FormBuilder, private calcService: ConsumptionCalculator) {
    this.form = this.fb.group({
      NumPeople: [null, [Validators.required, Validators.min(1)]],
      NumCars: [null, [Validators.required, Validators.min(0)]],
      CarWashFreq: [null, [Validators.required, Validators.min(0)]],
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value as WaterPayloadFlat;
    const obj:WaterPayloadFlat = {
    NumPeople: Number(payload.NumPeople),
    NumCars: Number(payload.NumCars),
    CarWashFreq: Number(payload.CarWashFreq)
  }
    this.submitting = true;
  this.calcService.calculateConsumption(obj).subscribe({
      next: (response) => {
         this.result = response;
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

    const rows: typeof this.tableData = entries.map((e) => {
      const monthIndex = Math.max(0, Math.min(11, isOneBased ? e.idx - 1 : e.idx));
      return {
        Month: getMonthLabel(monthIndex),
        Residence: e.monthlyItem.residence ?? 0,
        CarWashing: e.monthlyItem.carWashing ?? 0,
        Total: e.monthlyItem.total ?? 0,
        Days: e.monthlyItem.days ?? 0,
        FixedCharges: e.billingItem?.fixedCharges ?? 0,
        VariableWaterCharges: e.billingItem?.variableWaterCharges ?? 0,
        WastewaterCharges: e.billingItem?.wastewaterCharges ?? 0,
        TotalAfterVat: e.billingItem?.totalAfterVat ?? 0,
      };
    });

    this.tableData = rows;
    
    const sAny = this.result as unknown as Record<string, unknown>;
    const toNum = (v: unknown) => (typeof v === 'number' ? v : Number(v) || 0);
    this.summary = {
      avgBill: toNum(sAny['AvgBill'] ?? sAny['avgBill']),
      avgConsumption: toNum(sAny['AvgConsumption'] ?? sAny['avgConsumption']),
      summerIncreasePercent: toNum(sAny['SummerIncreasePercent'] ?? sAny['summerIncreasePercent']),
      winterDecreasePercent: toNum(sAny['WinterDecreasePercent'] ?? sAny['winterDecreasePercent']),
    };
  }
}
