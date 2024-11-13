import {
  Component,
  OnInit,
  ViewChildren,
  QueryList,
  ElementRef,
  EventEmitter,
  Output,
  Input,
  Inject,
  PLATFORM_ID,
  OnDestroy,
  AfterViewInit,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { interval, Subscription, takeWhile } from 'rxjs';
import { environment } from '../../../../../src/environments/environment';

@Component({
  selector: 'app-otp',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="py-9 px-3 mx-auto space-y-4 max-w-md">
      <hr class="border-gray-200" />

      <p class="text-gray-700 font-medium mb-4">
        {{
          en == 'en' ? 'Enter the OTP sent to ' : 'أدخل رمز التحقق المرسل إلى '
        }}
        <span dir="ltr" style="display: inline-block; unicode-bidi: isolate;">{{
          maskedPhoneNumber
        }}</span>
      </p>

      <div class="flex justify-center mb-6 space-x-2" dir="ltr">
        <input
          *ngFor="let _ of [1, 2, 3, 4, 5, 6]; let i = index"
          type="text"
          maxlength="1"
          class="w-12 h-12 text-center text-xl border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          [(ngModel)]="otpDigits[i]"
          (input)="onOtpChange(i)"
          (keydown)="onKeyDown($event, i)"
          (keyup.enter)="onEnterPress()"
          (paste)="onPaste($event)"
          #otpInput
        />
      </div>

      <div *ngIf="errorMessage" class="text-red-500 text-center">
        {{ errorMessage }}
      </div>

      <div class="flex justify-between mt-6 gap-4">
        <button
          (click)="submit()"
          [disabled]="!isOtpComplete()"
          class="flex-grow px-6 py-2 btn btn-primary"
          [ngClass]="{ 'opacity-50 cursor-not-allowed': !isOtpComplete() }"
        >
          {{ en == 'en' ? 'Verify OTP' : 'تحقق من الرمز' }}
        </button>
        <button
          (click)="resendOtp()"
          [disabled]="remainingSeconds > 0"
          class="px-6 py-2 text-gray-700 bg-gray-100 font-medium rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50 transition-all duration-200"
          [ngClass]="{ 'opacity-50 cursor-not-allowed': remainingSeconds > 0 }"
        >
          {{
            remainingSeconds > 0
              ? en == 'en'
                ? 'Resend in ' + remainingSeconds + 's'
                : 'إعادة الإرسال خلال ' + remainingSeconds + ' ثانية'
              : en == 'en'
              ? 'Resend OTP'
              : 'إعادة إرسال الرمز'
          }}
        </button>
      </div>
    </div>
  `,
})
export class OTPComponent implements OnInit, OnDestroy, AfterViewInit {
  en = $localize`:@@en:en`;
  private apiUrl = environment.apiUrl;

  @Input() phoneNumber: string = '';
  maskedPhoneNumber: string = '';

  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;

  onVerificationComplete: () => void = () => {};
  onVerificationFailed: (error: string) => void = () => {};

  otpDigits: string[] = new Array(6).fill('');
  errorMessage: string = '';
  resendCooldown: number = 0;
  remainingSeconds: number = 0;

  private timerSubscription?: Subscription;

  isbrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isbrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (this.isbrowser) {
      this.maskPhoneNumber();
      this.requestOtp();
    }
  }

  maskPhoneNumber() {
    if (this.phoneNumber.startsWith('0')) {
      // Remove the leading 0 and add the country code
      this.phoneNumber = '966' + this.phoneNumber.slice(1);
    }

    // Always show the first 3 digits (country code) and last 4 digits
    const visiblePrefix = 3;
    const visibleSuffix = 4;
    const maskLength = this.phoneNumber.length - visiblePrefix - visibleSuffix;

    const maskedPart = '*'.repeat(maskLength);
    this.maskedPhoneNumber =
      '+' +
      this.phoneNumber.slice(0, visiblePrefix) +
      maskedPart +
      this.phoneNumber.slice(-visibleSuffix);
  }

  ngOnDestroy() {
    this.stopTimer();
  }

  ngAfterViewInit() {
    this.focusFirstInput();
  }

  focusFirstInput() {
    setTimeout(() => {
      if (this.otpInputs && this.otpInputs.first) {
        this.otpInputs.first.nativeElement.focus();
      }
    });
  }
  requestOtp() {
    this.http
      .post<any>(
        `${this.apiUrl}/api/otp/getOTPForAllowAnonymousGuests?phoneNumber=` +
          this.phoneNumber,
        {}
      )
      .subscribe(
        (response) => {
          console.log('OTP sent successfully', response);
          this.startTimer(response.remainingSeconds);
          this.focusFirstInput(); // Focus after successful OTP request
        },
        (error) => {
          console.error('Error sending OTP', error);
          if (error.status === 400 && error.error.detail) {
            this.errorMessage = error.error.detail;
            const match = error.error.detail.match(/(\d+) seconds/);
            if (match) {
              this.startTimer(parseInt(match[1], 10));
            }
          } else {
            this.errorMessage =
              this.en == 'en'
                ? 'Failed to send OTP. Please try again.'
                : 'فشل في إرسال رمز التحقق. يرجى المحاولة مرة أخرى.';
          }
        }
      );
  }

  startTimer(seconds: number) {
    this.stopTimer();
    this.remainingSeconds = seconds;
    this.timerSubscription = interval(1000)
      .pipe(takeWhile(() => this.remainingSeconds > 0))
      .subscribe(() => {
        this.remainingSeconds--;
        if (this.remainingSeconds === 0) {
          this.stopTimer();
        }
      });
  }

  stopTimer() {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  resendOtp() {
    if (this.resendCooldown === 0) {
      this.errorMessage = '';
      this.requestOtp();
    }
  }

  submit() {
    const otp = this.otpDigits.join('');
    console.log('Submitting OTP:', otp);
    // Implement your OTP verification logic here
    // For example:
    this.verifyOtp(otp);
  }

  verifyOtp(otp: string) {
    this.errorMessage = '';

    const formData = new FormData();
    formData.append('phoneNumber', this.phoneNumber);
    formData.append('code', otp);

    this.http
      .post(`${this.apiUrl}/api/OTP/Verify`, formData, {
        observe: 'response',
      })
      .subscribe(
        (response) => {
          if (response.status === 200) {
            console.log(
              this.en == 'en'
                ? 'OTP verified successfully'
                : 'تم التحقق من رمز التحقق بنجاح'
            );
            this.onVerificationComplete();
          } else {
            this.handleVerificationError(
              this.en == 'en'
                ? 'Unexpected response from server'
                : 'استجابة غير متوقعة من الخادم'
            );
          }
        },
        (error) => {
          if (error.status === 400) {
            this.handleVerificationError(
              this.en == 'en' ? 'Invalid OTP' : 'رمز التحقق غير صالح'
            );
          } else {
            this.handleVerificationError(
              this.en == 'en'
                ? 'An error occurred during verification'
                : 'حدث خطأ أثناء التحقق'
            );
          }
        }
      );
  }

  private handleVerificationError(message: string) {
    console.error('OTP verification failed', message);
    this.errorMessage = message;
    this.onVerificationFailed(this.errorMessage);
  }

  startResendCooldown() {
    this.resendCooldown = 30;
    const interval = setInterval(() => {
      this.resendCooldown--;
      if (this.resendCooldown === 0) {
        clearInterval(interval);
      }
    }, 1000);
  }

  onOtpChange(index: number) {
    if (this.otpDigits[index].length === 1 && index < 5) {
      const inputs = this.otpInputs.toArray();
      if (inputs[index + 1]) {
        inputs[index + 1].nativeElement.focus();
      }
    }
  }

  onKeyDown(event: KeyboardEvent, index: number) {
    if (
      event.key === 'Backspace' &&
      index > 0 &&
      this.otpDigits[index] === ''
    ) {
      const inputs = this.otpInputs.toArray();
      if (inputs[index - 1]) {
        inputs[index - 1].nativeElement.focus();
      }
    }
  }

  onEnterPress() {
    if (this.isOtpComplete()) {
      this.submit();
    }
  }

  onPaste(event: ClipboardEvent) {
    event.preventDefault();
    const pastedInput: string =
      event.clipboardData?.getData('text/plain').trim() ?? '';
    const pastedDigits = pastedInput.slice(0, 6).split('');

    this.otpDigits = [
      ...pastedDigits,
      ...new Array(6 - pastedDigits.length).fill(''),
    ];

    const inputs = this.otpInputs.toArray();
    inputs[Math.min(pastedDigits.length, 5)].nativeElement.focus();
  }

  isOtpComplete(): boolean {
    return this.otpDigits.every((digit) => digit !== '');
  }
}
