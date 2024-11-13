import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  booleanAttribute,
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
import { Meta, Title as TitleService } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
// import { validators } from 'sitemap';
import { VisitPresidentRequest } from '../../_shared/_models/visit-president-request';
import { CompaniesService } from '../../_shared/_services/companies.service';
import { SaudiCitiesService } from '../../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { VisitPresidentService } from '../../_shared/_services/visit-president.service';
import { VideoBannerComponent } from '../../_shared/components/video-banner/video-banner.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { ToggleButtonGroupComponent } from '../../_shared/components/toggle-button-group/toggle-button-group.component';

@Component({
  standalone: true,
  imports: [
    VideoBannerComponent,
    TextInputModernComponent2,
    DropdownComponent,
    DropdownInputComponent,
    CheckboxInputComponent,
    FormsModule,
    ReactiveFormsModule,
    FileDropzoneComponent,
    ToggleButtonGroupComponent,
    CommonModule,
  ],
  selector: 'app-visit-president',
  templateUrl: './visit-president.component.html',
  styleUrls: ['./visit-president.component.scss'],
})
export class VisitComponent implements OnInit {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser: boolean = false;
  hasMetRelevantParty?: boolean = false;
  presentOfRelevantParty?: boolean = false;
  agreementChecked: boolean = false;
  dataAccuracyChecked: boolean = false;
  title: string =
    this.en === 'en'
      ? 'Visit Request Service'
      : 'خدمة طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه';
  showLogo = true;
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
  requestTypeAr: string = '';

  requestFilePath: string = '';
  requestFile?: File;

  meetingType: string = '';
  meetingTypeAr: string = '';
  meetingAddress: string = '';
  meetingAddressAr: string = '';
  minutesOfMeeting: string = '';
  meetingInvitations: string = '';
  meetingLink: string = '';

