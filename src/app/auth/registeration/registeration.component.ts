import {
  Component,
  ElementRef,
  inject,
  Inject,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { RegisterComponent } from '../register/register.component';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { TextInputModernComponent } from '../../_shared/_forms/text-input-modern/text-input-modern.component';
import { AccountService } from '../../_shared/_services/account.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { interval, map, Subscription, take } from 'rxjs';
import { ReCaptchaV3Service } from 'ng-recaptcha-2';
import { BusyService } from '../../_shared/_services/busy.service';
import { convertToEnglishNumbers } from '../../_shared/_helpers/number-utils';
import {
  numericOnly,
  startsWith05,
} from '../../_shared/_forms/custom-validation/phoneNumberValidator';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-registeration',
  standalone: true,
  imports: [
    RegisterComponent,
    FormsModule,
    ReactiveFormsModule,
    TextInputModernComponent,
    RouterLink,
    CommonModule,
  ],
  templateUrl: './registeration.component.html',
  styleUrl: './registeration.component.scss',
})
export class RegisterationComponent {
  en = $localize`:@@en:en`;
  today: string = '';
  step: number = 1;
  registerMobileForm: FormGroup = new FormGroup({});
  registerEmailForm: FormGroup = new FormGroup({});
  registerMobileOtpForm: FormGroup = new FormGroup({});
  registerEmailOtpForm: FormGroup = new FormGroup({});
  submit = false;
  isPasswordVisible: boolean = false;
  isConfirmPasswordVisible: boolean = false;
  timerValue: string = '00:60';
  timerSubscription: Subscription | null = null;
  isResendActive = false;
  remainingSeconds: number = 0;
  maskedEmail: string = '';
  maskedMobileNumber: string = '';
  passwordFieldType: string = 'password';
  confirmPasswordFieldType: string = 'password';

  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChildren('emailotpInput') emailotpInputs!: QueryList<ElementRef>;

