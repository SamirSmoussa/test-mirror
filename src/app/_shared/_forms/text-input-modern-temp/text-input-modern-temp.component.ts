import { CommonModule } from "@angular/common";
import { Input, TemplateRef, Self, ChangeDetectorRef, SimpleChanges, OnInit, Component } from "@angular/core";
import { ReactiveFormsModule, ControlValueAccessor, NgControl, FormControl, Validators, ValidatorFn, AbstractControl } from "@angular/forms";
import { convertToEnglishNumbers } from "../../_helpers/number-utils";
import { TooltipComponent } from "../../components/tooltip/tooltip.component";
import { startsWithValidatorTemp, numericOnlyValidator, arabicOnlyValidator, englishOnlyValidator, exactLengthValidator, passwordValidator, startsWithInputPatternValidator } from "../custom-validation/phoneNumberValidator";
import { PATTERN_KEYS, PatternDescriptions } from "../../_helpers/pattern-validator";

@Component({
  selector: 'app-text-input-modern-temp',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TooltipComponent],
  templateUrl: './text-input-modern-temp.component.html',
})
export class TextInputModernTempComponent implements ControlValueAccessor, OnInit {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'password' | 'email' | 'tel' | 'date' | 'numeric' | 'textarea' = 'text';
  @Input() description: string | TemplateRef<any> | null = null;
  @Input() isRequired: boolean = false;
  @Input() isDisabled = false;

  @Input() isBirthDate = false;
  @Input() startsWith: string | null = null;
  @Input() exactLength: number | null = null;
  @Input() maxLength: number | null = null;
  @Input() minLength: number | null = null;
  @Input() isNumericOnly = false;
  @Input() isArabicOnly = false; // New Input
  @Input() isEnglishOnly = false; // New Input
  @Input() maxValue: number | null = null;
  @Input() minValue: number | null = null;
  @Input() maxDate: string | null = null;
  @Input() minDate: string | null = null;
  @Input() textAreaRows: number = 3;
  @Input() startsWithInputPattern: string | null = null;
 
  en = $localize`:@@en:en`;
  today = new Date().toISOString().split('T')[0];
  isPasswordVisible = false;

  @Input() patternKey: typeof PATTERN_KEYS[keyof typeof PATTERN_KEYS] | null = null;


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

  private static idCounter = 0;
  uniqueId: string;

  constructor(@Self() public ngControl: NgControl, private cdr: ChangeDetectorRef) {
    this.ngControl.valueAccessor = this;

    this.uniqueId = `input_${this.label.replace(/\s+/g, '_')}_${TextInputModernTempComponent.idCounter++}`;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (
      changes['isRequired'] ||
      changes['maxValue'] ||
      changes['minValue'] ||
      changes['maxDate'] ||
      changes['minDate'] ||
      changes['patternKey']
    ) {
      this.updateValidators();
    }

    // If label changes, update the uniqueId
    if (changes['label']) {
      this.uniqueId = `input_${this.label.replace(/\s+/g, '_')}_${TextInputModernTempComponent.idCounter}`;
    }
  }

  ngOnInit(): void {
    if (this.isDisabled) this.control.disable();
    this.updateValidators();
  }

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  private updateValidators(): void {
    const validators = this.control.validator ? [this.control.validator] : [];

    if (this.isRequired) validators.push(Validators.required);
    if (this.maxValue !== null) validators.push(Validators.max(this.maxValue));
    if (this.minValue !== null) validators.push(Validators.min(this.minValue));
    if (this.startsWith) validators.push(startsWithValidatorTemp(this.startsWith));
    if (this.maxLength) validators.push(this.maxLengthValidator(this.maxLength));
    if (this.minLength) validators.push(this.minLengthValidator(this.minLength));
    if (this.isNumericOnly) validators.push(numericOnlyValidator());
    if (this.isArabicOnly) validators.push(arabicOnlyValidator());
    if (this.isEnglishOnly) validators.push(englishOnlyValidator());
    if (this.exactLength) validators.push(exactLengthValidator(this.exactLength));
    if (this.startsWithInputPattern) validators.push(startsWithInputPatternValidator(this.startsWithInputPattern));

    this.control.setValidators(validators);
    this.control.updateValueAndValidity({ emitEvent: false });
    this.cdr.detectChanges(); // Force change detection
  }

  // Implement this method to properly handle error state
  shouldShowError(): boolean {
    return this.control.invalid && (this.control.touched || this.control.dirty);
  }

  get inputType(): string {
    if (this.type === 'password') return this.isPasswordVisible ? 'text' : 'password';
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
    const input = event.target as HTMLInputElement;
    let value = convertToEnglishNumbers(input.value);

    if (this.type === 'numeric') value = value.replace(/\D/g, '');
    if (this.exactLength) value = value.slice(0, this.exactLength);

    input.value = value;
    this.control.setValue(value, { emitEvent: false });
  }

  private setValidators(): void {
    const validators: ValidatorFn[] = [];
    if (this.isRequired) validators.push(Validators.required);

    // Add email validator when type is 'email'
    if (this.type === 'email') validators.push(Validators.email);
    if (this.type === 'password') validators.push(passwordValidator());

    if (this.startsWith) validators.push(startsWithValidatorTemp(this.startsWith));
    if (this.exactLength) validators.push(exactLengthValidator(this.exactLength));
    if (this.isNumericOnly) validators.push(numericOnlyValidator());
    if (this.isArabicOnly) validators.push(arabicOnlyValidator());
    if (this.isEnglishOnly) validators.push(englishOnlyValidator());
    if (this.maxValue !== null) validators.push(Validators.max(this.maxValue));
    if (this.minValue !== null) validators.push(Validators.min(this.minValue));
    if (this.startsWithInputPattern) validators.push(startsWithInputPatternValidator(this.startsWithInputPattern));

    this.control.setValidators(validators);
    this.control.updateValueAndValidity();
  }

