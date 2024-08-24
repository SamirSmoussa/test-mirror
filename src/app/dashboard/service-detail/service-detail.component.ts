import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EServicesService } from '../../_shared/_services/eservices.service';
import { Service } from '../../_shared/_models/service';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss',
})
export class ServiceDetailComponent implements OnInit {
  en = $localize`:@@en:en`;
  slug: string | null = null;
  isBrowser?: boolean;
  service: Service = {} as Service;
  private readonly platformId = inject(PLATFORM_ID);

  constructor(private eService: EServicesService, private activeRoute: ActivatedRoute) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.activeRoute.paramMap.subscribe((params) => {
        this.slug = params.get('slug');
        this.loadServiceData();
      });
    }
  }

  loadServiceData() {
    console.log('Loading service data for slug:', this.slug);
    if (this.slug && this.slug !== 'null') {
      this.eService.getEserviceBySlug(this.slug).subscribe((data: any) => {
        this.service = data;
        console.log('Service data loaded:', this.service);
      });
    } else {
      this.eService.getEservice().subscribe((data: any) => {
        this.service = data[5];
        console.log('Default service data loaded:', this.service);
      });
    }
  }
}
