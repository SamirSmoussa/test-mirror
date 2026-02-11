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
  baseUrl = environment.apiUrl;
  showLoadingLogo = false;
  showModal = false;
  en = $localize`:@@en:en`;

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

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.form = this.fb.group({
      value: ['', [Validators.required, Validators.pattern(/^\d{1,7}$/)]],
    });
  }


  inquiryResult: any;
  paied: boolean = true;

  popupMessage: string = '';

  success: boolean = false;

  submit() {
    if (this.form.invalid) return;

    this.showLoadingLogo = true;

    const payload = {
      invoiceNumber: this.form.value.value,
    };

    this.http
      .post(`${this.baseUrl}/api/rajhi-payments/invoice-details`, payload)
      .subscribe({
        next: (res: any) => {
          this.showLoadingLogo = false;
          this.showModal = true;

          // مثال حسب الرد
          this.popupMessage = res.success
            ? this.en === 'en'
              ? 'Bill found successfully'
              : 'تم العثور على الفاتورة'
            : this.en === 'en'
              ? 'Bill not found'
              : 'لم يتم العثور على الفاتورة';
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