  constructor(
    private toaster: ToastrService,
    private fb: FormBuilder,
    private http: HttpClient,
    public accountService: AccountService,
    private router: Router,
    private recaptchaV3Service: ReCaptchaV3Service,
    private sweetAlertService: SweetAlertService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit() {
    this.initializeForm();
    this.initializeremainingSeconds();
    const today = new Date();
    this.today = today.toISOString().split('T')[0];
    this.setupSeoMetaTags();
  }

  private setupSeoMetaTags() {
    const title =
      this.en === 'en' ? 'Register - Saudi Water Authority' : 'التسجيل - الهيئة السعودية للمياه';

    const description =
      this.en === 'en'
        ? 'Create your Saudi Water Authority account to access our services and manage your water-related needs.'
        : 'قم بإنشاء حساب في الهيئة السعودية للمياه للوصول إلى خدماتنا وإدارة احتياجاتك المتعلقة بالمياه.';

    const keywords =
      this.en === 'en'
        ? 'register, create account, Saudi Water Authority, water services, user portal'
        : 'التسجيل، إنشاء حساب، الهيئة السعودية للمياه، خدمات المياه، بوابة المستخدم';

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

  initializeForm() {
    this.registerMobileForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      phoneNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          startsWith05(),
          numericOnly(),
        ],
      ],
      username: [
        '',
        [Validators.required, Validators.minLength(10), Validators.maxLength(10), numericOnly()],
      ],
      birthDate: ['', [Validators.required, this.dateNotInFuture()]],
      recaptchaToken: [''],
    });

    this.registerEmailForm = this.fb.group({
      email: ['', [Validators.required, this.customEmailValidator()]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(4),
          Validators.maxLength(16),
          Validators.pattern(/^(?=.*[a-z])(?=.*[\d\s!@#$%^&*(),.?]).{8,}$/),
        ],
      ],
      confirmPassword: ['', [Validators.required, this.matchValues('password')]],
    });
    this.registerMobileOtpForm = this.fb.group({
      otp: this.fb.array(new Array(6).fill('').map(() => this.fb.control('', Validators.required))),
    });
    this.registerEmailOtpForm = this.fb.group({
      otp: this.fb.array(new Array(6).fill('').map(() => this.fb.control('', Validators.required))),
    });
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

  dateNotInFuture(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value && new Date(value) > new Date()) {
        return { dateNotInFuture: true };
      }
      return null;
    };
  }

  customEmailValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (value && !emailPattern.test(value)) {
        return { emailInvalid: true };
      }
      return null;
    };
  }

  // Function to check if password has at least one lowercase letter
  hasLowercase(): boolean {
    const password = this.registerEmailForm.get('password');
    if (!password) return false;
    return /[a-z]/.test(password.value);
  }

  // Function to check if password has at least one number, symbol, or whitespace character
  hasSpecialCharacter(): boolean {
    const password = this.registerEmailForm.get('password');
    if (!password) return false;
    return /[\d\s!@#$%^&*(),.?]/.test(password.value);
  }

  async goStepsOfRegistration(steps: number) {
    const stepFieldsMap: { [key: number]: string[] } = {
      1: ['firstName', 'lastName', 'phoneNumber', 'username', 'birthDate'],
      2: ['email', 'password', 'confirmPassword'],
      3: ['otp'],
      // 4: ['otp'],
    };

    if (!this.validateStep(stepFieldsMap[this.step])) {
      return;
    }

    if (this.step === 1) {
      await this.validateUsername();
      await this.validateMobile();
    }

    if (steps === 2) {
      if (this.registerMobileForm.valid) {
        const mobileNumber = this.registerMobileForm.value['phoneNumber'];
        this.maskedMobileNumber = this.maskMobileNumber(mobileNumber);
      }
    }
    if (steps === 3) {
      if (this.registerEmailForm.value['email']) {
        const email = this.registerEmailForm.value['email'];
        this.maskedEmail = this.maskEmail(email);
      }
      if (
        this.registerEmailForm.get('password')?.value?.length < 8 ||
        !this.hasLowercase() ||
        !this.hasSpecialCharacter()
      ) {
        return;
      }
    }
    if (steps === 3) {
      this.requstOTP();
      // this.register();
    } else {
      this.step = steps;
    }
  }

  private async validateUsername(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.recaptchaV3Service.execute('validateUsername').subscribe((token: string) => {
        if (token) {
          // Convert any numbers in the username to English numerals
          const username = convertToEnglishNumbers(this.registerMobileForm.get('username')?.value);

          // Update the form with the converted username
          this.registerMobileForm.patchValue({ username: username }, { emitEvent: false });

          this.accountService.isUsernameExist(username, token).subscribe({
            next: () => resolve(),
            error: (error) => reject(error),
          });
        } else {
          reject('Captcha validation failed');
        }
      });
    });
  }

  private async validateMobile(): Promise<void> {
    return new Promise((resolve, reject) => {
      // Convert the phone number to English numerals
      const phoneNumber = convertToEnglishNumbers(
        this.registerMobileForm.get('phoneNumber')?.value
      );

      // Update the form with the converted phone number
      this.registerMobileForm.patchValue({ phoneNumber: phoneNumber }, { emitEvent: false });

      this.accountService.isMobileExist(phoneNumber).subscribe({
        next: () => resolve(),
        error: (error) => reject(error),
      });
    });
  }

  maskMobileNumber(mobileNumber: string): string {
    return '******' + mobileNumber.slice(-4);
  }

  maskEmail(email: string): string {
    const [name, domain] = email.split('@');
    const maskedName = name[0] + name[1] + '*'.repeat(name.length - 1);
    return `${maskedName}@${domain}`;
  }

  goPrevious(step: number) {
    this.step = step;
  }

  getFiled(field: any) {
    let control: any;
    if (this.step === 1) {
      return this.registerMobileForm.get(field);
    }
    if (this.step === 2) {
      return this.registerEmailForm.get(field);
    }
    if (this.step === 3) {
      return this.registerEmailOtpForm.get(field);
    }
    if (this.step === 4) {
      return this.registerMobileOtpForm.get(field);
    }
    return control;
  }

  get otpControls(): FormArray {
    return this.registerMobileOtpForm.get('otp') as FormArray;
  }

  getOtpControls() {
    return (this.registerMobileOtpForm.get('otp') as FormArray).controls.map(
      (control) => control as FormControl
    );
  }

  get emailotpControls(): FormArray {
    return this.registerEmailOtpForm.get('otp') as FormArray;
  }

  getEmailOtpControls() {
    return (this.registerEmailOtpForm.get('otp') as FormArray).controls.map(
      (control) => control as FormControl
    );
  }

  validateStep(fields: string[]): boolean {
    let valid = true;
    fields.forEach((field) => {
      const control = this.getFiled(field);
      if (control?.invalid) {
        control.markAsTouched();
        valid = false;
      }
    });
    return valid;
  }

  onSubmit() {}

  loginWithPhoneNumberAndCode() {
    const otpValue = this.otpControls.controls
      .map((control) => convertToEnglishNumbers(control.value))
      .join('');

    console.log(`OTP Value: ${otpValue}`);

    let model = {
      phoneNumber: convertToEnglishNumbers(this.registerMobileForm.value['mobileNumber']),
      code: otpValue,
    };

    this.accountService.loginWithPhoneNumberAndCode(model).subscribe({
      next: () => {
        this.router.navigateByUrl('/auth/account-type');
      },
      error: (error) => {
        // Handle error here. You might want to show an error message to the user.
        console.error('Login failed:', error);
      },
    });
  }

  matchValues(matchTo: string): ValidatorFn {
    return (control: AbstractControl) => {
      return control?.value === control?.parent?.get(matchTo)?.value ? null : { isMatching: true };
    };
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

  onEmailOtpInput(event: any, index: number) {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (value.length > 1) {
      this.emailPopulateOtp(value);
    } else if (value.length === 1) {
      if (index < this.emailotpInputs.length - 1) {
        this.emailotpInputs.toArray()[index + 1].nativeElement.focus();
      }
    }
  }

  onEmailOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    if (event.key === 'Backspace' && !input.value) {
      if (index > 0) {
        this.emailotpInputs.toArray()[index - 1].nativeElement.focus();
      }
    }
  }

  onEmailOtpPaste(event: ClipboardEvent) {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData('text');

    if (pastedText && pastedText.length === 6) {
      this.emailPopulateOtp(pastedText);
      event.preventDefault();
    }
  }

  private emailPopulateOtp(value: string) {
    const otpArray = value.split('');
    this.emailotpControls.controls.forEach((control, index) => {
      (control as FormControl).setValue(otpArray[index] || '');
    });
    if (this.emailotpInputs && this.emailotpInputs.length > 0) {
      this.emailotpInputs.last.nativeElement.focus();
    }
  }

  // This method toggles the password visibility
  showPassword(filedName: string) {
    if (filedName === 'password') {
      this.isPasswordVisible = !this.isPasswordVisible;
      this.passwordFieldType = this.isPasswordVisible ? 'text' : 'password';
    }
    if (filedName === 'confirmPassword') {
      this.isConfirmPasswordVisible = !this.isConfirmPasswordVisible;
      this.confirmPasswordFieldType = this.isConfirmPasswordVisible ? 'text' : 'password';
    }
  }

  padNumber(num: number): string {
    return num.toString().padStart(2, '0');
  }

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
            localStorage.setItem('registerremainingSeconds', value.toString());
          }
        },
        complete: () => {
          this.remainingSeconds = 0;
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('registerremainingSeconds', this.remainingSeconds.toString());
          }
        },
      });
  }

  initializeremainingSeconds() {
    if (isPlatformBrowser(this.platformId)) {
      const storedRemainingSeconds = localStorage.getItem('registerremainingSeconds');
      if (storedRemainingSeconds) {
        this.remainingSeconds = parseInt(storedRemainingSeconds, 10);
        if (this.remainingSeconds > 0) {
          this.startTimer(this.remainingSeconds);
          // this.requstOTP(3);
        }
      }
    }
  }

  register() {
    const otpValue = this.otpControls.controls
      .map((control) => convertToEnglishNumbers(control.value))
      .join('');
    console.log(`OTP Value: ${otpValue}`);

    let value = {
      username: convertToEnglishNumbers(this.registerMobileForm.value['username']),
      phoneNumber: convertToEnglishNumbers(this.registerMobileForm.value['phoneNumber']),
      firstName: this.registerMobileForm.value['firstName'],
      lastName: this.registerMobileForm.value['lastName'],
      email: this.registerEmailForm.value['email'],
      dateOfBirth: this.getDateOnly(this.registerMobileForm.get('birthDate')?.value),
      password: this.registerEmailForm.value['password'],
      code: otpValue,
    };

    this.accountService.register(value).subscribe({
      next: (res: any) => {
        // console.log('Registration successful:', res);
        this.router.navigateByUrl('/auth/account-type');

        this.sweetAlertService.success(
          this.en == 'en' ? 'Registration Successful!' : 'تم التسجيل بنجاح!',
          this.en == 'en'
            ? `Welcome, ${value.firstName}! Your account has been successfully created. You can now benefit from the Saudi Water Authority's E-Services Platform.`
            : `مرحبًا ${value.firstName}! تم إنشاء حسابك بنجاح. يمكنك الآن الاستفادة من منصة الخدمات الإلكترونية للهيئة السعودية للمياه.`,
          this.en == 'en' ? 'Continue' : 'الاستمرار'
        );
      },
      error: (error) => {},
    });
  }

  private getDateOnly(dob: string | undefined) {
    if (!dob) return;
    let theDob = new Date(dob);
    return new Date(theDob.setMinutes(theDob.getMinutes() - theDob.getTimezoneOffset()))
      .toISOString()
      .slice(0, 10);
  }
  busyService = inject(BusyService);

  requstOTP() {
    if (this.registerEmailForm.invalid) return;
    // No need to unsubscripe since the service doing http request.

    if (this.remainingSeconds > 0) {
      this.step = 3;
      return;
    }
    this.busyService.showLoadingLogo();

    this.recaptchaV3Service.execute('login').subscribe((token: any) => {
      if (token) {
        let model = {
          phoneNumber: convertToEnglishNumbers(this.registerMobileForm.value['phoneNumber']),
          recaptchaToken: token,
        };

        this.accountService.getOTPForRegistration(model).subscribe({
          next: (response) => {
            this.step = 3;
            this.remainingSeconds = response.remainingSeconds || 60;
            this.startTimer(response.remainingSeconds);
            if (isPlatformBrowser(this.platformId)) {
              localStorage.setItem(
                'registerremainingSeconds',
                response.remainingSeconds.toString()
              );
            }
            setTimeout(() => this.focusOtpInput(), 0);
            // if (steps) {
            //   this.step = steps;
            // }
            // setTimeout(() => this.focusOtpInput(), 0);
          },
          error: (error) => {
            if (error.status === 400) {
              this.step = 3;
              this.initializeremainingSeconds();
            } else if (error.status === 401) {
              this.handleUnauthorizedError(error);
            } else {
              this.handleUnauthorizedError(error);
            }
          },
        });
      } else {
        this.busyService.hideLoadingLogo();
        this.toaster.error('Captcha validation failed');
      }
    });
  }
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
  ngOnDestroy(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }
}
