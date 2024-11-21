import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaButtonComponent } from '../dga-button/dga-button.component';

@Component({
  selector: 'app-dga-suggestions',
  templateUrl: './dga-suggestions.component.html',
  styleUrls: ['./dga-suggestions.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaButtonComponent]
})
export class DgaSuggestionsComponent {

  en = $localize`:@@en:en`;

  constructor() { }

}
