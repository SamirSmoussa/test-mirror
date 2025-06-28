// core/services/navigation-loader.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class NavigationLoaderService {
  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  public isLoading$: Observable<boolean> = this.isLoadingSubject.asObservable();
  private safetyTimer: any; // مؤقت الحماية

  constructor(private router: Router) {
    this.initializeNavigationListener();
  }

  private initializeNavigationListener(): void {
    this.router.events.pipe(
      filter(event =>
        event instanceof NavigationStart ||
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      )
    ).subscribe(event => {
      if (event instanceof NavigationStart) {
        this.setLoading(true);
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        // Add a small delay to prevent flashing for very fast navigation
        setTimeout(() => {
          this.setLoading(false);
        }, 500);
      }
    });
  }

  private setLoading(loading: boolean): void {
    if (loading) {
      // عند بدء التحميل، تشغيل مؤقت الحماية
      this.startSafetyTimer();
    } else {
      // عند انتهاء التحميل، إلغاء مؤقت الحماية
      this.clearSafetyTimer();
    }

    this.isLoadingSubject.next(loading);
  }

  private startSafetyTimer(): void {
    // إلغاء المؤقت السابق إن وجد
    this.clearSafetyTimer();

    // تشغيل مؤقت جديد لمدة 8 ثوان
    this.safetyTimer = setTimeout(() => {
      console.warn('NavigationLoader: Safety timeout reached, hiding loader');
      this.isLoadingSubject.next(false);
      this.safetyTimer = null;
    }, 8000);
  }

  private clearSafetyTimer(): void {
    if (this.safetyTimer) {
      clearTimeout(this.safetyTimer);
      this.safetyTimer = null;
    }
  }

  // Public methods for manual control if needed
  public showLoader(): void {
    this.setLoading(true);
  }

  public hideLoader(): void {
    this.setLoading(false);
  }

  public get isLoading(): boolean {
    return this.isLoadingSubject.value;
  }
}