import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, Inject, PLATFORM_ID, ViewChild, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ContentComponent } from '../../../../../../_shared/dga-components/components-list/content/content.component';
import { DgaButtonComponent } from '../../../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaPageContainerComponent } from '../../../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { register } from 'swiper/element/bundle';
import { ILocalizedItem } from '../../../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../../../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../../../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';

register();

@Component({
  selector: 'app-water-academy-partner',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, ContentComponent, DgaButtonComponent],
  templateUrl: './water-academy-partner.component.html',
  styleUrl: './water-academy-partner.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class WaterAcademyPartnerComponent implements OnDestroy {

  @ViewChild('swiperRef') swiper!: any;

  language: string = $localize`:@@en:en`;
  isBrowser: boolean;
  en = $localize`:@@en:en`;

  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;
  run_slide = false;

  private observer?: IntersectionObserver;

  partner = [
    ['../../../../../../../assets/images/water-academy/SWALogo.svg',
      '../../../../../../../assets/images/water-sector-governance/logos/WTCO_Logo_CMYK.svg',
      '../../../../../../../assets/images/water-academy/1-3.png',
      '../../../../../../../assets/images/water-academy/1-4.png',
      '../../../../../../../assets/images/water-sector-governance/logos/swcc.svg',
      '../../../../../../../assets/images/water-academy/1.6.svg',
      '../../../../../../../assets/images/water-academy/1.7.svg',
      '../../../../../../../assets/images/water-academy/1.9.svg'],

    ['../../../../../../../assets/images/water-academy/Marafiq-01.svg', '../../../../../../../assets/images/water-academy/Logo-engie.svg.svg', '../../../../../../../assets/images/water-academy/RGB_VEOLIA_HD.svg', '../../../../../../../assets/images/water-academy/SUEZ_HD-1.png.svg', '../../../../../../../assets/images/water-academy/IMG_6698.svg', '../../../../../../../assets/images/water-academy/advanced.svg', '../../../../../../../assets/images/water-academy/awael.svg', '../../../../../../../assets/images/water-academy/nama -logos.svg'],

    ['../../../../../../../assets/images/water-academy/Sadara-01.svg',
      '../../../../../../../assets/images/water-academy/Petro-Rabigh-01.svg',
      '../../../../../../../assets/images/water-academy/nsma.svg',
      '../../../../../../../assets/images/water-academy/mazen.svg',
      '../../../../../../../assets/images/water-academy/Saudi_Ministry_of_Defense_Logo.svg',
      '../../../../../../../assets/images/water-academy/SANG-img-slider.svg',
      '../../../../../../../assets/images/water-academy/Royal_Saudi_Air_Force_embelm.svg',
      '../../../../../../../assets/images/water-academy/1200px-Royal_Saudi_Strategic_Missile_Force_Emblem.svg'],

    ['../.../../../../../../../../assets/images/water-academy/4-1.svg', '../../../../../../../assets/images/water-academy/4-2.svg', '../../../../../../../assets/images/water-academy/4-3.svg', '../../../../../../../assets/images/water-academy/4-4.svg']
  ]

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private elRef: ElementRef,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Use setTimeout to ensure DOM is fully rendered
    setTimeout(() => {
      this.initializeSwipers();
      this.setupIntersectionObserver();
    }, 100);
  }

  ngOnDestroy(): void {
    this.stopSwiperAutoplay();
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  // Function to initialize Swiper instances
  initializeSwipers(): void {
    try {
      if (this.swiper?.nativeElement) {
        // Check if swiper is already initialized
        if (!this.swiper.nativeElement.swiper) {
          // Initialize if not already initialized
          if (typeof this.swiper.nativeElement.initialize === 'function') {
            this.swiper.nativeElement.initialize();
          }
        }
      }
    } catch (error) {
      console.warn('Swiper initialization error:', error);
      // Fallback: try to initialize after a short delay
      setTimeout(() => {
        try {
          if (this.swiper?.nativeElement?.initialize) {
            this.swiper.nativeElement.initialize();
          }
        } catch (retryError) {
          console.warn('Swiper retry initialization failed:', retryError);
        }
      }, 500);
    }
  }

  // Setup intersection observer
  setupIntersectionObserver(): void {
    const section = document.querySelector('#swiper-partner');

    if (!section) return;

    this.observer = new IntersectionObserver(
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
        threshold: 0.5 // Start autoplay when 50% of the section is visible
      }
    );

    this.observer.observe(section);
  }

  // Function to start Swiper autoplay
  startSwiperAutoplay(): void {
    try {
      if (this.swiper?.nativeElement?.swiper) {
        const swiperInstance = this.swiper.nativeElement.swiper;

        // Enable autoplay if it exists
        if (swiperInstance.autoplay) {
          swiperInstance.autoplay.start();
        }

        // Alternative method if the above doesn't work
        if (swiperInstance.params?.autoplay) {
          swiperInstance.params.autoplay.enabled = true;
          if (swiperInstance.autoplay?.start) {
            swiperInstance.autoplay.start();
          }
        }
      }
    } catch (error) {
      console.warn('Error starting swiper autoplay:', error);
    }
  }

  // Function to stop Swiper autoplay
  stopSwiperAutoplay(): void {
    try {
      if (this.swiper?.nativeElement?.swiper) {
        const swiperInstance = this.swiper.nativeElement.swiper;

        // Stop autoplay if it exists
        if (swiperInstance.autoplay) {
          swiperInstance.autoplay.stop();
        }

        // Alternative method if the above doesn't work
        if (swiperInstance.params?.autoplay) {
          swiperInstance.params.autoplay.enabled = false;
          if (swiperInstance.autoplay?.stop) {
            swiperInstance.autoplay.stop();
          }
        }
      }
    } catch (error) {
      console.warn('Error stopping swiper autoplay:', error);
    }
  }

  openLink(link: string) {
    if (this.isBrowser) {
      window.open(link, '_blank');
    }
  }
}