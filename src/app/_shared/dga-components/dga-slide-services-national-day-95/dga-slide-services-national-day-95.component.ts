import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  Inject,
  Input,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { EServicesService } from '../../../core/services/EServices.service';

import { register } from 'swiper/element/bundle';
import {
  CommonModule,
  isPlatformBrowser,
  isPlatformServer,
} from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { FormsModule } from '@angular/forms';
import { SkeletonCardComponent } from '../skeleton-card/skeleton-card.component';
import { DgaCardServiceComponent } from '../dga-card-service/dga-card-service.component';

// Register Swiper custom elements
register();

@Component({
  selector: 'app-dga-slide-services-national-day-95',
  templateUrl: './dga-slide-services-national-day-95.component.html',
  styleUrls: ['./dga-slide-services-national-day-95.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaButtonComponent,
    FormsModule,
    SkeletonCardComponent,
    DgaCardServiceComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DgaSlideServicesNationalDay95Component {
  @Input() color = 'bg-[var(--dga-green-light-bg-color)]';
  @Input() size = 'max-w-[1500px]';
  isBrowser: boolean;

  en = $localize`:@@en:en`;
  @ViewChild('swiperRef') swiper!: any;
  @ViewChild('swiperRef2') swiper2!: any;
  swiperId: number = 1;
  totalSlides: number = 0;
  isMoreNext: boolean = true;
  isMorePrevious: boolean = false;
  clickCount: number = 0;

  serviceData: any[] = [];
  filterdService: any[] = [];
  selctedType = 'All';

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.eService.loadAllServices().subscribe((data: any) => {
        this.serviceData = data.filter((service: any) =>
          service.beneficiaries.includes('Individual')
        );

        this.serviceData.sort((a, b) => {
          // Check if service has beneficiaries array
          const hasIndividualA =
            a.beneficiaries && a.beneficiaries.includes('Individual');
          const hasIndividualB =
            b.beneficiaries && b.beneficiaries.includes('Individual');

          // Check if service is AI
          const isAiA = a.isAi === true;
          const isAiB = b.isAi === true;

          // Primary sort: AI services first
          if (isAiA && !isAiB) {
            return -1; // a comes before b
          } else if (!isAiA && isAiB) {
            return 1; // b comes before a
          }

          // Secondary sort: Individual services first (within same AI category)
          if (hasIndividualA && !hasIndividualB) {
            return -1; // a comes before b
          } else if (!hasIndividualA && hasIndividualB) {
            return 1; // b comes before a
          }

          // If both conditions are equal, maintain original order
          return 0;
        });
      });
      // Initialize Swiper instances

      this.initializeSwipers();

      // Select the section to observe
      const section = document.querySelector('#swiper-news');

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
      this.swiper?.nativeElement.swiper?.autoplay?.stop(); // Stop autoplay
    }
  }

  constructor(
    private eService: EServicesService,
    @Inject(PLATFORM_ID) private platformID: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformID);
  }

  loadInitialData() {}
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

  goNext() {
    this.swiper.nativeElement.swiper.slideNext();
    // Navigate to next slide
  }

  goPrev() {
    this.swiper.nativeElement.swiper.slidePrev();
    // Navigate to previous slide
  }
}
