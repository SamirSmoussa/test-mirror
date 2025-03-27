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
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title, Title as TitleService } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { debounceTime, distinctUntilChanged, filter, map, Subject, take, takeUntil } from 'rxjs';
import { validators } from 'sitemap';
import { VisitPresidentRequest } from '../../../../src/app/_shared/_models/visit-president-request';
import { CompaniesService } from '../../../../src/app/_shared/_services/companies.service';
import { NafathService } from '../../../../src/app/_shared/_services/nafath.service';
import { SaudiCitiesService } from '../../../../src/app/_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../../../src/app/_shared/_services/sweet-alert.service';
import { VisitPresidentService } from '../../../../src/app/_shared/_services/visit-president.service';
import { UrlService } from '../../core/services/url.service';
import { ILink, IPreviousRoutes } from '../../../../src/app/_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../src/app/_shared/_models/ILocalizedItem.interface';
import { DgaPageContainerComponent } from "../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { DgaToggleButtonGroupComponent } from "../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component";
import { TextInputModernComponent2 } from "../../_shared/_forms/text-input-modern2/text-input-modern.component2";
import { DropdownInputComponent } from "../../_shared/_forms/dropdown-input/dropdown-input.component";
import { FileDropzoneComponent } from "../../_shared/_forms/file-dropzone/file-dropzone.component";
import { CheckboxInputComponent } from "../../_shared/_forms/checkbox-input/checkbox-input.component";
import { ComplaintService } from '../../features/complaint-v1/services/complaint.service';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';
import { SaudiCityApiService } from '../../_shared/_services/saudi-city-api.service';

