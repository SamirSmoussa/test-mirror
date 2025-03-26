import { Component, OnInit } from '@angular/core';
import { NewsItem, NewsService } from '../../../features/news/services/news.service';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../../../src/services/url.service';
import { ILocalizedItem } from '../../../../../src/app/_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../../src/app/_shared/components/page-container/IPreviousRoutes.interface';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PageContainerComponent } from "../../../_shared/components/page-container/page-container.component";

@Component({
  selector: 'app-news-all',
  templateUrl: './news-all.component.html',
  styleUrls: ['./news-all.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent]
})
export class NewsAllComponent {
  news: NewsItem[] = [];
  en = $localize`:@@en:en`;

  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'News', ar: 'الأخبار' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Saudi Water Authority News',
    ar: 'أخبار الهيئة السعودية للمياه',
  };

  constructor(
    private newsService: NewsService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) { }

  ngOnInit(): void {
    // Assuming getLatestNews is a method in your NewsService that returns the last 3 news items
    this.newsService.getAllNews().subscribe((news) => {
      this.news = news;
    });

    this.setMetaTags();
  }

  setMetaTags() {
    const title =
      this.en === 'en' ? 'SWA | News' : 'الهيئة السعودية للمياه | أخبار';
    const description = this.en === 'en' ? 'News Feed' : 'تغذية الأخبار';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, News Feed'
          : 'الهيئة السعودية للمياه, SWA, تغذية الأخبار',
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
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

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
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }
}
