import { Injectable, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventsCalendarService {
  en = $localize`:@@en:en`;

  mockEvents = [
    {
      id: 1,
      title: {
        ar: 'مؤتمر التقنية الحديثة',
        en: 'Modern Technology Conference',
      },
      img: 'https://www.swa.gov.sa/en/assets/images/reports/sustainability-report-2024_3.webp',
      address: {
        ar: 'مركز الرياض للمؤتمرات، الرياض',
        en: 'Riyadh Convention Center, Riyadh',
      },
      eventType: {
        ar: 'مؤتمر',
        en: 'Conference',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-09-15',
        endDate: '2025-09-17',
      },
      dateHijri: {
        startDate: '1447-03-22',
        endDate: '1447-03-24',
      },
      startTime: '09:00',
      endTime: '17:00',
      organizer: {
        ar: 'وزارة الاتصالات',
        en: 'Ministry of Communications',
      },
      description: {
        ar: 'مؤتمر يركز على أحدث التقنيات والابتكارات في مجالات متعددة.',
        en: 'A conference focusing on the latest technologies and innovations across various fields.',
      },
      tags: ['AI', 'Cloud', 'IoT'],
      price: 'Free',
    },
    {
      id: 2,
      title: {
        ar: 'مهرجان الطعام العالمي',
        en: 'World Food Festival',
      },
      img: 'https://www.swa.gov.sa/en/assets/images/reports/sustainability-report-2024_3.webp',
      address: {
        ar: 'الواجهة البحرية، جدة',
        en: 'Waterfront, Jeddah',
      },
      eventType: {
        ar: 'مهرجان',
        en: 'Festival',
      },
      eventStatus: 'ongoing',
      dateGregorian: {
        startDate: '2025-08-30',
        endDate: '2025-09-05',
      },
      dateHijri: {
        startDate: '1447-02-28',
        endDate: '1447-03-05',
      },
      startTime: '16:00',
      endTime: '23:59',
      organizer: {
        ar: 'هيئة الترفيه',
        en: 'Entertainment Authority',
      },
      description: {
        ar: 'احتفال عالمي يضم مطابخ متنوعة وتجارب طعام من ثقافات مختلفة.',
        en: 'A global celebration featuring diverse cuisines and cultural food experiences.',
      },
      tags: ['Food', 'Culture', 'Family'],
      price: '50 SAR',
    },
    {
      id: 3,
      title: {
        ar: 'ورشة عمل في التصميم',
        en: 'Design Workshop',
      },
      img: 'https://www.swa.gov.sa/en/assets/images/reports/sustainability-report-2024_3.webp',
      address: {
        ar: 'جامعة الملك سعود، الرياض',
        en: 'King Saud University, Riyadh',
      },
      eventType: {
        ar: 'ورشة عمل',
        en: 'Workshop',
      },
      eventStatus: 'finished',
      dateGregorian: {
        startDate: '2025-07-10',
        endDate: '2025-07-10',
      },
      dateHijri: {
        startDate: '1446-12-14',
        endDate: '1446-12-14',
      },
      startTime: '10:00',
      endTime: '14:00',
      organizer: {
        ar: 'كلية الهندسة',
        en: 'College of Engineering',
      },
      description: {
        ar: 'ورشة عملية لتطوير مهارات التصميم باستخدام أحدث الأدوات.',
        en: 'A hands-on workshop to enhance design skills with the latest tools.',
      },
      tags: ['Design', 'Creativity', 'Students'],
      price: '100 SAR',
    },
    {
      id: 4,
      title: {
        ar: 'معرض الفن التشكيلي',
        en: 'Fine Arts Exhibition',
      },
      img: 'https://www.swa.gov.sa/en/assets/images/reports/sustainability-report-2024_3.webp',
      address: {
        ar: 'مركز الملك فهد الثقافي، الرياض',
        en: 'King Fahd Cultural Center, Riyadh',
      },
      eventType: {
        ar: 'معرض',
        en: 'Exhibition',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-10-20',
        endDate: '2025-10-25',
      },
      dateHijri: {
        startDate: '1447-04-27',
        endDate: '1447-05-02',
      },
      startTime: '10:00',
      endTime: '22:00',
      organizer: {
        ar: 'وزارة الثقافة',
        en: 'Ministry of Culture',
      },
      description: {
        ar: 'معرض يجمع أعمال فنانين محليين وعالميين في مجالات متنوعة.',
        en: 'An exhibition showcasing the works of local and international artists in various fields.',
      },
      tags: ['Art', 'Culture', 'Exhibition'],
      price: 'Free',
    },
    {
      id: 5,
      title: {
        ar: 'سباق الجري الخيري',
        en: 'Charity Run',
      },
      img: 'https://www.swa.gov.sa/en/assets/images/reports/sustainability-report-2024_3.webp',
      address: {
        ar: 'طريق الكورنيش، الخبر',
        en: 'Corniche Road, Khobar',
      },
      eventType: {
        ar: 'فعالية رياضية',
        en: 'Sports Event',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-11-05',
        endDate: '2025-11-05',
      },
      dateHijri: {
        startDate: '1447-05-13',
        endDate: '1447-05-13',
      },
      startTime: '06:00',
      endTime: '10:00',
      organizer: {
        ar: 'جمعية الرياضة للجميع',
        en: 'Sports for All Association',
      },
      description: {
        ar: 'سباق جري يهدف لجمع التبرعات لدعم الأنشطة الخيرية.',
        en: 'A running race aimed at raising funds to support charitable activities.',
      },
      tags: ['Sports', 'Charity', 'Fitness'],
      price: '50 SAR',
    },
    {
      id: 6,
      title: {
        ar: 'مؤتمر الأمن السيبراني',
        en: 'Cybersecurity Conference',
      },
      img: 'https://www.swa.gov.sa/en/assets/images/reports/sustainability-report-2024_3.webp',
      address: {
        ar: 'فندق الفيصلية، الرياض',
        en: 'Al Faisaliah Hotel, Riyadh',
      },
      eventType: {
        ar: 'مؤتمر',
        en: 'Conference',
      },
      eventStatus: 'finished',
      dateGregorian: {
        startDate: '2025-06-25',
        endDate: '2025-06-26',
      },
      dateHijri: {
        startDate: '1446-11-29',
        endDate: '1446-11-30',
      },
      startTime: '09:30',
      endTime: '16:30',
      organizer: {
        ar: 'هيئة الأمن السيبراني',
        en: 'Cybersecurity Authority',
      },
      description: {
        ar: 'لقاء يجمع خبراء الأمن السيبراني لمناقشة أحدث التهديدات والحلول.',
        en: 'A gathering of cybersecurity experts to discuss the latest threats and solutions.',
      },
      tags: ['Cybersecurity', 'IT', 'Security'],
      price: '300 SAR',
    },
    {
      id: 7,
      title: {
        ar: 'مهرجان التراث السعودي',
        en: 'Saudi Heritage Festival',
      },
      img: 'https://www.swa.gov.sa/en/assets/images/reports/sustainability-report-2024_3.webp',
      address: {
        ar: 'قرية الجنادرية، الرياض',
        en: 'Janadriyah Village, Riyadh',
      },
      eventType: {
        ar: 'مهرجان',
        en: 'Festival',
      },
      eventStatus: 'ongoing',
      dateGregorian: {
        startDate: '2025-08-20',
        endDate: '2025-09-02',
      },
      dateHijri: {
        startDate: '1447-02-18',
        endDate: '1447-03-02',
      },
      startTime: '16:00',
      endTime: '22:00',
      organizer: {
        ar: 'وزارة السياحة',
        en: 'Ministry of Tourism',
      },
      description: {
        ar: 'احتفال بالتراث السعودي الأصيل، يضم عروض فلكلورية وحرف يدوية.',
        en: 'A celebration of authentic Saudi heritage, featuring folklore shows and handicrafts.',
      },
      tags: ['Heritage', 'Culture', 'Tourism'],
      price: 'Free',
    },
    {
      id: 8,
      title: {
        ar: 'ورشة عمل في الذكاء الاصطناعي',
        en: 'AI Workshop',
      },
      img: null,
      address: {
        ar: 'مدينة الملك عبدالله للعلوم والتقنية، الرياض',
        en: 'King Abdullah City for Science and Technology, Riyadh',
      },
      eventType: {
        ar: 'ورشة عمل',
        en: 'Workshop',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-10-01',
        endDate: '2025-10-01',
      },
      dateHijri: {
        startDate: '1447-04-08',
        endDate: '1447-04-08',
      },
      startTime: '09:00',
      endTime: '13:00',
      organizer: {
        ar: 'مركز الذكاء الاصطناعي',
        en: 'AI Center',
      },
      description: {
        ar: 'ورشة عمل لتعليم أساسيات الذكاء الاصطناعي وتطبيقاته العملية.',
        en: 'A workshop to teach the fundamentals of AI and its practical applications.',
      },
      tags: ['AI', 'Technology', 'Education'],
      price: '150 SAR',
    },
    {
      id: 9,
      title: {
        ar: 'حفل موسيقي',
        en: 'Music Concert',
      },
      img: null,
      address: {
        ar: 'مسرح أبو بكر سالم، الرياض',
        en: 'Abu Bakr Salem Theatre, Riyadh',
      },
      eventType: {
        ar: 'حفل',
        en: 'Concert',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2025-12-10',
        endDate: '2025-12-10',
      },
      dateHijri: {
        startDate: '1447-06-20',
        endDate: '1447-06-20',
      },
      startTime: '20:00',
      endTime: '23:00',
      organizer: {
        ar: 'هيئة الموسيقى',
        en: 'Music Authority',
      },
      description: {
        ar: 'حفل غنائي يحييه فنانون محليون وعالميون.',
        en: 'A musical concert featuring local and international artists.',
      },
      tags: ['Music', 'Entertainment', 'Live'],
      price: '200 SAR',
    },
    {
      id: 10,
      title: {
        ar: 'مؤتمر الاقتصاد الرقمي',
        en: 'Digital Economy Conference',
      },
      img: null,
      address: {
        ar: 'مركز الرياض للمؤتمرات والمعارض',
        en: 'Riyadh International Convention & Exhibition Center',
      },
      eventType: {
        ar: 'مؤتمر',
        en: 'Conference',
      },
      eventStatus: 'upcoming',
      dateGregorian: {
        startDate: '2026-01-15',
        endDate: '2026-01-16',
      },
      dateHijri: {
        startDate: '1447-07-25',
        endDate: '1447-07-26',
      },
      startTime: '09:00',
      endTime: '18:00',
      organizer: {
        ar: 'وزارة الاقتصاد والتخطيط',
        en: 'Ministry of Economy and Planning',
      },
      description: {
        ar: 'يجمع المؤتمر قادة الأعمال لمناقشة مستقبل الاقتصاد الرقمي في المنطقة.',
        en: 'The conference brings together business leaders to discuss the future of the digital economy in the region.',
      },
      tags: ['Economy', 'Digital', 'Business'],
      price: '500 SAR',
    },
  ];

  events = signal<any>(this.mockEvents);

  allEvents$ = toObservable(this.events);

  constructor() {}

  getAllEvents() {
    return this.allEvents$;
  }

  getEventById(id: string): Observable<any> {
    return this.allEvents$.pipe(
      map((events) => events.find((event: any) => event.id === Number(id)))
    );
  }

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
