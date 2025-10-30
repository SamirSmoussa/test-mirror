import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';

@Component({
  selector: 'app-consumption-calculate-flat',
  standalone: true,
  imports: [ReactiveFormsModule, DgaButtonComponent, TextInputModernComponent2],
  templateUrl: './consumption-calculate-flat.component.html',
  styleUrl: './consumption-calculate-flat.component.scss'
})
export class ConsumptionCalculateFlatComponent {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      region: ['', [Validators.required]],
      city: ['', [Validators.required]],
      residents: ['', [Validators.required, Validators.min(1)]],
      carWashPerMonth: ['', [Validators.required, Validators.min(0)]],
      carsCount: ['', [Validators.required, Validators.min(0)]],
    });
  }
}