  getErrorMessage(errorKey: string, errorValue: any): string {

    // Special handling for pattern errors
    if (errorKey === 'pattern' && this.patternKey) {
      const language = this.en === 'en' ? 'en' : 'ar';
      
      // TypeScript knows patternKey is a valid key for PatternDescriptions
      return PatternDescriptions[language][this.patternKey];
    }

    const errorMessages: { [key: string]: string } = {
      required: this.en === 'en' ? `${this.label} is required` : `${this.label} مطلوب`,
      invalidPassword: this.getPasswordErrorMessage(errorValue),
      minLength:
        this.en === 'en'
          ? `${this.label} must be at least ${errorValue.requiredLength} characters`
          : `${this.label} يجب أن يكون على الأقل ${errorValue.requiredLength} حرف`,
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
          : `${this.label} يجب أن يكون ${errorValue.requiredLength} رقم`,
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

      max:
        this.en === 'en'
          ? `${this.label} must be less than or equal to ${errorValue.max}`
          : `${this.label} يجب أن يكون أقل من أو يساوي ${errorValue.max}`,
      min:
        this.en === 'en'
          ? `${this.label} must be greater than or equal to ${errorValue.min}`
          : `${this.label} يجب أن يكون أكبر من أو يساوي ${errorValue.min}`,
      startsWith05:
        this.en === 'en' ? `${this.label} must start with 05` : `${this.label} يجب أن يبدأ بـ 05`,

      officalEmailAllow:
        this.en === 'en'
          ? `Commercial emails are not allowed`
          : `${this.label} لايسمح باستخدام البريد الالكتروني الغير رسمي من`,
      
      startsWithInputPattern:
        this.en === 'en'
          ? `${this.label} must start with ${errorValue.requiredPrefix}`
          : `${this.label} يجب أن يبدأ بـ ${errorValue.requiredPrefix}`,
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

      return this.en === 'en'
        ? 'Password does not meet complexity requirements'
        : 'كلمة المرور لا تستوفي متطلبات الأمان';
    } else {
      const errors: string[] = [];
      if (!errorValue.hasNumber) errors.push('رقم واحد');
      if (!errorValue.hasCapital) errors.push('حرف كبير واحد');
      if (!errorValue.hasSymbol) errors.push('رمز واحد');
      if (!errorValue.isLongEnough) errors.push('8 أحرف على الأقل');

      return `يجب أن تحتوي كلمة المرور على ${errors.join('، ')}`;
    }
  }

  get inputDir(): 'ltr' | 'rtl' {
    return this.type === 'numeric' || this.type === 'tel'
      ? 'ltr'
      : this.en === 'en'
      ? 'ltr'
      : 'rtl';
  }

  // ControlValueAccessor methods
  writeValue(obj: any): void {}
  registerOnChange(fn: any): void {}
  registerOnTouched(fn: any): void {}

  maxLengthValidator(maxLength: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const value = control.value;
      
      // Check if value exists
      if (value === null || value === undefined) {
        return null; // No validation error for empty values
      }
      
      // Convert to string if needed
      const stringValue = typeof value === 'string' ? value : String(value);
      
      // Simply check if the string length exceeds max length
      if (stringValue.length > maxLength) {
        return { 
          maxLength: { 
            requiredLength: maxLength, 
            actualLength: stringValue.length 
          } 
        };
      }
      
      return null;
    };
  }

  minLengthValidator(minLength: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const value = control.value;
      
      if (value === null || value === undefined) {
        return null;
      }
      
      const stringValue = typeof value === 'string' ? value : String(value);
      const trimmedLength = stringValue.trim().length;
      
      // If only spaces, fail validation if min length > 0
      if (trimmedLength === 0) {
        if (minLength > 0) {
          return { 
            minLength: { 
              requiredLength: minLength, 
              actualLength: 0,
              isEmpty: true  // Special flag for spaces-only strings
            } 
          };
        } else {
          return null;
        }
      }
      
      // Check trimmed length against min length
      if (trimmedLength < minLength) {
        return { 
          minLength: { 
            requiredLength: minLength, 
            actualLength: trimmedLength 
          } 
        };
      }
      
      return null;
    };
  }

  // maxLengthValidator(maxLength: number): ValidatorFn {
  //   return (control: AbstractControl): { [key: string]: any } | null => {
  //     const value = control.value;

  //     // Check if value exists and is a valid string or can be converted to a string
  //     if (value === null || value === undefined) {
  //       return null; // No validation error for empty values
  //     }

  //     console.log('value.length > maxLength', value.length > maxLength)
  //     if (value && typeof value === 'string' && value.length > maxLength) {
  //       return { maxLength: { requiredLength: maxLength, actualLength: value.length } };
  //     }
  //     return null;
  //   };
  // }

  // minLengthValidator(minLength: number): ValidatorFn {
  //   return (control: AbstractControl): { [key: string]: any } | null => {
  //     const value = control.value;

  //     // Check if value exists and is a valid string or can be converted to a string
  //     if (value === null || value === undefined) {
  //       return null; // No validation error for empty values
  //     }

  //     if (value && typeof value === 'string' && value.length < minLength) {
  //       return { minLength: { requiredLength: minLength, actualLength: value.length } };
  //     }
  //     return null;
  //   };
  // }
}