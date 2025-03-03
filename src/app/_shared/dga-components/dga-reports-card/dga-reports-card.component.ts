import { Component, Input } from '@angular/core';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dga-reports-card',
  standalone: true,
  templateUrl: './dga-reports-card.component.html',
  styleUrls: ['./dga-reports-card.component.scss'], imports: [
    DgaButtonComponent,
    CommonModule,
    RouterModule
  ],
})
export class DgaReportsCardComponent {

  @Input() title: string = '';
  @Input() date: string = '';
  @Input() link: string = '';
  @Input() description: string = '';
  @Input() img: string = '';
  @Input() news: any;

  en = $localize`:@@en:en`

  ngAfterViewInit() {
    // Initialize the FlipHTML5 lightbox
    if (window['FlipbookLightBox']) {
      window['FlipbookLightBox'].init();
    }
  }

  


}
