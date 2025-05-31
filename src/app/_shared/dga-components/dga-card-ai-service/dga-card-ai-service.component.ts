import { Component, Input } from '@angular/core';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-dga-card-ai-service',
  standalone: true,
  templateUrl: './dga-card-ai-service.component.html',
  styleUrls: ['./dga-card-ai-service.component.scss'],
  imports: [DgaButtonComponent, CommonModule, RouterModule]

})
export class DgaCardAiServiceComponent {

  @Input() data: any
  @Input() desc = false
  @Input() icon = false
  @Input() tags = true
  @Input() link: any

  url = ''

  en = $localize`:@@en:en`


}
