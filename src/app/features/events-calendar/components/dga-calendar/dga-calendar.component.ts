import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  computed,
  signal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { EventDto } from '../../model/event-calendar.model';

/** نموذج الحدث */

type ViewMode = 'month' | 'year';
type DayCell = { date: Date; inMonth: boolean };
type Span = {
  event: EventDto;
  status: number;
  colStart: number; // 1..7
  colSpan: number; // 1..7
  lane: number; // 0..N
  y: number; // إزاحة lane تحت منتصف الخلية (px)
};

@Component({
  selector: 'app-dga-calendar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dga-calendar.component.html',
  styleUrls: ['./dga-calendar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarViewComponent {
  /* ===== Inputs ===== */
  @Input({ required: true }) set events(v: EventDto[] | null) {
    this._events.set(v ?? []);
  }
  @Input() set language(v: 'ar' | 'en') {
    this.lang.set(v ?? 'ar');
  }
  @Input() set view(v: ViewMode) {
    if (v) this.viewMode.set(v);
  }

  /* أبعاد الشريط/الأسبوع (عرض شهري) */
  private readonly BAR_H = 28;
  private readonly BAR_GAP = 8;
  private readonly BASE_DAY_H = 88; // ارتفاع افتراضي مريح لليوم (بدون Lanes إضافية)

  /* شبكة السنوي */
  private readonly YEAR_COLS = 4;
  private readonly YEAR_BASE_H = 84;
  private readonly YEAR_PER_ITEM = 28;
  private readonly YEAR_INSET = 16;

  /* ===== Outputs ===== */
  @Output() eventClick = new EventEmitter<EventDto>();

  /* ===== State ===== */
  private _events = signal<EventDto[]>([]);
  lang = signal<'ar' | 'en'>('ar');
  private year = signal<number>(new Date().getFullYear());
  private month = signal<number>(new Date().getMonth());
  viewMode = signal<ViewMode>('month');

  /* ===== Labels ===== */
  weekDaysSig = computed(() =>
    this.lang() === 'ar'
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
    return this.lang() === 'ar' ? this.monthNames.ar[m] : this.monthNames.en[m];
  });
  get yearVal() {
    return this.year();
  }
  get monthLabel() {
    return this.monthLabelSig();
  }

  dayChipLabel = (d: Date) => {
    const m = d.getMonth(),
      dd = d.getDate().toString().padStart(2, '0');
    return this.lang() === 'ar'
      ? `${this.monthNames.ar[m]} ${dd}`
      : `${this.monthNames.en[m]} ${dd}`;
  };

  /* ===== Helpers ===== */
  private eventEnd(e: EventDto) {
    return new Date(e.endDate ?? e.startDate);
  }
  private inMonth(e: EventDto, mIdx: number, y: number) {
    const s = new Date(e.startDate),
      en = this.eventEnd(e);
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

  /* ===== Month view ===== */
  weeksSig = computed<DayCell[][]>(() => {
    const y = this.year(),
      m = this.month();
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

  monthEventsSig = computed(() => {
    const y = this.year(),
      m = this.month();
    return this._events().filter((e) => this.inMonth(e, m, y));
  });

  /** أشرطة الأسبوع Absolute ومتمركزة في منتصف خلية اليوم */
  weekSpansSig = computed<Span[][]>(() => {
    const weeks = this.weeksSig();
    const out: Span[][] = weeks.map(() => []);
    for (const ev of this.monthEventsSig()) {
      const s = new Date(ev.startDate),
        en = this.eventEnd(ev);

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
        if (en < ws || s > we) return;

        const startCol = Math.max(0, s > ws ? s.getDay() : 0);
        const endCol = Math.min(6, en < we ? en.getDay() : 6);
        const colStart = startCol + 1;
        const colSpan = endCol - startCol + 1;

        // lanes تتكدّس أسفل خط المنتصف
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

        const y = lane * (this.BAR_H + this.BAR_GAP);
        out[wi].push({
          event: ev,
          status: ev.status,
          colStart,
          colSpan,
          lane,
          y,
        });
      });
    }
    return out;
  });

  /** ارتفاع خلية اليوم لكل أسبوع = BASE + lanesExtra  */
  weekDayHeightsSig = computed(() => {
    const spansPerWeek = this.weekSpansSig();
    return spansPerWeek.map((spans) => {
      if (!spans.length) return this.BASE_DAY_H;
      const maxLane = Math.max(...spans.map((s) => s.lane)); // 0..N
      const extra = maxLane * (this.BAR_H + this.BAR_GAP); // lane 0 لا يزيد
      return this.BASE_DAY_H + extra;
    });
  });

  /* ===== Year view ===== */
  monthsArr = Array.from({ length: 12 }, (_, i) => i);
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
  });
  yearCardHeightsEqualizedSig = computed(() => {
    const h = this.monthCardHeightsSig();
    const out = [...h];
    for (let i = 0; i < 12; i += this.YEAR_COLS) {
      const rowMax = Math.max(...h.slice(i, i + this.YEAR_COLS));
      for (let j = i; j < i + this.YEAR_COLS && j < 12; j++) out[j] = rowMax;
    }
    return out;
  });
  eventsByMonthSig = (mIdx: number) =>
    computed(() =>
      this._events().filter((e) => this.inMonth(e, mIdx, this.year()))
    );

  /* ===== Actions ===== */
  setView(v: ViewMode) {
    this.viewMode.set(v);
  }
  prev() {
    this.viewMode() === 'month'
      ? this.prevMonth()
      : this.year.set(this.year() - 1);
  }
  next() {
    this.viewMode() === 'month'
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
}
