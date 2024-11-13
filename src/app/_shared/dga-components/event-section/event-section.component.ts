import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { from } from 'rxjs';

@Component({
  selector: 'app-event-section',
  templateUrl: './event-section.component.html',
  styleUrls: ['./event-section.component.scss']
})
export class EventSectionComponent implements OnInit, OnDestroy {
  en = $localize`:@@en:en`;
  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformID: Object) {
    this.isBrowser = isPlatformBrowser(platformID);
  }
  countdown: { days: number; hours: number; minutes: number; seconds: number } = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  };
  intervalId: any;
  deadline = new Date('2024-11-25T12:30:00+03:00'); // 25 November 2024, Saudi time (UTC+3)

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
      const now = new Date().toLocaleString('en-US', { timeZone: 'Asia/Riyadh' });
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
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        };
      }
    }, 1000);
  }


}
