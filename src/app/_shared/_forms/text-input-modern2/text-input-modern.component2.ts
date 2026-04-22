import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  Input,
  Self,
  SimpleChanges,
  TemplateRef,
} from '@angular/core';
import {
  ControlValueAccessor,
  NgControl,
  FormControl,
  ReactiveFormsModule,
  Validators,
  ValidationErrors,
  ValidatorFn,
  AbstractControl,
} from '@angular/forms';
import { convertToEnglishNumbers } from '../../_helpers/number-utils';
import {
  startsWithValidator,
  exactLengthValidator,
  numericOnlyValidator,
  arabicOnlyValidator,
  englishOnlyValidator,
  passwordValidator,
} from '../custom-validation/phoneNumberValidator';
import { TooltipComponent } from '../../components/tooltip/tooltip.component';

@Component({
  selector: 'app-text-input-modern-2',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TooltipComponent],
  templateUrl: './text-input-modern.component2.html',
  styleUrls: ['./text-input-modern.component2.scss'],
})
export class TextInputModernComponent2 implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type:
    | 'text'
    | 'password'
    | 'email'
    | 'tel'
    | 'date'
    | 'numeric'
    | 'textarea' = 'text';
  @Input() description: string | TemplateRef<any> | null = null;
  @Input() rows = 3;

  @Input() isRequired: boolean = false;

  @Input() isDisabled = false;
  @Input() Disabled = false;
  @Input() isBirthDate = false;
  @Input() startsWith: string | string[] | null = null;
  @Input() exactLength: number | null = null;
  @Input() maxLength: number | null = null;
  @Input() minLength: number | null = null;
  @Input() isNumericOnly = false;
  @Input() isArabicOnly = false; // New Input
  @Input() isEnglishOnly = false; // New Input
  @Input() maxValue: number | null = null;
  @Input() minValue: number | null = null;
  @Input() customErrorMsg: string | null = null;
  @Input() customMinLengthErrorMsg: string | null = null;

  en = $localize`:@@en:en`;
  today = new Date().toISOString().split('T')[0];
  isPasswordVisible = false;

  constructor(
    @Self() public ngControl: NgControl,
    private cdr: ChangeDetectorRef
  ) {
    this.ngControl.valueAccessor = this;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['isRequired'] || changes['maxValue'] || changes['minValue']) {
      this.updateValidators();
    }
    if (changes['Disabled']) {
      if (this.Disabled) {
        this.control.disable();
      } else {
        this.control.enable();
      }
    }
  }

  ngOnInit(): void {
    if (this.isDisabled) this.control.disable();
    this.updateValidators();
  }

  // Tooltip related
  // @Input() tooltip: string | TemplateRef<any> | null = null;
  // @ContentChild('tooltipContent') tooltipContentTemplate: TemplateRef<any> | undefined;

  // get tooltipContent(): string | TemplateRef<any> | null {
  //   return this.tooltipContentTemplate || this.tooltip;
  // }

  // isTemplateRef(value: any): value is TemplateRef<any> {
  //   return value instanceof TemplateRef;
  // }

  @Input() tooltip: string | TemplateRef<any> | null = null;

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  get inputType(): string {
    if (this.type === 'password')
      return this.isPasswordVisible ? 'text' : 'password';
    if (this.type === 'numeric') return 'tel';
    return this.type;
  }

  get inputMode(): string {
    return this.type === 'numeric' ? 'numeric' : 'text';
  }

  // isRequired(): boolean {
  //   return !!this.control.validator?.({} as AbstractControl)?.['required'];
  // }

  togglePassword(): void {
    if (!this.isDisabled) this.isPasswordVisible = !this.isPasswordVisible;
  }

  onInput(event: Event): void {
    if (this.type === 'password') return;
    const input = event.target as HTMLInputElement;
    let value = convertToEnglishNumbers(input.value);

    if (this.type === 'numeric') value = value.replace(/\D/g, '');
    if (this.exactLength) value = value.slice(0, this.exactLength);
    input.value = value;
    this.control.setValue(value, { emitEvent: false });
  }

  noOnlyWhitespaceValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const isOnlyWhitespace = (control.value || '').trim().length === 0;
      return isOnlyWhitespace ? { onlyWhitespace: true } : null;
    };
  }

  private updateValidators(): void {
    const validators = this.control.validator ? [this.control.validator] : [];

    if (this.isRequired == true) {
      validators.push(this.noOnlyWhitespaceValidator());
      validators.push(Validators.required);
    }
    if (this.type === 'email') validators.push(Validators.email);
    if (this.type === 'password') validators.push(passwordValidator());
    if (this.startsWith) {
      validators.push(
        startsWithValidator(
          Array.isArray(this.startsWith) ? this.startsWith : [this.startsWith]
        )
      );
    }
    if (this.exactLength)
      validators.push(exactLengthValidator(this.exactLength));
    if (this.maxLength)
      validators.push(this.maxLengthValidator(this.maxLength));
    if (this.minLength)
      validators.push(this.minLengthValidator(this.minLength));
    if (this.isNumericOnly) validators.push(numericOnlyValidator());
    if (this.isArabicOnly) validators.push(arabicOnlyValidator());
    if (this.isEnglishOnly) validators.push(englishOnlyValidator());
    if (this.maxValue !== null) validators.push(Validators.max(this.maxValue));
    if (this.minValue !== null) validators.push(Validators.min(this.minValue));

    this.control.setValidators(validators);
    this.control.updateValueAndValidity({ emitEvent: false });
    this.cdr.detectChanges(); // Force change detection
  }

  maxLengthValidator(maxLength: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const value = control.value;
      if (value && typeof value === 'string' && value.length > maxLength) {
        return {
          maxLength: { requiredLength: maxLength, actualLength: value.length },
        };
      }
      return null;
    };
  }

  minLengthValidator(minLength: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const value = control.value;
      if (value && typeof value === 'string' && value.length < minLength) {
        return {
          minLength: { requiredLength: minLength, actualLength: value.length },
        };
      }
      return null;
    };
  }

  getErrorMessage(errorKey: string, errorValue: any): string {
    // If custom error message is provided for specific validations
    if (
      this.customErrorMsg &&
      (errorKey === 'startsWith' ||
        errorKey === 'pattern' ||
        errorKey === 'exactLength')
    ) {
      return this.customErrorMsg;
    }

    const errorMessages: { [key: string]: string } = {
      required:
        this.en === 'en' ? `${this.label} is required` : `${this.label} مطلوب`,
      invalidPassword: this.getPasswordErrorMessage(errorValue),
      // Changed from 'minlength'
      minLength:
        this.en === 'en'
          ? `${this.label} must be at least ${errorValue.requiredLength} characters`
          : `${this.label} يجب أن يكون على الأقل ${errorValue.requiredLength} حرف`,
      // Changed from 'maxlength'
      maxLength:
        this.en === 'en'
          ? `${this.label} must be at most ${errorValue.requiredLength} characters`
          : `${this.label} يجب أن يكون بحد أقصى ${errorValue.requiredLength} حرف`,
      email:
        this.en === 'en'
          ? 'Please enter a valid email address'
          : 'يرجى إدخال عنوان بريد إلكتروني صالح',
      pattern:
        this.en === 'en'
          ? `${this.label} must match the required format`
          : `${this.label} يجب أن يطابق التنسيق المطلوب`,
      startsWith:
        this.en === 'en'
          ? `${this.label} must start with ${errorValue.requiredPrefix}`
          : `${this.label} يجب أن يبدأ بـ ${errorValue.requiredPrefix}`,
      exactLength:
        this.en === 'en'
          ? `${this.label} must be exactly ${errorValue.requiredLength} digits`
          : `${this.label} يجب أن يكون بالضبط ${errorValue.requiredLength} رقم`,
      numericOnly:
        this.en === 'en'
          ? `${this.label} must contain only numeric characters`
          : `${this.label} يجب أن يحتوي على أرقام فقط`,
      arabicOnly:
        this.en === 'en'
          ? `${this.label} must contain only Arabic letters`
          : `${this.label} يجب أن يحتوي على حروف عربية فقط`,
      englishOnly:
        this.en === 'en'
          ? `${this.label} must contain only English letters`
          : `${this.label} يجب أن يحتوي على حروف إنجليزية فقط`,
      onlyWhitespace:
        this.en === 'en'
          ? `${this.label} cannot be only whitespace`
          : `${this.label} لا يمكن أن يحتوي على مسافات فقط`,
      min:
        this.en === 'en'
          ? `${this.label} must be at least ${errorValue.min}`
          : `${this.label} يجب أن يكون على الأقل ${errorValue.min}`,
      max:
        this.en === 'en'
          ? `${this.label} must be at most ${errorValue.max}`
          : `${this.label} يجب أن يكون بحد أقصى ${errorValue.max}`,
    };

    return errorMessages[errorKey] || 'Invalid input';
  }

  isTemplateRef(value: any): value is TemplateRef<any> {
    return value instanceof TemplateRef;
  }

  private getPasswordErrorMessage(errorValue: any): string {
    if (this.en === 'en') {
      const errors: string[] = [];
      if (!errorValue.hasNumber) errors.push('one number');
      if (!errorValue.hasCapital) errors.push('one capital letter');
      if (!errorValue.hasSymbol) errors.push('one symbol');
      if (!errorValue.isLongEnough) errors.push('at least 8 characters');

      return `Password must contain ${errors.join(', ')}`;
    } else {
      const errors: string[] = [];
      if (!errorValue.hasNumber) errors.push('رقم واحد');
      if (!errorValue.hasCapital) errors.push('حرف كبير واحد');
      if (!errorValue.hasSymbol) errors.push('رمز واحد');
      if (!errorValue.isLongEnough) errors.push('8 أحرف على الأقل');

      return `يجب أن تحتوي كلمة المرور على ${errors.join('، ')}`;
    }
  }

  // // Implement this method to properly handle error state
  // shouldShowError(): boolean {
  //   return this.control.invalid && (this.control.touched || this.control.dirty);
  // }

  // ControlValueAccessor methods
  writeValue(obj: any): void {}
  registerOnChange(fn: any): void {}
  registerOnTouched(fn: any): void {}
}
