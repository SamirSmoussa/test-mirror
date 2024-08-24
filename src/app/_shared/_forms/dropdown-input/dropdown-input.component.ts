import { Component, Input, Self, HostListener, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  NgControl,
  FormControl,
  ReactiveFormsModule,
  FormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-dropdown-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="relative">
      <label
        [for]="label"
        class="text-[13px] font-normal leading-[15px] text-[#2F2B3DE5] mb-1 flex items-center">
        {{ label }}
        <span *ngIf="isRequired" class="text-error-main opacity-50">*</span>
      </label>
      <div
        [attr.tabindex]="disabled ? -1 : 0"
        #dropdownTrigger
        [attr.tabindex]="0"
        (click)="toggleDropdown()"
        (keydown)="onKeyDown($event)"
        [ngClass]="{
          'border-error-main focus:border-error-main': control.touched && control.invalid,
          'text-gray-500': !selectedOption,
          'text-black': selectedOption,
          'bg-gray-50': disabled,
          'cursor-default': disabled,
          'cursor-pointer': !disabled
        }"
        class="w-full py-[8px] px-2 rounded-[6px] border border-[#2F2B3D38] text-[15px] font-normal focus:outline-none focus:ring-2 focus:ring-blue-500 flex justify-between items-center">
        <span>{{ selectedOption ? selectedOption.label : placeholder }}</span>
        <svg
          class="w-4 h-4 ms-2 transition-all duration-200 ease-in-out"
          [ngClass]="{ 'transform rotate-180': isOpen }"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"></path>
        </svg>
      </div>
      <div
        *ngIf="isOpen"
        class="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
        <input
          #searchInput
          type="text"
          [(ngModel)]="searchTerm"
          (input)="onSearch()"
          (keydown)="onInputKeyDown($event)"
          class="w-full p-2 border-b border-gray-300"
          [placeholder]="en == 'en' ? 'Search...' : 'بحث...'" />
        <ul class="max-h-60 overflow-auto">
          <li
            *ngFor="let option of filteredOptions; let i = index"
            (click)="selectOption(option)"
            (mouseover)="highlightedIndex = i"
            class="p-2 cursor-pointer"
            [ngClass]="{
              'bg-blue-100': option.value === selectedOption?.value,
              'bg-gray-100': i === highlightedIndex && option.value !== selectedOption?.value
            }">
            {{ option.label }}
          </li>
        </ul>
      </div>
      <div *ngIf="control.touched && control.invalid" class="text-error-main text-sm mt-1">
        <div *ngIf="control.errors?.['required']">
          {{ label }} {{ en == 'en' ? 'is required' : 'مطلوب' }}
        </div>
      </div>
    </div>
  `,
})
export class DropdownInputComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() options: any[] = [];
  @Input() isRequired = false;
  en = $localize`:@@en:en`;

  isOpen = false;
  searchTerm = '';
  filteredOptions: any[] = [];
  selectedOption: any = null;
  highlightedIndex = -1;
  @ViewChild('searchInput') searchInput!: ElementRef;
  @ViewChild('dropdownTrigger') dropdownTrigger!: ElementRef;

  disabled = false;
  private wasOpened = false;

  constructor(@Self() public ngControl: NgControl, private elementRef: ElementRef) {
    this.ngControl.valueAccessor = this;
  }

  ngOnInit() {
    this.updateDisabledState();
    this.setValidators();
  }

  private setValidators(): void {
    const validators = [];
    if (this.isRequired) {
      validators.push(Validators.required);
    }
    this.control.setValidators(validators);
    this.control.updateValueAndValidity();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeDropdown();
    }
  }

  writeValue(value: any): void {
    // console.log('Dropdown received value:', value);
    if (value !== undefined && value !== null) {
      const normalizedValue = this.normalizeValue(value);
      this.selectedOption = this.options.find(
        (option) => this.normalizeValue(option.value) === normalizedValue
      );
    } else {
      this.selectedOption = null;
    }
    // console.log('Selected option:', this.selectedOption);
    this.updateDisabledState();
  }

  private normalizeValue(value: any): string {
    if (typeof value === 'string') {
      return value.replace(/[_\s]/g, '').toLowerCase();
    }
    // convertof not a string
    return String(value).replace(/[_\s]/g, '').toLowerCase();
  }

  updateDisabledState() {
    if (this.ngControl && this.ngControl.control) {
      this.disabled = this.ngControl.control.disabled;
    } else {
      this.disabled = false;
    }
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onChange: any = () => {};
  onTouched: any = () => {};

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  toggleDropdown() {
    if (this.disabled) return;
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.wasOpened = true;
      this.filteredOptions = [...this.options];
      this.highlightedIndex = -1;
      setTimeout(() => {
        if (this.searchInput) {
          this.searchInput.nativeElement.focus();
        }
      }, 10);
    } else {
      this.closeDropdown();
    }
  }

  closeDropdown() {
    if (this.isOpen) {
      this.isOpen = false;
      if (this.wasOpened) {
        this.onTouched();
        this.wasOpened = false;
      }
    }
  }

  onSearch() {
    this.filteredOptions = this.options.filter((option) =>
      option.label.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.highlightedIndex = -1;
  }

  selectOption(option: any) {
    this.selectedOption = option;
    this.control.setValue(option.value);
    this.onChange(option.value);
    this.onTouched();
    this.isOpen = false;
    this.searchTerm = '';
  }

  onKeyDown(event: KeyboardEvent) {
    switch (event.key) {
      case ' ':
      case 'Enter':
        event.preventDefault();
        this.toggleDropdown();
        break;
      case 'Escape':
        this.closeDropdown();
        break;
    }
  }

  onInputKeyDown(event: KeyboardEvent) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.highlightedIndex = Math.min(
          this.highlightedIndex + 1,
          this.filteredOptions.length - 1
        );
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.highlightedIndex = Math.max(this.highlightedIndex - 1, -1);
        break;
      case 'Enter':
        event.preventDefault();
        if (this.highlightedIndex >= 0 && this.highlightedIndex < this.filteredOptions.length) {
          this.selectOption(this.filteredOptions[this.highlightedIndex]);
        }
        break;
      case 'Escape':
        this.closeDropdown();
        break;
    }
  }
}
