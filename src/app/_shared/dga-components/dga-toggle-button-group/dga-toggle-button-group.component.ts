import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

interface ToggleOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-dga-toggle-button-group',
  template: `
    <div
      class="inline-flex rounded-lg w-auto flex-grow-0 flex-shrink overflow-hidden justify-center   bg-gray-100"
    >
      <button
      [attr.aria-label]="selectedValue"

        *ngFor="let option of options"
        type="button"
        class="px-4 py-2 font-normal text-[16px] w-full md:w-auto  transition-all duration-200 ease-in-out text-nowrap"
        [ngClass]="{
          'bg-black text-white shadow-lg': selectedValue === option.value,
          'text-gray-700 hover:bg-gray-200': selectedValue !== option.value
        }"
        (click)="onOptionClick(option.value)"
      >
        {{ option.label }}
      </button>
    </div>
  `,
  styles: [],
  standalone: true,
  imports: [CommonModule]
})
export class DgaToggleButtonGroupComponent {
  @Input() options: ToggleOption[] = [];
  @Input() selectedValue: string = '';
  @Output() selectedValueChange = new EventEmitter<string>();

  onOptionClick(value: string) {
    this.selectedValue = value;
    this.selectedValueChange.emit(value);
  }
}
