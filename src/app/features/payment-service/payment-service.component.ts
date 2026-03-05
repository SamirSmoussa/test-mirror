import { Component, DestroyRef, inject } from '@angular/core';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TextInputModernTempComponent } from '../../_shared/_forms/text-input-modern-temp/text-input-modern-temp.component';
import { DgaButtonComponent } from '../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';
import { environment } from '../../../environments/environment';
import { IPreviousRoutes } from '../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { HttpClient } from '@angular/common/http';
import { Pattern, PATTERN_KEYS } from '../../_shared/_helpers/pattern-validator';
import { NafathService } from '../../_shared/_services/nafath.service';
import { take } from 'rxjs';
import { interval, switchMap, Subscription } from 'rxjs';
import { OnDestroy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-payment-service',
  standalone: true,
  imports: [
    DgaPageContainerComponent,
    CommonModule,
    ReactiveFormsModule,
    TextInputModernTempComponent,
    DgaButtonComponent,
    DgaLoaderComponent,
  ],
  templateUrl: './payment-service.component.html',
})
export class PaymentServiceComponent implements OnDestroy {
  private destroyRef = inject(DestroyRef);

  // check login
  logged: boolean = false;
  nafathFlag: boolean = false;
  mainFormFlag: boolean = false;

  baseUrl = environment.apiUrl;
  showLoadingLogo = false;
  showModal = false;
  en = $localize`:@@en:en`;
  patternKeys = PATTERN_KEYS;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Payment Service',
    ar: 'خدمة الدفع الإلكتروني',
  };

  headerContent: ILocalizedItem = {
    en: 'Pay your bills online quickly and securely with the ability to download the receipt immediately.',
    ar: 'استعلام وسداد الفواتير إلكترونيًا بسرعة وأمان مع إمكانية تحميل الإيصال فورًا.',
  };

  form!: FormGroup;
  nafathForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private nafathService: NafathService,
  ) {
    this.form = this.fb.group({
      value: ['', [Validators.required,]],
      // value: ['', [Validators.required, Validators.pattern(/^\d{1,7}$/)]],
    });

    this.nafathForm = this.fb.group({
      nationalId: ['', [Validators.required, Validators.pattern(Pattern.NATIONAL_ID_START_PATTERN)]],
    });
  }

  ngOnInit() {
    this.logged = sessionStorage.getItem('logged') === 'true';
    if (this.logged) {
      this.nafathFlag = false;
      this.mainFormFlag = true;
    } else {
      this.nafathFlag = true;
      this.mainFormFlag = false;
    }
  }

  ngOnDestroy() {
    this.stopPolling();
  }

  inquiryResult: any;
  popupMessage: string = '';

  // =============== Nafath =================
  isSubmitting = false;
  startAuth() {
    if (this.isSubmitting) return;
    this.isSubmitting = true;
    const formValue = this.nafathForm.value;
    const contactNationalId = formValue.nationalId;
    this.showLoadingLogo = true;

    this.nafathService
      .startNafathAuthentication(contactNationalId)
      .pipe(take(1))
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            console.log('Nafath verification completed');
            this.showLoadingLogo = false;
            // this.onAuthenticationSuccess();
            this.nafathFlag = false;
            this.mainFormFlag = true;
            sessionStorage.setItem('logged', 'true');
            sessionStorage.setItem('nationalId', contactNationalId);
            break;
          case 'CANCELLED':
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            this.nafathService.showAuthenticationError(status);
            break;
          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            this.nafathService.showAuthenticationError(status);
            break;
          default:
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            break;
        }
      });
  }

  // ================== inquiry ================== 
  inquiry() {
    if (this.form.invalid) return;

    this.showLoadingLogo = true;
    this.checkResponseResult = false;
    this.processSuccess = false;
    this.waiting = false;

    const payload = {
      invoiceNumber: this.form.value.value,
    };

    this.http
      .post(`${this.baseUrl}/api/rajhi-payments/invoice-details`, payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: any) => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.inquiryResult = res;
        },
        error: () => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.inquiryResult = null;
          this.popupMessage =
            this.en === 'en' ? 'Something went wrong' : 'حدث خطأ غير متوقع';
        },
      });
  }

  // ================ initiatePayment ============ 
  transactionId: any;
  waiting = false;

  initiatePayment() {
    if (this.inquiryResult?.isPaid) return;
    this.showLoadingLogo = true;
    const payload = {
      invoiceNumber: this.inquiryResult.invoiceNumber,
      amount: this.inquiryResult.amount,
      nationalId: sessionStorage.getItem('nationalId'),
    };

    this.http
      .post(`${this.baseUrl}/api/rajhi-payments/initiate`, payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res: any) => {
          this.transactionId = res.transactionId;
          this.showLoadingLogo = false;
          this.waiting = true;
          if (res.redirectToGatewayUrl) {
            // window.location.href = res.redirectToGatewayUrl;
            window.open(`${this.baseUrl}${res.redirectToGatewayUrl}`, '_blank');
          }
          this.startPolling();
        },
        error: () => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.popupMessage =
            this.en === 'en' ? 'Something went wrong' : 'حدث خطأ غير متوقع';
        },
      });
  }

  // ============ check payment status ===========
  pollingSubscription: Subscription | null = null;
  private maxPollAttempts = 60;
  private pollCount = 0;

  checkResponseResult: any;
  processSuccess = false;

  private startPolling() {
    this.stopPolling();
    this.pollCount = 0;

    this.pollingSubscription = interval(5000)
      .pipe(
        switchMap(() =>
          this.http.get(
            `${this.baseUrl}/api/rajhi-payments/transactions/${this.transactionId}`
          )
        )
      )
      .subscribe({
        next: (res: any) => {
          this.pollCount++;
          this.checkResponseResult = res;

          if (res.status === 'PAID') {
            this.waiting = false;
            this.processSuccess = true;
            this.showLoadingLogo = false;
            this.showModal = true;
            this.stopPolling();
          } else if (this.pollCount >= this.maxPollAttempts) {
            this.waiting = false;
            this.showLoadingLogo = false;
            this.showModal = true;
            this.popupMessage =
              this.en === 'en'
                ? 'Payment verification timed out. Please try again.'
                : 'انتهت مهلة التحقق من الدفع. يرجى المحاولة مرة أخرى.';
            this.stopPolling();
          }
        },
        error: () => {
          this.stopPolling();
        },
      });
  }

  private stopPolling() {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
  }

  closeModal() {
    this.showModal = false;
    this.inquiryResult = null;
    this.checkResponseResult = false;
    this.processSuccess = false;
    this.popupMessage = '';
  }
}
