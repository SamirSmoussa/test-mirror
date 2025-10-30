import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { CheckboxInputComponent } from '../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';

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

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      region: [null, [Validators.required]],
      city: [null, [Validators.required]],
      residents: [null, [Validators.required, Validators.min(1)]],
      numberOfTrees: [null, [Validators.required, Validators.min(0)]],
      greenLandscapeArea: [null, [Validators.required, Validators.min(0)]],
      poolArea: [null, [Validators.required, Validators.min(0)]],
      poolWaterChangePerMonth: [null, [Validators.required, Validators.min(0)]],
      openSpaceArea: [null, [Validators.required, Validators.min(0)]],
      carWashesPerMonth: [null, [Validators.required, Validators.min(0)]],
      carsCount: [null, [Validators.required, Validators.min(0)]],
      months: this.fb.group({
        jan: [false],
        feb: [false],
        mar: [false],
        apr: [false],
        may: [false],
        jun: [false],
        jul: [false],
        aug: [false],
        sep: [false],
        oct: [false],
        nov: [false],
        dec: [false],
      }),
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
}
