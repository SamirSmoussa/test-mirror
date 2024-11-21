import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NewsItem, NewsService } from '../../../services/news.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  selector: 'app-latest-news-section',
  templateUrl: './latest-news-section.component.html',
  styleUrls: ['./latest-news-section.component.scss'],
})
export class LatestNewsSectionComponent implements OnInit {
  latestNews: NewsItem[] = [];
  en = $localize`:@@en:en`;

  constructor(private newsService: NewsService) {}

  ngOnInit(): void {
    // Assuming getLatestNews is a method in your NewsService that returns the last 3 news items
    this.newsService.getLatestNews(3).subscribe((news) => {
      this.latestNews = news;
    });
  }
}