  requestTypeOptions = [
    {
      value: 'Suggestion',
      label:
        this.en === 'en'
          ? 'Suggestion Visit Request'
          : 'طلب زيارة لتقديم إقتراح',
    },
    {
      value: 'Complaint',
      label:
        this.en === 'en' ? 'Complaint Visit Request' : 'طلب زيارة لتقديم شكوى',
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

  // visitTypeOptionsAr = [
  //   {
  //     value: 'حضوري',
  //     label:
  //       this.en === 'en' ? 'President Office (Riyadh)' : 'مكتب الرئيس (الرياض)',
  //   },
  //   {
  //     value: 'عبر الإنترنت',
  //     label:
  //       this.en === 'en'
  //         ? 'Online (Virtual Meeting)'
  //         : 'عبر الإنترنت (اجتماع عبر الاتصال المرئي)',
  //   },
  // ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private companyService: CompaniesService,
    private visitPresidentService: VisitPresidentService
  ) {
    this.form = this.fb.group({
      requestNumber: [0],
      requestType: [''],
      requestTypeAr: [''],
      requestStatus: ['New'],
      requestStatusAr: ['جديد'],
      requestCreateDate: [undefined],
      requestCloseDate: [undefined],
      requestSubject: [''],
      requestMessage: [''],
      requestFilePath: [''],
      requestFile: [undefined],
      beneficiaryFirstName: [''],
      beneficiaryLastName: [''],
      beneficiaryIdentityNumber: [''],
      beneficiaryMobileNumber: [''],
      beneficiaryRegion: [''],
      beneficiaryRegionAr: [''],
      beneficiaryCity: [''],
      beneficiaryCityAr: [''],
      onBehalf: [false],
      onBehalfIdentityNumber: [undefined],
      onBehalfMobileNumber: [undefined],
      complainRelatedAuthorityName: [''],
      complainRelatedAuthorityNameAr: [''],
      complainRelatedAuthorityComplaintNumber: [undefined],
      complainRelatedAuthorityMeetingHeld: [false],
      complainRelatedAuthorityMeetingHeldAr: [false],
      complainRelatedAuthorityPreferPresence: [false],
      complainRelatedAuthorityPreferPresenceAr: [false],
      meetingType: [''],
      meetingTypeAr: [''],
      meetingAddress: [''],
      meetingAddressAr: [''],
      minutesOfMeeting: [''],
      meetingInvitations: [''],
      meetingLink: [''],
      agreement: [false],
      certifyData: [false],
    });
  }

  ngOnInit(): void {
    this.loadLocations();
    this.setupProvinceChangeListener();
    this.setupOnBehalfChangeListener();
    this.requestTypeAr = 'إقتراحات';
    this.requestType = 'Suggestion';
    this.meetingType = 'In-Person';
    this.meetingTypeAr = 'حضوري';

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
      if (this.requestType == 'Suggestion') {
        this.form.get('requestType')?.patchValue('Suggestion');
        this.form.get('requestTypeAr')?.patchValue('إقتراحات');
      } else if (this.requestType == 'Complaint') {
        this.form.get('requestType')?.patchValue('Complaint');
        this.form.get('requestTypeAr')?.patchValue('شكوى');
      }

      this.form.get('requestStatus')?.patchValue('New');
      this.form.get('requestStatusAr')?.patchValue('جديد');

      this.form.get('requestCreateDate')?.patchValue(new Date().toString());

      const phoneNumber = this.form.get('beneficiaryMobileNumber')?.value;
      console.log('phoneNumber:', phoneNumber);

      const cityCode = this.form.get('beneficiaryCity')?.value;
      const city = this.saudiCitiesService.getCityByCode(cityCode);
      this.form.get('beneficiaryCity')?.patchValue(city?.nameEn);
      this.form.get('beneficiaryCityAr')?.patchValue(city?.nameAr);

      const cityProvince = this.form.get('beneficiaryRegion')?.value;
      const province = this.saudiCitiesService.getProvinceByCode(cityProvince);
      this.form.get('beneficiaryRegion')?.patchValue(province?.nameEn);
      this.form.get('beneficiaryRegionAr')?.patchValue(province?.nameAr);

      const authorityId = this.form.get('complainRelatedAuthorityName')?.value;
      if (authorityId == '1') {
        this.form
          .get('complainRelatedAuthorityName')
          ?.patchValue('National Water Company');
        this.form
          .get('complainRelatedAuthorityNameAr')
          ?.patchValue('شركة المياه الوطنية');
      } else if (authorityId == '2') {
        this.form
          .get('complainRelatedAuthorityName')
          ?.patchValue('Marafiq Company');
        this.form
          .get('complainRelatedAuthorityNameAr')
          ?.patchValue('شركة مرافق');
      }

      if (this.meetingType == 'In-Person') {
        this.form.get('meetingType')?.patchValue('In-Person');
        this.form.get('meetingTypeAr')?.patchValue('حضوري');
      } else if (this.meetingType == 'Online') {
        this.form.get('meetingType')?.patchValue('Online');
        this.form.get('meetingTypeAr')?.patchValue('عبر الإنترنت');
      }

      this.form
        .get('meetingAddress')
        ?.patchValue(
          'Prince Muhammad Ibn Abd Al Aziz street, Al Olaya, Riyadh 12213'
        );
      this.form
        .get('meetingAddressAr')
        ?.patchValue('شارع الأمير محمد بن عبد العزيز، العليا، الرياض 12213');

      const visitPresidentRequest: VisitPresidentRequest = {
        ...this.form.value,
      };

      this.sweetAlertService
        .verifyOtp(
          this.en == 'en' ? 'OTP Verification' : 'التحقق من رقم الجوال',
          this.en == 'en'
            ? 'Please enter the OTP sent to your device to complete the submission.'
            : 'الرجاء إدخال الرمز المرسل إلى رقم الجوال الخاص بك لإكمال عملية التقديم.',
          phoneNumber
        )
        .then(() => {
          console.log('OTP verification completed ---');
          this.visitPresidentService
            .addNewRequest(visitPresidentRequest)
            .subscribe(
              (response) => {
                console.log('Request created successfully:', response);

                this.resetForm();
                // If success
                this.sweetAlertService.successWithRating(
                  this.en == 'en'
                    ? 'Request Submitted Successfully'
                    : 'تم تقديم الطلب بنجاح',
                  this.en == 'en'
                    ? `Your visit request #R${response.requestNumber} has been received. We will contact you shortly with further details.`
                    : `تم استلام طلب الزيارة رقم #R${response.requestNumber} الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.`
                );
              },
              (error) => {
                console.error('Error creating request:', error);
              }
            );
        })
        .catch((error) => {
          console.error('OTP verification failed:', error);
        });
    }
  }

  resetForm() {
    this.form.reset();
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

    const allCompanies = this.companyService.getAllCompanies();
    this.companies = allCompanies.map((company) => ({
      value: company.id,
      label: this.en === 'en' ? company.nameEn : company.nameAr,
    }));
  }

  setupProvinceChangeListener() {
    if (this.en == 'en') {
      this.form
        .get('beneficiaryRegion')
        ?.valueChanges.subscribe((provinceCode) => {
          this.updateCities(provinceCode);
        });
    }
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
    this.form.markAllAsTouched();
    // console.log(this.form.value);

    // const visitPresidentRequest: VisitPresidentRequest = {
    //   ...this.form.value,
    // };

    // console.log('Request created successfully:', visitPresidentRequest);
  }
}
