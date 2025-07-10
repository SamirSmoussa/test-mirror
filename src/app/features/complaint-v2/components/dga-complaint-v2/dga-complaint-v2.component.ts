import { EscalationsService } from '../../services/escalations.service';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
  booleanAttribute,
  ChangeDetectorRef,
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Meta, Title, Title as TitleService } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { catchError, finalize, take, throwError } from 'rxjs';
import { validators } from 'sitemap';
import { VisitPresidentRequest } from '../../../../_shared/_models/visit-president-request';
import {
  CompaniesService,
  CompanyName,
} from '../../../../_shared/_services/companies.service';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SaudiCitiesService } from '../../../../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { UrlService } from '../../../../core/services/url.service';
import {
  ILink,
  IPreviousRoutes,
} from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { ComplaintService } from '../../../complaint-v1/services/complaint.service';
import {
  CreateComplaintDTO,
  IComplaint,
  ReopenComplaintDto,
} from '../../../../_shared/_models/IComplaint.interface';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { CheckboxInputComponent } from '../../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { exactLengthValidator } from '../../../../_shared/_forms/custom-validation/phoneNumberValidator';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { SaudiCityApiService } from '../../../../_shared/_services/saudi-city-api.service';
import { UtcToLocalPipe } from '../../../../_shared/pipes/utc-to-local.pipe';

