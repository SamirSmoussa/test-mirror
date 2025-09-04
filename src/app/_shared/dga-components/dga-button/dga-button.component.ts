import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-dga-button',
  templateUrl: './dga-button.component.html',
  styleUrls: ['./dga-button.component.scss'],
})
export class DgaButtonComponent {
  en: string = $localize`:@@en:en`;
  @Input() size = '';
  @Input() title = '';
  @Input() icon = '';
  @Input() img = '';
  @Input() color = '';
  @Input() outline = false;
  @Input() type = 'button';
  @Input() disabled = false;
  @Input() width?: string;
  @Input() info?: string;

  constructor() {}
}
