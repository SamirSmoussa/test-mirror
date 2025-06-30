import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-event-popup',
  templateUrl: './event-popup.component.html',
  styleUrls: ['./event-popup.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class EventPopupComponent {

  en = $localize`:@@en:en`;
  isBrowser: boolean;
  showEventPopup!: string | null | boolean;
  countdown: { days: number; hours: number; minutes: number; seconds: number } = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  };
  intervalId: any;
  deadline = new Date('2024-11-25T12:30:00+03:00'); // 25 November 2024, Saudi time (UTC+3)

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    // if (this.isBrowser) {
    //   setTimeout(() => { شاركنا التطوير 
    //     const popupState = localStorage.getItem('showEventPopup');
    //     this.showEventPopup = popupState ? popupState === 'true' : false;
    //   }, 3000);
    // }
  }

  acceptEventOrNotInterest() {
    if (this.isBrowser) {
      localStorage.setItem('showEventPopup', 'true');
      this.showEventPopup = localStorage.getItem('showEventPopup');
    }
  }

  closePopup() {
    if (this.isBrowser) {
      localStorage.setItem('showEventPopup', 'false');
      this.showEventPopup = localStorage.getItem('showEventPopup');
    }
  }

  // ngOnDestroy() {
  //   if (this.isBrowser) {
  //     if (this.intervalId) {
  //       clearInterval(this.intervalId);
  //     }
  //   }
  // }

  // startCountdown() {
  //   this.intervalId = setInterval(() => {
  //     // Get current time in Saudi Arabian time zone (UTC+3)
  //     const now = new Date().toLocaleString('en-US', { timeZone: 'Asia/Riyadh' });
  //     const currentTime = new Date(now).getTime(); // Convert to timestamp

  //     // Ensure the deadline is set in Saudi time or converted to match
  //     const deadlineTime = this.deadline.getTime();

  //     const distance = deadlineTime - currentTime;

  //     if (distance < 0) {
  //       clearInterval(this.intervalId);
  //       this.countdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };
  //     } else {
  //       this.countdown = {
  //         days: Math.floor(distance / (1000 * 60 * 60 * 24)),
  //         hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
  //         minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
  //         seconds: Math.floor((distance % (1000 * 60)) / 1000),
  //       };
  //     }
  //   }, 1000);
  // }


}
