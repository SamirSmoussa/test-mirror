// input-with-dropdown.component.ts
import { Component, Input, OnInit, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, FormBuilder, FormGroup, NG_VALUE_ACCESSOR, ReactiveFormsModule, Validators } from '@angular/forms';
import { convertToEnglishNumbers } from '../../_helpers/number-utils';

export interface DropdownOption {
  value: string | number;
  labelEn: string;
  labelAr: string;
}

@Component({
  selector: 'app-input-with-dropdown',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input-with-dropdown.component.html',
  styleUrls: ['./input-with-dropdown.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputWithDropdownComponent),
      multi: true,
    }
  ]
})
export class InputWithDropdownComponent implements OnInit, ControlValueAccessor {
  @Input() labelEn: string = '';
  @Input() labelAr: string = '';
  @Input() placeholderEn: string = 'Enter value';
  @Input() placeholderAr: string = 'أدخل القيمة';
  @Input() dropdownOptions: DropdownOption[] = [];
  @Input() isRequired: boolean = false;
  @Input() language: string = 'en';
  @Input() minValue: number | null = null;
  @Input() maxValue: number | null = null;
  @Input() defaultDropdownValue: string | number | null = null;
  @Input() inputType: 'text' | 'tel' | 'float' = 'tel';
  @Input() dynamicMaxValue: boolean = false;
  @Input() decimalPlaces: number = 2; // Number of decimal places for float

  inputForm: FormGroup;
  isDisabled: boolean = false;
  dropdownOpen: boolean = false;

  // For ControlValueAccessor
  onChange: any = () => { };
  onTouch: any = () => { };

  constructor(private fb: FormBuilder) {
    this.inputForm = this.fb.group({
      value: ['', Validators.required],
      dropdown: ['', Validators.required]
    });
  }

  getInputMode(): string {
    if (this.inputType === 'float') {
      return 'decimal'; // Shows numeric keyboard with decimal point on mobile
    } else if (this.inputType === 'tel') {
      return 'numeric'; // Shows numeric keyboard without decimal point
    }
    return 'text'; // Default input mode for text
  }

  ngOnInit() {
    // If default option is provided, set it
    if (this.defaultDropdownValue && this.dropdownOptions.length > 0) {
      const defaultOption = this.dropdownOptions.find(option => option.value === this.defaultDropdownValue);
      if (defaultOption) {
        this.inputForm.get('dropdown')?.setValue(defaultOption.value);
      } else {
        this.inputForm.get('dropdown')?.setValue(this.dropdownOptions[0].value);
      }
    } else if (this.dropdownOptions.length > 0) {
      this.inputForm.get('dropdown')?.setValue(this.dropdownOptions[0].value);
    }

    // Add this to watch for dropdown changes and update max value
    if (this.dynamicMaxValue) {
      this.inputForm.get('dropdown')?.valueChanges.subscribe(selectedScale => {
        const valueControl = this.inputForm.get('value');

        // Clear existing validators
        const validators = [Validators.required];
        if (this.minValue !== null) {
          validators.push(Validators.min(this.minValue));
        }

        // Add max validator based on selected dropdown value
        if (selectedScale !== null) {
          validators.push(Validators.max(Number(selectedScale)));
        }

        // Update validators
        valueControl?.setValidators(validators);
        valueControl?.updateValueAndValidity();
      });

      // Set initial max value
      const initialDropdownValue = this.inputForm.get('dropdown')?.value;
      if (initialDropdownValue) {
        const validators = [Validators.required];
        if (this.minValue !== null) {
          validators.push(Validators.min(this.minValue));
        }
        validators.push(Validators.max(Number(initialDropdownValue)));
        this.inputForm.get('value')?.setValidators(validators);
      }
    }
    // Add validators if min/max are provided
    if (this.minValue !== null || this.maxValue !== null) {
      const validators = [Validators.required];
      if (this.minValue !== null) {
        validators.push(Validators.min(this.minValue));
      }
      if (this.maxValue !== null) {
        validators.push(Validators.max(this.maxValue));
      }
      this.inputForm.get('value')?.setValidators(validators);
    }

    // Subscribe to form changes to update the parent form
    this.inputForm.valueChanges.subscribe(value => {
      this.onChange(value);
      this.onTouch();
    });
  }

  // ControlValueAccessor methods
  writeValue(value: any): void {
    if (value) {
      this.inputForm.setValue(value, { emitEvent: false });
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
    if (isDisabled) {
      this.inputForm.disable();
    } else {
      this.inputForm.enable();
    }
  }

  // Toggle dropdown
  toggleDropdown(): void {
    if (!this.isDisabled) {
      this.dropdownOpen = !this.dropdownOpen;
    }
  }

  // Close dropdown
  closeDropdown(): void {
    this.dropdownOpen = false;
  }


  // Select option from dropdown
  selectOption(option: string | number): void {
    this.inputForm.get('dropdown')?.setValue(option);
    this.closeDropdown();
  }

  // Get current dropdown label
  getCurrentDropdownLabel(): string {
    const currentOption = this.inputForm.get('dropdown')?.value;
    const option = this.dropdownOptions.find(opt => opt.value === currentOption);
    return option ? (this.language === 'en' ? option.labelEn : option.labelAr) : '';
  }

  // Get error message
  get errorMessage(): string {
    const valueControl = this.inputForm.get('value');

    if (!valueControl?.invalid || !valueControl?.touched) {
      return '';
    }

    if (valueControl.errors?.['required']) {
      return this.language === 'en' ? 'This field is required' : 'هذا الحقل مطلوب';
    }

    if (valueControl.errors?.['min']) {
      return this.language === 'en'
        ? `Please enter a value greater than or equal to ${this.minValue}`
        : `الرجاء إدخال قيمة أكبر من أو تساوي ${this.minValue}`;
    }

    if (valueControl.errors?.['max']) {
      const currentMaxValue = this.dynamicMaxValue ?
        this.inputForm.get('dropdown')?.value :
        this.maxValue;

      return this.language === 'en'
        ? `Please enter a value less than or equal to ${currentMaxValue}`
        : `الرجاء إدخال قيمة أقل من أو تساوي ${currentMaxValue}`;
    }

    return this.language === 'en' ? 'Invalid value' : 'قيمة غير صالحة';
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = convertToEnglishNumbers(input.value);

    if (this.inputType === 'tel') {
      // For integer numbers only
      value = value.replace(/[^\d]/g, ''); // Keep only digits
    } else if (this.inputType === 'float') {
      // For float numbers
      // First remove any non-digit and non-decimal point characters
      value = value.replace(/[^\d.]/g, '');

      // Ensure proper decimal point formatting (only one decimal point allowed)
      const parts = value.split('.');
      if (parts.length > 2) {
        // Keep only the first decimal point
        value = parts[0] + '.' + parts.slice(1).join('');
      }

      // If a decimal point exists, limit decimal places
      if (parts.length === 2 && this.decimalPlaces > 0) {
        // Limit decimal places to the specified number
        if (parts[1].length > this.decimalPlaces) {
          parts[1] = parts[1].substring(0, this.decimalPlaces);
          value = parts[0] + '.' + parts[1];
        }
      }

      // Convert to actual float value if needed
      if (value !== '' && value !== '.') {
        const floatValue = parseFloat(value);
        // If the parsed value is NaN, reset the value
        if (isNaN(floatValue)) {
          value = '';
        }
      }

      // Handle edge case where user enters just a decimal point
      if (value === '.') {
        value = '0.';
      }
    }

    this.inputForm.get('value')?.setValue(value, { emitEvent: true });
  }
}
