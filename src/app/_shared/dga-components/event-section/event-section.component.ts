import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { register } from 'swiper/element/bundle';

register();
export interface EventDetails {
  title?: string | null; // The English title of the event
  description?: string | null; // The English description of the event
  titleAr?: string | null; // The Arabic title of the event
  descriptionAr?: string | null; // The Arabic description of the event
  img?: string | null; // Image URL (can be null if not provided)
  date?: string | null; // The date of the event in English
  dateAr?: string | null; // The date of the event in Arabic
  location?: string | null; // The event location in English
  locationAr?: string | null; // The event location in Arabic
  link?: string | null; // URL for more information or registration
  internal?: boolean | null; // Indicates whether the link is internal or external
  theme?: string | null; // CSS class or inline style for theme colors
  btn?: string | null; // CSS class for the button styling
}


@Component({
  selector: 'app-event-section',
  templateUrl: './event-section.component.html',
  styleUrls: ['./event-section.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class EventSectionComponent implements OnInit, OnDestroy {
  en = $localize`:@@en:en`;
  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformID: Object) {
    this.isBrowser = isPlatformBrowser(platformID);
  }
  countdown: { days: number; hours: number; minutes: number; seconds: number } =
    {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  intervalId: any;
  deadline = new Date('2024-11-25T12:30:00+03:00'); // 25 November 2024, Saudi time (UTC+3)

  event: EventDetails[] = [
    // {
    //   title: 'Innovation in Water Sustainability Conference',
    //   description:
    //     'We are pleased to invite you to attend the Innovation in Water Sustainability Conference with wide international participation of academics and innovators.',
    //   titleAr: 'مؤتمر الابتكار في استدامة المياه',
    //   descriptionAr:
    //     'يسعدنا دعوتكم لحضور مؤتمر الابتكار في استدامة المياه بحضور دولي واسع للأكاديميين والمبتكرين.',
    //   img: '',
    //   date: '25-27 November 2024',
    //   dateAr: '25-27 نوفمبر 2024',
    //   location: 'Jeddah - The Ritz-Carlton',
    //   locationAr: 'جدة - الريتز كارلتون',
    //   link: 'https://idwsc.com',
    //   internal: false,
    //   theme: 'bg-[#104631]',
    //   btn: 'bg-white/20 hover:bg-white hover:text-[#104631] transition-all ease-in-out duration-300',
    // },
    // {
    //   title: 'Water Research Community Event',
    //   description:
    //     'We are pleased to announce the return of the fourth edition of the Water Research Community Event. Join us at this unique gathering that brings together researchers aiming to develop sustainable solutions in the field of water.',
    //   titleAr: 'فعالية مجتمع أبحاث المياه',
    //   descriptionAr:
    //     'يسرنا الإعلان عن عودة النسخة الرابعة من فعالية مجتمع أبحاث المياه. انضموا إلينا في هذا الحدث المتميز الذي يجمع نخبة الباحثين نحو تطوير حلول مستدامة في مجال المياه.',
    //   img: '', // You can add an image URL here if needed
    //   date: '4 December 2024',
    //   dateAr: '4 ديسمبر 2024',
    //   location: 'Abu Dhabi - Conrad Etihad Towers',
    //   locationAr: 'مدينة أبوظبي - فندق كونراد أبراج الاتحاد',
    //   link: '/event/water-research-community',
    //   internal: true,
    //   theme: 'bg-[#000721]',
    //   btn: 'bg-white/20 hover:bg-white hover:text-[#000721] transition-all ease-in-out duration-300',
    // },
  ];
  event$ = new BehaviorSubject(this.event);
  @ViewChild('swiperRef') swiper!: any;
  @ViewChild('swiperRef2') swiper2!: any;
  ngOnInit() {
    if (this.isBrowser) {
      this.startCountdown();
    }

  }

  ngOnDestroy() {
    if (this.isBrowser) {
      if (this.intervalId) {
        clearInterval(this.intervalId);
      }
    }
  }

  startCountdown() {
    this.intervalId = setInterval(() => {
      // Get current time in Saudi Arabian time zone (UTC+3)
      const now = new Date().toLocaleString('en-US', {
        timeZone: 'Asia/Riyadh',
      });
      const currentTime = new Date(now).getTime(); // Convert to timestamp

      // Ensure the deadline is set in Saudi time or converted to match
      const deadlineTime = this.deadline.getTime();

      const distance = deadlineTime - currentTime;

      if (distance < 0) {
        clearInterval(this.intervalId);
        this.countdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };
      } else {
        this.countdown = {
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        };
      }
    }, 1000);
  }

  ngAfterViewInit(): void {
    // Initialize Swiper instances

    if (this.isBrowser) {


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
}
