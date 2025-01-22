import { Component, Input, OnInit, ApplicationRef, ViewRef, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div #toastElement class="fixed top-5 start-2 md:right-5 w-[95%] md:max-w-[420px] min-w-[320px]
     p-5 rounded-lg border-s-[6px] shadow-xl bg-white flex gap-4 items-start"
     [ngClass]="[
       toastStyles[type].border,
       en === 'ar' ? 'toast' : 'toastEn'
     ]">

      <!-- Icon Section -->
      <div class="flex items-center justify-center">
        <div class="text-2xl w-10 h-10 p-2 rounded-full flex items-center justify-center"
             [ngClass]="toastStyles[type].bg"
             [innerHTML]="icons[type]">
        </div>
      </div>

      <!-- Text Section -->
      <div class="flex flex-col w-full">
        <strong class="text-lg text-gray-800">{{ title }}</strong>
        <p class="text-sm text-gray-600 opacity-90 mt-1 leading-relaxed">{{ message }}</p>
      </div>

      <!-- Close Button - Improved accessibility and reliability -->
      <button
        type="button"
        class="ml-1 p-2  hover:scale-105 transition duration-300 ease-in-out"
        (click)="close()"
        aria-label="Close notification">
        <i class="fa-solid fa-x text-gray-500 text-[14px]"></i>
      </button>
    </div>
  `,
  styles: [`
    .toast {
      z-index: 99999999999;
      animation: slideIn 0.5s ease;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    }
    .toastEn {
      z-index: 99999999999;
      animation: slideInEn 0.5s ease;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    }

    @keyframes slideIn {
      from { transform: translateX(150%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideInEn {
      from { transform: translateX(-150%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `],
})
export class DgaToasterComponent implements OnInit, OnDestroy {
  @Input() title: string = 'Notification';
  @Input() message: string = 'Default Message';
  @Input() type: 'success' | 'error' | 'info' | 'warning' = 'info';
  @Input() duration: number = 3000;
  @Input() viewRef!: ViewRef;
  @ViewChild('toastElement') toastElement!: ElementRef;

  en = $localize`:@@en:en`;
  private autoDismissTimeout?: any;
  private isClosing = false;

  // Your existing toastStyles object remains the same
  toastStyles = {
    success: { border: 'border-[#079455]', bg: 'bg-[#ECFDF3]' },
    error: { border: 'border-red-500', bg: 'bg-red-50' },
    info: { border: 'border-blue-500', bg: 'bg-blue-50' },
    warning: { border: 'border-yellow-500', bg: 'bg-yellow-50' },
  };

  icons = {
    success: `<img src="../../assets/images/toast-icon/success.svg" alt="Success" class="w-6 h-6 md:w-8 md:h-8">`,
    error: `<img src="../../assets/images/toast-icon/error.svg" alt="Error" class="w-6 h-6 md:w-8 md:h-8">`,
    info: `<img src="../../assets/images/toast-icon/info.svg" alt="Info" class="w-6 h-6 md:w-8 md:h-8">`,
    warning: `<img src="../../assets/images/toast-icon/warning.png" alt="Warning" class="w-6 h-6 md:w-8 md:h-8">`,
  };

  constructor(private appRef: ApplicationRef) { }

  ngOnInit() {
    // Set auto-dismiss timer if duration is positive
    if (this.duration > 0) {
      this.autoDismissTimeout = setTimeout(() => {
        if (!this.isClosing) {
          this.close();
        }
      }, this.duration);
    }
  }

  ngOnDestroy() {
    if (this.autoDismissTimeout) {
      clearTimeout(this.autoDismissTimeout);
    }
  }

  close() {
    if (this.isClosing) return;
    this.isClosing = true;

    // Clear auto-dismiss timeout if it exists
    if (this.autoDismissTimeout) {
      clearTimeout(this.autoDismissTimeout);
    }

    const element = this.toastElement?.nativeElement;
    if (!element) return;

    try {
      // Prevent any existing animations
      element.style.animation = 'none';

      // Force reflow
      void element.offsetWidth;

      // Apply exit animation
      element.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
      element.style.opacity = '0';
      element.style.transform = this.en === 'ar' ? 'translateX(150%)' : 'translateX(-150%)';

      // Cleanup after animation
      const cleanup = () => {
        try {
          this.appRef.detachView(this.viewRef);
          this.viewRef.destroy();
        } catch (error) {
          console.error('Toast cleanup error:', error);
          // Fallback destroy attempt
          this.appRef.detachView(this.viewRef);
          this.viewRef.destroy();
        }
      };

      // Listen for animation end and also set a backup timeout
      element.addEventListener('transitionend', cleanup, { once: true });
      setTimeout(cleanup, 450); // Slightly longer than animation duration for safety
    } catch (error) {
      console.error('Error in toast close:', error);
      // Fallback: force cleanup
      this.appRef.detachView(this.viewRef);
      this.viewRef.destroy();
    }
  }
}
