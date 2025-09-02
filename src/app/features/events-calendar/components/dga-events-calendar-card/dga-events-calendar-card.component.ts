import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  Input,
  PLATFORM_ID,
  ViewChild,
  ChangeDetectionStrategy,
  signal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { EventsCalendarService } from '../../services/events-calendar.service';
import { EventDto } from '../../model/event-calendar.model';

@Component({
  selector: 'app-dga-events-calendar-card',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaButtonComponent],
  templateUrl: './dga-events-calendar-card.component.html',
  styleUrls: ['./dga-events-calendar-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DgaEventsCalendarCardComponent {
  @Input() event?: EventDto;
  @Input() btn: boolean = true;

  en = $localize`:@@en:en`;

  defaultImg = '../../../../assets/images/events-calendar/default-img.png';

  constructor(
    private eventsService: EventsCalendarService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  /** ترميز حالة بالنص (لو احتجتها كسلاسل نصية) */
  statusLabel(s: string): string {
    const map: Record<string, { en: string; ar: string }> = {
      upcoming: { en: 'Upcoming', ar: 'قادم' },
      ongoing: { en: 'Ongoing', ar: 'جاري' },
      finished: { en: 'Finished', ar: 'منتهي' }, // احتياطي لو مصدر الداتا يرجّع 'finished'
      completed: { en: 'Completed', ar: 'منتهي' },
    };
    const t = map[s] || { en: s, ar: s };
    return this.en === 'ar' ? t.ar : t.en;
  }

  /** إنشاء رابط Google Calendar بأمان */
  toGoogleCalendarUrl(ev?: EventDto): string {
    if (!ev) return '#';
    return this.eventsService.toGoogleCalendarUrl(ev);
  }

  /** تنزيل ملف ICS (Outlook/Apple/…)، آمن لو الحدث undefined */
  downloadIcs(ev?: EventDto): void {
    if (!ev) return;
    this.eventsService.downloadIcs(ev);
  }

  /** صورة الحدث مع fallback افتراضي */
  getImageUrl(ev?: EventDto): string {
    if (!ev) return this.defaultImg;
    return this.eventsService.getImageUrl(ev) || this.defaultImg;
  }

  /** عند فشل تحميل الصورة */
  onImageError(e: Event): void {
    this.eventsService.onImageError(e);
  }

  /** خريطة حالة رقمية إلى نص مُترجم */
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

  /** ===== منيو التصدير ===== */
  menuOpen = signal(false);

  @ViewChild('menuRoot') menuRoot?: ElementRef<HTMLElement>;

  toggleMenu(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(ev: Event): void {
    if (!this.isBrowser) return;
    if (
      this.menuOpen() &&
      this.menuRoot &&
      !this.menuRoot.nativeElement.contains(ev.target as Node)
    ) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEsc(): void {
    this.closeMenu();
  }
}
