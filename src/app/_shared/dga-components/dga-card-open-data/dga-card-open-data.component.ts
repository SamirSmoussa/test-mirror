import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { OpenDataService } from '../../../features/open-data/services/opendata.service';
import { DgaTagComponent } from '../dga-tag/dga-tag.component';
import { DgaButtonComponent } from '../dga-button/dga-button.component';

@Component({
  standalone: true,
  selector: 'app-dga-card-open-data',
  templateUrl: './dga-card-open-data.component.html',
  styleUrls: ['./dga-card-open-data.component.scss'],
  imports: [
    CommonModule,
    DgaTagComponent,
    DgaButtonComponent,
  ],
})
export class DgaCardOpenDataComponent {
  @Input() data: any

  en = $localize`:@@en:en`


  constructor(
    private readonly opendataservice: OpenDataService,
    private router: Router
  ) { }

  downloadUrl(downloadUrl: any) {
    // window.location.href = downloadUrl;
    // window.open(downloadUrl, '_blank');
    this.opendataservice.downloadFile(downloadUrl);
  }

}
