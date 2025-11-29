import { Component, Input, Self, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  NgControl,
  ReactiveFormsModule,
  FormControl,
  Validators,
} from '@angular/forms';
import { TooltipComponent } from '../../components/tooltip/tooltip.component';

@Component({
  selector: 'app-checkbox-input-consumption',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TooltipComponent],
  templateUrl: './checkbox-input-consumption.html',
  styleUrls: ['./checkbox-input-consumption.component.scss'],
})
export class CheckboxInputConsumptionComponent implements ControlValueAccessor, OnInit {
  @Input() label = '';
  @Input() isRequiredTrue = false;
  @Input() tooltip: string | null = null;

  @Input() labelHtml: string = '';

  en = $localize`:@@en:en`;
  value: boolean = false;
  uniqueId: string;

  constructor(@Self() public ngControl: NgControl) {
    this.ngControl.valueAccessor = this;
    this.uniqueId = `checkbox_${Math.random().toString(36).substr(2, 9)}`;
  }

  ngOnInit() {
    if (this.isRequiredTrue) {
      const currentValidators = this.control.validator;
      const newValidators = currentValidators
        ? [currentValidators, Validators.requiredTrue]
        : Validators.requiredTrue;
      this.control.setValidators(newValidators);
      this.control.updateValueAndValidity();
    }
  }

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(value: boolean): void {
    if (value !== undefined && value !== null) {
      this.value = value;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onCheckboxChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    this.value = checkbox.checked;
    this.onChange(this.value);
    this.onTouched();
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    if (event.target instanceof HTMLAnchorElement) {
      event.stopPropagation();
    }
  }

  onLabelClick(event: MouseEvent): void {
    if (!(event.target instanceof HTMLAnchorElement)) {
      this.value = !this.value;
      this.onChange(this.value);
      this.onTouched();
    }
  }

  @Input() customErrorMessage: string = '';

  getErrorMessage(errorKey: string, errorValue: any): string {
    if (
      this.customErrorMessage &&
      (errorKey === 'required' || errorKey === 'requiredTrue')
    ) {
      return this.customErrorMessage;
    }

    const errorMessages: { [key: string]: string } = {
      required:
        this.en === 'en' ? `${this.label} is required` : `${this.label} مطلوب`,
      requiredTrue:
        this.en === 'en'
          ? `You must confirm this statement`
          : `يجب عليك تأكيد هذا البيان`,
    };

    return errorMessages[errorKey] || 'Invalid input';
  }
}