@Component({
  selector: 'app-dga-complaint-v2',
  templateUrl: './dga-complaint-v2.component.html',
  styleUrls: ['./dga-complaint-v2.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
    FileDropzoneComponent,
    CheckboxInputComponent,
    FormsModule,
    ReactiveFormsModule,
    DgaButtonComponent,
    DropdownInputComponent,
    DgaLoaderComponent,
    UtcToLocalPipe
  ],
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class DgaComplaintV2Component implements OnInit {
  en = $localize`:@@en:en`;
  isSending: boolean = false;
  isSmallScreen = false;
  isBrowser?: boolean;
  hasMetRelevantParty?: boolean = false;
  presentOfRelevantParty?: boolean = false;
  dataAccuracyChecked: boolean = false;
  previousProvinceCode?: any;
  onOthers: boolean = false;

  showLogo = false;

  // Response modal properties
  showResponseModal: boolean = false;
  selectedComplaint: any = null;
  responseForm: FormGroup;
  isSubmittingResponse: boolean = false;

  headerContent: ILocalizedItem = {
    en: 'This platform allows all beneficiaries to escalate water and sewage complaints to service providers in case of dissatisfaction with the service.',
    ar: 'تتيح هذه المنصة لجميع المستفيدين تصعيد شكاوى المياه والصرف الصحي على مقدمي الخدمة في حال عدم الرضا على الخدمة.',
  };

  isBodyOverlapped: boolean = true;
  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Complaint escalation service',
    ar: 'خدمة تصعيد الشكوى',
  };

  serviceData: any[] = [];
  filterdService: any[] = [];
  visitType: string = 'On-Site';
  form: FormGroup;
  inquiryForm: FormGroup;
  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];
  companies: { value: string; label: string }[] = [];

  showOnBehalf = false;

  requestFilePath: string = '';
  requestFile?: File;

  meetingAddress: string = '';
  minutesOfMeeting: string = '';
  statuses: any[] = [];
  isInquiry: boolean = false;
  complaint: any | null = null;

  minLength: number | null = null;
  maxLength: number | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private saudiCityApiService: SaudiCityApiService,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private complaintService: ComplaintService,
    private escalationsService: EscalationsService,
    private nafathService: NafathService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private companyService: CompaniesService,
    private router: Router
  ) {
    this.form = this.fb.group({
      beneficiaryFirstName: [''],
      beneficiaryLastName: [''],
      beneficiaryIdentityNumber: [''],
      beneficiaryMobileNumber: [''],
      beneficiaryRegion: [''],
      beneficiaryCity: [''],
      relatedAuthorityComplaintNumber: [''],
      relatedAuthorityName: [''],
      description: [''],
      title: [''],
      attachment: [undefined],
    });

    this.inquiryForm = this.fb.group({
      mobileNumber: ['', [Validators.required]],
      beneficiaryId: ['', [Validators.required]],
    });

    // Initialize response form
    this.responseForm = this.fb.group({
      comment: ['', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(1000),
        this.trimValidator
      ]],
      evidences: ['', [Validators.required]] // Make required and add validator
    });
  }

  ngOnInit(): void {
    this.loadLocations();
    this.loadCompanies();
    this.setupProvinceChangeListener();
    this.checkInquiry();
    this.statuses = this.escalationsService.status;

    // Add status for InquiryForSupportingDocuments if not present
    const inquiryStatus = this.statuses.find(s => s.id === 6);
    if (!inquiryStatus) {
      this.statuses.push({
        id: 6,
        title: {
          en: 'Awaiting Supporting Documents',
          ar: 'في انتظار المستندات الداعمة'
        },
        class: 'inquiry-documents',
      });
    }

    // Listen to changes on relatedAuthorityName field
    this.form.get('relatedAuthorityName')?.valueChanges.subscribe((value) => {
      const complaintNumberControl = this.form.get('relatedAuthorityComplaintNumber');
      if (value === 3) {
        complaintNumberControl?.setValue(12);
        complaintNumberControl?.clearValidators();
      } else {
        complaintNumberControl?.setValidators(Validators.required);
      }
      complaintNumberControl?.updateValueAndValidity();
    });
  }

  private trimValidator = (control: AbstractControl) => {
    if (control.value && typeof control.value === 'string') {
      const trimmedValue = control.value.trim();
      if (trimmedValue.length === 0) {
        return { whitespace: true };
      }
      if (trimmedValue.length < 10) {
        return { minlength: { requiredLength: 10, actualLength: trimmedValue.length } };
      }
    }
    return null;
  };

  private fileValidator = (control: AbstractControl) => {
    if (!control.value || (Array.isArray(control.value) && control.value.length === 0)) {
      return { required: true };
    }
    return null;
  };

  // Response Modal Methods
  openResponseModal(complaint: any): void {
    this.selectedComplaint = complaint;
    this.showResponseModal = true;
    this.responseForm.reset();

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  }

  closeResponseModal(): void {
    this.showResponseModal = false;
    this.selectedComplaint = null;
    this.responseForm.reset();
    this.isSubmittingResponse = false;

    // Restore body scroll
    document.body.style.overflow = 'auto';
  }

  submitResponse(): void {
    if (!this.isFormValid()) {
      this.sweetAlertService.error(
        this.language === 'en' ? 'Form Error' : 'خطأ في النموذج',
        this.language === 'en' ? 'Please fill all required fields correctly' : 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح',
        this.language === 'en' ? 'OK' : 'موافق'
      );
      return;
    }

    if (this.responseForm.invalid || !this.selectedComplaint) {
      return;
    }

    this.isSubmittingResponse = true;

    // Nafath authentication first
    this.nafathService
      .startNafathAuthentication(this.selectedComplaint.beneficiaryIdentityNumber || this.inquiryForm.get('beneficiaryId')?.value)
      .pipe(take(1))
      .subscribe({
        next: (status) => this.handleResponseNafathStatus(status),
        error: (error) => {
          this.isSubmittingResponse = false;
          this.handleError(error);
        }
      });
  }

  private isFormValid(): boolean {
    const comment = this.responseForm.get('comment')?.value?.trim();
    const evidences = this.responseForm.get('evidences')?.value;

    // Check comment
    if (!comment || comment.length < 10 || comment.length > 1000) {
      return false;
    }

    // Check file upload
    if (!evidences || (Array.isArray(evidences) && evidences.length === 0)) {
      return false;
    }

    return true;
  }

  get commentControl() {
    return this.responseForm.get('comment');
  }

  get evidencesControl() {
    return this.responseForm.get('evidences');
  }

  get isCommentInvalid() {
    const control = this.commentControl;
    return control && control.invalid && (control.dirty || control.touched);
  }

  get isEvidencesInvalid() {
    const control = this.evidencesControl;
    return control && control.invalid && (control.dirty || control.touched);
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  private handleResponseNafathStatus(status: string): void {
    switch (status) {
      case 'COMPLETED':
        this.submitResponseToBackend();
        break;
      case 'CANCELLED':
        this.isSubmittingResponse = false;
        this.onAuthenticationCancelled();
        this.nafathService.showAuthenticationError(status);
        break;
      case 'EXPIRED':
      case 'NOTFOUND':
      case 'ERROR':
        this.isSubmittingResponse = false;
        this.nafathService.showAuthenticationError(status);
        break;
      default:
        this.isSubmittingResponse = false;
        break;
    }
  }

  private submitResponseToBackend(): void {
    const formData = new FormData();
    const responseData = this.responseForm.value;

    // Add comment
    formData.append('comment', responseData.comment);
    formData.append('newStatus', '1'); // Assuming 1 is UnderReview status

    // Add files if present
    if (responseData.evidences) {
      if (Array.isArray(responseData.evidences)) {
        responseData.evidences.forEach((file: File, index: number) => {
          formData.append(`evidences`, file);
        });
      } else if (responseData.evidences instanceof File) {
        formData.append('evidences', responseData.evidences);
      }
    }

    this.escalationsService
      .respondWithSupportingDocuments(this.selectedComplaint.id, formData)
      .pipe(
        finalize(() => {
          this.isSubmittingResponse = false;
        })
      )
      .subscribe({
        next: (response) => {
          this.sweetAlertService.success(
            this.language === 'en' ? 'Response Submitted Successfully' : 'تم إرسال الرد بنجاح',
            this.language === 'en'
              ? `Your response for complaint #${this.selectedComplaint.id} has been submitted successfully.`
              : `تم إرسال ردك للشكوى رقم #${this.selectedComplaint.id} بنجاح.`,
            this.language === 'en' ? 'OK' : 'موافق'
          );

          this.closeResponseModal();
          // Refresh the complaints list
          this.refreshComplaintsList();
        },
        error: (error) => {
          this.handleError(error);
        }
      });
  }

  private refreshComplaintsList(): void {
    if (this.inquiryForm.valid) {
      const query = { ...this.inquiryForm.value };
      this.escalationsService
        .getByIdAndPhone(query.mobileNumber, query.beneficiaryId)
        .subscribe({
          next: (res) => {
            this.complaint = res;
          },
          error: (err) => {
            // Handle error if needed
          }
        });
    }
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  checkInquiry() {
    if (this.router.url.includes('inquiry')) {
      this.isInquiry = true;
      this.pageName = {
        ar: 'خدمة الاستعلام عن الشكوى',
        en: 'Complaint inquiry service',
      };
      this.form.get('beneficiaryRegion')?.disable();
      this.form.get('beneficiaryCity')?.disable();
      this.form.get('relatedAuthorityName')?.disable();
    }
    this.setMetaTags();
  }

  onFileChange(event: any, field: string) {
    if (event.addedFiles.length > 0) {
      const file = event.addedFiles[0];
      this.form.patchValue({
        [field]: file,
      });
      this.form.get(field)?.updateValueAndValidity();
    }
  }

  printFormDetails(): void {
    Object.keys(this.form.controls).forEach((controlName) => {
      const control = this.form.get(controlName);
      console.log(`Control: ${controlName}, Valid: ${control?.valid}`);
    });
  }

  onSubmit(): void {
    if (!this.form.valid) {
      this.sweetAlertService.error(
        'خطأ في النموذج | Form Error',
        'يرجى ملء جميع الحقول المطلوبة | Please fill all required fields',
        this.en === 'en' ? 'Close' : 'اغلاق'
      );
      return;
    }

    this.isSending = true;
    this.showLogo = true;

    const complaint: CreateComplaintDTO = { ...this.form.value };
    this.proceedWithNafathAuthentication(complaint);
  }

  private proceedWithNafathAuthentication(complaint: CreateComplaintDTO): void {
    this.nafathService
      .startNafathAuthentication(complaint.beneficiaryIdentityNumber)
      .pipe(
        take(1),
        catchError(error => {
          this.resetLoadingState();
          this.handleError(error);
          return throwError(() => error);
        })
      )
      .subscribe({
        next: (status) => this.handleNafathStatus(status, complaint),
      });
  }

  private handleNafathStatus(status: string, complaint: CreateComplaintDTO): void {
    switch (status) {
      case 'COMPLETED':
        this.submitRequest(complaint);
        break;
      case 'CANCELLED':
        this.resetLoadingState();
        this.onAuthenticationCancelled();
        this.nafathService.showAuthenticationError(status);
        break;
      case 'EXPIRED':
      case 'NOTFOUND':
      case 'ERROR':
        this.resetLoadingState();
        this.nafathService.showAuthenticationError(status);
        break;
      default:
        this.resetLoadingState();
        break;
    }
  }

  private submitRequest(complaint: CreateComplaintDTO): void {
    this.escalationsService
      .addComplaint(complaint)
      .pipe(
        finalize(() => this.resetLoadingState())
      )
      .subscribe({
        next: (res) => this.handleSuccessfulSubmission(res),
        error: (err) => this.handleValidationError(err),
      });
  }

  private handleSuccessfulSubmission(res: any): void {
    const contentHtml = this.getContentHtml();

    this.sweetAlertService.successWithRating(
      this.en == 'en' ? 'Request Submitted Successfully!' : 'تم تقديم الطلب بنجاح!',
      this.en == 'en'
        ? `Your Complaint # ${res?.data?.id} has been received. We will contact you shortly with further details.`
        : `تم استلام الشكوى رقم # ${res?.data?.id} الخاص بك، سنتواصل معك قريباً لتزويدك بأي مستجدات أو معلومات إضافية.`,
      contentHtml
    );

    this.resetForm();
    this.router.navigate(['/escalate-complaints-request']);
  }

  private getContentHtml(): any {
    const linkIcon = this.sweetAlertService.icon['link'];

    return this.en == 'ar' ? `
    <ul style="margin-top: 20px; margin-bottom: 10px; padding-right: 20px; line-height: 1.6; list-style-type: disc;">
      <li style="margin-bottom: 12px;">يمكنك متابعة حالة الشكوى في أي وقت من خلال خدمة <a href="services/inquiry-complaints" target="_blank" class="link-DGA" style="text-decoration: none;">الاستعلام عن شكوى</a> <img src="${linkIcon}" alt="link" style="display: inline; width: 16px; height: 15px; margin-left: 4px;"></li>
      <li>لمزيد من الدعم أو الاستفسارات، يمكنك التواصل معنا عبر الحساب الرسمي لخدمة المستفيدين <a href="https://x.com/swa_care" target="_blank" class="link-DGA" style="text-decoration: none;">@swa_care</a> <img src="${linkIcon}" alt="link" style="display: inline; width: 16px; height: 15px; margin-left: 4px;"></li>
    </ul>
    ` : `
      <ul style="margin-top: 20px; margin-bottom: 10px; padding-left: 20px; line-height: 1.6; list-style-type: disc;">
        <li style="margin-bottom: 12px;">You can track the complaint status at any time through the <a href="services/inquiry-complaints" target="_blank" class="link-DGA" style="text-decoration: none;">complaint inquiry service</a> <img src="${linkIcon}" alt="link" style="display: inline; width: 16px; height: 15px; margin-right: 4px;"></li>
        <li>For more support or inquiries, you can contact us through the official beneficiaries service account <a href="https://x.com/swa_care" target="_blank" class="link-DGA" style="text-decoration: none;">@swa_care</a> <img src="${linkIcon}" alt="link" style="display: inline; width: 16px; height: 15px; margin-right: 4px;"></li>
      </ul>
    `;
  }

  private handleSubmissionError(err: any): void {
    this.sweetAlertService.error(
      this.en === 'en' ? 'Alert' : 'تنبيه',
      err.detail || this.en === 'en' ? 'Error occured!' : 'حدث خطأ!',
      this.en === 'en' ? 'Ok' : 'موافق'
    );
  }

  private resetLoadingState(): void {
    this.isSending = false;
    this.showLogo = false;
  }

  private proceedWithValidationAndAuth(complaint: CreateComplaintDTO, authorityId: number) {
    if (authorityId === CompanyName.NWC) {
      this.showLogo = true;
      this.escalationsService
        .validateComplaint(
          complaint.relatedAuthorityComplaintNumber!,
          complaint.beneficiaryIdentityNumber
        )
        .pipe(
          finalize(() => {
            this.isSending = false;
          })
        )
        .subscribe({
          next: (validationResponse) => {
            this.proceedWithNafathAuthentication(complaint);
          },
          error: (error) => {
            this.showLogo = false;
            console.log('Validation error:', error);
            this.handleValidationError(error);
          },
        });
    } else {
      this.proceedWithNafathAuthentication(complaint);
    }
  }

  private handleValidationError(error: any) {
    const errorResponse = error.error;

    if (errorResponse && errorResponse.title) {
      this.sweetAlertService.error(
        errorResponse.title,
        errorResponse.detail,
        this.en === 'en' ? 'OK' : 'موافق'
      );
    } else {
      this.sweetAlertService.error(
        this.en === 'en' ? 'Error' : 'خطأ',
        this.en === 'en'
          ? 'An error occurred while validating the complaint'
          : 'حدث خطأ أثناء التحقق من الشكوى',
        this.en === 'en' ? 'OK' : 'موافق'
      );
    }
  }
  ratingShown = false;
  inquiryComplaint() {
    if (this.inquiryForm.invalid) return;
    this.isSending = true;
    let query = { ...this.inquiryForm.value };

    this.showLogo = true;
    this.nafathService
      .startNafathAuthentication(query.beneficiaryId)
      .pipe(take(1))
      .subscribe({
        next: (res) => {
          if (res === 'COMPLETED') {
            this.escalationsService
              .getByIdAndPhone(query.mobileNumber, query.beneficiaryId)
              .pipe(
                finalize(() => {
                  this.showLogo = false;
                  this.isSending = false;
                  if (!this.ratingShown) {
                    this.ratingShown = true;
                    setTimeout(() => {
                      this.sweetAlertService.successWithRating(
                        this.en == 'en'
                          ? 'Rate the Service'
                          : 'قيّم الخدمة',
                        this.en == 'en'
                          ? 'We appreciate your feedback on this service.'
                          : 'نقدّر تقييمك لهذه الخدمة.'
                      );
                    }, 30000);
                  }
                })
              )
              .subscribe({
                next: (res) => {
                  this.showLogo = false;
                  this.complaint = res;
                  this.form.patchValue(this.complaint);
                },
                error: (err) => {
                  this.showLogo = false;
                  this.isSending = false;
                  this.complaint = null;
                  this.sweetAlertService.error(
                    this.en === 'en' ? 'Error' : 'هنالك خطأ ',
                    this.en === 'en'
                      ? 'There is no complaint request'
                      : 'لا يوجد طلب شكوى',
                    this.en === 'en' ? 'Ok' : 'موافق'
                  );
                },
              });
          }
          this.showLogo = false;
          this.isSending = false;
        },
        error: (error) => {
          this.isSending = false;
          this.showLogo = false;
          this.sweetAlertService.error(
            this.en === 'en' ? 'Error' : 'هنالك خطاء',
            this.en === 'en'
              ? 'There is no complaint request'
              : 'لا يوجد طلب شكوى',
            this.en === 'en' ? 'Ok' : 'موافق'
          );
        }
      });
  }

  onReopen() {
    if (this.form.invalid) return;
    if (
      this.complaint?.id &&
      this.complaint?.beneficiaryIdentityNumber &&
      this.complaint?.canReOpen
    ) {
      this.isSending = true;
      const dto: ReopenComplaintDto = {
        id: this.complaint?.id,
        BeneficiaryId: this.complaint?.beneficiaryIdentityNumber,
      };

      this.showLogo = true;
      this.nafathService
        .startNafathAuthentication(this.complaint.beneficiaryIdentityNumber)
        .pipe(take(1))
        .subscribe((status) => {
          switch (status) {
            case 'COMPLETED':
              console.log('Nafath verification completed ---');
              this.reOpenComplaint(dto);
              console.log('1 ---');
              this.showLogo = false;
              break;
            case 'CANCELLED':
              this.showLogo = false;
              this.isSending = false;
              console.log('2 ---');
              this.onAuthenticationCancelled();
              this.nafathService.showAuthenticationError(status);
              break;
            case 'EXPIRED':
            case 'NOTFOUND':
            case 'ERROR':
              this.showLogo = false;
              this.isSending = false;
              this.nafathService.showAuthenticationError(status);
              console.log('3 ---');
              break;
            default:
              this.showLogo = false;
              this.isSending = false;
              console.log('4 ---');
              break;
          }
        });
    }
  }

  reOpenComplaint(dto: ReopenComplaintDto) {
    this.escalationsService
      .reOpenComplaint(dto)
      .pipe(
        finalize(() => {
          this.isSending = false;
        })
      )
      .subscribe({
        next: () => {
          this.sweetAlertService.success(
            this.en === 'en'
              ? 'Request Reopened Successfully'
              : 'تم إعادة تقديم الطلب بنجاح',
            this.en === 'en'
              ? `Your complaint # ${this.complaint?.id} has been reopened.`
              : `تم إعادة تقديم الشكوى رقم #${this.complaint?.id} الخاصة بك.`,
            this.en === 'en' ? 'Ok' : 'موافق'
          );
          this.router.navigate(['/escalate-complaints-request']);
        },
        error: (err) => {
          this.handleError(err);
        },
      });
  }

  private handleError(error: any) {
    if (error.status === 401) {
      this.sweetAlertService.error(
        this.en == 'en' ? 'Unauthorized' : 'غير مصرح',
        this.en == 'en'
          ? `A new request cannot be submitted within 30 days of the previous request, except in certain cases.`
          : `لا يمكنك تقديم طلب جديد، يمكنك تقديم طلب مرة أخرى بعد مضي 30 يوم من الطلب السابق.`,
        this.en == 'en' ? `OK` : `موافق`
      );
    } else {
      this.sweetAlertService.error(
        this.en == 'en' ? 'Error' : 'خطأ',
        this.en == 'en'
          ? `An error occurred while submitting your request. Please try again later.`
          : `حدث خطأ أثناء تقديم طلبك. يرجى المحاولة مرة أخرى لاحقًا.`,
        this.en == 'en' ? `OK` : `موافق`
      );
    }
  }

  resetForm() {
    this.form.reset();
  }

  loadLocations() {
    this.saudiCityApiService.getProvincesForDropdown().subscribe(
      provinces => {
        this.provinces = provinces;
      },
      error => {
        console.error('Error loading provinces:', error);
        const allProvinces = this.saudiCitiesService.getProvinces();
        this.provinces = allProvinces.map((province) => ({
          value: province.code,
          label: this.en === 'en' ? province.nameEn : province.nameAr,
        }));
      }
    );

    this.saudiCityApiService.getCitiesForDropdown().subscribe(
      cities => {
        this.cities = cities;
      },
      error => {
        console.error('Error loading cities:', error);
        const allCities = this.saudiCitiesService.getAllCities();
        this.cities = allCities.map((city) => ({
          value: city.code,
          label: this.en === 'en' ? city.nameEn : city.nameAr,
        }));
      }
    );
  }

  loadCompanies() {
    this.companies = this.companyService.getCompaniesOptions(
      this.en == 'en' ? 'en' : 'ar'
    );
    this.companies = this.companies.filter(
      (company) => company.value == '1'
    )
    this.companies[0].value = '0'
  }

  setupProvinceChangeListener() {
    this.form
      .get('beneficiaryRegion')
      ?.valueChanges.subscribe((provinceCode) => {
        if (provinceCode !== this.previousProvinceCode) {
          this.updateCities(provinceCode);
          this.previousProvinceCode = provinceCode;
        }
      });
  }

  updateCities(provinceCode: string) {
    this.form.get('beneficiaryCity')?.setValue('');

    this.saudiCityApiService.getCitiesForDropdown(provinceCode).subscribe(
      cities => {
        this.cities = cities;
      },
      error => {
        console.error('Error loading cities for province:', error);
        const citiesInProvince = this.saudiCitiesService.getCitiesByProvince(provinceCode);
        this.cities = citiesInProvince.map((city) => ({
          value: city.code,
          label: this.en === 'en' ? city.nameEn : city.nameAr,
        }));
      }
    );
  }

  markAsTouched() {
    this.form.markAllAsTouched();
  }

  onInputChange(event: any) {
    const input = event.target as HTMLInputElement;
    const sanitized = input.value.replace(/[^a-zA-Z\s\u0600-\u06FF'-]/g, '');
    if (sanitized !== input.value) {
      input.value = sanitized;
      this.form.get('beneficiaryFirstName')?.setValue(sanitized);
    }
  }

  onLastNameInputChange(event: any) {
    const input = event.target as HTMLInputElement;
    const sanitized = input.value.replace(/[^a-zA-Z\s\u0600-\u06FF'-]/g, '');
    if (sanitized !== input.value) {
      input.value = sanitized;
      this.form.get('beneficiaryLasttName')?.setValue(sanitized);
    }
  }

  onNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('beneficiaryMobileNumber')?.setValue(input.value);
  }

  onIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('beneficiaryIdentityNumber')?.setValue(input.value);
  }

  onQueryComplaintIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.inquiryForm.get('id')?.setValue(input.value);
  }

  onQueryIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.inquiryForm.get('beneficiaryId')?.setValue(input.value);
  }

  onAuthenticationSuccess() {
    console.log('Authentication successful');
  }

  onAuthenticationCancelled() {
    console.log('Authentication cancelled by user');
  }

  onAuthenticationFailure(reason: string) {
    console.log('Authentication failed:', reason);
    this.handleError(reason);
  }

  shouldShowComplaintNumber(): boolean {
    const complainRelatedAuthorityName = this.form.get(
      'complainRelatedAuthorityName'
    )?.value;
    this.onOthers = true;
    return complainRelatedAuthorityName != 3;
  }

  setMetaTags() {


    const title = this.en === 'en'
      ? 'SWA | ' + this.pageName.en
      : 'الهيئة السعودية للمياه | ' + this.pageName.ar;
    const description =
      this.en == 'en' ? this.pageName.en + ' | ' + this.headerContent.en : this.pageName.ar + ' | ' + this.headerContent.ar;
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Escalate ,complaints'
          : 'الهيئة السعودية للمياه, SWA, شكوى ,تقديم',
    });

    this.metaService.updateTag({ name: 'description', content: description });

    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: description });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }

  getCustomErrorMsg(minLength: any, maxLength: any): string {
    if (this.selectValidation == 1) {
      return this.en === 'ar'
        ? ` الرقم يجب ان يكون من ${maxLength}  خانات`
        : `The number must be ${maxLength} digits`;
    } else if (this.selectValidation == 2) {
      return this.en === 'ar'
        ? `الرقم يجب ان يكون من ${minLength} الى ${maxLength} خانة`
        : `The number must be between ${minLength} and ${maxLength} digits`;
    } else {
      return '';
    }
  }

  selectValidation: any = null;
  excaxt: any = null;
  isNWC: boolean = false;

  whenChoiceNationalWaterCompany(value: any) {
    if (value == 1) {
      this.maxLength = 10;
      this.minLength = 10;
      this.excaxt = 10;
      this.selectValidation = 1;
      this.isNWC = true;
    } else if (value == 2) {
      this.maxLength = 12;
      this.minLength = 5;
      this.excaxt = null;
      this.selectValidation = 2;
    } else if (value == 3) {
      this.maxLength = null;
      this.minLength = null;
      this.selectValidation = 3;
      this.excaxt = null;
    }

    const control = this.form.get('relatedAuthorityComplaintNumber');
    if (control) {
      const validators = [];

      if (this.minLength != null) {
        validators.push(Validators.minLength(this.minLength));
      }
      if (this.maxLength != null) {
        validators.push(Validators.maxLength(this.maxLength));
      }

      if (value != 3) {
        validators.push(Validators.required);
      }

      control.setValidators(validators);
      control.updateValueAndValidity();
    }
  }

  complaintList: { value: string; label: string, creationDate: string, disabledMsg: string }[] = [];

  checkComplaint() {
    if (this.form?.get('beneficiaryIdentityNumber')?.value && this.form?.get('beneficiaryMobileNumber')?.value) {
      console.log('checkComplaint');

      this.escalationsService.getByIdAndPhone(
        this.form.value.beneficiaryMobileNumber,
        this.form.value.beneficiaryIdentityNumber,
      ).subscribe({
        next: (res: any) => {
          let data = res;
          this.complaintList = data.data.map((item: any) => {
            let complaintDate = new Date(item.creationDate);
            let now = new Date();
            let timeDiff = Math.abs(now.getTime() - complaintDate.getTime());
            let diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));

            if (diffDays < 30) {
              item.disabledMsg = this.en === 'en' ? 'This complaint has not exceeded 30 days' : 'هذه الشكوى  لم تتجاوز 30 يوم';
              item.disabled = true;
            } else {
              item.disabledMsg = '';
              item.disabled = false;
            }

            return {
              value: item.id,
              label: item.id + ' - ' + item.title.substring(0, 20) + (item.title.length > 20 ? '...' : ''),
              creationDate: item.creationDate,
              disabled: item.disabled,
              disabledMsg: item.disabledMsg
            };
          });

          console.log(this.complaintList);
        },
        error: (err) => {
          // Handle error
        }
      });
    }
  }

  // for testing
  successWithRatingV1(): void {
    this.sweetAlertService.successWithRatingV1(
      this.en == 'en' ? 'Request Submitted Successfully' : 'تم تقديم الطلب بنجاح',
      this.en == 'en'
        ? `Your Complaint # ${1} has been received. We will contact you shortly with further details.`
        : `تم استلام الشكوى رقم # ${1} الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.`
    );
  }

  successWithRatingV2(): void {
    const linkIcon = this.sweetAlertService.icon['link'];

    const contentHtml = this.en == 'ar' ? `
      <ul style="margin-top: 20px; margin-bottom: 10px; padding-right: 20px; line-height: 1.6; list-style-type: disc;">
        <li style="margin-bottom: 12px;">يمكنك متابعة حالة الشكوى في أي وقت من خلال خدمة <a href="services/inquiry-complaints" target="_blank" class="link-DGA" style="text-decoration: none;">الاستعلام عن شكوى</a> <img src="${linkIcon}" alt="link" style="display: inline; width: 16px; height: 15px; margin-left: 4px;"></li>
        <li>لمزيد من الدعم أو الاستفسارات، يمكنك التواصل معنا عبر الحساب الرسمي لخدمة المستفيدين <a href="https://x.com/swa_care" target="_blank" class="link-DGA" style="text-decoration: none;">@swa_care</a> <img src="${linkIcon}" alt="link" style="display: inline; width: 16px; height: 15px; margin-left: 4px;"></li>
      </ul>
    ` : `
      <ul style="margin-top: 20px; margin-bottom: 10px; padding-left: 20px; line-height: 1.6; list-style-type: disc;">
        <li style="margin-bottom: 12px;">You can track the complaint status at any time through the <a href="services/inquiry-complaints" target="_blank" class="link-DGA" style="text-decoration: none;">complaint inquiry service</a> <img src="${linkIcon}" alt="link" style="display: inline; width: 16px; height: 15px; margin-right: 4px;"></li>
        <li>For more support or inquiries, you can contact us through the official beneficiaries service account <a href="https://x.com/swa_care" target="_blank" class="link-DGA" style="text-decoration: none;">@swa_care</a> <img src="${linkIcon}" alt="link" style="display: inline; width: 16px; height: 15px; margin-right: 4px;"></li>
      </ul>
    `;

    this.sweetAlertService.successWithRating(
      this.en == 'en' ? 'Request Submitted Successfully!' : 'تم تقديم الطلب بنجاح!',
      this.en == 'en'
        ? `Your Complaint # ${1} has been received. We will contact you shortly with further details.`
        : `تم استلام الشكوى رقم # ${1} الخاص بك، سنتواصل معك قريباً لتزويدك بأي مستجدات أو معلومات إضافية.`,
      contentHtml
    );
  }
}
