import {
  Component,
  PLATFORM_ID,
  ViewChildren,
  ElementRef,
  QueryList,
  AfterViewInit,
  model,
  Inject,
  inject,
} from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  ValidatorFn,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterOutlet, RouterModule, Router, ActivatedRoute } from '@angular/router';
import { AuthCardComponent } from '../../_shared/auth-components/auth-card/auth-card.component';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { TextInputModernComponent } from '../../_shared/_forms/text-input-modern/text-input-modern.component';
import { TextInputComponent } from '../../_shared/_forms/text-input/text-input.component';
import { AccountService } from '../../_shared/_services/account.service';
import { Subscription, delay, interval, map, take } from 'rxjs';
import { ReCaptchaV3Service } from 'ng-recaptcha-2';
import { ReCaptchaService } from '../../_shared/_services/recaptcha.service';
import { BusyService } from '../../_shared/_services/busy.service';
import { convertToEnglishNumbers } from '../../_shared/_helpers/number-utils';
import {
  numericOnly,
  startsWith05,
} from '../../_shared/_forms/custom-validation/phoneNumberValidator';
import { isDevMode } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterModule,
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
    AuthCardComponent,
    TextInputComponent,
    TextInputModernComponent,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements AfterViewInit {
  en = $localize`:@@en:en`;

  validationErrors: string[] | undefined;
  loginForm: FormGroup = new FormGroup({});
  otpForm: FormGroup = new FormGroup({});
  step = 1;
  timerValue: string = '';
  timerSubscription: Subscription | null = null;
  isResendActive = false;
  remainingSeconds: number = 0;

  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;

  // model: any = {
  //   username: 'watercompany',
  //   password: 'Pa$$w0rd'
  // };

  constructor(
    public accountService: AccountService,
    public recaptchaService: ReCaptchaService,
    private toaster: ToastrService,
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private recaptchaV3Service: ReCaptchaV3Service,
    @Inject(PLATFORM_ID) private platformId: Object,
    private meta: Meta,
    private titleService: Title,
    private route: ActivatedRoute
  ) {}
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';

  ngOnInit() {
    if (this.isBrowser) {
      this.accountService.logout();
    }
    this.initializeLoginForm();
    this.initializeOtpForm();
    this.initializeremainingSeconds();
    this.setupSeoMetaTags();
  }

  private setupSeoMetaTags() {
    const title =
      this.en === 'en' ? 'Login - Saudi Water Authority' : 'تسجيل الدخول - الهيئة السعودية للمياه';

    const description =
      this.en === 'en'
        ? 'Log in to your Saudi Water Authority account to access our services and manage your water-related needs.'
        : 'قم بتسجيل الدخول إلى حسابك في الهيئة السعودية للمياه للوصول إلى خدماتنا وإدارة احتياجاتك المتعلقة بالمياه.';

    const keywords =
      this.en === 'en'
        ? 'login, account access, Saudi Water Authority, water services, user portal'
        : 'تسجيل الدخول، الوصول للحساب، الهيئة السعودية للمياه، خدمات المياه، بوابة المستخدم';

    this.titleService.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'keywords', content: keywords });

    // Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: this.router.url });
    this.meta.updateTag({ property: 'og:locale', content: this.en === 'en' ? 'en_US' : 'ar_SA' });
    this.meta.updateTag({
      property: 'og:locale:alternate',
      content: this.en === 'en' ? 'ar_SA' : 'en_US',
    });

    // Twitter Card tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    // Additional language-specific meta tag
    this.meta.updateTag({ httpEquiv: 'content-language', content: this.en === 'en' ? 'en' : 'ar' });
  }

  ngAfterViewInit() {
    if (this.step === 2) {
      this.focusOtpInput();
    }
  }
  // ٠٥٩٥٣٩٩٣٩٣
  initializeLoginForm() {
    this.loginForm = this.fb.group({
      phoneNumber: [
        isDevMode() ? '0566290842' : '', // 0566290842 admin // 0595399393 company
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          startsWith05(),
          numericOnly(),
        ],
      ],
      password: [
        isDevMode() ? 'Pa$$w0rd' : '',
        [Validators.required, Validators.minLength(4), Validators.maxLength(16)],
      ],
      recaptchaToken: [''],
      // remember: [false],
    });
  }

  initializeOtpForm() {
    this.otpForm = this.fb.group({
      otp: this.fb.array(new Array(6).fill('').map(() => this.fb.control('', Validators.required))),
    });
  }

  initializeremainingSeconds() {
    if (isPlatformBrowser(this.platformId)) {
      const storedRemainingSeconds = localStorage.getItem('remainingSeconds');
      if (storedRemainingSeconds) {
        this.remainingSeconds = parseInt(storedRemainingSeconds, 10);
        if (this.remainingSeconds > 0) {
          this.startTimer(this.remainingSeconds);
        }
      }
    }
  }

  get otpControls(): FormArray {
    return this.otpForm.get('otp') as FormArray;
  }

  getOtpControls() {
    return (this.otpForm.get('otp') as FormArray).controls.map((control) => control as FormControl);
  }

  // model: any = {
  //   username: 'watercompany',
  //   password: 'Ps$$w0rd'
  // };

  startTimer(remainingSeconds: any): void {
    this.timerSubscription = interval(1000)
      .pipe(
        map((i) => remainingSeconds - 1 - i),
        take(remainingSeconds)
      )
      .subscribe({
        next: (value) => {
          const minutes = Math.floor(value / 60);
          const seconds = value % 60;
          this.timerValue = `${this.padNumber(minutes)}:${this.padNumber(seconds)}`;

          this.isResendActive = value === 0;
          this.remainingSeconds = value;
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('remainingSeconds', value.toString());
          }
        },
        complete: () => {
          console.log('Timer completed');
          this.remainingSeconds = 0;
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('remainingSeconds', this.remainingSeconds.toString());
          }
        },
      });
  }

  padNumber(num: number): string {
    return num.toString().padStart(2, '0');
  }
  busyService = inject(BusyService);

  requstOTP() {
    if (this.remainingSeconds > 0) {
      this.step = 2;
      return;
    }

    setTimeout(() => {
      this.busyService.showLoadingLogo();
    }, 0);

    this.recaptchaV3Service.execute('login').subscribe((token: any) => {
      if (token) {
        // Convert phone number to English numerals
        const englishPhoneNumber = convertToEnglishNumbers(
          this.loginForm.get('phoneNumber')!.value
        );

        // Update the form with the converted phone number
        this.loginForm.patchValue({
          phoneNumber: englishPhoneNumber,
          recaptchaToken: token,
        });

        this.accountService.getOTP(this.loginForm.value).subscribe({
          next: (response) => {
            this.step = 2;
            this.remainingSeconds = response.remainingSeconds || 60;
            this.startTimer(response.remainingSeconds);
            if (isPlatformBrowser(this.platformId)) {
              localStorage.setItem('remainingSeconds', response.remainingSeconds.toString());
            }
            setTimeout(() => this.focusOtpInput(), 0);

            if (isDevMode()) {
              this.populateOtp(response.otp);
            }
          },
          error: (error) => {
            console.error('Error getting OTP:', error);
            if (error.status === 400) {
              console.log('this.step = 2;');
              this.step = 2;
              this.initializeremainingSeconds();
            } else if (error.status === 401) {
              this.handleUnauthorizedError(error);
            } else {
              this.handleUnauthorizedError(error);
            }
          },
        });
      } else {
        setTimeout(() => {
          this.busyService.hideLoadingLogo();
        }, 0);
        console.error('Error executing reCAPTCHA');
      }
    });
  }

  // requstOTP2() {
  //   console.log('Requesting OTP');
  //   if (this.remainingSeconds > 0) {
  //     console.log('this.step = 2;');
  //     this.step = 2;
  //     return;
  //   }

  //   console.log('Calling recaptchaV3Service.execute');
  //   this.recaptchaV3Service.execute('login').subscribe({
  //     next: (token: any) => {
  //       console.log('recaptchaV3Service.execute', token);
  //       if (token) {
  //         this.verifyRecaptchaToken(token);
  //       }
  //     },
  //     error: (error: any) => {
  //       console.error('Error executing reCAPTCHA', error);
  //     },
  //   });
  // }

  // verifyRecaptchaToken(token: string) {
  //   this.recaptchaService.verifyRecaptcha(token).subscribe({
  //     next: (response: any) => {
  //       console.log('reCAPTCHA verification response:', response);
  //       if (response.message === 'reCAPTCHA verified') {
  //         this.getOTP();
  //       } else {
  //         console.error('reCAPTCHA verification failed');
  //       }
  //     },
  //     error: (error: any) => {
  //       console.error('Error verifying reCAPTCHA', error);
  //     },
  //   });
  // }

  // getOTP() {
  //   this.accountService.getOTP(this.loginForm.value).subscribe({
  //     next: (otpResponse) => {
  //       this.handleOTPSuccess(otpResponse);
  //     },
  //     error: (otpError) => {
  //       this.handleOTPError(otpError);
  //     },
  //   });
  // }

  // handleOTPSuccess(otpResponse: any) {
  //   this.step = 2;
  //   this.remainingSeconds = otpResponse.remainingSeconds || 60;
  //   this.startTimer(this.remainingSeconds);

  //   if (isPlatformBrowser(this.platformId)) {
  //     localStorage.setItem('remainingSeconds', this.remainingSeconds.toString());
  //   }

  //   setTimeout(() => this.focusOtpInput(), 0);
  // }

  // handleOTPError(otpError: any) {
  //   if (otpError.status === 400) {
  //     this.step = 2;
  //     this.initializeremainingSeconds();
  //   } else if (otpError.status === 401) {
  //     this.handleUnauthorizedError(otpError);
  //   } else {
  //     this.handleUnauthorizedError(otpError);
  //   }
  // }

  handleUnauthorizedError(error: HttpErrorResponse) {
    // Add your custom logic for handling unauthorized errors
    // console.log('Unauthorized error:', error);
    // Example: Show a custom message
    // this.toaster.error('You are not authorized. Please check your credentials.', 'Unauthorized');
    // Example: Redirect to login page
    // this.router.navigate(['/login']);
    // Example: Clear local storage
    // localStorage.clear();
    // Add any other necessary logic
  }

  focusOtpInput() {
    if (this.otpInputs && this.otpInputs.length > 0) {
      this.otpInputs.first.nativeElement.focus();
    }
  }

  onOtpInput(event: any, index: number) {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (value.length > 1) {
      this.populateOtp(value);
    } else if (value.length === 1) {
      if (index < this.otpInputs.length - 1) {
        this.otpInputs.toArray()[index + 1].nativeElement.focus();
      }
    }
  }

  onOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    if (event.key === 'Backspace' && !input.value) {
      if (index > 0) {
        this.otpInputs.toArray()[index - 1].nativeElement.focus();
      }
    }
  }

  onOtpPaste(event: ClipboardEvent) {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData('text');

    if (pastedText && pastedText.length === 6) {
      this.populateOtp(pastedText);
      event.preventDefault();
    }
  }

  private populateOtp(value: string) {
    const otpArray = value.split('');
    this.otpControls.controls.forEach((control, index) => {
      (control as FormControl).setValue(otpArray[index] || '');
    });
    if (this.otpInputs && this.otpInputs.length > 0) {
      this.otpInputs.last.nativeElement.focus();
    }
  }

  loginWithPhoneNumberAndCode() {
    const otpValue = this.otpControls.controls
      .map((control) => convertToEnglishNumbers(control.value))
      .join('');

    console.log(`OTP Value: ${otpValue}`);

    let model = {
      phoneNumber: convertToEnglishNumbers(this.loginForm.value.phoneNumber),
      code: otpValue,
    };

    this.accountService.loginWithPhoneNumberAndCode(model).subscribe({
      next: () => {
        localStorage.setItem('remainingSeconds', '0');
        this.router.navigateByUrl('/auth/account-type');
      },
      error: (error) => this.toaster.error(error.error.message),
    });
  }

  goBack() {
    this.step = 1;
  }

  // startsWith05(): ValidatorFn {
  //   return (control: AbstractControl): ValidationErrors | null => {
  //     const value = control.value;
  //     if (value) {
  //       const convertedValue = convertToEnglishNumbers(value);
  //       if (!convertedValue.startsWith('05')) {
  //         return { startsWith05: true };
  //       }
  //     }
  //     return null;
  //   };
  // }

  // numericOnly(): ValidatorFn {
  //   return (control: AbstractControl): ValidationErrors | null => {
  //     const value = control.value;
  //     if (value && !/^\d+$/.test(value)) {
  //       return { numericOnly: true };
  //     }
  //     return null;
  //   };
  // }

  // numericOnly(): ValidatorFn {
  //   return (control: AbstractControl): ValidationErrors | null => {
  //     const value = control.value;
  //     if (value) {
  //       // Regular expression to match Arabic and English numerals
  //       const numericRegex = /^[٠-٩0-9]+$/;

  //       if (!numericRegex.test(value)) {
  //         return { numericOnly: true };
  //       }
  //     }
  //     return null;
  //   };
  // }

  getLastFourDigits() {
    const phoneNumber = this.loginForm.value['phoneNumber'];
    const lastFourDigits = phoneNumber.substr(-4); // Extract last 4 digits
    return lastFourDigits;
  }

  ngOnDestroy(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }
}
