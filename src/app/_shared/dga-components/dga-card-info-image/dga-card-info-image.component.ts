import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dga-card-info-image',
  standalone: true,
  templateUrl: './dga-card-info-image.component.html',
  styleUrls: ['./dga-card-info-image.component.scss'],
  imports: [CommonModule],
})
export class DgaCardInfoImageComponent {

  @Input() img: any
  @Input() url: string = ''

  en = $localize`:@@en:en`

}
