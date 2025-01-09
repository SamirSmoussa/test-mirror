import { Component, Input, OnInit, ApplicationRef, ViewRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div #toast class=" fixed top-5 start-2 md:right-5 w-[95%] md:max-w-[420px] min-w-[320px]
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

  <!-- Close Button -->
  <button class="ml-4 focus:outline-none hover:scale-110 transition-all ease-in-out"
          (click)="close()">
    <i class="fa-solid fa-x text-gray-500 cursor-pointer text-[14px]"></i>
  </button>
</div>

  `,
  styles: [
    `
      .toast {
        z-index: 99999999999;
        animation: slideIn 0.5s ease, fadeOut 0.5s ease 4.5s forwards;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
      }
      .toastEn {
        z-index: 99999999999;
        animation: slideInEn 0.5s ease, fadeOutEn 0.5s ease 4.5s forwards;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
      }

      @keyframes slideIn {
        from {
          transform: translateX(150%);
        }
        to {
          transform: translateX(0);
        }
      }

      @keyframes fadeOut {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(150%);
        }
      }

      @keyframes slideInEn {
        from {
          transform: translateX(-150%);
        }
        to {
          transform: translateX(0);
        }
      }

      @keyframes fadeOutEn {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(-150%);
        }
      }
    `,
  ],
})
export class DgaToasterComponent implements OnInit {
  @Input() title: string = 'Notification';
  @Input() message: string = 'Default Message';
  @Input() type: 'success' | 'error' | 'info' | 'warning' = 'info';
  @Input() duration: number = 3000;

  @Input() viewRef!: ViewRef;
  en = $localize`:@@en:en`



  toastStyles = {
    success: { border: 'border-[#079455]', bg: 'bg-[#ECFDF3]' },
    error: { border: 'border-red-500', bg: 'bg-red-50' },
    info: { border: 'border-blue-500', bg: 'bg-blue-50' },
    warning: { border: 'border-yellow-500', bg: 'bg-yellow-50' },
  };

  icons = {
    success: `<img src="../../assets/images/toast-icon/success.svg" class="w-6 h-6 md:w-8 md:h-8">`,
    error: `<img src="../../assets/images/toast-icon/error.svg" class="w-6 h-6 md:w-8 md:h-8">`,
    info: `<img src="../../assets/images/toast-icon/info.png" class="w-6 h-6 md:w-8 md:h-8">`,
    warning: `<img src="../../assets/images/toast-icon/warning.png" class="w-6 h-6 md:w-8 md:h-8">`,
  };


  constructor(private appRef: ApplicationRef) { }

  ngOnInit() {
    console.log('this.duration', this.duration);
    setTimeout(() => this.close(), this.duration); // Auto-dismiss after 4.5 seconds
  }

  close() {
    const toastElement = document.querySelector(this.en === 'ar' ? '.toast' : '.toastEn') as HTMLElement;
    if (toastElement) {
      // Apply smooth fade-out and slide animation
      if (this.en === 'ar') {
        toastElement.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        toastElement.style.transform = 'translateX(150%)';
        toastElement.style.opacity = '0';
      }
      else {
        toastElement.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        toastElement.style.transform = 'translateX(-150%)';
        toastElement.style.opacity = '0';
      }


      // Wait for animation to complete before removing the element
      setTimeout(() => {
        this.appRef.detachView(this.viewRef);
        this.viewRef.destroy();
      }, 400); // Match the transition duration
    }
  }


}
