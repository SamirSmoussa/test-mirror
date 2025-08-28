import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { EventsCalendarService } from '../../services/events-calendar.service';

@Component({
  selector: 'app-dga-events-calendar-card',
  standalone: true,
  imports: [DgaButtonComponent, CommonModule, RouterModule],
  templateUrl: './dga-events-calendar-card.component.html',
  styleUrl: './dga-events-calendar-card.component.scss',
})
export class DgaEventsCalendarCardComponent {
  @Input() title: string = 'lorem ipsum';
  @Input() date: string = new Date().toString();
  @Input() link: string = 'www.swa.gov.sa';
  @Input() img: string = '';
  @Input() event: any;
  @Input() btn = true;

  en = $localize`:@@en:en`;

  constructor(private eventService: EventsCalendarService) {}

  /** Google Calendar URL */
  toGoogleCalendarUrl(ev: any): string {
    return this.eventService.toGoogleCalendarUrl(ev);
  }

  /** إنشاء وتحميل ملف ICS (Outlook/Apple/…) */
  downloadIcs(ev: any): void {
    this.eventService.downloadIcs(ev);
  }
}
