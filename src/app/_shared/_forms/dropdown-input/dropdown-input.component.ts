import {
  Component,
  Input,
  Self,
  HostListener,
  ElementRef,
  ViewChild,
  SimpleChange,
  Output,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
  TemplateRef,
} from '@angular/core';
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
  styleUrls: ['./dropdown-input.component.scss'],
  template: `
    <div class="relative pb-[6px]">
      <label
        [for]="label"
        class="text-[13px] font-medium leading-[14px] text-gray-700 mb-2 flex items-center"
      >
        <span *ngIf="isRequired" class="text-[#b52218] pe-1">*</span>

        {{ label }}
      </label>
      <div
        [attr.tabindex]="disabled || !options.length ? -1 : 0"
        #dropdownTrigger
        (click)="!disabled && options.length && toggleDropdown()"
        (keydown)="onKeyDown($event)"
        [ngClass]="{
          'border-error-main focus:border-error-main':
            control.touched && control.invalid,
          'text-gray-400': !selectedOption,
          'text-[#161616]': selectedOption,
          'bg-gray-50': disabled || !options.length,
          'cursor-not-allowed': disabled || !options.length,
          'cursor-pointer': !disabled && options.length
        }"
        class="w-full dga-dropdown relative flex justify-between items-center px-3 py-2 text-base font-normal disabled:bg-gray-500 border border-gray-300 rounded transition-colors duration-200 hover:border-[#161616] focus:ring-0 focus:border-neutral-300"
      >
        <span class="border_dga" [ngClass]="isOpen ? 'active_dga' : ''"></span>

        <span>{{ selectedOption ? selectedOption.label : placeholder }}</span>
        <svg
          class="w-4 h-4 ms-2 transition-all duration-200 ease-in-out"
          [ngClass]="{ 'transform rotate-180': isOpen }"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </div>
      <div
        *ngIf="isOpen"
        class="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg"
      >
        <input
          #searchInput
          type="text"
          [(ngModel)]="searchTerm"
          (input)="onSearch()"
          (keydown)="onInputKeyDown($event)"
          class="w-full px-3 py-2 text-base font-normal placeholder-gray-400 bg-white text-gray-800 disabled:bg-gray-50 border border-[#161616]  transition-colors duration-200  focus:ring-0 focus:outline-0 focus:border-gray-300"
          [placeholder]="en == 'en' ? 'Search...' : 'بحث...'"
        />
        <ul class="max-h-60 overflow-auto text-[#161616]">
          <ng-container *ngIf="filteredOptions.length > 0; else noData">
            <li
              *ngFor="
                let option of filteredOptions;
                let i = index;
                trackBy: trackByOption
              "
              (click)="!option.disabled && handleOptionClick(option)"
              (mouseover)="!option.disabled && (highlightedIndex = i)"
              (mouseout)="!option.disabled && (highlightedIndex = -1)"
              class="p-2"
              [ngClass]="{
                'cursor-pointer hover:bg-gray-100': !option.disabled,
                'cursor-not-allowed text-gray-400 bg-gray-50': option.disabled,
                'font-semibold':
                  option.value === selectedOption?.value && !option.disabled,
                'bg-gray-100':
                  i === highlightedIndex &&
                  !option.disabled &&
                  option.value !== selectedOption?.value
              }"
            >
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-4">
                  <span>{{ option.label }}</span>
                  <!-- Optional: Add disabled indicator -->
                  <span *ngIf="option.disabled" class="text-xs text-red-600">
                    ( {{ option.disabledMsg }} )
                  </span>
                </div>
                <!-- Check icon or X icon for selected option -->
                <ng-container *ngIf="option.value === selectedOption?.value">
                  <!-- X icon when hovering over the selected item -->
                  <svg
                    *ngIf="i === highlightedIndex"
                    class="w-5 h-5 text-black"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                  <!-- Check icon when not hovering -->
                  <svg
                    *ngIf="i !== highlightedIndex"
                    class="w-5 h-5 text-black"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </ng-container>
              </div>
            </li>
          </ng-container>
          <ng-template #noData>
            <li class="p-4 text-center text-gray-500">
              {{ en == 'en' ? 'No data available' : 'لا توجد بيانات' }}
            </li>
          </ng-template>
        </ul>
      </div>
      <!-- Description section -->
      <div *ngIf="description" class="text-[13px] text-gray-500 mt-2">
        <ng-container *ngIf="isTemplateRef(description); else plainText">
          <ng-container *ngTemplateOutlet="description"></ng-container>
        </ng-container>
        <ng-template #plainText>
          <span [innerHTML]="description"></span>
        </ng-template>
      </div>
      <div
        *ngIf="control.touched && control.invalid"
        class="text-[#b52218] text-sm mt-1"
      >
        <div *ngIf="control.errors?.['required']">
          {{ en == 'en' ? 'This field is required' : 'هذا الحقل مطلوب' }}
        </div>
      </div>
    </div>
  `,
})
export class DropdownInputComponent
  implements ControlValueAccessor, OnInit, OnChanges, AfterViewInit
{
  @Input() label = '';
  @Input() placeholder = '';
  @Input() description: string | TemplateRef<any> | null = null;
  @Input() options: any[] = [];
  @Input() isRequired = false;
  @Input() isDisabled = false;
  en = $localize`:@@en:en`;

  // Add output event emitter
  @Output() onSelect = new EventEmitter<any>();
  @Output() onUnselect = new EventEmitter<void>();

  isOpen = false;
  searchTerm = '';
  filteredOptions: any[] = [];
  selectedOption: any = null;
  highlightedIndex = -1;
  @ViewChild('searchInput') searchInput!: ElementRef;
  @ViewChild('dropdownTrigger') dropdownTrigger!: ElementRef;

  disabled = false;
  private wasOpened = false;

  constructor(
    @Self() public ngControl: NgControl,
    private elementRef: ElementRef
  ) {
    this.ngControl.valueAccessor = this;
  }

  ngOnInit() {
    this.setValidators();
    // Update disabled state from input property
    this.disabled = this.isDisabled;
  }

  ngAfterViewInit() {
    // Apply the disabled state after view is initialized
    if (this.isDisabled) {
      // Use a microtask to avoid ExpressionChangedAfterItHasBeenCheckedError
      Promise.resolve().then(() => {
        this.applyDisabledState();
      });
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.options?.length) {
      this.filteredOptions = [...this.options];
    }

    // Handle isDisabled property changes
    if (changes['isDisabled']) {
      this.disabled = this.isDisabled;
      this.applyDisabledState();
    }
  }

  private applyDisabledState() {
    if (this.ngControl && this.ngControl.control) {
      if (this.isDisabled) {
        this.ngControl.control.disable();
      } else {
        this.ngControl.control.enable();
      }
    }
  }
  isTemplateRef(value: any): value is TemplateRef<any> {
    return value instanceof TemplateRef;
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
    if (value !== undefined) {
      this.selectedOption = this.options.find(
        (option) => option.value === value
      );
    } else {
      this.selectedOption = null;
    }
  }

  setDisabledState(isDisabled: boolean): void {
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

  handleOptionClick(option: any) {
    // If this option is already selected, unselect it
    if (this.selectedOption && option.value === this.selectedOption.value) {
      this.unselectOption();
    } else {
      this.selectOption(option);
    }
  }

  selectOption(option: any) {
    this.selectedOption = option;
    this.control.setValue(option.value);
    this.onChange(option.value);
    this.onTouched();
    // Emit the selected option
    this.onSelect.emit(option);
    this.isOpen = false;
    this.searchTerm = '';
  }

  unselectOption() {
    this.selectedOption = null;
    this.control.setValue(null);
    this.onChange(null);
    this.onTouched();
    // Emit unselect event
    this.onUnselect.emit();
    this.isOpen = false;
    this.searchTerm = '';
  }

  onKeyDown(event: KeyboardEvent) {
    if (this.disabled) return;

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
        if (
          this.highlightedIndex >= 0 &&
          this.highlightedIndex < this.filteredOptions.length
        ) {
          const selectedOption = this.filteredOptions[this.highlightedIndex];
          if (
            this.selectedOption &&
            selectedOption.value === this.selectedOption.value
          ) {
            this.unselectOption();
          } else {
            this.selectOption(selectedOption);
          }
        }
        break;
      case 'Escape':
        this.closeDropdown();
        break;
    }
  }
  trackByOption(index: number, option: any): any {
    return option.value || option.id || index;
  }
}
