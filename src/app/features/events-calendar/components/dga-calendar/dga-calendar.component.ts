import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostListener,
  Inject,
  Input,
  Output,
  PLATFORM_ID,
  computed,
  signal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { EventDto } from '../../model/event-calendar.model';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { EventsCalendarService } from '../../services/events-calendar.service';

/** نموذج الخلايا */
type DayCell = { date: Date; inMonth: boolean };
type Span = {
  event: EventDto;
  eventLiveStatus: number;
  colStart: number;
  colSpan: number;
  lane: number;
  y: number;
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

  /* ===== Sizing ===== */
  private readonly DAY_HEADER_H = 28;
  dayHeaderH = this.DAY_HEADER_H;
  private readonly BAR_H = 64;
  private readonly BAR_GAP = 4;
  private readonly BAR_TOP_PAD = 4;
  private readonly BAR_BOTTOM_PAD = 8;
  private readonly PILL_H = 26;
  private readonly PILL_GAP = 4;
  private readonly PILL_TOP_PAD = 2;
  private readonly PILL_BOTTOM_PAD = 4;
  private readonly BASE_DAY_H = 180;

  /* ===== Year sizing ===== */
  private readonly YEAR_COLS = 4;
  private readonly YEAR_BASE_H = 84;
  private readonly YEAR_PER_ITEM = 28;
  private readonly YEAR_INSET = 16;

  /* ===== Env / SSR ===== */
  private readonly isBrowser: boolean;
  constructor(
    private eventService: EventsCalendarService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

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
  monthLabelSig = computed(() =>
    this.lang === 'ar'
      ? this.monthNames.ar[this.month()]
      : this.monthNames.en[this.month()]
  );
  get yearVal() {
    return this.year();
  }
  get monthLabel() {
    return this.monthLabelSig();
  }

  dayChipLabel = (d: Date) => {
    const m = d.getMonth(),
      dd = d.getDate().toString().padStart(2, '0');
    return this.lang === 'ar'
      ? `${this.monthNames.ar[m]} ${dd}`
      : `${this.monthNames.en[m]} ${dd}`;
  };

  /* ===== Helpers ===== */
  private endOf(e: EventDto) {
    return new Date(e.endDate ?? e.startDate);
  }
  sameDay(a: Date, b: Date) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }
  private isSingleDay(e: EventDto) {
    const s = new Date(e.startDate),
      en = this.endOf(e);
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

  /* ===== Month view grid ===== */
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

  pillsIndexSig = computed(() => {
    const map = new Map<string, EventDto[]>();
    for (const e of this.monthEventsSig()) {
      const s = new Date(e.startDate);
      if (!this.isSingleDay(e)) continue;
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
    const sorted = [...this.monthEventsSig()].sort((a, b) => {
      const as = +new Date(a.startDate),
        bs = +new Date(b.startDate);
      if (as !== bs) return as - bs;
      const ae = +new Date(a.endDate ?? a.startDate),
        be = +new Date(b.endDate ?? b.startDate);
      return ae - be;
    });
    for (const ev of sorted) {
      const s = new Date(ev.startDate),
        en = new Date(ev.endDate ?? ev.startDate);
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
        const colSpan = Math.max(1, endCol - startCol + 1);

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
  monthCountsSig = computed(() =>
    this.monthsArr.map(
      (m) =>
        this._events().filter((e) => this.inMonth(e, m, this.year())).length
    )
  );
  monthCardHeightsSig = computed(() =>
    this.monthCountsSig().map(
      (c) => this.YEAR_BASE_H + c * this.YEAR_PER_ITEM + this.YEAR_INSET
    )
  );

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
    this.month.set(m);
    this.eventService.viewMode.set('month');
  }

  /* ===== Tooltip state ===== */
  private _tt = signal<{
    visible: boolean;
    x: number;
    y: number;
    side: 'top' | 'bottom';
    event: EventDto | null;
  }>({
    visible: false,
    x: 0,
    y: 0,
    side: 'top',
    event: null,
  });
  tt = () => this._tt();

  private clampTooltip(x: number, y: number) {
    const vw = this.isBrowser ? window.innerWidth : 1200;
    const vh = this.isBrowser ? window.innerHeight : 800;
    const w = 340,
      h = 160,
      pad = 12;

    let nx = Math.min(Math.max(x, pad + w / 2), vw - pad - w / 2);
    let ny = y;

    const side: 'top' | 'bottom' = y >= h + 30 ? 'top' : 'bottom';
    ny =
      side === 'bottom' ? Math.min(y + h + 30, vh - pad) : Math.max(y, pad + h);

    return { x: nx, y: ny, side };
  }

  onBarEnter(ev: MouseEvent, e: EventDto) {
    if (!this.isBrowser) return;
    const { x, y, side } = this.clampTooltip(ev.clientX, ev.clientY - 12);
    this._tt.set({ visible: true, x, y, side, event: e });
  }
  onBarMove(ev: MouseEvent) {
    if (!this._tt().visible || !this.isBrowser) return;
    const { x, y, side } = this.clampTooltip(ev.clientX, ev.clientY - 12);
    this._tt.set({ ...this._tt(), x, y, side });
  }
  onBarLeave() {
    this.clearLongPress();
    this._tt.set({ visible: false, x: 0, y: 0, side: 'top', event: null });
  }

  /* ===== Click wrapper (لمنع click بعد Long-press) ===== */
  private suppressNextClick = false;
  onBarClick(ev: MouseEvent, e: EventDto) {
    if (this.suppressNextClick) {
      ev.preventDefault();
      ev.stopPropagation();
      this.suppressNextClick = false; // استهلكنا المنع
      return;
    }
    // Tap عادي → نفّذ حدث الفعالية
    this.onEventClick(e);
  }

  /* ===== Touch: Tap vs Long-press ===== */
  private longPressTimer?: any;
  private longPressActive = false;
  private touchStartX = 0;
  private touchStartY = 0;
  private readonly LP_THRESHOLD = 400; // ms
  private readonly MOVE_TOLERANCE = 12; // px
  private mobileHideTimer?: any;

  onBarTouchStart(ev: TouchEvent, e: EventDto) {
    if (!this.isBrowser) return;
    if (ev.touches.length > 1) return; // تجاهل اللمس المتعدد
    const t = ev.touches[0];
    this.touchStartX = t.clientX;
    this.touchStartY = t.clientY;
    this.longPressActive = false;
    this.clearLongPress();

    // نبدأ مؤقّت الضغط المطوّل (لا نمنع click هنا)
    this.longPressTimer = setTimeout(() => {
      // Long-press تحقق → افتح التولتيب وامنع click القادم
      const { x, y, side } = this.clampTooltip(t.clientX, t.clientY);
      this._tt.set({ visible: true, x, y, side, event: e });
      this.longPressActive = true;
      this.suppressNextClick = true;

      // إغلاق تلقائي بعد 3 ثوانٍ (اختياري)
      if (this.mobileHideTimer) clearTimeout(this.mobileHideTimer);
      this.mobileHideTimer = setTimeout(() => {
        if (this._tt().event?.id === e.id) this.onBarLeave();
      }, 3000);
    }, this.LP_THRESHOLD);
  }

  onBarTouchMove(ev: TouchEvent) {
    if (!this.isBrowser) return;
    const t = ev.touches?.[0];
    if (!t) return;
    const dx = Math.abs(t.clientX - this.touchStartX);
    const dy = Math.abs(t.clientY - this.touchStartY);

    // تحريك يتجاوز العتبة → ألغِ long-press (نسمح بالتمرير الطبيعي)
    if (dx > this.MOVE_TOLERANCE || dy > this.MOVE_TOLERANCE) {
      this.clearLongPress();
    }

    // لو كان التولتيب مفتوح نتيجة Long-press، حدّث موضعه أثناء التحريك الخفيف
    if (this.longPressActive) {
      const { x, y, side } = this.clampTooltip(t.clientX, t.clientY);
      this._tt.set({ ...this._tt(), x, y, side });
    }
  }

  onBarTouchEnd(ev: TouchEvent) {
    if (!this.isBrowser) return;

    // إن كان Long-press نشِطًا، امنع “click” الشبح وابقِ التولتيب
    if (this.longPressActive) {
      ev.preventDefault();
      ev.stopPropagation();
    }

    this.clearLongPress();
    // إن لم يكن Long-press، سيولد المتصفح click طبيعي ⇒ onBarClick سيستدعى ⇒ onEventClick يعمل
  }

  private clearLongPress() {
    if (this.longPressTimer) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = undefined;
    }
  }

  /** ترجمة حالة البث */
  statusLabel(code: number) {
    const map = {
      0: { ar: 'غير مباشر', en: 'Not Live' },
      1: { ar: 'قادم', en: 'Upcoming' },
      2: { ar: 'جاري', en: 'Ongoing' },
      3: { ar: 'منتهي', en: 'Completed' },
    } as const;
    const item = (map as any)[code] ?? map[0];
    return this.lang === 'ar' ? item.ar : item.en;
  }

  /** تقصير آمن للوصف */
  truncatePlain(value: any, limit = 100, ellipsis = '.....'): string {
    if (value == null) return '';
    const text = value
      .toString()
      .replace(/<[^>]*>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (text.length <= limit) return text;
    let clipped = text.slice(0, limit);
    const lastSpace = clipped.lastIndexOf(' ');
    if (lastSpace > Math.floor(limit * 0.6))
      clipped = clipped.slice(0, lastSpace);
    clipped = clipped.replace(/[.,;:!?\u061F]+$/u, '');
    return clipped + ellipsis;
  }

  /* ===== Global closers ===== */
  @HostListener('document:touchstart', ['$event'])
  onDocTouchStart(ev: TouchEvent) {
    if (!this._tt().visible) return;
    const target = ev.target as HTMLElement;
    const isTooltip = !!target.closest('.dga-tt-card');
    const isBar = !!target.closest('.y-bar, .bar');
    if (!isTooltip && !isBar) this.onBarLeave();
  }
  @HostListener('document:click', ['$event'])
  onDocClick(ev: MouseEvent) {
    if (!this._tt().visible) return;
    const target = ev.target as HTMLElement;
    const isTooltip = !!target.closest('.dga-tt-card');
    const isBar = !!target.closest('.y-bar, .bar');
    if (!isTooltip && !isBar) this.onBarLeave();
  }
  @HostListener('window:scroll') onScrollClose() {
    if (this._tt().visible) this.onBarLeave();
  }
  @HostListener('window:resize') onResizeClose() {
    if (this._tt().visible) this.onBarLeave();
  }
}
