import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../services/url.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [RouterLink, CommonModule],
  selector: 'app-regulations',
  templateUrl: './regulations.component.html',
  styleUrls: ['./regulations.component.scss'],
})
export class RegulationsComponent {
  en = $localize`:@@en:en`;

  items = [
    {
      titleEn: 'The Saudi Water Authority',
      titleAr: 'الهيئة السعودية للمياه',
      link: '#',
    },
    {
      titleEn: 'SWA’s Executive Regulations',
      titleAr: 'اللائحة التنفيذية للهيئة السعودية للمياه',
      link: '#',
    },
    {
      titleEn:
        'Guidelines for repair cost assessment and compensation estimates',
      titleAr:
        'الضوابط الخاصة بتحديد تكاليف الإصلاح، وتقدير التعويضات عن المنفعة التي فقدها المرفق',
      link: 'https://wr.gov.sa/ar/Regulations/Documents/%D8%A7%D9%84%D8%B6%D9%88%D8%A7%D8%A8%D8%B7%20%D8%A7%D9%84%D8%AE%D8%A7%D8%B5%D8%A9%20%D8%A8%D8%AA%D8%AD%D8%AF%D9%8A%D8%AF%20%D8%AA%D9%83%D8%A7%D9%84%D9%8A%D9%81%20%D8%A7%D9%84%D8%A7%D9%95%D8%B5%D9%84%D8%A7%D8%AD%D8%8C%D9%88%D8%AA%D9%82%D8%AF%D9%8A%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B9%D9%88%D9%8A%D8%B6%D8%A7%D8%AA%20%D8%B9%D9%86%20%D8%A7%D9%84%D9%85%D9%86%D9%81%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AA%D9%8A%20%D9%81%D9%82%D8%AF%D9%87%D8%A7%20%D8%A7%D9%84%D9%85%D8%B1%D9%81%D9%82.pdf',
    },
    {
      titleEn: 'Guide to water and wastewater service provision',
      titleAr: 'دليل تقديم خدمات المياه والصرف الصحي',
      link: 'https://wr.gov.sa/ar/Regulations/Documents/%D8%AF%D9%84%D9%8A%D9%84%20%D8%AA%D9%82%D8%AF%D9%8A%D9%85%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20%D9%88%D8%A7%D9%84%D8%B5%D8%B1%D9%81%20%D8%A7%D9%84%D8%B5%D8%AD%D9%8A.pdf',
    },
    {
      titleEn: 'Guide to controlling and monitoring the quality of tap water',
      titleAr:
        'الدليل الاسترشادي لمراقبة معايير الجودة المياه الصالحة للشرب غير المعبأة',
      link: 'https://wr.gov.sa/ar/Regulations/Documents/%D8%A7%D9%84%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B1%D8%B4%D8%A7%D8%AF%D9%8A%20%D9%84%D9%85%D8%B1%D8%A7%D9%82%D8%A8%D8%A9%20%D9%85%D8%B9%D8%A7%D9%8A%D9%8A%D8%B1%20%D8%AC%D9%88%D8%AF%D8%A9%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20%D8%A7%D9%84%D8%B5%D8%A7%D9%84%D8%AD%D8%A9%20%D9%84%D9%84%D8%B4%D8%B1%D8%A8%20%D8%BA%D9%8A%D8%B1%20%D8%A7%D9%84%D9%85%D8%B9%D8%A8%D8%A3%D8%A9.pdf',
    },
    {
      titleEn: 'Guidelines and procedures for reporting accidents',
      titleAr: 'قواعد وإجراءات الإبلاغ عن حالات الحوادث',
      link: 'https://wr.gov.sa/ar/Regulations/Documents/%D9%82%D9%88%D8%A7%D8%B9%D8%AF%20%D9%88%D8%A7%D9%95%D8%AC%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%95%D8%A8%D9%84%D8%A7%D8%BA%20%D8%B9%D9%86%20%D8%AD%D8%A7%D9%84%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AD%D9%88%D8%A7%D8%AF%D8%AB.pdf',
    },
    {
      titleEn: 'National strategy to protect integrity and combat corruption',
      titleAr: 'الاستراتيجية الوطنية لحماية النزاهة ومكافحة الفساد',
      link: 'https://www.swcc.gov.sa/uploads/%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B1%D8%A7%D8%AA%D9%8A%D8%AC%D9%8A%D8%A9%20%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A%D8%A9%20%D9%84%D8%AD%D9%85%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D9%86%D8%B2%D8%A7%D9%87%D8%A9%20%D9%88%D9%85%D9%83%D8%A7%D9%81%D8%AD%D8%A9%20%D8%A7%D9%84%D9%81%D8%B3%D8%A7%D8%AF%20%D9%84%D8%B9%D8%A7%D9%85%201428%D9%87%D9%80.pdf',
    },
    {
      titleEn:
        'Regulations for use of computer and information network in government agencies',
      titleAr:
        'ضوابط استخدام الحاسبات الآلية وشبكات المعلومات في الجهات الحكومية',
      link: 'https://www.swcc.gov.sa/uploads/%D8%B6%D9%88%D8%A7%D8%A8%D8%B7%20%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85%20%D8%A7%D9%84%D8%AD%D8%A7%D8%B3%D8%A8%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A2%D9%84%D9%8A%D8%A9%20%D9%88%D8%B4%D8%A8%D9%83%D8%A7%D8%AA%20%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AC%D9%87%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AD%D9%83%D9%88%D9%85%D9%8A%D8%A9%20%D9%84%D8%B9%D8%A7%D9%85%201430%D9%87%D9%80.pdf',
    },
    {
      titleEn: 'Anti-information crimes system',
      titleAr: 'نظام مكافحة الجرائم المعلوماتية',
      link: 'https://www.swcc.gov.sa/uploads/%D9%86%D8%B8%D8%A7%D9%85%20%D9%85%D9%83%D8%A7%D9%81%D8%AD%D8%A9%20%D8%AC%D8%B1%D8%A7%D8%A6%D9%85%20%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%D9%8A%D8%A9%20%D9%84%D8%B9%D8%A7%D9%85%201428%D9%87%D9%80.pdf',
    },
    {
      titleEn: 'National Center for Documents and Archives management system',
      titleAr: 'نظام المركز الوطني للوثائق والمحفوظات',
      link: 'https://www.swcc.gov.sa/uploads/%D9%86%D8%B8%D8%A7%D9%85%20%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2%20%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A%20%D9%84%D9%84%D9%88%D8%AB%D8%A7%D8%A6%D9%82%20%D9%88%D8%A7%D9%84%D9%85%D8%AD%D9%81%D9%88%D8%B8%D8%A7%D8%AA%20%D9%84%D8%B9%D8%A7%D9%85%201409%D9%87%D9%80.pdf',
    },
    {
      titleEn: 'Regulations of document destruction',
      titleAr: 'لائحة إتلاف الوثائق',
      link: 'https://www.swcc.gov.sa/uploads/%D9%84%D8%A7%D8%A6%D8%AD%D8%A9%20%D8%A5%D8%AA%D9%84%D8%A7%D9%81%20%D8%A7%D9%84%D9%88%D8%AB%D8%A7%D8%A6%D9%82%20%D9%84%D8%B9%D8%A7%D9%85%201416%D9%87%D9%80.pdf',
    },
  ];

  constructor(
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) {}

  ngOnInit() {
    this.setMetaTags();
  }

  setMetaTags() {
    // const siteUrl = 'https://swa.atit.sa/';
    // const siteUrl = 'https://swa.gov.sa/';
    const title =
      this.en === 'en'
        ? 'SWA | Regulations'
        : 'الهيئة السعودية للمياه | النظام واللوائح';
    const description =
      this.en === 'en'
        ? 'For regulations inquiries'
        : 'للطلبات والاستفسارات عن النظام واللوائح';
    const imageUrl =
      this.urlService.urlWithoutLang +
      'assets/images/regulations-processes.jpg';

    // Set the page title
    this.titleService.setTitle(title);

    // Set basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Regulations'
          : 'الهيئة السعودية للمياه, SWA, لوائح',
    });
    this.metaService.updateTag({
      name: 'description',
      content: description,
    });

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
    this.metaService.updateTag({ property: 'og:image', content: imageUrl });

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
    this.metaService.updateTag({ name: 'twitter:image', content: imageUrl });
  }
}
