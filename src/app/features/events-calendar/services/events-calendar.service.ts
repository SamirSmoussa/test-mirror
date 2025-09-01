// events-calendar.service.ts
import { Injectable, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { DgaToasterService } from '../../../_shared/_dga-toaster/services/dga-toaster.service';

import {
  EventDto,
  EventsResponse,
  PaginatedEvents,
} from '../model/event-calendar.model';
export type ViewMode = 'year' | 'month';

@Injectable({ providedIn: 'root' })
export class EventsCalendarService {
  private baseUrl = environment.apiUrl;

  en = $localize`:@@en:en`;

  /** Signal holds API events directly */
  private eventsSig = signal<EventDto[]>([]);
  viewMode = signal<ViewMode>('year');

  constructor(private http: HttpClient) {}

  /** --- API calls --- */

  // Change the return type of getAllEvents to Observable<PaginatedEvents>
  getAllEvents(): Observable<EventDto> {
    const url = `${this.baseUrl}/api/event/published`;
    return this.http.get<EventDto>(url).pipe(map((res) => res));
  }

  getEventBySlug(slug: string): Observable<EventDto> {
    const url = `${this.baseUrl}/api/event/slug/${slug}`;
    return this.http.get<EventDto>(url).pipe(
      map((dto) => {
        // update or insert into signal
        const list = this.eventsSig();
        const idx = list.findIndex((e) => e.id === dto.id);
        if (idx >= 0) {
          const updated = [...list];
          updated[idx] = dto;
          this.eventsSig.set(updated);
        } else {
          this.eventsSig.set([dto, ...list]);
        }
        return dto;
      })
    );
  }

  /** --- Calendar helpers (typed to EventDto) --- */

  toGoogleCalendarUrl(ev: EventDto): string {
    const lang = this.en === 'ar' ? 'Ar' : 'En';
    const title = encodeURIComponent(
      ev[`title${lang}` as keyof EventDto] as string
    );
    const details = encodeURIComponent(
      ev[`description${lang}` as keyof EventDto] as string
    );
    const location = encodeURIComponent(
      (ev[`location${lang}` as keyof EventDto] as string) || 'no location'
    );
    const tz = 'Asia/Riyadh';

    const start = this.toFloatingDate(ev.startDate);
    const end = this.toFloatingDate(ev.endDate);

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}&ctz=${tz}`;
  }

  downloadIcs(ev: EventDto) {
    const ics = this.buildIcs(ev);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `event-${ev?.id || 'calendar'}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  private buildIcs(ev: EventDto): string {
    const lang = this.en === 'ar' ? 'Ar' : 'En';

    const title = this.escapeICS(
      ev[`title${lang}` as keyof EventDto] as string
    );
    const description = this.escapeICS(
      ev[`description${lang}` as keyof EventDto] as string
    );
    const location = this.escapeICS(
      ev[`location${lang}` as keyof EventDto] as string
    );

    const dtStartUTC = this.toICSUTC(ev.startDate);
    const dtEndUTC = this.toICSUTC(ev.endDate);

    const dtStampUTC = this.formatICSUTC(new Date());
    const uid = `ev-${
      ev?.id || Math.random().toString(36).slice(2)
    }@your-domain`;

    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//YourOrg//Events Calendar//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${dtStampUTC}`,
      `DTSTART:${dtStartUTC}`,
      `DTEND:${dtEndUTC}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
  }

  /** --- Date utils --- */

  /** YYYYMMDDTHHmmss (floating, for Google + ctz) */
  private toFloatingDate(dateISO: string): string {
    return dateISO.replace(/[-:]/g, '').slice(0, 15);
  }

  /** Convert ISO to UTC in ICS format */
  private toICSUTC(dateISO: string): string {
    const d = new Date(dateISO);
    return this.formatICSUTC(d);
  }

  private formatICSUTC(d: Date): string {
    const yyyy = d.getUTCFullYear();
    const mm = this.pad(d.getUTCMonth() + 1);
    const dd = this.pad(d.getUTCDate());
    const hh = this.pad(d.getUTCHours());
    const mi = this.pad(d.getUTCMinutes());
    const ss = this.pad(d.getUTCSeconds());
    return `${yyyy}${mm}${dd}T${hh}${mi}${ss}Z`;
  }

  private pad(n: number): string {
    return n < 10 ? `0${n}` : `${n}`;
  }

  private escapeICS(text: string | null): string {
    return (text || '')
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');
  }

  getImageUrl(event: any): string {
    // لو mainImage عبارة عن object فيه fileUrl
    if (
      event?.mainImage &&
      typeof event.mainImage === 'object' &&
      event.mainImage.fileUrl
    ) {
      return event.mainImage.fileUrl;
    }
    // لو mainImage مجرد string
    if (typeof event?.mainImage === 'string') {
      return event.mainImage;
    }
    // fallback
    return 'assets/images/events-calendar/default-img.png';
  }

  onImageError(event: Event) {
    const element = event.target as HTMLImageElement;
    element.src = 'assets/images/events-calendar/default-img.png';
  }
}
