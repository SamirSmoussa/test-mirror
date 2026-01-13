import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CheckboxInputComponent } from '../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { SaudiCitiesService } from '../../../_shared/_services/saudi-cities.service';
import { SaudiCityApiService } from '../../../_shared/_services/saudi-city-api.service';
// import { SweetAlertService } from '../../../_shared/_services/sweet-alert.service';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { LicenseService } from '../license.service';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../core/services/url.service';
import { TextInputModernTempComponent } from '../../../_shared/_forms/text-input-modern-temp/text-input-modern-temp.component';
import {
  Pattern,
  PATTERN_KEYS,
} from '../../../_shared/_helpers/pattern-validator';
import { NafathService } from '../../../_shared/_services/nafath.service';
import { take } from 'rxjs';
import { LeafletMapChooseComponent } from '../../../_shared/components/leaflet-map-choose/leaflet-map-choose.component';
import { LeafletMapComponent } from '../../../_shared/components/leaflet-map/leaflet-map.component';
import { LicensesTableComponent } from './licenses-table/licenses-table.component';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { HttpContext } from '@angular/common/http';
import { SKIP_GLOBAL_ERROR_INTERCEPTOR } from '../../../core/interceptors/skip-error-interceptor.context';

@Component({
  selector: 'app-non-network-water-license-request',
  templateUrl: './non-network-water-license-request.component.html',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
    FileDropzoneComponent,
    FormsModule,
    ReactiveFormsModule,
    DgaButtonComponent,
    DropdownInputComponent,
    DgaLoaderComponent,
    TextInputModernTempComponent, // temp input // has validation error fixes
    LeafletMapComponent,
    LeafletMapChooseComponent,
    CheckboxInputComponent,
    LicensesTableComponent,
  ],
  animations: [
    trigger('fadeInOut', [
      state(
        'void',
        style({
          opacity: 0,
          transform: 'translateY(20px)',
        })
      ),
      transition(':enter', [
        animate(
          '300ms ease-out',
          style({
            opacity: 1,
            transform: 'translateY(0)',
          })
        ),
      ]),
      transition(':leave', [
        animate(
          '200ms ease-in',
          style({
            opacity: 0,
            transform: 'translateY(10px)',
          })
        ),
      ]),
    ]),
  ],
})
export class NonNetworkWaterLicenseRequestComponent implements OnInit {
  baseUrl = environment.apiUrl;
  // ========= falgs ========
  nafathFlag: boolean = false;
  phoneNumberFlag: boolean = false;
  otpFlag: boolean = false;
  mainFormFlag: boolean = false;

  logged = false;

  // =========== Forms ======
  nafathForm: FormGroup;
  phoneForm: FormGroup;
  otpForm: FormGroup;

  // ========= switch ===============
  selectedView: 'form' | 'table' | null = null;
  // selectedView = 'table';

  showForm() {
    this.selectedView = 'form';
  }

  showTable() {
    this.selectedView = 'table';
  }

  backToForm() {
    this.mainFormFlag = true;
    this.selectedView = null;
  }
  // ===================================================================================

  language: string = $localize`:@@en:en`;
  en = $localize`:@@en:en`;
  patternKeys = PATTERN_KEYS;
  form: FormGroup;

