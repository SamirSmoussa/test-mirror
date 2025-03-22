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
import { SaudiCityApiService } from '../../../../src/app/_shared/_services/saudi-city-api.service';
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

@Component({
  selector: 'app-dga-complaint',
  templateUrl: './dga-complaint.component.html',
  styleUrls: ['./dga-complaint.component.scss'],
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
export class DgaComplaintComponent implements OnInit {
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
  // meetingAddressAr: string = '';
  minutesOfMeeting: string = '';
  statuses: any[] = [];
  isInquiry: boolean = false;
  complaint: IComplaint | null = null;

  minLength: number | null = null;
  maxLength: number | null = null;
  selectValidation: any = null;
  excaxt: any = null;
  isNWC: boolean = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private saudiCitiesService: SaudiCitiesService,
    private saudiCityApiService: SaudiCityApiService,
    private sweetAlertService: SweetAlertService,
    private complaintService: ComplaintService,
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
      id: ['', [Validators.required]],
      beneficiaryId: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadLocations();
    this.loadCompanies();
    this.setupProvinceChangeListener();
    this.checkInquiry();
    this.statuses = this.complaintService.status;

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

  async onSubmit() {
    this.showLogo = true;

    if (this.form.valid) {
      this.isSending = true;
      const complaint: CreateComplaintDTO = {
        ...this.form.value,
      };

      // Convert string to number for comparison
      const authorityId = Number(complaint.relatedAuthorityName);

      if (authorityId === CompanyName.Others) {
        delete complaint.relatedAuthorityComplaintNumber;
      }

      try {
        // First check if complaint exists (for all authorities)
        if (complaint.relatedAuthorityComplaintNumber) {
          this.complaintService
            .checkComplaintExists(complaint.relatedAuthorityComplaintNumber)
            .pipe(
              finalize(() => {
                this.isSending = false;
                // Only hide loader if we're not proceeding to the next step
              })
            )
            .subscribe({
              next: (exists) => {
                if (exists) {
                  this.showLogo = false; // Hide loader when showing warning
                  this.sweetAlertService.warning(
                    this.en === 'en' ? 'Duplicate Complaint' : 'شكوى مكررة',
                    this.en === 'en'
                      ? `A Complaint with number #${complaint.relatedAuthorityComplaintNumber} has already been escalated.`
                      : `تم تصعيد شكوى رقم ${complaint.relatedAuthorityComplaintNumber}# مسبقاً.`,
                    this.en === 'en' ? 'OK' : 'موافق'
                  );
                  return;
                }
                // Complaint doesn't exist, proceed with normal flow
                this.proceedWithValidationAndAuth(complaint, authorityId);
              },
              error: (error) => {
                this.showLogo = false; // Hide loader on error
                this.isSending = false;
                this.sweetAlertService.error(
                  this.en === 'en' ? 'Error' : 'خطأ',
                  this.en === 'en'
                    ? 'An error occurred while checking the complaint'
                    : 'حدث خطأ أثناء التحقق من الشكوى',
                  this.en === 'en' ? 'OK' : 'موافق'
                );
              }
            });
        } else {
          // No complaint number to check, proceed with normal flow
          this.proceedWithValidationAndAuth(complaint, authorityId);
        }
      } catch (error: any) {
        this.showLogo = false; // Hide loader on error
        this.isSending = false;
        this.sweetAlertService.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? 'An error occurred while processing your request'
            : 'حدث خطأ أثناء معالجة طلبك',
          this.en === 'en' ? 'OK' : 'موافق'
        );
      }
    } else {
      this.showLogo = false; // Hide loader if form is invalid
    }
  }

  private proceedWithValidationAndAuth(complaint: CreateComplaintDTO, authorityId: number) {
    // We don't set showLogo here since it should already be true from onSubmit

    if (authorityId === CompanyName.NWC) {
      this.complaintService
        .validateComplaint(
          complaint.relatedAuthorityComplaintNumber!,
          complaint.beneficiaryIdentityNumber
        )
        .pipe(
          finalize(() => {
            // Only finalize isSending here, not showLogo yet
            this.isSending = false;
          })
        )
        .subscribe({
          next: (validationResponse) => {
            // Proceed with Nafath authentication after successful validation
            this.proceedWithNafathAuthentication(complaint);
          },
          error: (error) => {
            this.showLogo = false; // Hide loader on validation error
            console.log('Validation error:', error);
            this.handleValidationError(error);
          },
        });
    } else {
      // Skip validation for other companies and proceed directly with Nafath
      this.proceedWithNafathAuthentication(complaint);
    }
  }

  private proceedWithNafathAuthentication(complaint: CreateComplaintDTO) {
    // Don't set showLogo here, it should already be true from the calling method

    this.nafathService
      .startNafathAuthentication(complaint.beneficiaryIdentityNumber)
      .pipe(take(1))
      .subscribe({
        next: (status) => {
          switch (status) {
            case 'COMPLETED':
              // Don't hide the loader yet as we're about to submit the request
              this.submitRequest(complaint);
              break;
            case 'CANCELLED':
              this.showLogo = false; // Hide loader when authentication is canceled
              this.onAuthenticationCancelled();
              this.nafathService.showAuthenticationError(status);
              break;
            case 'EXPIRED':
            case 'NOTFOUND':
            case 'ERROR':
              this.showLogo = false; // Hide loader on authentication error
              this.nafathService.showAuthenticationError(status);
              break;
            default:
              this.showLogo = false; // Hide loader for any other status
              break;
          }
        },
        error: (error) => {
          this.showLogo = false; // Hide loader on error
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
              : 'رقم الشكوى أو رقم الهوية / الإقامة غير صحيح',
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
    this.showLogo = true; // Set loader when starting

    let query = {
      ...this.inquiryForm.value,
    };

    this.complaintService
      .getById(query.id, query.beneficiaryId)
      .pipe(
        finalize(() => {
          this.isSending = false;
          this.showLogo = false; // Always hide loader when finalized
        })
      )
      .subscribe({
        next: (res) => {
          this.complaint = res;
          this.form.patchValue(this.complaint);
        },
        error: (err) => {
          this.complaint = null;
          this.sweetAlertService.error(
            this.en === 'en' ? 'Complaint Not Found' : 'شكوى غير موجودة',
            this.en === 'en'
              ? 'We couldn\'t find the complaint you\'re looking for. Please verify and try again.'
              : 'لم نتمكن من العثور على الشكوى التي تبحث عنها. يرجى التحقق والمحاولة مرة أخرى.',
            this.en === 'en' ? 'Ok' : 'موافق'
          );
        },
      });
  }

  private submitRequest(complaint: CreateComplaintDTO) {
    this.complaintService
      .addComplaint(complaint)
      .pipe(
        finalize(() => {
          this.isSending = false;
          this.showLogo = false; // Always hide loader when finalized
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
      this.showLogo = true; // Set loader when starting the process

      const dto: ReopenComplaintDto = {
        id: this.complaint?.id,
        BeneficiaryId: this.complaint?.beneficiaryIdentityNumber,
      };

      // Nafath verification
      this.nafathService
        .startNafathAuthentication(this.complaint.beneficiaryIdentityNumber)
        .pipe(take(1))
        .subscribe({
          next: (status) => {
            switch (status) {
              case 'COMPLETED':
                console.log('Nafath verification completed ---');
                this.reOpenComplaint(dto);
                // Don't hide loader here as we're proceeding to reopen
                break;
              case 'CANCELLED':
                this.showLogo = false; // Hide loader on cancel
                this.isSending = false;
                console.log('2 ---');
                this.onAuthenticationCancelled();
                this.nafathService.showAuthenticationError(status);
                break;
              case 'EXPIRED':
              case 'NOTFOUND':
              case 'ERROR':
                this.showLogo = false; // Hide loader on error states
                this.isSending = false;
                this.nafathService.showAuthenticationError(status);
                console.log('3 ---');
                break;
              default:
                this.showLogo = false; // Hide loader on unknown states
                this.isSending = false;
                console.log('4 ---');
                break;
            }
          },
          error: (error) => {
            this.showLogo = false; // Hide loader on error
            this.isSending = false;
            this.handleError(error);
          }
        });
    }
  }

  reOpenComplaint(dto: ReopenComplaintDto) {
    this.complaintService
      .reOpenComplaint(dto)
      .pipe(
        finalize(() => {
          this.isSending = false;
          this.showLogo = false; // Always hide loader when finalized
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
    // Load provinces from the API
    this.saudiCityApiService.getProvincesForDropdown().subscribe(
      provinces => {
        this.provinces = provinces;
      },
      error => {
        console.error('Error loading provinces:', error);
        // Fallback to the old service if API fails
        const allProvinces = this.saudiCitiesService.getProvinces();
        this.provinces = allProvinces.map((province) => ({
          value: province.code,
          label: this.en === 'en' ? province.nameEn : province.nameAr,
        }));
      }
    );

    // Load all cities from the API
    this.saudiCityApiService.getCitiesForDropdown().subscribe(
      cities => {
        this.cities = cities;
      },
      error => {
        console.error('Error loading cities:', error);
        // Fallback to the old service if API fails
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
        // Fallback to the old service if API fails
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
        ? `الرقم يجب ان يكون من ${minLength} إلى ${maxLength} خانة`
        : `The number must be between ${minLength} and ${maxLength} digits`;
    } else {
      return '';
    }
  }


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
      this.excaxt = 12;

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
}
