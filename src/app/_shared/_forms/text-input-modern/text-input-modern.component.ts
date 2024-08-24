import { CommonModule } from '@angular/common';
import { Component, Input, Self } from '@angular/core';
import { ControlValueAccessor, NgControl, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-input-modern',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './text-input-modern.component.html',
  styleUrl: './text-input-modern.component.scss',
})
export class TextInputModernComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type = 'text';
  @Input() isDisabled = false;
  @Input() ViewPassword = '';
  @Input() isBirthDate = false;
  en = $localize`:@@en:en`;
  today: string = '';

  isPasswordVisible: boolean = false;

  constructor(@Self() public ngControl: NgControl) {
    this.ngControl.valueAccessor = this;
  }

  ngOnInit(): void {
    if (this.isBirthDate) {
      const today = new Date();
      this.today = today.toISOString().split('T')[0];
    }
    if (this.isDisabled) {
      this.control.disable();
    }
  }

  writeValue(obj: any): void {}
  registerOnChange(fn: any): void {}
  registerOnTouched(fn: any): void {}

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  showPassword() {
    if (!this.isDisabled) {
      this.isPasswordVisible = !this.isPasswordVisible;
    }
  }

  get passwordFieldType() {
    return this.isPasswordVisible ? 'text' : 'password';
  }

  isRequired(): boolean {
    if (this.control && this.control.validator) {
      const validator = this.control.validator({} as FormControl);
      return validator && validator['required'];
    }
    return false;
  }
}
