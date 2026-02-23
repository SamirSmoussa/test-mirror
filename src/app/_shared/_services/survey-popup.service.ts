import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  BehaviorSubject,
  combineLatest,
  fromEvent,
  timer,
} from 'rxjs';
import {
  distinctUntilChanged,
  filter,
  map,
  startWith,
  take,
  throttleTime,
} from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class SurveyPopupService {
  private shouldShowSubject = new BehaviorSubject<boolean>(false);
  shouldShow$ = this.shouldShowSubject.asObservable();

  private initialized = false;
  private completionKey = 'survey_completed';
  private lastClosedKey = 'survey_last_closed';
  private seenSessionKey = 'survey_seen_session';
  private firstVisitKey = 'survey_first_visit';
  private cooldownMs = 7 * 24 * 60 * 60 * 1000;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  init() {
    if (this.initialized) return;
    if (!isPlatformBrowser(this.platformId)) return;

    this.initialized = true;

    if (!this.isEligible()) return;

    const timer$ = timer(6000).pipe(
      map(() => true),
      startWith(false)
    );

    const scroll$ = fromEvent(window, 'scroll').pipe(
      throttleTime(200),
      map(() => this.getScrollRatio()),
      startWith(this.getScrollRatio()),
      map((ratio) => ratio >= 0.05),
      distinctUntilChanged()
    );

    combineLatest([timer$, scroll$])
      .pipe(
        map(([timeReady, scrolledEnough]) => timeReady && scrolledEnough),
        filter((ready) => ready),
        take(1)
      )
      .subscribe(() => {
        this.markSeenInSession();
        this.shouldShowSubject.next(true);
      });
  }

  markSurveyCompleted() {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem(this.completionKey, 'true');
    this.markSeenInSession();
    this.shouldShowSubject.next(false);
  }

  markSurveyClosed() {
    if (!isPlatformBrowser(this.platformId)) return;
    const now = Date.now().toString();
    localStorage.setItem(this.lastClosedKey, now);
    this.markSeenInSession();
    this.shouldShowSubject.next(false);
  }

  private isEligible(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;

    const completed = localStorage.getItem(this.completionKey) === 'true';
    if (completed) return false;

    const seenSession = sessionStorage.getItem(this.seenSessionKey) === 'true';
    if (seenSession) return false;

    const lastClosed = localStorage.getItem(this.lastClosedKey);
    if (lastClosed) {
      const last = parseInt(lastClosed, 10);
      if (!isNaN(last)) {
        const diff = Date.now() - last;
        if (diff < this.cooldownMs) return false;
      }
    }

    if (!localStorage.getItem(this.firstVisitKey)) {
      localStorage.setItem(this.firstVisitKey, new Date().toISOString());
    }

    return true;
  }

  private getScrollRatio(): number {
    const doc = document.documentElement;
    const body = document.body;
    if (!doc || !body) return 0;

    const scrollTop =
      window.pageYOffset || doc.scrollTop || body.scrollTop || 0;
    const scrollHeight = doc.scrollHeight || body.scrollHeight || 0;
    const clientHeight = doc.clientHeight || window.innerHeight || 0;
    const maxScroll = scrollHeight - clientHeight;

    if (maxScroll <= 0) return 1;
    return scrollTop / maxScroll;
  }

  private markSeenInSession() {
    if (!isPlatformBrowser(this.platformId)) return;
    sessionStorage.setItem(this.seenSessionKey, 'true');
  }
}

