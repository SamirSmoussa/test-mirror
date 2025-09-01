import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Inject,
  Input,
  Output,
  PLATFORM_ID,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { EventDto } from '../../model/event-calendar.model';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { EventsCalendarService } from '../../services/events-calendar.service';

/** نموذج الحدث */

type DayCell = { date: Date; inMonth: boolean };
type Span = {
  event: EventDto;
  eventLiveStatus: number;
  colStart: number; // 1..7
  colSpan: number; // 1..7
  lane: number; // 0..N
  y: number; // translateY(px) داخل طبقة الأشرطة
};

@Component({
  selector: 'app-dga-calendar',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaButtonComponent],
  templateUrl: './dga-calendar.component.html',
  styleUrls: ['./dga-calendar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarViewComponent {
  /* ===== Inputs / Outputs ===== */
  @Input({ required: true }) set events(v: EventDto[] | null) {
    this._events.set(v ?? []);
  }

  @Input() set view(v: any) {
    if (v) this.eventService.viewMode.set(v);
  }
  @Output() eventClick = new EventEmitter<EventDto>();

  viewMode = this.eventService.viewMode;

  /* ===== Internal state ===== */
  private _events = signal<EventDto[]>([]);
  lang = $localize`:@@en:en`;

  private year = signal<number>(new Date().getFullYear());
  private month = signal<number>(new Date().getMonth());

  /* ===== Month sizing (متوافقة مع الشكل المطلوب) ===== */
  private readonly DAY_HEADER_H = 28; // منطقة رقم اليوم
  dayHeaderH = this.DAY_HEADER_H;

  private readonly BAR_H = 64; // ارتفاع شريط متعدد الأيام
  private readonly BAR_GAP = 4; // تباعد بين الأشرطة في نفس اليوم (px)
  private readonly BAR_TOP_PAD = 4;
  private readonly BAR_BOTTOM_PAD = 8;

  private readonly PILL_H = 26; // ارتفاع الـ pill لحدث يوم واحد
  private readonly PILL_GAP = 4; // التباعد بين الـ pills داخل اليوم
  private readonly PILL_TOP_PAD = 2;
  private readonly PILL_BOTTOM_PAD = 4;

  private readonly BASE_DAY_H = 180; // أقل ارتفاع لخلية اليوم

  /* ===== Year sizing (كما كانت) ===== */
  private readonly YEAR_COLS = 4;
  private readonly YEAR_BASE_H = 84;
  private readonly YEAR_PER_ITEM = 28;
  private readonly YEAR_INSET = 16;

  /* ===== Labels ===== */
  weekDaysSig = computed(() =>
    this.lang === 'ar'
      ? [
          'الأحد',
          'الاثنين',
          'الثلاثاء',
          'الأربعاء',
          'الخميس',
          'الجمعة',
          'السبت',
        ]
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  );

  private monthNames = {
    ar: [
      'يناير',
      'فبراير',
      'مارس',
      'أبريل',
      'مايو',
      'يونيو',
      'يوليو',
      'أغسطس',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ],
    en: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  } as const;

  monthLabelSig = computed(() => {
    const m = this.month();
    return this.lang === 'ar' ? this.monthNames.ar[m] : this.monthNames.en[m];
  });
  get yearVal() {
    return this.year();
  }
  get monthLabel() {
    return this.monthLabelSig();
  }

  constructor(
    private eventService: EventsCalendarService,
    @Inject(PLATFORM_ID) private platformId: Object // إضافة فقط
  ) {}

  dayChipLabel = (d: Date) => {
    const m = d.getMonth();
    const dd = d.getDate().toString().padStart(2, '0');
    return this.lang === 'ar'
      ? `${this.monthNames.ar[m]} ${dd}`
      : `${this.monthNames.en[m]} ${dd}`;
  };

  /* ===== Helpers ===== */
  private endOf(e: EventDto) {
    return new Date(e.endDate ?? e.startDate);
  }
  private sameDay(a: Date, b: Date) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }
  private isSingleDay(e: EventDto) {
    const s = new Date(e.startDate);
    const en = this.endOf(e);
    return this.sameDay(s, en);
  }
  private inMonth(e: EventDto, mIdx: number, y: number) {
    const s = new Date(e.startDate),
      en = this.endOf(e);
    const start = new Date(y, mIdx, 1);
    const end = new Date(y, mIdx + 1, 0, 23, 59, 59);
    return en >= start && s <= end;
  }
  isToday(d: Date) {
    const t = new Date();
    return (
      d.getFullYear() === t.getFullYear() &&
      d.getMonth() === t.getMonth() &&
      d.getDate() === t.getDate()
    );
  }
  private keyOf(d: Date) {
    return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  }

  /* ===== Month view: الشبكة 6 أسابيع ===== */
  weeksSig = computed<DayCell[][]>(() => {
    const y = this.year();
    const m = this.month();
    const first = new Date(y, m, 1);
    const firstWeekDay = first.getDay();
    const cells: DayCell[] = [];
    for (let i = 0; i < 42; i++) {
      const n = i - firstWeekDay + 1;
      const d = new Date(y, m, n);
      cells.push({ date: d, inMonth: d.getMonth() === m });
    }
    return Array.from({ length: 6 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  });

  /** جميع أحداث هذا الشهر */
  monthEventsSig = computed(() => {
    const y = this.year(),
      m = this.month();
    return this._events().filter((e) => this.inMonth(e, m, y));
  });

  /** فهرس أحداث اليوم الواحد (pill) حسب التاريخ */
  pillsIndexSig = computed(() => {
    const map = new Map<string, EventDto[]>();
    for (const e of this.monthEventsSig()) {
      const s = new Date(e.startDate);
      const en = this.endOf(e);
      if (!this.isSingleDay(e)) continue; // فقط يوم واحد
      // إذا امتدّ يوم واحد لكنه ظهر في شهر آخر، لن نكرره هنا
      if (s.getMonth() !== this.month() || s.getFullYear() !== this.year())
        continue;
      const k = this.keyOf(s);
      (map.get(k) ?? map.set(k, []).get(k)!).push(e);
    }
    return map;
  });

  pillsForDate = (d: Date) => this.pillsIndexSig().get(this.keyOf(d)) ?? [];

  weekSpansSig = computed<Span[][]>(() => {
    const weeks = this.weeksSig();
    const out: Span[][] = weeks.map(() => []);

    // ترتيب يقلل التصادمات: أبكر بداية ثم أقصر مدة
    const sorted = [...this.monthEventsSig()].sort((a, b) => {
      const as = new Date(a.startDate).getTime();
      const bs = new Date(b.startDate).getTime();
      if (as !== bs) return as - bs;
      const ae = new Date(a.endDate ?? a.startDate).getTime();
      const be = new Date(b.endDate ?? b.startDate).getTime();
      return ae - be;
    });

    for (const ev of sorted) {
      const s = new Date(ev.startDate);
      const en = new Date(ev.endDate ?? ev.startDate);

      weeks.forEach((week, wi) => {
        const ws = new Date(
          week[0].date.getFullYear(),
          week[0].date.getMonth(),
          week[0].date.getDate(),
          0,
          0,
          0
        );
        const we = new Date(
          week[6].date.getFullYear(),
          week[6].date.getMonth(),
          week[6].date.getDate(),
          23,
          59,
          59
        );
        if (en < ws || s > we) return; // لا يتقاطع مع هذا الأسبوع

        const startCol = Math.max(0, s > ws ? s.getDay() : 0);
        const endCol = Math.min(6, en < we ? en.getDay() : 6);
        const colStart = startCol + 1;
        const colSpan = Math.max(1, endCol - startCol + 1); // single-day => 1

        // احجز lane بلا تداخل أفقي
        const used: boolean[] = [];
        for (const b of out[wi]) {
          const overlap = !(
            b.colStart + b.colSpan - 1 < colStart ||
            colStart + colSpan - 1 < b.colStart
          );
          if (overlap) used[b.lane] = true;
        }
        let lane = 0;
        while (used[lane]) lane++;

        // y = موضعه الرأسي داخل طبقة الأشرطة
        const step = this.BAR_H + this.BAR_GAP;
        const y = this.BAR_TOP_PAD + lane * step;

        out[wi].push({
          event: ev,
          eventLiveStatus: ev.eventLiveStatus,
          colStart,
          colSpan,
          lane,
          y,
        });
      });
    }
    return out;
  });

  weekDayHeightsSig = computed(() => {
    const spansPerWeek = this.weekSpansSig();
    return spansPerWeek.map((spans) => {
      let barsHeight = 0;
      if (spans.length) {
        const maxLane = Math.max(...spans.map((s) => s.lane));
        barsHeight =
          this.BAR_TOP_PAD +
          (maxLane + 1) * this.BAR_H +
          maxLane * this.BAR_GAP +
          this.BAR_BOTTOM_PAD;
      }
      const needed = this.DAY_HEADER_H + barsHeight;
      return Math.max(this.BASE_DAY_H, needed);
    });
  });

  /* ===== Year view ===== */
  monthsArr = Array.from({ length: 12 }, (_, i) => i);
  eventsByMonthSig = (mIdx: number) =>
    computed(() =>
      this._events().filter((e) => this.inMonth(e, mIdx, this.year()))
    );
  monthCountsSig = computed(() => {
    const y = this.year();
    return this.monthsArr.map(
      (m) => this._events().filter((e) => this.inMonth(e, m, y)).length
    );
  });
  monthCardHeightsSig = computed(() => {
    const counts = this.monthCountsSig();
    return counts.map(
      (c) => this.YEAR_BASE_H + c * this.YEAR_PER_ITEM + this.YEAR_INSET
    );
    // سيُعادل لاحقًا في الـ CSS للشبكة
  });

  /* ===== Actions ===== */
  setView(v: any) {
    this.eventService.viewMode.set(v);
  }
  prev() {
    this.eventService.viewMode() === 'month'
      ? this.prevMonth()
      : this.year.set(this.year() - 1);
  }
  next() {
    this.eventService.viewMode() === 'month'
      ? this.nextMonth()
      : this.year.set(this.year() + 1);
  }
  prevMonth() {
    const m = this.month() - 1;
    m < 0
      ? (this.month.set(11), this.year.set(this.year() - 1))
      : this.month.set(m);
  }
  nextMonth() {
    const m = this.month() + 1;
    m > 11
      ? (this.month.set(0), this.year.set(this.year() + 1))
      : this.month.set(m);
  }
  goToday() {
    const t = new Date();
    this.year.set(t.getFullYear());
    this.month.set(t.getMonth());
  }

  onEventClick(e: EventDto) {
    this.eventClick.emit(e);
  }
  goToMonth(m: number) {
    this.month.set(m); // jump to clicked month
    this.eventService.viewMode.set('month'); // switch to month view
  }
}
