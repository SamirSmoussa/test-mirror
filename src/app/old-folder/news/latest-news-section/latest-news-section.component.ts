import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NewsItem, NewsService } from '../../../features/news/services/news.service';

@Component({
  selector: 'app-latest-news-section',
  templateUrl: './latest-news-section.component.html',
  styleUrls: ['./latest-news-section.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class LatestNewsSectionComponent implements OnInit {
  latestNews: NewsItem[] = [];
  en = $localize`:@@en:en`;

  constructor(private newsService: NewsService) { }

  ngOnInit(): void {
    // Assuming getLatestNews is a method in your NewsService that returns the last 3 news items
    this.newsService.getLatestNews(3).subscribe(news => {
      this.latestNews = news;
    });
  }
}
