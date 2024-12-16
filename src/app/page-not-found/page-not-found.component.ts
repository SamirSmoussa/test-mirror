import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-page-not-found',
  templateUrl: './page-not-found.component.html',
  styleUrls: ['./page-not-found.component.scss'],
})
export class PageNotFoundComponent {
  en = $localize`:@@en:en`;

  constructor(private metaService: Meta, private titleService: Title) {}

  ngOnInit() {
    this.setMetaTags();
  }

  setMetaTags() {
    // const siteUrl = 'https://swa.atit.sa/';
    const siteUrl = 'https://swa.gov.sa/';
    this.titleService.setTitle(
      this.en === 'en' ? 'SWA | Page Not Found' : 'الصفحة غير موجودة | الهيئة السعودية للمياه'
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
      content: this.en === 'en' ? 'Not Found' : 'الصفحة غير موجودة',
    });
    this.metaService.updateTag({
      property: 'og:image',
      content: siteUrl + 'assets/images/default_meta_image.png',
    });
  }
}
