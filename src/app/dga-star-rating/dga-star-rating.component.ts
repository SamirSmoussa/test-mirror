import { CommonModule } from '@angular/common';
import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-dga-star-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dga-star-rating.component.html',
  styleUrl: './dga-star-rating.component.scss',
  template: `
    <div class="flex items-center">
      <div class="flex">
        <span
          *ngFor="let star of stars; let i = index"
          class="text-4xl mx-1 cursor-pointer transition-colors duration-200"
          [ngClass]="{
            'text-gray-300': i >= value,
            'text-amber-400': i < value
          }"
          (click)="rate(i + 1)"
          (mouseenter)="hoverValue = i + 1"
          (mouseleave)="hoverValue = 0"
        >
          ★
        </span>
      </div>
      <div class="ml-4">
        <span class="text-lg font-medium">{{value || hoverValue || 0}}/5</span>
      </div>
    </div>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DgaStarRatingComponent),
      multi: true
    }
  ]
})
export class DgaStarRatingComponent implements ControlValueAccessor {
  stars = [1, 2, 3, 4, 5];
  value = 0;
  hoverValue = 0;
  disabled = false;
  onChange: any = () => { };
  onTouched: any = () => { };

  rate(value: number): void {
    if (!this.disabled) {
      this.value = value;
      this.onChange(this.value);
      this.onTouched();
    }
  }

  writeValue(value: number): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
