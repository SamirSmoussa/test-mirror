import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dga-card-info-text',
  standalone: true,
  templateUrl: './dga-card-info-text.component.html',
  styleUrls: ['./dga-card-info-text.component.scss'],
  imports: [CommonModule],
})
export class DgaCardInfoTextComponent {

  @Input() data: any

  en = $localize`:@@en:en`

}
