import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-radio',
  templateUrl: './radio.component.html',
  styleUrls: ['./radio.component.scss'],
  imports: [CommonModule]
})
export class RadioComponent {
  @Input() isSelected: boolean = false;
  @Input() buttonName!: string
  @Output() onClick = new EventEmitter<void>();

  handleClick() {
    this.onClick.emit();
  }

}
