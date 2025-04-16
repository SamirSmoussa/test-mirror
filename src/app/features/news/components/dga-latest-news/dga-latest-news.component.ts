import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  Inject,
  Input,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { NewsItem, NewsService } from '../../services/news.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaNewsCardComponent } from "../../../../_shared/dga-components/dga-news-card/dga-news-card.component";
import { register } from 'swiper/element/bundle';
import { map, Observable } from 'rxjs';

// Register Swiper custom elements
register();

@Component({
  selector: 'app-dga-latest-news',
  templateUrl: './dga-latest-news.component.html',
  styleUrls: ['./dga-latest-news.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaNewsCardComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DgaLatestNewsComponent {
  @Input() id: any;
  @Input() section_id: any;

  @ViewChild('swiperRef') swiper!: any;
  @ViewChild('swiperRef2') swiper2!: any;

  en = $localize`:@@en:en`;
  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;

  news: any[] = [];
  isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private newsService: NewsService
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    // Initialize Swiper instances
    if (this.isBrowser) {
      this.initializeSwipers();


      // Select the section to observe
      const section = document.querySelector('#home_news');

      // Create an IntersectionObserver to detect when the section is in view
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Section is in view, start Swiper autoplay
              this.startSwiperAutoplay();
            } else {
              // Section is out of view, stop Swiper autoplay
              this.stopSwiperAutoplay();
            }
          });
        },
        {
          threshold: 0.5, // Start autoplay when 50% of the section is visible
        }
      );

      // Observe the Swiper section
      if (section) {
        observer.observe(section);
      }
    }
  }

  // Function to initialize Swiper instances
  initializeSwipers(): void {
    this.swiper?.nativeElement?.initialize();
    this.swiper2?.nativeElement?.initialize();
  }

  // Function to start Swiper autoplay
  startSwiperAutoplay(): void {
    if (this.swiper?.nativeElement?.passedParams?.autoplay) {
      this.swiper.nativeElement.passedParams.autoplay.enabled = true;
      this.swiper.nativeElement.swiper.autoplay.start(); // Start autoplay
    }
  }

  // Function to stop Swiper autoplay
  stopSwiperAutoplay(): void {
    if (this.swiper?.nativeElement?.passedParams?.autoplay) {
      this.swiper.nativeElement.passedParams.autoplay.enabled = false;
      this.swiper?.nativeElement?.swiper?.autoplay?.stop(); // Stop autoplay
    }
  }
  OnDestroy(): void {
    // Stop Swiper autoplay
    this.stopSwiperAutoplay();

    // Disconnect the IntersectionObserver
    const section = document.querySelector('#swiper-news');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.startSwiperAutoplay();
          } else {
            this.stopSwiperAutoplay();
          }
        });
      },
      {
        threshold: 0.5, // Start autoplay when 50% of the section is visible
      }
    );
    if (section) {
      observer.disconnect();
    }
  }

  ngOnInit() {
    this.getLatestNews();
  }

  getLatestNews() {
    this.getLatestNewsFromApi(6).subscribe({
      next: (news) => {
        this.news = news;
        if (this.id != null) {
          this.news = this.news.filter((n) => n.id != this.id);
        }
      },
      error: (error) => {
        console.error('Error fetching latest news:', error);
        this.news = [];
      }
    });
  }

  /**
   * Get latest news from the API
   */
  getLatestNewsFromApi(count: number = 6) {
    // Use the existing paged API but process the results to get the latest news
    return this.newsService.getAllNewsFromApi(1, 1000).pipe(
      map(response => {
        if (response && response.items && response.items.length > 0) {
          // Filter out draft items based on current language
          const nonDraftItems = response.items.filter((item: any) => {
            if (this.en === "en") {
              return item.newsEn && item.newsEn.isDraft === false;
            } else {
              return item.newsAr && item.newsAr.isDraft === false;
            }
          });

          // Sort by date in descending order (newest first)
          const sortedNews = nonDraftItems.sort((a: any, b: any) => {
            const dateA = a.newsDate ? new Date(a.newsDate).getTime() : 0;
            const dateB = b.newsDate ? new Date(b.newsDate).getTime() : 0;
            return dateB - dateA;
          });

          // Return only the requested number of items
          return sortedNews.slice(0, count);
        }
        return [];
      })
    );
  }

  goNext() {
    this.swiper.nativeElement.swiper.slideNext();
    // Navigate to next slide
  }

  goPrev() {
    this.swiper.nativeElement.swiper.slidePrev();
    // Navigate to previous slide
  }
}
