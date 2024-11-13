import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  standalone: true,
  imports: [CommonModule,
  ],
  selector: 'app-dga-button',
  templateUrl: './dga-button.component.html',
  styleUrls: ['./dga-button.component.scss']
})
export class DgaButtonComponent {
  en: string = $localize`:@@en:en`;
  @Input() size = '';
  @Input() title = '';
  @Input() icon = "";
  @Input() color = "";
  @Input() outline = false;
  @Input() type = 'button';
  @Input() disabled = false;



  constructor() { }

}
