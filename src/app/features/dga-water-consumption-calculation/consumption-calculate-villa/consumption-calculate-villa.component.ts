import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { CheckboxInputComponent } from '../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { ConsumptionCalculator } from '../services/consumption-calculate.service';
import { CalculationResult, WaterInputModel } from '../../../_shared/_models/consumption-calculate';

@Component({
  selector: 'app-consumption-calculate-villa',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, DropdownInputComponent, TextInputModernComponent2, CheckboxInputComponent, DgaButtonComponent],
  templateUrl: './consumption-calculate-villa.component.html',
  styleUrl: './consumption-calculate-villa.component.scss'
})
export class ConsumptionCalculateVillaComponent {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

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
    { key: 'jan', ar: 'يناير', en: 'January' },
    { key: 'feb', ar: 'فبراير', en: 'February' },
    { key: 'mar', ar: 'مارس', en: 'March' },
    { key: 'apr', ar: 'أبريل', en: 'April' },
    { key: 'may', ar: 'مايو', en: 'May' },
    { key: 'jun', ar: 'يونيو', en: 'June' },
    { key: 'jul', ar: 'يوليو', en: 'July' },
    { key: 'aug', ar: 'أغسطس', en: 'August' },
    { key: 'sep', ar: 'سبتمبر', en: 'September' },
    { key: 'oct', ar: 'أكتوبر', en: 'October' },
    { key: 'nov', ar: 'نوفمبر', en: 'November' },
    { key: 'dec', ar: 'ديسمبر', en: 'December' },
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

  onToggleMonth(key: string, checked: boolean) {
    this.interestSelection[key] = checked;
    this.selectedInterestMonths = Object.entries(this.interestSelection)
      .filter(([_, v]) => !!v)
      .map(([k]) => k);
  }

  constructor(private fb: FormBuilder, private calcService: ConsumptionCalculator) {
    this.form = this.fb.group({
      NumPeople: [null, [Validators.required, Validators.min(1)]],
      LandscapeArea: [null, [Validators.required, Validators.min(0)]],
      NumTrees: [null, [Validators.required, Validators.min(0)]],
      PoolDimensionsM: this.fb.array([]),
      PoolChangeMonths: [[]],
      OpenSpaceArea: [null, [Validators.required, Validators.min(0)]],
      OpenSpaceWashFreq: [null, [Validators.required, Validators.min(0)]],
      NumCars: [null, [Validators.required, Validators.min(0)]],
      CarWashFreq: [null, [Validators.required, Validators.min(0)]],
      MeterSize: [null, [Validators.required, Validators.min(0)]],
    });

    const monthsGroup = this.form.get('months');
    if (monthsGroup) {
      monthsGroup.addValidators(this.atLeastOneSelectedValidator());
    }

    this.monthsColumns = [
      ['sep', 'oct', 'nov', 'dec'].map((k) => this.months.find((m) => m.key === k)!),
      ['may', 'jun', 'jul', 'aug'].map((k) => this.months.find((m) => m.key === k)!),
      ['jan', 'feb', 'mar', 'apr'].map((k) => this.months.find((m) => m.key === k)!),
    ];
  }

  private atLeastOneSelectedValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      const group = control as FormGroup;
      const hasOneSelected = Object.values(group.value || {}).some((v) => !!v);
      return hasOneSelected ? null : { atLeastOne: true };
    };
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const monthsGroup = this.form.get('months') as FormGroup;
    const selectedMonths: string[] = Object.entries(monthsGroup?.value || {})
      .filter(([_, v]) => !!v)
      .map(([k]) => k);

    const payload: WaterInputModel = {
      NumPeople: this.form.get('NumPeople')!.value,
      LandscapeArea: this.form.get('LandscapeArea')!.value,
      NumTrees: this.form.get('NumTrees')!.value,
      PoolDimensionsM: this.form.get('PoolDimensionsM')!.value || [],
      PoolChangeMonths: selectedMonths,
      OpenSpaceArea: this.form.get('OpenSpaceArea')!.value,
      OpenSpaceWashFreq: this.form.get('OpenSpaceWashFreq')!.value,
      NumCars: this.form.get('NumCars')!.value,
      CarWashFreq: this.form.get('CarWashFreq')!.value,
      MeterSize: this.form.get('MeterSize')!.value,
    };

    this.submitting = true;
    this.calcService.calculateConsumption(payload).subscribe({
      next: (res) => {
        this.result = res;
        this.submitting = false;
      },
      error: () => {
        this.submitting = false;
      },
    });
  }
}
