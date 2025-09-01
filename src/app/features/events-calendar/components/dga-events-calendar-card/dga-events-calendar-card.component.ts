import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { EventsCalendarService } from '../../services/events-calendar.service';
import { EventDto } from '../../model/event-calendar.model';
import { DgaToasterService } from '../../../../_shared/_dga-toaster/services/dga-toaster.service';

@Component({
  selector: 'app-dga-events-calendar-card',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaButtonComponent],
  templateUrl: './dga-events-calendar-card.component.html',
  styleUrls: ['./dga-events-calendar-card.component.scss'],
})
export class DgaEventsCalendarCardComponent {
  @Input() event?: EventDto;
  @Input() btn: boolean = true;

  en = $localize`:@@en:en`;

  defaultImg = '../../../../assets/images/events-calendar/default-img.png';

  constructor(private eventsService: EventsCalendarService) {}

  statusLabel(s: string): string {
    const map: Record<string, { en: string; ar: string }> = {
      upcoming: { en: 'Upcoming', ar: 'قادم' },
      ongoing: { en: 'Ongoing', ar: 'جاري' },
      finished: { en: 'Finished', ar: 'منتهي' },
    };
    const t = map[s] || { en: s, ar: s };
    return this.en === 'ar' ? t.ar : t.en;
  }

  toGoogleCalendarUrl(ev: any): string {
    return this.eventsService.toGoogleCalendarUrl(ev);
  }

  // استخدمها إن رغبت بإتاحة تحميل ICS من الكارت
  downloadIcs(ev: any) {
    this.eventsService.downloadIcs(ev);
  }

  getImageUrl(event: EventDto): string {
    return this.eventsService.getImageUrl(event);
  }

  onImageError(event: any) {
    return this.eventsService.onImageError(event);
  }

  mapStatus(status: number | null | undefined): string {
    if (status == null) return this.en === 'ar' ? 'غير معروف' : 'Unknown';

    const statusMap: Record<number, { ar: string; en: string }> = {
      0: { en: 'Not Live', ar: 'غير مباشر' },
      1: { en: 'Upcoming', ar: 'قادم' },
      2: { en: 'Ongoing', ar: 'جاري' },
      3: { en: 'Completed', ar: 'منتهي' },
    };

    const i18n = statusMap[status] || { en: 'Unknown', ar: 'غير معروف' };
    return this.en === 'ar' ? i18n.ar : i18n.en;
  }
}
