import { Injectable } from '@angular/core';
import { StatusOption, STATUS_OPTIONS, CompanyStatus } from '../_models/company';

export interface DropdownOption {
  value: string;
  label: string;
}

@Injectable({
  providedIn: 'root',
})
export class DropdownOptionsService {
  en = $localize`:@@en:en`;

  private memberTypes: { [key: string]: (en: string) => string } = {
    chairman: (en) => (en == 'en' ? 'Chairman of the Board' : 'رئيس مجلس إدارة'),
    executive_director: (en) => (en == 'en' ? 'Executive Director' : 'مدير تنفيذي'),
  };

  private establishmentTypes: { [key: string]: (en: string) => string } = {
    Non_Government: (en) => (en == 'en' ? 'Non Government' : 'منشأة خاصة (مؤسسة-شركة)'),
    Government: (en) => (en == 'en' ? 'Government' : 'منشأة حكومية'),
  };

  getMemberTypes(): DropdownOption[] {
    return this.getOptions(this.memberTypes);
  }

  getEstablishmentTypes(): DropdownOption[] {
    return this.getOptions(this.establishmentTypes);
  }

  getCompanyStatusOptions(): StatusOption[] {
    return STATUS_OPTIONS;
  }

  private getOptions(optionsMap: { [key: string]: (en: string) => string }): DropdownOption[] {
    return Object.entries(optionsMap).map(([value, labelFn]) => ({
      value,
      label: labelFn(this.en),
    }));
  }

  getMemberTypeLabel(value: string): string | null {
    return this.getLabelByValue(value, this.memberTypes);
  }

  getEstablishmentTypeLabel(value: string): string | null {
    const normalizedValue = value.replace(/[_\s]/g, '').toLowerCase();
    const matchingKey = Object.keys(this.establishmentTypes).find(
      (key) => key.replace(/[_\s]/g, '').toLowerCase() === normalizedValue
    );
    return matchingKey ? this.establishmentTypes[matchingKey](this.en) : null;
  }

  getCompanyStatusLabel(status: CompanyStatus): string | null {
    const option = STATUS_OPTIONS.find((opt) => opt.value === status);
    return option ? option.label : null;
  }

  private getLabelByValue(
    value: string,
    optionsMap: { [key: string]: (en: string) => string }
  ): string | null {
    const labelFn = optionsMap[value];
    return labelFn ? labelFn(this.en) : null;
  }

  addMemberType(value: string, labelFn: (en: string) => string) {
    this.memberTypes[value] = labelFn;
  }

  addEstablishmentType(value: string, labelFn: (en: string) => string) {
    this.establishmentTypes[value] = labelFn;
  }
}
