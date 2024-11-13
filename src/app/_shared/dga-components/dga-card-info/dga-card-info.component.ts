import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dga-card-info',
  standalone: true,
  templateUrl: './dga-card-info.component.html',
  styleUrls: ['./dga-card-info.component.scss'],
  imports: [CommonModule],
})
export class DgaCardInfoComponent {

  @Input() data: any
  @Input() icon: any
  @Input() img: any
  @Input() desc = true

  en = $localize`:@@en:en`

}
