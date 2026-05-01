import { Component, Input } from '@angular/core';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-dga-card-service',
  standalone: true,
  templateUrl: './dga-card-service.component.html',
  styleUrls: ['./dga-card-service.component.scss'],
  imports: [DgaButtonComponent, CommonModule, RouterModule],
})
export class DgaCardServiceComponent {
  @Input() data: any;
  @Input() desc = false;
  @Input() icon = false;
  @Input() tags = true;
  @Input() link: any;

  url = '';
  environment = environment;

  en = $localize`:@@en:en`;

  ngOnInit(): void {
    this.url =
      this.data.slug === 'request-license'
        ? 'desalinated-water-eservice'
        : this.data.slug == 'request-transaction-inquiry'
        ? '../services/request-service/request-transaction-inquiry'
        : this.data.slug == 'request-saudi-water-quality-index'
        ? '../services/request-service/request-saudi-water-quality-index'
        : this.data.slug == 'request-coop-training-program'
        ? '../services/request-service/request-coop-training-program'
        : this.data.slug == 'service-calculator/water-consumption-calculator'
        ? '../services/water-consumption-calculator-details'
        : this.data.slug;
  }
}
