import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NewsItem, NewsService } from '../../../services/news.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  selector: 'app-news-all',
  templateUrl: './news-all.component.html',
  styleUrls: ['./news-all.component.scss'],
})
export class NewsAllComponent {
  news: NewsItem[] = [];
  en = $localize`:@@en:en`;

  constructor(
    private newsService: NewsService,
    private metaService: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    // Assuming getLatestNews is a method in your NewsService that returns the last 3 news items
    this.newsService.getAllNews().subscribe((news) => {
      this.news = news;
    });

    this.setMetaTags();
  }

  setMetaTags() {
    const title =
      this.en === 'en' ? 'SWA | News' : 'أخبار-الهيئة السعودية للمياه';
    const description = this.en === 'en' ? 'News Feed' : 'تغذية الأخبار';

    // Set the page title
    this.titleService.setTitle(title);

    // Set basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content: this.en === 'en' ? 'News Feed' : 'تغذية الأخبار',
    });
    this.metaService.updateTag({
      name: 'description',
      content: description,
    });
  }
}
