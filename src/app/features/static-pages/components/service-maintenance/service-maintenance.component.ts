import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink, CommonModule],
  selector: 'app-service-maintenance',
  templateUrl: './service-maintenance.component.html',
  styleUrls: ['./service-maintenance.component.scss'],
})
export class ServiceMaintenanceComponent {
  en = $localize`:@@en:en`;
  constructor(
    private metaService: Meta,
    private titleService: Title,
  ) {}

  ngOnInit() {
    this.setMetaTags();
  }

  setMetaTags() {
    const siteUrl = 'https://swa.gov.sa/';
    this.titleService.setTitle(
      this.en === 'en'
        ? 'SWA | Service Under Maintenance'
        : 'الخدمة تحت الصيانة | الهيئة السعودية للمياه',
    );
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA'
          : 'الهيئة السعودية للمياه, SWA',
    });
    this.metaService.updateTag({
      name: 'description',
      content:
        this.en === 'en' ? 'Service Under Maintenance' : 'الخدمة تحت الصيانة',
    });
    this.metaService.updateTag({
      property: 'og:image',
      content: siteUrl + 'assets/images/default_meta_image.png',
    });
  }
}
