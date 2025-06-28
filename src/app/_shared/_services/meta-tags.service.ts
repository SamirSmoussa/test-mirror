import { Injectable } from '@angular/core';
import { ILocalizedItem } from '../_models/ILocalizedItem.interface';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../core/services/url.service';

@Injectable({
  providedIn: 'root',
})
export class MetaTagsService {
  constructor(
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) { }

  setMetaTags(
    pageName: ILocalizedItem,
    description: ILocalizedItem,
    keywords: ILocalizedItem,
    language: string
  ) {
    // tags data
    const title =
      language === 'en'
        ? 'SWA | ' + pageName[language]
        : 'الهيئة السعودية للمياه | ' + pageName[language];


    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);

    // console.log(this.titleService.getTitle());

    this.metaService.updateTag({
      name: 'keywords',
      content: keywords[language],
    });
    this.metaService.updateTag({
      name: 'description',
      content: description[language],
    });

    // Add Open Graph and Twitter Card meta tags
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description[language],
    });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary' });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description[language],
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }
}
