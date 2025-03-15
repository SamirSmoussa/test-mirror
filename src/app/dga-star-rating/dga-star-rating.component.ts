import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dga-star-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dga-star-rating.component.html',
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