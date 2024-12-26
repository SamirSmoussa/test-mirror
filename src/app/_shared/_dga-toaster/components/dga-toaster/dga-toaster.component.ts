import { Component, Input, OnInit, ApplicationRef, ViewRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast w-[98%] md:max-w-[420px] md:min-w-[320px] fixed top-10 right-1 md:right-5 p-5 rounded-lg border-s-[8px] shadow-lg  bg-white flex gap-4 items-start space-x-4"
         [ngClass]="toastStyles[type].border">
      <div class="flex items-center justify-center">
        <div class="text-2xl p-2 rounded-full flex items-center justify-center" [ngClass]="toastStyles[type].bg" [innerHTML]="icons[type]"></div>
      </div>
      <div class="flex flex-col">
        <strong class="text-[16px] focus-within:">{{ title }}</strong>
        <p class="text-sm opacity-90 mt-1">{{ message }}</p>
      </div>
      <button class="ml-4 focus:outline-none" (click)="close()">
        <i class="fa-solid fa-x text-[#6B6B6B] cursor-pointer text-[12px]"></i>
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
    `,
  ],
})
export class DgaToasterComponent implements OnInit {
  @Input() title: string = 'Notification';
  @Input() message: string = 'Default Message';
  @Input() type: 'success' | 'error' | 'info' | 'warning' = 'info';
  @Input() duration: number = 3000;

  @Input() viewRef!: ViewRef;

  toastStyles = {
    success: { border: 'border-[#079455]', bg: 'bg-[#ECFDF3]' },
    error: { border: 'border-red-500', bg: 'bg-red-50' },
    info: { border: 'border-blue-500', bg: 'bg-blue-50' },
    warning: { border: 'border-yellow-500', bg: 'bg-yellow-50' },
  };

  icons = {
    success: `<img src="../../assets/images/toast-icon/success.png" class="w-4 h-4">`,
    error: `<img src="../../assets/images/toast-icon/error.png" class="w-4 h-4">`,
    info: `<img src="../../assets/images/toast-icon/info.png" class="w-4 h-4">`,
    warning: `<img src="../../assets/images/toast-icon/warning.png" class="w-4 h-4">`,
  };


  constructor(private appRef: ApplicationRef) { }

  ngOnInit() {
    console.log('this.duration', this.duration);
    setTimeout(() => this.close(), this.duration); // Auto-dismiss after 4.5 seconds
  }

  close() {
    if (this.viewRef) {
      this.appRef.detachView(this.viewRef);
    }
  }
}
