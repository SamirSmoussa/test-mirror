import {
  Component,
  ViewChild,
  ElementRef,
  Inject,
  PLATFORM_ID,
  Input,
  OnInit,
} from '@angular/core';
import {
  CommonModule,
  isPlatformBrowser,
  isPlatformServer,
} from '@angular/common';
import { RouterModule } from '@angular/router';
import { UrlService } from '../../../core/services/url.service';
import { ILocalizedItem } from '../../_models/ILocalizedItem.interface';
import { NewsItem, NewsService } from '../../../features/news/services/news.service';
import { DgaNewsCardComponent } from '../dga-news-card/dga-news-card.component';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { register } from 'swiper/element/bundle';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, DgaNewsCardComponent, DgaButtonComponent,],
  selector: 'app-dga-news-home',
  templateUrl: './dga-news-home.component.html',
  styleUrls: ['./dga-news-home.component.scss'],

})
export class DgaNewsHomeComponent implements OnInit {
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  @ViewChild('scrollItem', { static: false }) scrollItem!: ElementRef;
  isBrowser: boolean;
  isServer: boolean;

  registe = register()
  @ViewChild('swiperRef') swiper!: any;
  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;

  @Input() language: string = 'en';
  @Input() mainTitle: ILocalizedItem = {
    en: 'Media Center',
    ar: 'المركـز الإعلامي',
  };

  fullUrlWithoutPath = '';

  categories: { isActive: boolean; title: ILocalizedItem }[] = [
    { isActive: true, title: { en: 'Latest News', ar: 'أحدث الأخبار' } },
    { isActive: false, title: { en: 'Initiatives', ar: 'مبادرات الهيئة' } },
    { isActive: false, title: { en: 'Events', ar: 'الفعاليات القادمة' } },
  ];

  showMore: ILocalizedItem = {
    en: 'Show More ',
    ar: 'عـرض المزيـد',
  };
  newsText: ILocalizedItem = {
    en: 'News ',
    ar: 'الأخبار',
  };

  news: NewsItem[] = [];

  nextDisabled: boolean = false;
  previousDisabled: boolean = false;



  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private elRef: ElementRef,
    private newsService: NewsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.language =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';
  }

  ngOnInit() {
    // TODO Add by category when provided
    this.getLatestNews();
  }
  getLatestNews() {
    this.newsService.getLatestNews(6).subscribe((news) => {
      this.news = news;
    });
  }

  goNext() {
    this.clickCount++;
    this.nextDisabled = true;
    const container = this.scrollContainer.nativeElement;
    const item = this.scrollItem.nativeElement;
    const scrollAmount = item.offsetWidth + 24;

    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    if (this.clickCount >= this.news.length - this.getColumn()) {
      this.isMoreNext = false;
    } else {
      this.isMorePrevious = true;
    }
    setTimeout(() => {
      this.nextDisabled = false;
    }, 400);
  }

  goPrevious() {
    this.clickCount--;
    this.previousDisabled = true;
    const container = this.scrollContainer.nativeElement;
    const item = this.scrollItem.nativeElement;
    const scrollAmount = item.offsetWidth + 24;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    if (this.clickCount <= 0) {
      this.isMorePrevious = false;
    } else {
      this.isMoreNext = true;
    }
    setTimeout(() => {
      this.previousDisabled = false;
    }, 400);
  }
  getColumn() {
    const screenWidth = window.innerWidth;
    if (screenWidth >= 768) {
      return 3;
    } else if (screenWidth >= 640) {
      return 2;
    } else {
      return 1;
    }
  }
}
