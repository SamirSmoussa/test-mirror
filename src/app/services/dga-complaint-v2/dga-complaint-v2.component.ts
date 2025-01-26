import { EscalationsService } from './../../_shared/_services/escalations.service';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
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
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Meta, Title, Title as TitleService } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { finalize, take } from 'rxjs';
import { validators } from 'sitemap';
import { VisitPresidentRequest } from '../../../../src/app/_shared/_models/visit-president-request';
import {
  CompaniesService,
  CompanyName,
} from '../../../../src/app/_shared/_services/companies.service';
import { NafathService } from '../../../../src/app/_shared/_services/nafath.service';
import { SaudiCitiesService } from '../../../../src/app/_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../../../src/app/_shared/_services/sweet-alert.service';
import { UrlService } from '../../../../src/services/url.service';
import {
  ILink,
  IPreviousRoutes,
} from '../../../../src/app/_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../src/app/_shared/_models/ILocalizedItem.interface';
import { ComplaintService } from '../../../../src/app/_shared/_services/complaint.service';
import {
  CreateComplaintDTO,
  IComplaint,
  ReopenComplaintDto,
} from '../../../../src/app/_shared/_models/IComplaint.interface';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DgaButtonComponent } from '../../_shared/dga-components/dga-button/dga-button.component';
import { exactLengthValidator } from '../../_shared/_forms/custom-validation/phoneNumberValidator';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';
// import { remove } from 'cheerio/dist/commonjs/api/manipulation';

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
    DgaLoaderComponent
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
    en: 'Complaint escalation service (v2)',
    ar: '(v2) خدمة تصعيد الشكوى',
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
  // meetingAddressAr: string = '';
  minutesOfMeeting: string = '';
  statuses: any[] = [];
  isInquiry: boolean = false;
  complaint: any | null = null;

  minLength: number | null = null;
  maxLength: number | null = null;
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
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
  }

  ngOnInit(): void {
    this.loadLocations();
    this.loadCompanies();
    this.setupProvinceChangeListener();
    this.checkInquiry();
    this.statuses = this.escalationsService.status;

    // Listen to changes on relatedAuthorityName field
    this.form.get('relatedAuthorityName')?.valueChanges.subscribe((value) => {
      const complaintNumberControl = this.form.get(
        'relatedAuthorityComplaintNumber'
      );

      if (value === 3) {
        // Remove any validators on relatedAuthorityComplaintNumber if value is 3
        complaintNumberControl?.setValue(12);
        complaintNumberControl?.clearValidators();
      } else {
        // Re-add the required validator otherwise
        complaintNumberControl?.setValidators(Validators.required);
      }
      // Update validation status
      complaintNumberControl?.updateValueAndValidity();
    });
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }
  checkInquiry() {
    if (this.router.url.includes('inquiry')) {
      this.isInquiry = true;
      this.pageName = {
        ar: 'خدمة الاستعلام عن الشكوى (v2)',
        en: 'Complaint inquiry service (v2)',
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


  async onSubmit() {
    console.log("this.form.valid", this.form.valid);
    if (this.form.valid) {
      this.isSending = true;
      const complaint: CreateComplaintDTO = {
        ...this.form.value,
      };
      this.escalationsService.addComplaint(complaint).subscribe({
        next: (response) => {
          this.isSending = false;
          this.sweetAlertService.success(
            this.en === 'en' ? 'Success' : 'نجاح',
            this.en === 'en'
              ? 'Your complaint has been sent successfully'
              : 'تم ارسال شكوىك بنجاح',
            'success'
          );
          this.form.reset();
        },
        error: (error) => {
          this.isSending = false;
          this.sweetAlertService.error(
            this.en === 'en' ? 'An error occurred' : 'حدث خطأ',
            error.error?.message || (this.en === 'en' ? 'Something went wrong' : 'حدث خطأ ما'),
            this.en === 'en' ? 'Close' : 'اغلاق'
          );
        },

      })
    }
  }
  // async onSubmit() {
  //   if (this.form.valid) {
  //     this.isSending = true;
  //     const complaint: CreateComplaintDTO = {
  //       ...this.form.value,
  //     };

  //     // Convert string to number for comparison
  //     const authorityId = Number(complaint.relatedAuthorityName);

  //     if (authorityId === CompanyName.Others) {
  //       delete complaint.relatedAuthorityComplaintNumber;
  //     }

  //     try {
  //       // First check if complaint exists (for all authorities)
  //       if (complaint.relatedAuthorityComplaintNumber) {
  //         this.escalationsService
  //           .checkComplaintExists(complaint.relatedAuthorityComplaintNumber)
  //           .pipe(
  //             finalize(() => {
  //               this.isSending = false;
  //             })
  //           )
  //           .subscribe({
  //             next: (exists) => {
  //               if (exists) {
  //                 this.sweetAlertService.warning(
  //                   this.en === 'en' ? 'Duplicate Complaint' : 'شكوى مكررة',
  //                   this.en === 'en'
  //                     ? `A Complaint with number #${complaint.relatedAuthorityComplaintNumber} has already been escalated.`
  //                     : `تم تصعيد شكوى رقم ${complaint.relatedAuthorityComplaintNumber}# مسبقاً.`,
  //                   this.en === 'en' ? 'OK' : 'موافق'
  //                 );
  //                 // this.sweetAlertService.warning(
  //                 //   this.en === 'en' ? 'Duplicate Complaint' : 'شكوى مكررة',
  //                 //   this.en === 'en'
  //                 //     ? `A Complaint with number #${complaint.relatedAuthorityComplaintNumber} has already been escalated. Please check your existing complaints or contact support if you need assistance.`
  //                 //     : `تم تصعيد شكوى رقم ${complaint.relatedAuthorityComplaintNumber}# مسبقاً. يرجى مراجعة الشكاوى المقدمة أو التواصل مع الدعم إذا كنت بحاجة إلى مساعدة.`,
  //                 //   this.en === 'en' ? 'OK' : 'موافق'
  //                 // );
  //                 return;
  //               }
  //               // Complaint doesn't exist, proceed with normal flow
  //               this.proceedWithValidationAndAuth(complaint, authorityId);
  //             },
  //             error: (error) => {
  //               this.showLogo = false;
  //               this.isSending = false;
  //               this.sweetAlertService.error(
  //                 this.en === 'en' ? 'Error' : 'خطأ',
  //                 this.en === 'en'
  //                   ? 'An error occurred while checking the complaint'
  //                   : 'حدث خطأ أثناء التحقق من الشكوى',
  //                 this.en === 'en' ? 'OK' : 'موافق'
  //               );
  //             }
  //           });
  //       } else {
  //         // No complaint number to check, proceed with normal flow
  //         this.proceedWithValidationAndAuth(complaint, authorityId);
  //       }
  //     } catch (error: any) {
  //       this.showLogo = false;
  //       this.isSending = false;
  //       this.sweetAlertService.error(
  //         this.en === 'en' ? 'Error' : 'خطأ',
  //         this.en === 'en'
  //           ? 'An error occurred while processing your request'
  //           : 'حدث خطأ أثناء معالجة طلبك',
  //         this.en === 'en' ? 'OK' : 'موافق'
  //       );
  //     }
  //   }
  // }

  private proceedWithValidationAndAuth(complaint: CreateComplaintDTO, authorityId: number) {
    // Check if it's National Water Company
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
            // Proceed with Nafath authentication after successful validation
            this.proceedWithNafathAuthentication(complaint);
          },
          error: (error) => {
            this.showLogo = false;
            console.log('Validation error:', error);
            this.handleValidationError(error);
          },
        });
    } else {
      // Skip validation for other companies and proceed directly with Nafath
      this.proceedWithNafathAuthentication(complaint);
    }
  }

  // Add these helper methods
  private proceedWithNafathAuthentication(complaint: CreateComplaintDTO) {
    this.showLogo = true;
    this.nafathService
      .startNafathAuthentication(complaint.beneficiaryIdentityNumber)
      .pipe(take(1))
      .subscribe({
        next: (status) => {
          switch (status) {
            case 'COMPLETED':
              this.submitRequest(complaint);
              break;
            case 'CANCELLED':
              this.showLogo = false;
              this.onAuthenticationCancelled();
              this.nafathService.showAuthenticationError(status);
              break;
            case 'EXPIRED':
            case 'NOTFOUND':
            case 'ERROR':
              this.showLogo = false;
              this.nafathService.showAuthenticationError(status);
              break;
            default:
              this.showLogo = false;
              break;
          }
        },
        error: (error) => {
          this.showLogo = false;
          this.handleError(error);
        },
      });
  }

  private handleValidationError(error: any) {
    const errorResponse = error.error;

    if (errorResponse && errorResponse.title) {
      switch (errorResponse.title) {
        case 'Ineligible Complaint':
          this.sweetAlertService.error(
            this.en === 'en' ? 'Invalid Complaint' : 'شكوى غير صالحة',
            this.en === 'en'
              ? 'The complaint type is not eligible for escalation'
              : 'نوع الشكوى غير مؤهل للتصعيد',
            this.en === 'en' ? 'OK' : 'موافق'
          );
          break;

        case 'Invalid Data':
          this.sweetAlertService.error(
            this.en === 'en' ? 'Invalid Data' : 'بيانات غير صحيحة',
            this.en === 'en'
              ? errorResponse.detail ||
              'Complaint number or National ID is invalid'
              : 'رقم الشكوى أو رقم الهوية غير صحيح',
            this.en === 'en' ? 'OK' : 'موافق'
          );
          break;

        case 'Timeframe Exceeded':
          this.sweetAlertService.error(
            this.en === 'en' ? 'Time Limit Exceeded' : 'تجاوز المدة المسموحة',
            this.en === 'en'
              ? 'The complaint is outside the allowed 30-day window'
              : 'تجاوزت الشكوى المدة المسموحة (30 يوم)',
            this.en === 'en' ? 'OK' : 'موافق'
          );
          break;

        default:
          this.sweetAlertService.error(
            this.en === 'en' ? errorResponse.title : 'خطأ في التحقق',
            this.en === 'en'
              ? errorResponse.detail ||
              'An error occurred while validating the complaint'
              : 'حدث خطأ أثناء التحقق من الشكوى',
            this.en === 'en' ? 'OK' : 'موافق'
          );
      }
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

  inquiryComplaint() {
    if (this.inquiryForm.invalid) return;
    this.isSending = true;
    let query = {
      ...this.inquiryForm.value,
    };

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


      })


  }

  private submitRequest(complaint: CreateComplaintDTO) {
    this.escalationsService
      .addComplaint(complaint)
      .pipe(
        finalize(() => {
          this.isSending = false;
        })
      )
      .subscribe({
        next: (res) => {
          this.sweetAlertService.successWithRating(
            this.en == 'en'
              ? 'Request Submitted Successfully'
              : 'تم تقديم الطلب بنجاح',
            this.en == 'en'
              ? `Your Complaint  # ${res.id} has been received. We will contact you shortly with further details.`
              : `تم استلام  الشكوى رقم # ${res.id} الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.`
          );

          this.resetForm();
          this.router.navigate(['/escalate-complaints-request']);
        },
        error: (err) => {
          this.sweetAlertService.error(
            this.en === 'en' ? 'Alert' : 'تنبيه',
            this.en === 'en' ? 'Error occured!' : 'حدث خطأ!',
            this.en === 'en' ? 'Ok' : 'موافق'
          );
        },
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

      // Nafath verification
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
      // Handle other types of errors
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
    const allProvinces = this.saudiCitiesService.getProvinces();
    this.provinces = allProvinces.map((province) => ({
      value: province.code,
      label: this.en === 'en' ? province.nameEn : province.nameAr,
    }));

    const allCities = this.saudiCitiesService.getAllCities();
    this.cities = allCities.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));
  }
  loadCompanies() {
    this.companies = this.companyService.getCompaniesOptions(
      this.en == 'en' ? 'en' : 'ar'
    );
    this.companies = this.companies.filter(
      (company) => company.value == '1'
    )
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
    const citiesInProvince =
      this.saudiCitiesService.getCitiesByProvince(provinceCode);
    this.cities = citiesInProvince.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));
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
    // Handle successful authentication
    console.log('Authentication successful');
    // You can emit an event or call a parent component method here
  }

  onAuthenticationCancelled() {
    // Handle cancelled authentication
    console.log('Authentication cancelled by user');

    // You can emit an event or call a parent component method here
  }

  onAuthenticationFailure(reason: string) {
    // Handle authentication failure
    console.log('Authentication failed:', reason);
    this.handleError(reason);
    // You can emit an event or call a parent component method here
  }

  shouldShowComplaintNumber(): boolean {
    const complainRelatedAuthorityName = this.form.get(
      'complainRelatedAuthorityName'
    )?.value;
    this.onOthers = true;
    return complainRelatedAuthorityName != 3;
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Request to escalate complaints'
        : 'الهيئة السعودية للمياه | طلب تصعيد الشكاوى';
    const description =
      this.en === 'en'
        ? 'This platform allows all beneficiaries to escalate water and sanitation complaints against service providers in the event of dissatisfaction with the service.'
        : 'تتيح هذه المنصة لجميع المستفيدين تصعيد شكاوى المياه والصرف الصحي على مقدمي الخدمة في حال عدم الرضا على الخدمة.';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Escalate ,complaints'
          : 'الهيئة السعودية للمياه, SWA, شكوى ,تقديم',
    });

    this.metaService.updateTag({ name: 'description', content: description });

    // Set Open Graph meta tags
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

    // Set Twitter card meta tags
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

      // Add minLength and maxLength if not null
      if (this.minLength != null) {
        validators.push(Validators.minLength(this.minLength));
      }
      if (this.maxLength != null) {
        validators.push(Validators.maxLength(this.maxLength));
      }

      // Add required only if value != 3
      if (value != 3) {
        validators.push(Validators.required);
      }

      control.setValidators(validators);
      control.updateValueAndValidity(); // Apply new validators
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
            }
            else {
              item.disabledMsg = '';
              item.disabled = false;
            }

            return { value: item.id, label: item.id + ' - ' + item.title.substring(0, 20) + (item.title.length > 20 ? '...' : ''), creationDate: item.creationDate, disabled: item.disabled, disabledMsg: item.disabledMsg };

          });

          console.log(this.complaintList);


        },
        error: (err) => {

        }
      });

    }
  }
}
