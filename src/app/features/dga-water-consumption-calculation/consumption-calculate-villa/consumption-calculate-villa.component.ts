import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  imports: [CommonModule, ReactiveFormsModule, DropdownInputComponent, TextInputModernComponent2, CheckboxInputComponent, DgaButtonComponent],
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
