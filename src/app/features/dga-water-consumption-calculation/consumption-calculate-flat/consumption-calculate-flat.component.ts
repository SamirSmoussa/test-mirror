import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { ConsumptionCalculator } from '../services/consumption-calculate.service';
import { CalculationResult, WaterInputModel, WaterPayloadFlat } from '../../../_shared/_models/consumption-calculate';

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
