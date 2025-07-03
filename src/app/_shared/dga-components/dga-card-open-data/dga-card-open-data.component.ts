import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, Input, PLATFORM_ID } from '@angular/core';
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

  isBrowser: boolean = false

  en = $localize`:@@en:en`


  constructor(
    private readonly opendataservice: OpenDataService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }



  download(url: string) {
    if (this.isBrowser) {
      window.open(url);
    }
  }

}
