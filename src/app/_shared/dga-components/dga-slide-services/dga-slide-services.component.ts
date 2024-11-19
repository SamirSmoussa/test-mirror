import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, ViewChild } from '@angular/core';
import { EServicesService } from '../../EServices.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaButtonComponent } from "../dga-button/dga-button.component";
import { DgaCardServiceComponent } from '../dga-card-service/dga-card-service.component';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-dga-slide-services',
  templateUrl: './dga-slide-services.component.html',
  styleUrls: ['./dga-slide-services.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaButtonComponent, DgaCardServiceComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DgaSlideServicesComponent {
  @Input() color = 'bg-[var(--dga-green-light-bg-color)]';
  @Input() size = 'max-w-[1500px]';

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


  ngAfterViewInit(): void {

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
        threshold: 0.5 // Start autoplay when 50% of the section is visible
      }
    );

    // Observe the Swiper section
    if (section) {
      observer.observe(section);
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

  constructor(private eService: EServicesService,
  ) {

  }

  ngOnInit(): void {
    this.eService.getEservice().subscribe((data: any) => {

      this.serviceData = data.filter((item: any) => item.id !== '20').slice(0, 6);

    });
  }


  loadInitialData() {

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
        threshold: 0.5 // Start autoplay when 50% of the section is visible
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
