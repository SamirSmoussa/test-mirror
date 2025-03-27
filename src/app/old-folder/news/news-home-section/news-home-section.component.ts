import { Component, OnInit } from '@angular/core';
import { NewsItem, NewsService } from '../../../features/news/services/news.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-news-home-section',
  templateUrl: './news-home-section.component.html',
  styleUrls: ['./news-home-section.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class NewsHomeSectionComponent implements OnInit {
  latestNews: NewsItem[] = [];
  en = $localize`:@@en:en`;
  hover: boolean = false;

  constructor(private newsService: NewsService) { }

  ngOnInit(): void {
    // Assuming getLatestNews is a method in your NewsService that returns the last 3 news items
    this.newsService.getLatestNews(3).subscribe(news => {
      this.latestNews = news;
    });
  }
}
