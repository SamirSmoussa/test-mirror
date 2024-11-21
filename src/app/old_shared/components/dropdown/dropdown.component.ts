import { trigger, state, style, transition, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, Input, ContentChild, TemplateRef, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
  animations: [
    trigger('dropdownState', [
      state('closed', style({ opacity: 0, visibility: 'hidden' })),
      state('open', style({ opacity: 1, visibility: 'visible' })),
      transition('closed <=> open', animate('100ms ease'))
    ])
  ]
})
export class DropdownComponent {
  @Input() label!: string;
  @Input() options: any[] = [];
  @Input() selectedOption: any;
  @Input() placeholder!: string;
  @ContentChild('optionTemplate') optionTemplate!: TemplateRef<any>;
  @Output() optionSelected = new EventEmitter<any>();

  isOpen = false;
  hoveredOption: any = null;

  constructor(private eRef: ElementRef) { }

  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }

  selectOption(option: any): void {
    this.selectedOption = option;
    this.optionSelected.emit(option);
    this.isOpen = false;
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event): void {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }

  onMouseEnter(option: any): void {
    this.hoveredOption = option;
  }

  onMouseLeave(): void {
    this.hoveredOption = null;
  }
}
