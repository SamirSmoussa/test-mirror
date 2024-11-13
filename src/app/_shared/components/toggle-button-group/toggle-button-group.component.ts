import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterModule } from '@angular/router';

interface ToggleOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-toggle-button-group',
  template: `
    <div
      class="inline-flex rounded-full md:ring-1 md:ring-gray-200 w-auto flex-grow-0 flex-shrink p-[1px] flex-wrap justify-center gap-2"
    >
      <button
        *ngFor="let option of options"
        type="button"
        class="px-4 py-2 font-medium text-sm rounded-full transition-all duration-200 ease-in-out text-nowrap"
        [ngClass]="{
          'bg-[#0074FF] text-white shadow-lg': selectedValue === option.value,
          'text-gray-700 hover:bg-gray-100': selectedValue !== option.value
        }"
        (click)="onOptionClick(option.value)"
      >
        {{ option.label }}
      </button>
    </div>
  `,
  styles: [],
  standalone: true,
  imports: [CommonModule, RouterModule]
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