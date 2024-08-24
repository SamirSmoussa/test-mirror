import {
  AfterViewInit,
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
declare const Swiper: any;
import { isPlatformBrowser } from '@angular/common';
@Component({
  selector: 'app-test-task',
  standalone: true,
  imports: [],
  templateUrl: './test-task.component.html',
  styleUrl: './test-task.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TestTaskComponent implements AfterViewInit {
  @ViewChild('swiperContainer') swiperContainer!: ElementRef;
  swiperImage: any = [
    {
      imagePath: '../../../assets/Default/slider-1.webp',
      alt: 'slider-1',
    },
    {
      imagePath: '../../../assets/Default/slider-2.webp',
      alt: 'slider-2',
    },
    {
      imagePath: '../../../assets/Default/slider-3.webp',
      alt: 'slider-3',
    },
    {
      imagePath: '../../../assets/Default/slider-4.webp',
      alt: 'slider-4',
    },
  ];

  swiper: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      console.log('ngAfterViewInit');
      this.initializeSwiper();
    }
  }

  initializeSwiper(): void {
    if (this.swiperContainer && this.swiperContainer.nativeElement) {
      this.swiper = new Swiper(this.swiperContainer.nativeElement, {
        direction: 'horizontal',
        mousewheel: true,
        effect: 'fade',
        pagination: {
          type: 'progressbar',
          el: '.swiper-pagination',
          clickable: true,
        },
        loop: true,
        preloadImages: true
      });
    }
  }
}
