import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface NewsItem {
  id: number;
  shortTitle: string;
  shortTitleAr: string;
  title: string;
  titleAr: string;
  imageUrl: string;
  contentImageUrl: string;
  location: string;
  dateEn: string;
  date: string;
  readTime: string;
  content: string;
  contentAr: string;
}

@Injectable({
  providedIn: 'root',
})
export class NewsService {
  en = $localize`:@@en:en`;
  private apiUrl = `https://e-services-api.swa.gov.sa/api/news`;


  private newsItems: NewsItem[] = [];
  // http = inject(HttpClient);
  constructor(private sanitizer: DomSanitizer, private http: HttpClient) { }


  sanitizeUrl(url: string): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  getNewsById2(id: number): NewsItem | undefined {
    const newsItem = this.newsItems.find((item) => item.id === id);
    return newsItem;
  }
  gitNewsBySlugFromApi(slug: string) {
    // console.log(this.apiUrl)
    const a = this.http.get<any>(`${this.apiUrl}/slug/${slug}`);
    // console.log(a);
    return a;

  }
  getAllNewsFromApi(pageNumber: number = 1, pageSize: number = 20) {
    return this.http.get<any>(`${this.apiUrl}/paged`, {
      params: {
        pageNumber: pageNumber.toString(),
        pageSize: pageSize.toString()
      }
    });
  }

  getNewsById(id: number): Observable<NewsItem | undefined> {
    const newsItem = this.newsItems.find((item) => item.id === id);
    return of(newsItem);
  }

  getAllNewsForSEO() {
    return this.http.get<any>(`${this.apiUrl}/news-for-nahla`);
  }

  // getLatestNews(count: number): Observable<NewsItem[]> {
  //     // Create a copy of the newsItems array, reverse it, and return the last 'count' items
  //     return of([...this.newsItems].slice(-count).reverse());
  // }

  // getAllNews(): Observable<NewsItem[]> {
  //     // Create a copy of the newsItems array and reverse it
  //     return of([...this.newsItems].reverse());
  // }

  //Helper function to parse the date string and compare dates
  private compareDates(a: NewsItem, b: NewsItem): number {
    const dateA = new Date(a.dateEn).getTime();
    const dateB = new Date(b.dateEn).getTime();
    return dateB - dateA; // For descending order (latest first)
  }

  getLatestNews(count: number): Observable<NewsItem[]> {
    // Create a copy of the newsItems array, sort by date, and return the first 'count' items
    const sortedNews = [...this.newsItems].sort(this.compareDates);
    return of(sortedNews.slice(0, count));
  }

  getAllNews(): Observable<NewsItem[]> {
    // Create a copy of the newsItems array, sort by date
    const sortedNews = [...this.newsItems].sort(this.compareDates);
    return of(sortedNews);
  }

  getAllNewsData(): NewsItem[] {
    return this.newsItems;
  }
}
