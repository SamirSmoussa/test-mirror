import { Component, Input, OnInit } from '@angular/core';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dga-news-card',
  standalone: true,
  templateUrl: './dga-news-card.component.html',
  styleUrls: ['./dga-news-card.component.scss'],
  imports: [
    DgaButtonComponent,
    CommonModule,
    RouterModule
  ],

})
export class DgaNewsCardComponent {

  @Input() title: string = '';
  @Input() date: string = '';
  @Input() link: string = '';
  @Input() description = false;
  @Input() img: string = '';
  @Input() news: any;
  @Input() btn = true;

  en = $localize`:@@en:en`


  extractText(html: string) {
    if (!html) return '';
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent?.trim() || '';
  }

}
