import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { convertToEnglishNumbers } from '../../_helpers/number-utils';

export function phoneNumberValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valid = /^05\d{8}$/.test(control.value);
    return valid ? null : { invalidPhoneNumber: true };
  };
}

export function startsWith05(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value) {
      const convertedValue = convertToEnglishNumbers(value);
      if (!convertedValue.startsWith('05')) {
        return { startsWith05: true };
      }
    }
    return null;
  };
}

export function numericOnly(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value) {
      // Regular expression to match Arabic and English numerals
      const numericRegex = /^[٠-٩0-9]+$/;

      if (!numericRegex.test(value)) {
        return { numericOnly: true };
      }
    }
    return null;
  };
}
// New Cld
export function startsWithValidator(prefix: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value) {
      const convertedValue = convertToEnglishNumbers(value);
      const convertedPrefix = convertToEnglishNumbers(prefix);
      if (!convertedValue.startsWith(convertedPrefix)) {
        return { startsWith: { requiredPrefix: prefix } };
      }
    }
    return null;
  };
}

export function exactLengthValidator(length: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value) {
      const convertedValue = convertToEnglishNumbers(value);
      if (convertedValue.length !== length) {
        return {
          exactLength: {
            requiredLength: length,
            actualLength: convertedValue.length,
          },
        };
      }
    }
    return null;
  };
}

export function numericOnlyValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value) {
      const numericRegex = /^[٠-٩0-9]+$/;
      if (!numericRegex.test(value)) {
        return { numericOnly: true };
      }
    }
    return null;
  };
}

export function arabicOnlyValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;
    const valid = arabicRegex.test(control.value);
    return valid || control.value === '' ? null : { arabicOnly: true };
  };
}

export function englishOnlyValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const englishRegex = /^[A-Za-z\s]+$/;
    const valid = englishRegex.test(control.value);
    return valid || control.value === '' ? null : { englishOnly: true };
  };
}

export function passwordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value;
    if (!value) {
      return null;
    }

    const hasNumber = /[0-9]/.test(value);
    const hasCapital = /[A-Z]/.test(value);
    const hasSymbol = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(value);
    const isLongEnough = value.length >= 8;

    const passwordValid = hasNumber && hasCapital && hasSymbol && isLongEnough;

    if (!passwordValid) {
      return {
        invalidPassword: {
          hasNumber,
          hasCapital,
          hasSymbol,
          isLongEnough,
        },
      };
    }

    return null;
  };
}
