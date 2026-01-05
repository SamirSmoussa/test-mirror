import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaBreadcrumbComponent } from '../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaSuggestionsComponent } from '../../../_shared/dga-components/dga-suggestions/dga-suggestions.component';
import { ServiceBoxDetailComponent } from '../../../_shared/dga-components/service-box-detail/service-box-detail.component';
import { SkeletonComponent } from '../../../_shared/dga-components/skeleton/skeleton.component';
import { ILocalizedItem } from '../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { FileDropzoneComponent } from '../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { ContactService } from './contact.service';
import { SweetAlertService } from '../../../_shared/_services/sweet-alert.service';
import { DgaToasterService } from '../../../_shared/_dga-toaster/services/dga-toaster.service';
import { finalize, take } from 'rxjs';
import { MetaTagsService } from '../../../_shared/_services/meta-tags.service';
import { NafathService } from '../../../_shared/_services/nafath.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule,
    RouterModule,
    SkeletonComponent,
    DgaBreadcrumbComponent,
    DgaButtonComponent,
    ServiceBoxDetailComponent,
    DgaSuggestionsComponent,
    FormsModule,
    ReactiveFormsModule,
    DropdownInputComponent,
    TextInputModernComponent2,
    FileDropzoneComponent,
    DgaLoaderComponent],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent {

  showLogo: boolean = false;
  isSending = false;
  env = environment;

  language: string = $localize`:@@en:en`;

  en = $localize`:@@en:en`;

  // start Meta Data
  description: ILocalizedItem = {
    en: 'This page aims to receive general inquiries related to the Saudi Water Authority, as well as development suggestions and any comments or technical difficulties that visitors may encounter while browsing the website.',
    ar: 'تهدف هذه الصفحة إلى استقبال الاستفسارات العامة المتعلقة بالهيئة السعودية للمياه، بالإضافة إلى المقترحات التطويرية، وأي ملاحظات أو صعوبات تقنية تواجه الزائر أثناء تصفح الموقع الالكتروني​',
  };

  keywords: ILocalizedItem = {
    en: 'communication channels, transparency, accessibility, stakeholders, water authority',
    ar: 'قنوات الاتصال، الشفافية، سهولة الوصول، الأطراف المعنية، هيئة المياه',
  };
  //end Meta Data


  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },

  ];
  pageName: ILocalizedItem = {
    en: 'Communication channels',
    ar: 'قنوات التواصل',
  };


  form: FormGroup;
  // نموذج البيانات للاتصال



  // Object لتتبع حالة النسخ لكل عنصر
  copiedItems: { [key: string]: boolean } = {};

  // SUGGESTION 0, COMPLAINT 1, OTHER 2
  SuggestionTypeList: { value: string; label: string }[] = [
    {
      value: '0',
      label: this.en === 'en' ? 'Suggestion' : 'اقتراح'
    },
    {
      value: '1',
      label: this.en === 'en' ? 'inquiry' : 'استفسار'
    },
    {
      value: '2',
      label: this.en === 'en' ? 'Other' : 'أخرى'
    }

  ];

  constructor(private fb: FormBuilder,
    private contactService: ContactService,
    private sweetAlertService: SweetAlertService,
    private toastr: DgaToasterService,
    private metaService: MetaTagsService,
    private nafathService: NafathService



  ) {

    this.form = this.fb.group({
      FirstName: ['', [Validators.required, Validators.maxLength(100)]],
      LastName: ['', [Validators.required, Validators.maxLength(100)]],
      beneficiaryId: ['', [Validators.required]],
      Email: ['', [Validators.required, Validators.email]],
      PhoneNumber: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      Subject: ['', [Validators.required, Validators.maxLength(200)]],
      Body: ['', [Validators.required, Validators.maxLength(2000)]],
      SuggestionType: ['', [Validators.required]],
      AttachmentFile: [undefined],
    });
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }
  // دالة للتحقق من حالة النسخ
  isCopied(itemKey: string): boolean {
    return !!this.copiedItems[itemKey];
  }

  // دالة للحصول على النص المناسب للـ title
  getCopyTitle(itemKey: string): string {
    if (this.isCopied(itemKey)) {
      return this.language === 'en' ? 'Copied!' : 'تم النسخ!';
    }

    const titles: { [key: string]: { en: string, ar: string } } = {
      phone: { en: 'Copy phone', ar: 'نسخ الهاتف' },
      email: { en: 'Copy email', ar: 'نسخ البريد الإلكتروني' },
      address: { en: 'Copy address', ar: 'نسخ العنوان' },
      fax: { en: 'Copy fax', ar: 'نسخ الفاكس' },
      website: { en: 'Copy website', ar: 'نسخ الموقع' }
      // يمكنك إضافة المزيد حسب الحاجة
    };

    return this.language === 'en'
      ? titles[itemKey]?.en || 'Copy'
      : titles[itemKey]?.ar || 'نسخ';
  }

  // دالة النسخ الموحدة
  copyToClipboard(text: string, itemKey: string): void {
    navigator.clipboard.writeText(text).then(() => {
      // تعيين حالة النسخ للعنصر المحدد
      this.copiedItems[itemKey] = true;

      // إعادة تعيين الحالة بعد فترة زمنية
      setTimeout(() => {
        this.copiedItems[itemKey] = false;
      }, 2000);

    }).catch(err => {
      console.error('فشل في النسخ: ', err);
      // يمكنك إضافة إشعار خطأ هنا
    });
  }

  // دالة مساعدة لمسح جميع حالات النسخ (اختيارية)
  clearAllCopiedStates(): void {
    this.copiedItems = {};
  }

  onNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('PhoneNumber')?.setValue(input.value);
  }

  onQueryIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('beneficiaryId')?.setValue(input.value);
  }

  onSubmit() {
    this.showLogo = true;

    if (this.form.invalid) {
      this.showLogo = false;
      this.form.markAllAsTouched();
      return;
    }

    // Create FormData object
    const formData = new FormData();

    // Append all form fields to FormData
    Object.keys(this.form.value).forEach(key => {
      const value = this.form.value[key];

      if (key === 'AttachmentFile' && value) {
        // Handle file attachment
        formData.append(key, value, value.name);
      } else if (value !== null && value !== undefined && value !== '') {
        // Handle other form fields (convert to string)
        formData.append(key, value.toString());
      }
    });
    this.nafathService
      .startNafathAuthentication(this.form.value.beneficiaryId)
      .pipe(take(1))
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            console.log('Nafath verification completed ---');
            console.log('1 ---');
            // Send FormData
            this.contactService.sendMessage(formData).pipe(
              finalize(() => {
                this.showLogo = false;
              })
            ).subscribe({
              next: (response) => {
                console.log('Success:', response);
                this.sweetAlertService.successWithRating(
                  this.en == 'en'
                    ? 'Message Sent Successfully!'
                    : 'تم إرسال رسالتك بنجاح!',
                  this.en == 'en'
                    ? 'Thank you for contacting the Saudi Water Authority. Your request has been received, and we appreciate your interest.'
                    : 'شكراً لتواصلك مع الهيئة السعودية للمياه. تم استلام طلبك ونقدر اهتمامك.'
                );

                // Optionally reset form after successful submission
                this.form.reset();
                this.form.markAsUntouched();
                this.form.markAsPristine();
              },
              error: (error) => {
                let title = this.en == 'en' ? 'Error' : 'خطأ';
                this.toastr.error(
                  title,
                  error.error.message ? error.error.message : (this.en == 'en' ? 'An error occurred while sending your message.' : 'حدث خطأ أثناء إرسال رسالتك.')
                );
              }
            });

            break;
          case 'CANCELLED':
            console.log('2 ---');
            this.nafathService.showAuthenticationError(status);
            this.showLogo = false;
            this.isSending = false;
            break;
          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            this.nafathService.showAuthenticationError(status);
            console.log('3 ---');
            this.showLogo = false;
            this.isSending = false;
            break;

          default:
            console.log('4 ---');
            this.isSending = false;
            break;
        }
      });


  }
}