  showLoadingLogo = false;
  useTestData = false; // test
  isSubmitting = false;

  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];
  regions: { value: string; label: string }[] = [];
  dataAccuracyChecked: boolean = false;
  dataAccuracyLabel: ILocalizedItem = {
    en: `I hereby acknowledge that I have reviewed and fully understood all requirements and regulations issued by the Saudi Water Authority. I undertake to comply with and implement them, and to abide by any future amendments or updates thereto. Furthermore, I commit to responding to all requests submitted via digital platform identified by the Authority in connection with the provision of non-networked services, whether rendered to individuals or corporate entities. I accept full legal responsibility for any breach or violation of the aforementioned obligations.`,
    ar: 'أقر بأنني اطّلعت على كافة الاشتراطات والضوابط الصادرة عن الهيئة السعودية للمياه، وقد فهمت مضمونها والتزمت بتطبيقها والعمل بموجبها، كما ألتزم بأي تحديث يصدر بخصوصها، وأتعهد بالاستجابة للطلبات الواردة عن طريق المنصة الرقمية التي تحددها الهيئة في حال ممارسة النشاط للخدمات اللاشبكية، سواءً كانت للأفراد أو الشركات، وأتحمل المسؤولية النظامية في حال المخالفة والإخلال بأي من ذلك',
  };

  dataDeclarationChecked: boolean = false;
  dataDeclarationLabel: ILocalizedItem = {
    en: `I acknowledge that I am authorized by the owner to submit this application in accordance with the applicable laws and regulations in the Kingdom of Saudi Arabia, that all submitted information and attachments have been provided with the owner’s consent, and that the Saudi Water Authority has the right to take legal action and claim compensation against me if proven otherwise.`,
    ar: 'أقر بأنني مخول من المالك لتقديم هذا الطلب وفق الأنظمة واللوائح في المملكة العربية السعودية، وأن جميع البيانات والمرفقات المقدمة تمت بموافقته ، وأنه يحق للهيئة السعودية للمياه الرجوع علي بالمطالبة القانونية والتعويض في حال ثبوت غير ذلك',
  };

  licenseTypes: { value: number; label: string }[] = [
    { value: 1, label: 'مياه صالحة للشرب' },
    { value: 2, label: 'مياه غير صالحة للشرب' },
    { value: 3, label: 'مياه معالجة' },
    { value: 4, label: 'تجميع مياه الصرف' },
  ];

  licenseTypesEn: { value: number; label: string }[] = [
    { value: 1, label: 'Potable Water' },
    { value: 2, label: 'Non-Potable Water' },
    { value: 3, label: 'Treated Water' },
    { value: 4, label: 'Wastewater Collection' },
  ];

  tankerCapacityVolumes: { value: number; label: string }[] = [];

  pageName: ILocalizedItem = {
    en: 'Non-Networked Water Services License Request (Tanker)',
    ar: 'طلب ترخيص خدمات المياه اللاشبكية (صهريج)',
  };

  headerContent: ILocalizedItem = {
    en: 'This service allows applicants to request a license for non-networked water services using tankers, including potable water, non-potable water, treated water, and wastewater collection.',
    ar: 'تتيح هذه الخدمة لمقدمي الطلب طلب ترخيص لخدمات المياه اللاشبكية باستخدام الصهاريج، بما في ذلك المياه الصالحة للشرب، والمياه غير الصالحة للشرب، والمياه المعالجة، وتجميع مياه الصرف.',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  requesterType: string = '';

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private nafathService: NafathService,
    private saudiCityApiService: SaudiCityApiService,
    private saudiCitiesService: SaudiCitiesService,
    // private sweetAlertService: SweetAlertService,
    private router: Router,
    private licenseService: LicenseService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private http: HttpClient
  ) {
    this.form = this.initForm();

    // ==================================== Forms ========================================
    this.nafathForm = this.fb.group({
      beneficiaryId: ['', [Validators.required]],
    });

    this.phoneForm = this.fb.group({
      phoneNumber: ['', [Validators.required]],
    });

    this.otpForm = this.fb.group({
      otp: ['', [Validators.required]],
    });

    // ================================================================================
  }

  // ===================== fill forms ==============================
  onQueryIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.nafathForm.get('beneficiaryId')?.setValue(input.value);
  }

  onQueryComplaintIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.phoneForm.get('phoneNumber')?.setValue(input.value);
  }

  onQueryOPTInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.otpForm.get('otp')?.setValue(input.value);
  }

  // ======================== handel form steps ============================
  currentStep = 1;

  steps = [
    this.en === 'en' ? 'Application Information' : 'إدخال بيانات الطلب',
    this.en === 'en' ? 'Contact Information' : 'إدخال بيانات الاتصال',
    this.en === 'en' ? 'Vehicle Information' : 'إدخال بيانات المركبة',
    this.en === 'en' ? 'Declaration' : 'تقديم الطلب',
  ];

  nextStep() {
    if (this.currentStep < this.steps.length) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  isStepOneValid(): boolean {
    return (
      this.form.get('licenseActivityId')?.valid &&
      this.form.get('requesterType')?.value &&
      this.form.get('NameAR')?.value &&
      // this.form.get('requesterName')?.valid &&
      this.form.get('nationalIdOrUnifiedNumber')?.valid &&
      this.form.get('region')?.valid &&
      this.form.get('city')?.valid &&
      (!this.form.get('crStatus')?.value ||
        this.form.get('crStatus')?.value === 'نشط')
    );
  }

  isStepTwoValid(): any {
    return this.form.get('contactEmail')?.valid;
  }

  isStepThreeValid(): any {
    return (
      this.form.get('vehicleSerialNumber')?.valid &&
      this.form.get('VehicleEntityID')?.value
    );
  }

  // ======================================================

  ngOnInit() {
    const expiry = sessionStorage.getItem('expiry');

    if (expiry) {
      const now = new Date().getTime();

      if (now > +expiry) {
        sessionStorage.clear();
        this.logged = false;
        this.nafathFlag = true;
        return;
      }
    }

    this.logged = sessionStorage.getItem('user') === 'logged';
    if (this.logged) {
      this.nafathFlag = false;
      this.phoneNumberFlag = false;
      this.otpFlag = false;
      this.mainFormFlag = true;
      this.fillContactData();
    } else {
      this.nafathFlag = true;
      this.phoneNumberFlag = false;
      this.otpFlag = false;
      this.mainFormFlag = false;
    }

    this.showLoadingLogo = false;
    this.setMetaTags();
    this.loadRegions();
  }

  // Method to handle toggle button
  selectEntityType(type: string) {
    this.requesterType = type;
    this.form.get('requesterType')?.setValue(type);
    this.form.get('requesterType')?.markAsTouched();

    this.updateNationalIdOrUnifiedNumberPattern(type);

    this.form.patchValue({
      NameAR: '',
      NameEN: '',
      crStatus: '',
    });
  }

  initForm() {
    return this.fb.group({
      id: [0],
      licenseActivityId: [null, Validators.required],
      requesterType: [null, Validators.required],

      requesterName: [
        null,
        [
          // Validators.required,
          Validators.pattern(Pattern.TEXT_PATTERN),
        ],
      ],
      nationalIdOrUnifiedNumber: [null, Validators.required],
      transportAuthorityPermitNumber: [
        null,
        [
          // Validators.required,
          Validators.pattern(Pattern.TRANSPORT_AUTHORITY_PERMIT_PATTERN),
        ],
      ],
      region: [null, Validators.required],
      city: [null, Validators.required],

      contactName: [
        null,
        [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      contactNationalId: [
        { value: '', disabled: true },
        Validators.pattern(Pattern.NATIONAL_ID_START_PATTERN),
      ],
      contactEmail: [
        null,
        [Validators.required, Validators.pattern(Pattern.CONTACT_EMAIL)],
      ],
      contactPhoneNumber: [{ value: '', disabled: true }, Validators.required],

      // plants: this.fb.array([]), // المورد ( الشيب أو المحطة )
      vehicles: this.fb.array([]), // Vehicle details

      // ================= additional inputs ============
      companyName: [{ value: '', disabled: true }, Validators.required],
      crStatus: [{ value: '', disabled: true }, Validators.required],
      cr: [{ value: '', disabled: true }, Validators.required],

      NameAR: [{ value: '', disabled: true }, Validators.required],
      NameEN: [{ value: '', disabled: true }, Validators.required],
      hijriBirthDate: ['', Validators.required],

      // ================ vehicle ======
      vehicleSerialNumber: [
        null,
        [Validators.required],
        // [Validators.required, Validators.pattern('^[0-9]{9}$')],
      ],

      VehicleEntityID: [{ value: '', disabled: true }],
      VehicleOperationCard: [{ value: '', disabled: true }],
      VehicleMake: [{ value: '', disabled: true }],
      VehicleModel: [{ value: '', disabled: true }],
      VehiclePlateNumber: [{ value: '', disabled: true }],
      VehicleManufacturingDate: [{ value: '', disabled: true }],
      VehicleIsActive: [{ value: null, disabled: true }],
    });
  }

  loadRegions() {
    const allRegions = this.saudiCitiesService.getProvinces();
    this.regions = allRegions.map((region) => ({
      value: region.code,
      label: this.en === 'en' ? region.nameEn : region.nameAr,
    }));
  }

  loadCities(selectedRegion: any) {
    // Don't set region to null, that's the issue!
    const regionCode = selectedRegion.value;

    // Get cities for the selected region
    const allCities = this.saudiCitiesService.getCitiesByProvince(regionCode);
    this.cities = allCities.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));

    // Enable the city dropdown and reset its value
    const cityControl = this.form.get('city');
    if (cityControl) {
      cityControl.enable();
      cityControl.setValue(null);
    }
  }

  onSubmit() {
    if (!this.form.valid) {
      this.showLoadingLogo = true;
      this.isSubmitting = true;
      // this.startAuth();
    } else {
      // Mark all form controls as touched to show validation errors
      this.markFormGroupTouched(this.form);

      console.log('Form else:', this.form);

      // this.sweetAlertService.warning(
      //   this.en === 'en' ? 'Warning' : 'تنبيه',
      //   this.en === 'en'
      //     ? 'Please fill in all required fields correctly'
      //     : 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح',
      //   this.en === 'en' ? 'OK' : 'موافق'
      // );
    }
  }

  // ============================= Nafath ===================
  startAuth() {
    const expiryTime = new Date().getTime() + 60 * 60 * 1000;
    const formValue = this.nafathForm.value;
    const contactNationalId = formValue.beneficiaryId;
    this.showLoadingLogo = true;

    this.nafathService
      .startNafathAuthentication(contactNationalId)
      .pipe(take(1))
      .subscribe((status) => {
        this.showLoadingLogo = false;
        switch (status) {
          case 'COMPLETED':
            console.log('Nafath verification completed ---');
            console.log('1 ---');
            this.showLoadingLogo = false;
            this.nafathFlag = false;
            sessionStorage.setItem('user', 'logged');
            sessionStorage.setItem('userID', contactNationalId);
            sessionStorage.setItem('expiry', expiryTime.toString());

            this.checkPhoneExist().subscribe({
              next: (res) => {
                if (res.data.hasMobileNumber) {
                  this.mainFormFlag = true;
                  this.logged = true;
                  sessionStorage.setItem('userPhone', res.data.mobileNumber);
                } else {
                  this.phoneNumberFlag = true;
                }
              },
              error: () => {
                this.showLoadingLogo = false;
                this.stepOneStatus = 'error';
              },
            });

            break;
          case 'CANCELLED':
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            console.log('2 ---');
            this.nafathService.showAuthenticationError(status);

            break;
          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            this.nafathService.showAuthenticationError(status);
            console.log('3 ---');
            break;

          default:
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            console.log('4 ---');
            break;
        }
      });
  }

  checkPhoneExist() {
    return this.http.get<any>(
      this.baseUrl +
        '/api/NonNetworkWaterLicenseAutomation/check-mobile-exists/' +
        this.nafathForm.value.beneficiaryId
    );
  }

  // =========================== Phone Number ============================
  sendPhoneNumber() {
    sessionStorage.setItem(
      'userPhone',
      this.phoneForm.get('phoneNumber')?.value
    );

    const body = {
      nationalId: this.nafathForm.get('beneficiaryId')?.value,
      phoneNumber: this.phoneForm.get('phoneNumber')?.value,
    };

    this.showLoadingLogo = true;
    this.http
      .post(
        this.baseUrl +
          '/api/NonNetworkWaterLicenseAutomation/send-mobile-verification',
        body
      )
      .subscribe({
        next: (res) => {
          this.showLoadingLogo = false;
          this.phoneNumberFlag = false;
          this.otpFlag = true;
        },
        error: (err) => console.error('Error', err),
      });
  }

  // =========================== Verify OTP ==============================
  verifyOTP() {
    const body = {
      nationalId: this.nafathForm.get('beneficiaryId')?.value,
      phoneNumber: this.phoneForm.get('phoneNumber')?.value,
      otp: this.otpForm.get('otp')?.value,
    };

    this.http
      .post(
        this.baseUrl +
          '/api/NonNetworkWaterLicenseAutomation/verify-mobile-otp',
        body
      )
      .subscribe({
        next: (res) => {
          console.log('verify otp', res);
          this.otpFlag = false;
          this.mainFormFlag = true;
          this.logged = true;
          this.fillContactData();
        },
        error: (err) => console.error('Error', err),
      });
  }
  // =========================== Checks ==============================
  fillContactData() {
    const userID = sessionStorage.getItem('userID');
    const userPhone = sessionStorage.getItem('userPhone');

    if (userID) {
      this.form.get('contactNationalId')?.enable();
      this.form.patchValue({ contactNationalId: userID });
      this.form.get('contactNationalId')?.disable();
    }

    if (userPhone) {
      this.form.get('contactPhoneNumber')?.enable();
      this.form.patchValue({ contactPhoneNumber: userPhone });
      this.form.get('contactPhoneNumber')?.disable();
    }
  }

  // --------------- user
  day = '';
  month = '';
  year = '';

  isHijriDateValid = false;
  finalHijriDate!: string;

  onDayChange(value: string) {
    this.day = value.replace(/\D/g, '');
    this.validateHijriDate();
  }

  onMonthChange(value: string) {
    this.month = value.replace(/\D/g, '');
    this.validateHijriDate();
  }

  onYearChange(value: string) {
    this.year = value.replace(/\D/g, '');
    this.validateHijriDate();
  }

  validateHijriDate() {
    const dayValid =
      this.day.length >= 1 &&
      this.day.length <= 2 &&
      +this.day >= 1 &&
      +this.day <= 30;

    const monthValid =
      this.month.length >= 1 &&
      this.month.length <= 2 &&
      +this.month >= 1 &&
      +this.month <= 12;

    const yearValid = this.year.length === 4;

    this.isHijriDateValid = dayValid && monthValid && yearValid;
  }

  buildHijriDate() {
    const d = this.day.padStart(2, '0');
    const m = this.month.padStart(2, '0');

    this.finalHijriDate = String(`${this.year}${m}${d}`);

    // مثال تخزينه في الفورم
    this.form.get('hijriBirthDate')?.setValue(this.finalHijriDate);
  }

  stepOneRes: string = '';
  stepOneStatus: 'success' | 'error' | null = null;

  checkPersonData() {
    this.buildHijriDate();

    const body = {
      nationalId: this.form.get('nationalIdOrUnifiedNumber')?.value,
      birthdate: this.finalHijriDate,
    };

    this.showLoadingLogo = true;
    this.http
      .post<any>(
        this.baseUrl + '/api/NonNetworkWaterLicenseAutomation/get-user-info',
        body,
        {
          context: new HttpContext().set(SKIP_GLOBAL_ERROR_INTERCEPTOR, true),
        }
      )
      .subscribe({
        next: (res) => {
          this.showLoadingLogo = false;
          if (res.isSuccess) {
            // ✅ نجاح
            this.stepOneRes = 'تم استرجاع البيانات بنجاح';
            this.stepOneStatus = 'success';

            this.form.patchValue({
              NameAR: res.data.fullNameAR,
              NameEN: res.data.fullNameEN,
              crStatus: '',
            });
          } else {
            // ❌ فشل
            this.stepOneRes =
              'تعذر التحقق من البيانات المدخلة. يرجى إدخال رقم الهوية/الإقامة وتاريخ الميلاد الهجري  بالشكل الصحيح';
            // this.stepOneRes = res.messageAr;
            this.stepOneStatus = 'error';
          }
        },
        error: (err) => {
          this.showLoadingLogo = false;
          console.error('Error', err);

          this.stepOneStatus = 'error';

          switch (err.status) {
            case 500:
              this.stepOneRes = 'حدث خطأ، حاول مرة أخرى';
              break;

            case 404:
              this.stepOneRes = 'البيانات غير موجودة';
              break;

            case 400:
              // this.stepOneRes = err.error?.messageAr || 'بيانات غير صحيحة';
              this.stepOneRes = 'بيانات غير صحيحة';
              break;

            case 401:
            case 403:
              this.stepOneRes = 'غير مصرح لك بتنفيذ هذه العملية';
              break;

            default:
              this.stepOneRes = 'حدث خطأ غير متوقع';
              break;
          }
        },
      });

    setTimeout(() => {
      this.stepOneRes = '';
      this.stepOneStatus = null;
    }, 5000);
  }

  // ------------ entity
  checkEntityData() {
    this.showLoadingLogo = true;
    this.http
      .get<any>(
        this.baseUrl +
          '/api/NonNetworkWaterLicenseAutomation/cr-basic-info/' +
          this.form.value.nationalIdOrUnifiedNumber,
        {
          context: new HttpContext().set(SKIP_GLOBAL_ERROR_INTERCEPTOR, true),
        }
      )
      .subscribe({
        next: (res) => {
          this.showLoadingLogo = false;
          if (res.entityFullNameAr) {
            // ✅ نجاح
            this.stepOneRes = 'تم استرجاع البيانات بنجاح';
            this.stepOneStatus = 'success';

            this.form.patchValue({
              NameAR: res.entityFullNameAr,
              crStatus: res.crStatusDescAr,
            });
          } else {
            // ❌ فشل
            this.stepOneRes =
              'تعذر التحقق من البيانات المدخلة. يرجى إدخال البيانات بالشكل الصحيح';
            this.stepOneStatus = 'error';
          }
        },
        error: (err) => {
          this.showLoadingLogo = false;
          this.stepOneStatus = 'error';

          switch (err.status) {
            case 500:
              this.stepOneRes = 'حدث خطأ، حاول مرة أخرى';
              break;

            case 404:
              this.stepOneRes = 'بيانات المنشأة غير موجودة';
              break;

            case 400:
              // this.stepOneRes = err.error?.messageAr || 'بيانات غير صحيحة';
              this.stepOneRes = 'بيانات غير صحيحة';
              break;

            case 401:
            case 403:
              this.stepOneRes = 'غير مصرح لك بتنفيذ هذه العملية';
              break;

            default:
              this.stepOneRes = 'حدث خطأ غير متوقع';
              break;
          }
        },
      });

    setTimeout(() => {
      this.stepOneRes = '';
      this.stepOneStatus = null;
    }, 5000);
  }

  // ====================== vehicle
  stepThreeRes: string = '';
  stepThreeStatus: 'success' | 'error' | null = null;

  checkVehicle() {
    const body = {
      sequenceNumber: this.form.get('vehicleSerialNumber')?.value,
      NationalId: this.form.get('nationalIdOrUnifiedNumber')?.value,
    };

    this.showLoadingLogo = true;
    this.http
      .post<any>(
        this.baseUrl +
          '/api/NonNetworkWaterLicenseAutomation/validate-transport-permit/',
        body,
        {
          context: new HttpContext().set(SKIP_GLOBAL_ERROR_INTERCEPTOR, true),
        }
      )
      .subscribe({
        next: (res) => {
          this.showLoadingLogo = false;
          if (res.isValid) {
            // ✅ نجاح
            // this.stepThreeRes = 'تم استرجاع بيانات بطاقة التشغيل بنجاح';
            this.stepThreeRes = 'تم استرجاع بيانات المركبة بنجاح';
            this.stepThreeStatus = 'success';

            this.form.patchValue({
              VehicleEntityID: res.unifiedNationalNumber,
              VehicleOperationCard: res.operationCardNumber,
              plate: res.plate,
              VehiclePlateNumber: res.plateNumber,
              VehicleManufacturingDate: res.year,
              VehicleModel: res.model,
              VehicleMake: res.brand,
              VehicleIsActive: res.isActive,
            });
          } else {
            // ❌ فشل منطقي من الباك اند
            this.stepThreeRes =
              'تعذر التحقق من البيانات المدخلة. يرجى إدخال البيانات بالشكل الصحيح';
            this.stepThreeStatus = 'error';
          }
        },
        error: (err) => {
          this.showLoadingLogo = false;

          this.stepThreeStatus = 'error';

          switch (err.status) {
            case 500:
              this.stepThreeRes = 'حدث خطأ، حاول مرة أخرى';
              break;

            case 404:
              this.stepThreeRes = 'بيانات المركبة غير موجودة';
              break;

            case 400:
              this.stepThreeRes =
                err.error?.messageAr || 'رقم المركبة غير صحيح';
                // 'بيانات المركبة غير موجودة';
              break;

            case 401:
            case 403:
              this.stepThreeRes = 'غير مصرح لك بتنفيذ هذه العملية';
              break;

            default:
              this.stepThreeRes = 'حدث خطأ غير متوقع';
              break;
          }
        },
      });

    setTimeout(() => {
      this.stepThreeRes = '';
      this.stepThreeStatus = null;
    }, 10000);
  }

  // ==================================== End Checks ==========================

  onAuthenticationSuccess() {
    // Handle successful authentication
    console.log('Authentication successful');
    this.postRequest();
  }

  // ========================= Send the Form =================
  postRequest() {
    // this.isSubmitting = true;
    this.showLoadingLogo = true;
    const formValue = this.form.value;

    // Handle form submission
    console.log('Form submitted:', this.form.value);

    const vehicles =
      formValue.vehicles?.map((vehicle: Vehicle) => {
        return {
          ...vehicle,
        };
      }) || [];

    // Find the selected license type to get the name in both languages
    const selectedLicenseId = formValue.licenseActivityId;
    const licenseTypeAr =
      this.licenseTypes.find((type) => type.value === selectedLicenseId)
        ?.label || null;
    const licenseTypeEn =
      this.licenseTypesEn.find((type) => type.value === selectedLicenseId)
        ?.label || null;

    // Prepare the request model
    const requestModel: CreateNonNetworkWaterLicenseRequest = {
      ...formValue,
      licenseActivityNameAr: licenseTypeAr,
      licenseActivityNameEn: licenseTypeEn,
      // plantsJson: JSON.stringify(plants),
      vehiclesJson: JSON.stringify(vehicles),
    };

    console.log('model data', requestModel);

    this.licenseService
      .createNonNetworkWaterLicenseRequest(requestModel)
      .subscribe({
        next: (response: any) => {
          this.isSubmitting = false;
          this.showLoadingLogo = false;

          console.log('response', response);

          // this.sweetAlertService.successWithRating(
          //   this.en === 'en'
          //     ? 'Request Submitted Successfully'
          //     : 'تم تقديم الطلب بنجاح',
          //   this.en === 'en'
          //     ? 'Your license request of non-networked water services for ' +
          //         licenseTypeEn +
          //         ' has been received, request number is: ' +
          //         response
          //     : 'تم استلام طلب ترخيص خدمات المياه اللاشبكية لنوع ' +
          //         licenseTypeAr +
          //         '، رقم الطلب هو: ' +
          //         response
          // );

          // this.resetForm();
          this.router.navigate([
            '/services/request-non-networked-water-license',
          ]);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.showLoadingLogo = false;

          console.group('API ERROR 🔴');
          console.log('Full Error:', err);
          console.log('Message:', err.message);
          console.log('Stack:', err.stack);
          console.groupEnd();

          const isRequestExists =
            (err.message && err.message.includes('400')) ||
            (err.message && err.message.toLowerCase().includes('exists'));

          // if (isRequestExists) {
          //   this.sweetAlertService.warning(
          //     this.en == 'en'
          //       ? 'Cannot request this service'
          //       : 'لا يمكن بدء الخدمة',
          //     this.en == 'en' ? 'A request already exists' : 'يوجد طلب بالفعل',
          //     this.en == 'en' ? 'Ok' : 'موافق'
          //   );
          // } else {
          //   this.sweetAlertService.error(
          //     this.en === 'en' ? 'Alert' : 'تنبيه',
          //     this.en === 'en' ? 'Error occurred!' : 'حدث خطأ!',
          //     this.en === 'en' ? 'Ok' : 'موافق'
          //   );
          // }
        },
      });
  }

  // ================================================================================
  showPopup = false;

  closeAndRedirect() {
    this.showPopup = false;
    this.showTable();
  }

  isSuccess = false;
  isApproved = false;

  requestNumber: string | null = null;
  rejectionMessage = '';
  validationErrors: string[] = [];

  createL() {
    const formValue = this.form.getRawValue();

    const body = {
      licenseActivityId: this.form.value.licenseActivityId,
      requesterName: formValue.NameAR,
      nationalIdOrUnifiedNumber: formValue.nationalIdOrUnifiedNumber,
      region: this.form.value.region,
      city: this.form.value.city,
      contactName: formValue.NameAR,
      contactNationalId: formValue.contactNationalId,
      contactEmail: this.form.value.contactEmail,
      contactPhoneNumber: formValue.contactPhoneNumber,
      commercialRegistrationNumber: formValue.nationalIdOrUnifiedNumber,
      tankerSequenceNumber: this.form.value.vehicleSerialNumber,
      acceptTermsAndConditions: true,
      birthdate: this.form.value.hijriBirthDate,
    };

    this.showLoadingLogo = true;
    this.http
      .post<any>(
        `${this.baseUrl}/api/NonNetworkWaterLicenseAutomation/create-automated`,
        body
      )
      .subscribe({
        next: (res) => {
          this.showLoadingLogo = false;
          this.showPopup = true;
          this.requestNumber = res.requestNumber;
          this.isSuccess = true;

          if (res.status === 3) {
            this.isApproved = true;
          }
        },
        error: () => {
          this.showLoadingLogo = false;
          this.showPopup = true;
          this.isSuccess = false;
          this.rejectionMessage = 'حدث خطأ غير متوقع';
        },
      });
  }

  // ====================================================================================
  resetForm() {
    this.form = this.initForm();
    this.form.get('requesterType')?.setValue(null);
  }

  updateNationalIdOrUnifiedNumberPattern(requesterType: string) {
    // Update the nationalIdOrUnifiedNumber field validation based on requester type
    const nationalIdControl = this.form.get('nationalIdOrUnifiedNumber');
    if (nationalIdControl) {
      if (requesterType === 'person') {
        nationalIdControl.setValidators([
          Validators.required,
          Validators.pattern(Pattern.NATIONAL_ID_START_PATTERN),
        ]);
      } else if (requesterType === 'establishment') {
        nationalIdControl.setValidators([
          Validators.required,
          Validators.pattern(Pattern.UNIFIED_NUMBER_START_PATTERN),
        ]);
      }
      nationalIdControl.updateValueAndValidity();
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        for (let i = 0; i < control.length; i++) {
          const arrayControl = control.at(i);
          if (arrayControl instanceof FormGroup) {
            this.markFormGroupTouched(arrayControl);
          } else {
            arrayControl.markAsTouched();
          }
        }
      }
    });
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Non-Networked Water Services License Request (Tanker)'
        : 'الهيئة السعودية للمياه | طلب ترخيص خدمات المياه الاشبكية (صهريج)';
    const description =
      this.en === 'en'
        ? 'Non-Networked Water Services License Request (Tanker)'
        : 'الهيئة السعودية للمياه | طلب ترخيص خدمات المياه الاشبكية (صهريج)';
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
          ? 'Saudi Water Authority, SWA, License ,Request'
          : 'الهيئة السعودية للمياه, SWA, طلب ,ترخيص',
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
}

export interface CreateNonNetworkWaterLicenseRequest {
  id?: number;
  // requesterType: string;

  // activity info
  licenseActivityId: string;
  licenseActivityNameAr: string;
  licenseActivityNameEn: string;

  // contact info
  contactName: string;
  contactNationalId: string;
  contactPhoneNumber: string;
  contactEmail: string;

  // establishment info
  requesterName: string;
  nationalIdOrUnifiedNumber: string;
  region: string;
  city: string;

  // info
  transportAuthorityPermitNumber: string;
  tankerCapacity?: number;

  // Json
  // plantsJson?: string;
  vehiclesJson?: string;
}

interface Vehicle {
  plateNumber: string;
  manufacturingDate: string;
  // chassisNumber: string;
  serialNumber: string;
  // accessPointNumber: string;
  ownerName: string;
  authorizedDriver: string;
  authorizationReason: string;
  tankerCapacity: number;
}
