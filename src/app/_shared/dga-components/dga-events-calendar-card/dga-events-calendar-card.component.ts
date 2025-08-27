import { Component, Input } from '@angular/core';
import { DgaButtonComponent } from '../dga-button/dga-button.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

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

  /** Google Calendar URL */
  toGoogleCalendarUrl(ev: any): string {
    const lang = this.en === 'ar' ? 'ar' : 'en';
    const title = encodeURIComponent(ev?.title?.[lang] || ev?.title?.en || '');
    const details = encodeURIComponent(
      ev?.description?.[lang] || ev?.description?.en || ''
    );
    const location = encodeURIComponent(
      ev?.address?.[lang] || ev?.address?.en || ''
    );
    const tz = 'Asia/Riyadh';

    // نبني التاريخ "فلوّتنج" بدون Z ونخلي Google يفسّره حسب ctz
    const start = this.toFloatingDate(ev.dateGregorian.startDate, ev.startTime); // YYYYMMDDTHHmmss
    const end = this.toFloatingDate(ev.dateGregorian.endDate, ev.endTime);

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}&ctz=${tz}`;
  }

  /** إنشاء وتحميل ملف ICS (Outlook/Apple/…)
   *  Outlook يدعم .ics بشكل ممتاز
   */
  downloadIcs(ev: any) {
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

  /** يبني محتوى ملف ICS */
  private buildIcs(ev: any): string {
    const lang = this.en === 'ar' ? 'ar' : 'en';

    const title = this.escapeICS(ev?.title?.[lang] || ev?.title?.en || '');
    const description = this.escapeICS(
      ev?.description?.[lang] || ev?.description?.en || ''
    );
    const location = this.escapeICS(
      ev?.address?.[lang] || ev?.address?.en || ''
    );

    // نحول أوقات الرياض (+03:00) إلى UTC بصيغة ICS
    const dtStartUTC = this.toICSUTC(ev.dateGregorian.startDate, ev.startTime);
    const dtEndUTC = this.toICSUTC(ev.dateGregorian.endDate, ev.endTime);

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

  /** YYYYMMDDTHHmmss (بدون Z) لاستخدامها مع Google + ctz */
  private toFloatingDate(dateISO: string, timeHHmm?: string): string {
    const d = (dateISO || '').replace(/-/g, '');
    const t = (timeHHmm || '00:00').replace(':', '') + '00';
    return `${d}T${t}`;
  }

  /** حوّل توقيت الرياض إلى UTC بصيغة ICS: YYYYMMDDTHHmmssZ */
  private toICSUTC(dateISO: string, timeHHmm?: string): string {
    // الرياض UTC+03:00 بدون DST
    const iso = `${dateISO}T${timeHHmm || '00:00'}:00+03:00`;
    const d = new Date(iso);
    return this.formatICSUTC(d);
  }

  /** صيغة ICS UTC */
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

  /** هروب محارف ICS الخاصة */
  private escapeICS(text: string): string {
    return (text || '')
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');
  }
}
