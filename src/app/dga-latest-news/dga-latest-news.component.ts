import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  Inject,
  Input,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { NewsItem, NewsService } from '../../../src/services/news.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaNewsCardComponent } from "../_shared/dga-components/dga-news-card/dga-news-card.component";
import { register } from 'swiper/element/bundle';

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
  isBrowser: boolean


  news: NewsItem[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private newsService: NewsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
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
    this.newsService.getLatestNews(6).subscribe((news) => {
      this.news = news;
      if (this.id != null) {
        this.news = this.news.filter((n) => n.id != this.id);

      }
    });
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