@Component({
  selector: 'app-dga-visit-president',
  templateUrl: './dga-visit-president.component.html',
  styleUrls: ['./dga-visit-president.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    DgaToggleButtonGroupComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
    FileDropzoneComponent,
    CheckboxInputComponent,
    FormsModule,
    ReactiveFormsModule,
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
export class DgaVisitComponent implements OnInit {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;
  hasMetRelevantParty?: boolean = false;
  presentOfRelevantParty?: boolean = false;
  agreementChecked: boolean = false;
  dataAccuracyChecked: boolean = false;
  previousProvinceCode?: any;
  onOthers: boolean = false;
  title: string =
    this.en === 'en'
      ? 'Request an Appointment with the President of the Saudi Water Authority'
      : 'طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه';
  showLogo = false;

  headerContent: ILocalizedItem = {
    en: 'Contact the President',
    ar: 'التواصل هو ركيزة أعمالنا، ونسعى دائمًا إلى الارتقاء بجودة آليات التواصل مع المستفيدين في قطاع المياه، ولتعزيز التواصل، تم إتاحة خدمة مقابلة معالي رئيس الهيئة السعودية للمياه، حرصًا على تلقي استفساراتكم واقتراحاتكم بشكل مباشر.',
  };

  isBodyOverlapped: boolean = true;
  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },
    {
      title: { en: 'Contact the President', ar: 'تواصل مع معالي الرئيس' },
      link: { path: '/request-visit' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Request an Appointment with the President of the Saudi Water Authority',
    ar: 'طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه',
  };

  serviceData: any[] = [];
  filterdService: any[] = [];
  visitType: string = 'On-Site';
  form: FormGroup;
  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];
  showOnBehalf = false;
  visit: VisitPresidentRequest | undefined;
  companies: { value: string; label: string }[] = [];

  requestType: string = '';
  // requestTypeAr: string = '';

  requestFilePath: string = '';
  requestFile?: File;

  meetingType: string = '';
  // meetingTypeAr: string = '';
  meetingAddress: string = '';
  // meetingAddressAr: string = '';
  minutesOfMeeting: string = '';
  meetingInvitations: string = '';
  meetingLink: string = '';

  requestTypeOptions = [
    {
      value: 'Suggestion',
      label:
        this.en === 'en'
          ? 'Suggestion Visit Request'
          : 'طلب مقابلة لتقديم إقتراح',
    },
    {
      value: 'Complaint',
      label:
        this.en === 'en' ? 'Complaint Visit Request' : 'طلب مقابلة لتقديم شكوى',
    },
  ];

  visitTypeOptions = [
    {
      value: 'In-Person',
      label:
        this.en === 'en' ? 'President Office (Riyadh)' : 'مكتب الرئيس (الرياض)',
    },
    {
      value: 'Online',
      label:
        this.en === 'en'
          ? 'Online (Virtual Meeting)'
          : 'عبر الإنترنت (اجتماع عبر الاتصال المرئي)',
    },
  ];

  minLength: number | null = null;
  maxLength: number | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
    private saudiCityApiService: SaudiCityApiService,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private companyService: CompaniesService,
    private visitPresidentService: VisitPresidentService,
    private complaintService: ComplaintService,
    private nafathService: NafathService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.form = this.fb.group({
      requestNumber: [0],
      requestType: [''],
      // requestTypeAr: [''],
      requestStatus: ['Under Review '],
      // requestStatusAr: ['جديد'],
      // requestCreateDate: [undefined],
      // requestCloseDate: [undefined],
      requestSubject: [''],
      requestMessage: [''],
      requestFilePath: [''],
      requestFile: [undefined],
      beneficiaryFirstName: [''],
      beneficiaryLastName: [''],
      beneficiaryIdentityNumber: [''],
      beneficiaryMobileNumber: [''],
      beneficiaryRegion: [''],
      // beneficiaryRegionAr: [''],
      beneficiaryCity: [''],
      // beneficiaryCityAr: [''],
      onBehalf: [false],
      onBehalfIdentityNumber: [undefined],
      onBehalfMobileNumber: [undefined],

      onOther: [false],
      complaintId: [''],
      complainRelatedAuthorityName: [''],
      // complainRelatedAuthorityNameAr: [''],
      complainRelatedAuthorityComplaintNumber: [undefined],
      complainRelatedAuthorityMeetingHeld: [false],
      // complainRelatedAuthorityMeetingHeldAr: [false],
      complainRelatedAuthorityPreferPresence: [false],
      // complainRelatedAuthorityPreferPresenceAr: [false],
      meetingType: [''],
      // meetingTypeAr: [''],
      meetingAddress: [''],
      // meetingAddressAr: [''],
      minutesOfMeeting: [''],
      meetingInvitations: [''],
      meetingLink: [''],
      agreement: [false],
      certifyData: [false],
    });
  }

  ngOnInit(): void {
    this.loadLocations();
    this.loadCompanies();
    this.setupProvinceChangeListener();
    this.setupOnBehalfChangeListener();
    // this.setupOnOtherChangeListener();

    // this.form
    //   .get('complainRelatedAuthorityName')
    //   ?.valueChanges.subscribe(() => {
    //     this.cdr.detectChanges(); // Trigger change detection
    //   });
    this.form.get('complainRelatedAuthorityName')?.disable();

    // this.requestTypeAr = 'إقتراحات';
    this.requestType = 'Suggestion';
    this.meetingType = 'In-Person';
    // this.form.get('complainRelatedAuthorityName')?.valueChanges.subscribe(() => {
    //   this.updateComplaintFields();
    // });
    // this.meetingTypeAr = 'حضوري';

    // this.sweetAlertService.successWithRating(
    //   this.en == 'en'
    //     ? 'Request Submitted Successfully'
    //     : 'تم تقديم الطلب بنجاح',
    //   this.en == 'en'
    //     ? 'Your visit request #R31 has been received. We will contact you shortly with further details.'
    //     : 'تم استلام طلب الزيارة رقم #31 الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.'
    // );

    // this.sweetAlertService
    //   .verifyOtp(
    //     this.en == 'en' ? 'OTP Verification' : 'التحقق من رقم الجوال',
    //     this.en == 'en'
    //       ? 'Please enter the OTP sent to your device to complete the submission.'
    //       : 'الرجاء إدخال الرمز المرسل إلى رقم الجوال الخاص بك لإكمال عملية التقديم.',
    //     '0595399393'
    //   )
    //   .then(() => {
    //     console.log('OTP verification completed ---');
    //     // console.log(this.form.value);
    //   })
    //   .catch((error) => {
    //     console.error('OTP verification failed:', error);
    //     // Handle the error, maybe show a message to the user
    //   });

    this.setupIdInputListener();
    this.setMetaTags();
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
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

  onSubmit() {
    if (this.form.valid) {
      // Set loading state at the beginning of submission process
      this.showLogo = true;

      if (this.requestType == 'Suggestion') {
        this.form.get('requestType')?.patchValue('Suggestion');
      } else if (this.requestType == 'Complaint') {
        this.form.get('requestType')?.patchValue('Complaint');
      }

      this.form.get('requestStatus')?.patchValue('Under Review');

      const phoneNumber = this.form.get('beneficiaryMobileNumber')?.value;
      const IdentityNumber = this.form.get('beneficiaryIdentityNumber')?.value;

      const cityCode = this.form.get('beneficiaryCity')?.value;
      const city = this.saudiCitiesService.getCityByCode(cityCode);
      const cityProvince = this.form.get('beneficiaryRegion')?.value;
      const province = this.saudiCitiesService.getProvinceByCode(cityProvince);

      const authorityId = this.form.get('complainRelatedAuthorityName')?.value;
      if (authorityId == '1') {
        this.form
          .get('complainRelatedAuthorityName')
          ?.patchValue('National Water Company');
      } else if (authorityId == '2') {
        this.form
          .get('complainRelatedAuthorityName')
          ?.patchValue('Marafiq Company');
      } else if (authorityId == '3') {
        this.form.get('complainRelatedAuthorityName')?.patchValue('Others');
      }

      if (this.meetingType == 'In-Person') {
        this.form.get('meetingType')?.patchValue('In-Person');
      } else if (this.meetingType == 'Online') {
        this.form.get('meetingType')?.patchValue('Online');
      }

      this.form
        .get('meetingAddress')
        ?.patchValue(
          'Prince Muhammad Ibn Abd Al Aziz street, Al Olaya, Riyadh 12213'
        );
      const visitPresidentRequest: VisitPresidentRequest = {
        ...this.form.value,
      };

      // Nafath verification
      this.nafathService
        .startNafathAuthentication(IdentityNumber)
        .pipe(take(1))
        .subscribe({
          next: (status) => {
            switch (status) {
              case 'COMPLETED':
                console.log('Nafath verification completed ---');
                this.submitRequest(visitPresidentRequest);
                // Don't hide the loader here as we're proceeding to submit the request
                break;
              case 'CANCELLED':
                console.log('2 ---');
                this.showLogo = false; // Hide loader on cancellation
                this.onAuthenticationCancelled();
                break;
              case 'EXPIRED':
              case 'NOTFOUND':
              case 'ERROR':
                console.log("Authentication error:", status);
                this.showLogo = false; // Hide loader on authentication error
                this.onAuthenticationFailure(status);
                break;
              default:
                this.showLogo = false; // Hide loader for unknown statuses
                console.log('4 ---');
                break;
            }
          },
          error: (error) => {
            this.showLogo = false; // Hide loader on error
            console.error('Authentication error:', error);
            this.handleError(error);
          }
        });
    } else {
      // Form is invalid, mark fields as touched to show validation errors
      this.markAsTouched();
    }
  }

  // Fix for the submitRequest method
  private submitRequest(visitPresidentRequest: VisitPresidentRequest) {
    this.visitPresidentService.addNewRequest(visitPresidentRequest).subscribe({
      next: (response) => {
        this.showLogo = false; // Hide loader on success
        console.log('Request created successfully:', response);
        this.resetForm();
        this.sweetAlertService.successWithRating(
          this.en == 'en'
            ? 'Request Submitted Successfully'
            : 'تم تقديم الطلب بنجاح',
          this.en == 'en'
            ? `Your visit request #R${response.requestNumber} has been received. We will contact you shortly with further details.`
            : `تم استلام طلب الزيارة رقم #R${response.requestNumber} الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.`
        );
      },
      error: (error) => {
        this.showLogo = false; // Hide loader on error
        console.error('Error creating request:', error);
        this.handleError(error);
      }
    });
  }

  // Update handleError method to ensure loading state is cleaned up
  private handleError(error: any) {
    // Ensure loader is hidden
    this.showLogo = false;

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
    this.form.patchValue({
      agreement: false,
      certifyData: false,
    });

    this.agreementChecked = false;
    this.dataAccuracyChecked = false;
  }

  loadAllRequests() {
    this.visitPresidentService.getAllRequests().subscribe(
      (requests) => {
        // Handle the successful response here
        console.log('All requests loaded:', requests);

        // Update the component's state with the received requests
        // this.requests = requests;

        // Optionally, apply any filters or additional processing on the requests
        // this.applyFilters();
      },
      (error) => {
        // Handle any errors that occur during the request
        console.error('Error loading requests:', error);

        // Optionally, show an error message to the user
        // this.sweetAlertService.error(
        //   'Error',
        //   'Failed to load requests. Please try again later.'
        // );
      }
    );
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

  //for NWC and Marafig
  loadCompanies() {
    const allCompanies = this.companyService.getAllCompanies();
    this.companies = allCompanies.map((company) => ({
      value: company.id,
      label: this.en === 'en' ? company.nameEn : company.nameAr,
    }));

    const allCities = this.saudiCitiesService.getAllCities();
    this.cities = allCities.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));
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

  setupOnBehalfChangeListener() {
    this.form.get('onBehalf')?.valueChanges.subscribe((onBehalf) => {
      const fieldsToUpdate = ['onBehalfIdentityNumber', 'onBehalfMobileNumber'];

      fieldsToUpdate.forEach((fieldName) => {
        const field = this.form.get(fieldName);
        if (field) {
          field.setValue('');
          field.setValidators(onBehalf ? [Validators.required] : null);
          field.updateValueAndValidity();
          field.markAsUntouched();
        }
      });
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

    // Only trigger the complaints fetch if it's a valid ID
    if (input.value.length === 10) {
      this.idInputSubject.next(input.value);
    } else {
      // Clear complaints list if ID is not complete
      this.userComplaintsOptions = [];
    }
  }
  onBehalIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('onBehalfIdentityNumber')?.setValue(input.value);
  }
  onBehalNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('onBehalfMobileNumber')?.setValue(input.value);
  }

  check() {
    // this.form.markAllAsTouched();
    // console.log(this.form.value);
    // const visitPresidentRequest: VisitPresidentRequest = {
    //   ...this.form.value,
    // };
    // console.log('Request created successfully:', visitPresidentRequest);
  }

  // NAFATH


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
        ? 'SWA | Request an Appointment with the President of SWA'
        : 'الهيئة السعودية للمياه | طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه';
    const description =
      this.en === 'en'
        ? 'Request an Appointment with the President of the Saudi Water Authority'
        : 'طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه';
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
          ? 'Saudi Water Authority, SWA, Appointment with the President of the Saudi Water Authority'
          : 'الهيئة السعودية للمياه, SWA, مقابلة معالي رئيس الهيئة السعودية للمياه',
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
  selectValidation: any = null;
  excaxt: any = null;

  whenChoiceNationalWaterCompany(value: any) {
    if (value == 1) {
      this.maxLength = 10;
      this.minLength = 10;
      this.excaxt = 10;
      this.selectValidation = 1;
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

    const control = this.form.get('complainRelatedAuthorityComplaintNumber');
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

  //
  private destroy$ = new Subject<void>();
  private idInputSubject = new Subject<string>();
  userComplaintsOptions: any[] = [];
  userComplaints: any[] = [];

  private setupIdInputListener() {
    this.idInputSubject
      .pipe(
        debounceTime(500), // Wait for 500ms pause in typing
        distinctUntilChanged(), // Only proceed if the value changed
        filter((id) => id.length === 10), // Only proceed if ID is complete
        takeUntil(this.destroy$)
      )
      .subscribe((id) => {
        this.fetchUserComplaints(id);
      });
  }

  private fetchUserComplaints(id: string) {
    this.complaintService.getUserComplaintsOptions(id).subscribe({
      next: (complaints) => {
        // Store raw complaints first
        this.userComplaints = complaints;
        console.log('Raw complaints:', complaints);

        // Map for dropdown options
        this.userComplaintsOptions = complaints.map((complaint) => ({
          value: complaint.complaintId,
          label: complaint.complaintId,
        }));

        console.log('Mapped complaint options:', this.userComplaintsOptions);
      },
      error: (error) => {
        console.error('Error fetching complaints:', error);
      },
    });
  }

  onComplaintSelection(selectedId: number) {
    const selectedComplaint = this.userComplaints.find(c => c.complaintId === selectedId);
    if (selectedComplaint) {
      this.form.patchValue({
        complainRelatedAuthorityName: selectedComplaint.companyName,
        complainRelatedAuthorityComplaintNumber: selectedComplaint.complaintNumber
      });
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
