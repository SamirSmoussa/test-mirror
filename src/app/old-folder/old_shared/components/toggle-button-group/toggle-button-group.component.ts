import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

interface ToggleOption {
  value: string;
  label: string;
}

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-toggle-button-group',
  template: `
    <div
      class="inline-flex rounded-full ring-1 ring-gray-200 w-auto flex-grow-0 flex-shrink p-[1px]"
    >
      <button
        *ngFor="let option of options"
        type="button"
        class="px-4 py-2 font-medium text-sm rounded-full transition-all duration-200 ease-in-out text-nowrap"
        [ngClass]="{
          'shadow-lg border-b-[1px] border-gray-300':
            selectedValue === option.value,
          'hover:bg-gray-25': selectedValue !== option.value
        }"
        (click)="onOptionClick(option.value)"
      >
        {{ option.label }}
      </button>
    </div>
  `,
  styles: [],
})
export class ToggleButtonGroupComponent {
  @Input() options: ToggleOption[] = [];
  @Input() selectedValue: string = '';
  @Output() selectedValueChange = new EventEmitter<string>();

  onOptionClick(value: string) {
    this.selectedValue = value;
    this.selectedValueChange.emit(value);
  }
}
