import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../services/url.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [RouterLink, CommonModule],
  selector: 'app-licenses',
  templateUrl: './licenses.component.html',
  styleUrls: ['./licenses.component.scss'],
})
export class LicensesComponent {
  en = $localize`:@@en:en`;

  items = [
    {
      titleEn:
        'Application for a license to produce purified water - drinking water fountains',
      titleAr:
        'نموذج طلب رخصة إنتاج المياه المنقاة - مناهل المياه الصالحة للشرب',
      link: 'https://wr.gov.sa/ar/Licensing/LicenceProcedure/Documents/%D9%86%D9%85%D9%88%D8%B0%D8%AC%20%D8%B7%D9%84%D8%A8%20%D8%B1%D8%AE%D8%B5%D8%A9%20%D8%A5%D9%86%D8%AA%D8%A7%D8%AC%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20%D8%A7%D9%84%D9%85%D9%86%D9%82%D8%A7%D8%A9%20-%20%D9%85%D9%86%D8%A7%D9%87%D9%84%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20%D8%A7%D9%84%D8%B5%D8%A7%D9%84%D8%AD%D8%A9%20%D9%84%D9%84%D8%B4%D8%B1%D8%A8.docx',
    },
    {
      titleEn:
        'Application for a license to produce desalinated water - drinking water fountains',
      titleAr:
        'نموذج طلب رخصة إنتاج المياه المحلاة - مناهل المياه الصالحة للشرب',
      link: 'https://wr.gov.sa/ar/Licensing/LicenceProcedure/Documents/%D9%86%D9%85%D9%88%D8%B0%D8%AC%20%D8%B7%D9%84%D8%A8%20%D8%B1%D8%AE%D8%B5%D8%A9%20%D8%A5%D9%86%D8%AA%D8%A7%D8%AC%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20%D8%A7%D9%84%D9%85%D8%AD%D9%84%D8%A7%D8%A9%20-%20%D9%85%D9%86%D8%A7%D9%87%D9%84%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20%D8%A7%D9%84%D8%B5%D8%A7%D9%84%D8%AD%D8%A9%20%D9%84%D9%84%D8%B4%D8%B1%D8%A8.docx',
    },
    {
      titleEn: 'Application for a license to produce purified water',
      titleAr: 'نموذج طلب رخصة إنتاج المياه المنقاة',
      link: 'https://wr.gov.sa/ar/Licensing/LicenceProcedure/Documents/%D9%86%D9%85%D9%88%D8%B0%D8%AC%20%D8%B7%D9%84%D8%A8%20%D8%B1%D8%AE%D8%B5%D8%A9%20%D8%A5%D9%86%D8%AA%D8%A7%D8%AC%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20%D8%A7%D9%84%D9%85%D9%86%D9%82%D8%A7%D8%A9.docx',
    },
    {
      titleEn: 'Application for a license to produce desalinated water',
      titleAr: 'نموذج طلب رخصة إنتاج المياه المحلاة',
      link: 'https://wr.gov.sa/ar/Licensing/LicenceProcedure/Documents/%D9%86%D9%85%D9%88%D8%B0%D8%AC%20%D8%B7%D9%84%D8%A8%20%D8%B1%D8%AE%D8%B5%D8%A9%20%D8%A5%D9%86%D8%AA%D8%A7%D8%AC%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20%D8%A7%D9%84%D9%85%D8%AD%D9%84%D8%A7%D8%A9.docx',
    },
    {
      titleEn: 'Application for a strategic water storage license',
      titleAr: 'نموذج طلب رخصة التخزين الاستراتيجي للمياه',
      link: 'https://wr.gov.sa/ar/Licensing/LicenceProcedure/Documents/%D9%86%D9%85%D9%88%D8%B0%D8%AC%20%D8%B7%D9%84%D8%A8%20%D8%B1%D8%AE%D8%B5%D8%A9%20%D8%A7%D9%84%D8%AA%D8%AE%D8%B2%D9%8A%D9%86%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B1%D8%A7%D8%AA%D9%8A%D8%AC%D9%8A%20%D9%84%D9%84%D9%85%D9%8A%D8%A7%D9%87.docx',
    },
  ];

  // fullUrl = '';
  constructor(
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) {
    // this.fullUrl = this.urlService.urlWithoutLang;
    // console.log('urlService in license = ', this.urlService.urlWithoutLang);
  }

  ngOnInit() {
    this.setMetaTags();
  }

  setMetaTags() {
    // const siteUrl = 'https://swa.atit.sa/';
    // const siteUrl = 'https://swa.gov.sa/';
    const title =
      this.en === 'en' ? 'SWA | Licenses' : 'الهيئة السعودية للمياه | التراخيص';
    const description =
      this.en === 'en'
        ? 'For licenses inquiries'
        : 'للطلبات والاستفسارات عن الرخص';
    const image =
      this.urlService.urlWithoutLang +
      'assets/images/regulations-processes.jpg';

    // Set the page title
    this.titleService.setTitle(title);

    // Set basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Licenses'
          : 'الهيئة السعودية للمياه, SWA, التراخيص',
    });
    this.metaService.updateTag({ name: 'description', content: description });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });
    this.metaService.updateTag({ property: 'og:image', content: image });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({ name: 'twitter:image', content: image });
  }
}
