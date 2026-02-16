import { Component } from '@angular/core';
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
export class PaymentServiceComponent {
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

  inquiryResult: any;
  paied: boolean = false;

  popupMessage: string = '';

  success: boolean = false;


  isSubmitting = false;
  startAuth() {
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

    // this.showLoadingLogo = true;
    this.showModal = true;
    this.inquiryResult = this.form.value.value;

    const payload = {
      invoiceNumber: this.form.value.value,
    };

    this.http
      .post(`${this.baseUrl}/api/rajhi-payments/invoice-details`, payload)
      .subscribe({
        next: (res: any) => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.inquiryResult = res;
          this.paied = res.paied;


          // مثال حسب الرد
          // this.popupMessage = res.success
          //   ? this.en === 'en'
          //     ? 'Bill found successfully'
          //     : 'تم العثور على الفاتورة'
          //   : this.en === 'en'
          //     ? 'Bill not found'
          //     : 'لم يتم العثور على الفاتورة';
        },
        error: () => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.popupMessage =
            this.en === 'en' ? 'Something went wrong' : 'حدث خطأ غير متوقع';
        },
      });
  }

  // ================ initiatePayment ============ 
  initiatePayment() {
    this.showLoadingLogo = true;
    const payload = {
      invoiceNumber: this.inquiryResult.invoiceNumber,
      amount: this.inquiryResult.amount,
      nationalId: this.nafathForm.value.nationalId,
    };

    this.http
      .post(`${this.baseUrl}/api/rajhi-payments/initiate`, payload)
      .subscribe({
        next: (res: any) => {
          this.showLoadingLogo = false;
          if (res.redirectToGatewayUrl) {
            window.location.href = res.redirectToGatewayUrl;
          }
        },
        error: () => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.popupMessage =
            this.en === 'en' ? 'Something went wrong' : 'حدث خطأ غير متوقع';
        },
      });
  }

  // ============ check response every 5 seconds ===========
  checkResponse() {
    this.http
      .get(`${this.baseUrl}/api/rajhi-payments/payment-response?paymentid=${this.inquiryResult.paymentId}`)
      .subscribe({
        next: (res: any) => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.inquiryResult = res;
          this.paied = res.paied;
        },
        error: () => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.popupMessage =
            this.en === 'en' ? 'Something went wrong' : 'حدث خطأ غير متوقع';
        },
      });
  }

  closeModal() {
    this.showModal = false;
  }
}
