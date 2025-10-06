import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink, CommonModule],
  selector: 'app-system-maintenance',
  templateUrl: './system-maintenance.component.html',
  styleUrls: ['./system-maintenance.component.scss'],
})
export class SystemMaintenanceComponent {
  en = $localize`:@@en:en`;
  constructor(private metaService: Meta, private titleService: Title) { }

  ngOnInit() {
    this.setMetaTags();
  }

  setMetaTags() {
    // const siteUrl = 'https://swa.atit.sa/';
    const siteUrl = 'https://swa.gov.sa/';
    this.titleService.setTitle(
      this.en === 'en' ? 'SWA | Site Under Maintenance' : 'الموقع تحت الصيانة | الهيئة السعودية للمياه'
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
      content: this.en === 'en' ? 'Site Under Maintenance' : 'الموقع تحت الصيانة',
    });
    this.metaService.updateTag({
      property: 'og:image',
      content: siteUrl + 'assets/images/default_meta_image.png',
    });
  }
}
