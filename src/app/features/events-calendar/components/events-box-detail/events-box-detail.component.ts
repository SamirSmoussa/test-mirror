import { Component, Input } from '@angular/core';
import { EventDto } from '../../model/event-calendar.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events-box-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events-box-detail.component.html',
  styleUrl: './events-box-detail.component.scss',
})
export class EventsBoxDetailComponent {
  @Input() eventData?: EventDto;
  language: string = $localize`:@@en:en`;

  mapStatus(status: number | null | undefined): string {
    if (status == null) return this.language === 'ar' ? 'غير معروف' : 'Unknown';

    const statusMap: Record<number, { ar: string; en: string }> = {
      0: { en: 'Not Live', ar: 'غير مباشر' },
      1: { en: 'Upcoming', ar: 'قادم' },
      2: { en: 'Ongoing', ar: 'جاري' },
      3: { en: 'Completed', ar: 'منتهي' },
    };

    const i18n = statusMap[status] || { en: 'Unknown', ar: 'غير معروف' };
    return this.language === 'ar' ? i18n.ar : i18n.en;
  }
}
