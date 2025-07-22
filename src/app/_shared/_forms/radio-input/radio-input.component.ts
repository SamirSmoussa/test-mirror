// radio-input.component.ts
import { ChangeDetectorRef, Component, ElementRef, Input, Self } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, NgControl, ReactiveFormsModule } from '@angular/forms';

export interface RadioOption {
  value: any;
  labelEn: string;
  labelAr: string;
}

@Component({
  selector: 'app-radio-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './radio-input.component.html',
  styleUrls: ['./radio-input.component.scss'],
})
export class RadioInputComponent implements ControlValueAccessor {
  @Input() labelEn: string = '';
  @Input() labelAr: string = '';
  @Input() options: RadioOption[] = [];
  @Input() name: string = '';
  @Input() isRequired: boolean = false;
  @Input() language: string = 'en';
  @Input() grid: string = 'grid-cols-2';

  value: any;
  disabled: boolean = false;
  touched: boolean = false;

  onChange: any = () => { };
  onTouched: any = () => { };


  constructor(@Self() public ngControl: NgControl, private cdr: ChangeDetectorRef, private elementRef: ElementRef) {
    this.ngControl.valueAccessor = this;
  }

  ngOnInit(): void {
    this.updateValidators();

  }
  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onValueChange(value: any): void {
    this.markAsTouched();
    this.value = value;
    this.onChange(value);
  }

  markAsTouched(): void {
    if (!this.touched) {
      this.onTouched();
      this.touched = true;
    }
  }

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  get isInvalid(): boolean {
    return this.control ? this.control.invalid && (this.control.touched || this.control.dirty) : false;
  }

  get errorMessage(): string {
    if (!this.control || !this.isInvalid) return '';

    if (this.control.errors?.['required']) {
      return this.language === 'en' ? 'This field is required' : 'هذا الحقل مطلوب';
    }

    return this.language === 'en' ? 'Invalid value' : 'قيمة غير صالحة';
  }

  private updateValidators(): void {
    const validators = this.control.validator ? [this.control.validator] : [];



    this.control.setValidators(validators);
    this.control.updateValueAndValidity({ emitEvent: false });
    this.cdr.detectChanges(); // Force change detection
  }
}
