import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
interface ToggleOption {
  value: string;
  label: string;
}
@Component({
  selector: 'app-toggle-button-group-consumption',
  template: `
    <div
      class="inline-flex items-stretch overflow-hidden rounded-lg ring-1 ring-gray-200 bg-[#F3F4F6]"
    >
      <button
        *ngFor="let option of options"
        type="button"
        class="px-5 py-2 font-medium text-sm rounded-full transition-all duration-200 ease-in-out text-nowrap"
        [ngClass]="{
          'bg-[#0F172A] text-white shadow-lg': selectedValue === option.value,
          'text-[#0F172A] hover:bg-gray-100': selectedValue !== option.value
        }"
        (click)="onOptionClick(option.value)"
      >
      Expand Down
    {{ option.label }}
      </button>
    </div>
  `,
  styles: [],
  standalone: true,
  imports: [CommonModule]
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