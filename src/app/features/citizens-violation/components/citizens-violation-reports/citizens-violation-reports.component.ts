import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit,
  ViewChild,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { take, finalize } from 'rxjs';
import { CheckboxInputComponent } from '../../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import {
  IAddressNew,
  ILocationAddress,
} from '../../../../_shared/_models/IAddress.interface';
import {
  ICitizensViolationReport,
  SubmitReportDTO,
} from '../../../../_shared/_models/ICitizensViolationReport.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { CitizensViolationReportsService } from '../../services/citizens-violation-reports.service';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { AddressDetailsComponent } from '../../../../_shared/components/address-details/address-details.component';
import { LeafletMapComponent } from '../../../../_shared/components/leaflet-map/leaflet-map.component';
import { LocationSelectionComponent } from '../../../../_shared/components/location-selection/location-selection.component';
import {
  IPreviousRoutes,
  ILink,
} from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ReplaceCommasWithHyphensPipe } from '../../../../_shared/pipes/replace-commas-with-hyphens.pipe';
import { UrlService } from '../../../../core/services/url.service';
import { WaterIncidentReportService } from '../../../water-incident-report/services/water-incident-report.service';
import { Pattern } from '../../../../_shared/_helpers/pattern-validator';

@Component({
  selector: 'app-citizens-violation-reports',
  standalone: true,
  templateUrl: './citizens-violation-reports.component.html',
  styleUrl: './citizens-violation-reports.component.scss',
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
    ReplaceCommasWithHyphensPipe,
    LocationSelectionComponent,
    DgaLoaderComponent,
    AddressDetailsComponent,
    LeafletMapComponent,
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
export class CitizensViolationReportsComponent implements OnInit {
  // check login
  logged: boolean = false;

  nafathFlag: boolean = false;
  mainFormFlag: boolean = false;
  
  en = $localize`:@@en:en`;
  isSending: boolean = false;
  isLoading: boolean = false;
  isSmallScreen = false;
  isBrowser?: boolean;
  hasMetRelevantParty?: boolean = false;
  presentOfRelevantParty?: boolean = false;
  dataAccuracyChecked: boolean = false;

  showHinitOfTankerImage: boolean = false;

  showLogo = false;

  headerContent: ILocalizedItem = {
    en: 'This platform allows users to efficiently submit, track, and manage Citizens Violation reports, providing a centralized system for documenting and addressing various issues.',
    ar: 'تتيح هذه المنصة للمستخدمين تقديم وتتبع البلاغات الرسمية بكفاءة، وتوفر نظامًا مركزيًا لتوثيق ومعالجة مختلف القضايا.',
  };

  isBodyOverlapped: boolean = true;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Reporting Service',
    ar: ' خدمة تقديم البلاغات',
  };

  form: FormGroup;
  inquiryForm: FormGroup;
  types: { value: any; label: string }[] = [];
  leakAmount: { value: string; label: string }[] = [];

  nafathForm: FormGroup;

  statuses: any[] = [];
  isInquiry: boolean = false;
  report: ICitizensViolationReport | null = null;

  // map
  selectedLocation: { lat: number; lng: number } | null = null;
  localizedAddress: IAddressNew | null = null;
  locationTouched: boolean = false;
  locationData: ILocationAddress | null = null;
  locationDisplay: any;
  mapData: any[] = [];
  center: [number, number] = [24.0, 45.0];
  zoom: number = 15;
  iconSelector = (entry: any): string => {
    return 'blue';
  };

  isDraggable = (entry: any): boolean => {
    return false;
  };
  @ViewChild(LocationSelectionComponent) map!: LocationSelectionComponent;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private citizensViolationReportsService: CitizensViolationReportsService,
    private router: Router,
    private waterIncidentReportService: WaterIncidentReportService
  ) {
    this.form = this.fb.group({
      beneficiaryFirstName: [''],
      beneficiaryLastName: [''],
      beneficiaryIdentityNumber: [''],
      beneficiaryMobileNumber: [''],

      longitude: [null],
      latitude: [null],
      locationDescription: [''],

      type: [''],
      leakAmount: [''],

      description: ['', [Validators.required]],
      attachmentFile: [undefined, [Validators.required]],

      // address data for ui
      province: [null],
      city: [null],
      suburb: [null],
      road: [null],
      postcode: [null],
    });
    this.inquiryForm = this.fb.group({
      id: ['', [Validators.required]],
      beneficiaryId: ['', [Validators.required]],
    });

    this.nafathForm = this.initNafathForm();
  }

  initNafathForm() {
    return this.fb.group({
      nationalId: [
        null,
        [Validators.required, Validators.pattern(Pattern.NATIONAL_ID_START_PATTERN)],
      ],
    });
  }

  ngOnInit(): void {
    this.logged = sessionStorage.getItem('logged') === 'true';
    if (this.logged) {
      this.nafathFlag = false;
      this.mainFormFlag = true;
    } else {
      this.nafathFlag = true;
      this.mainFormFlag = false;
    }
  
    this.checkInquiry();
    this.loadIncidentTypes();

    this.statuses = this.citizensViolationReportsService.status;
    this.leakAmount = this.citizensViolationReportsService.leakAmount;

    // this.form.get('type')?.valueChanges.subscribe((selectedValue) => {
    //   // if the selected value is 6 الصهاريج   then add some values to the exisiting list to the leakAmount
    //   console.log('The user selected:', selectedValue);
    // });
    this.form.get('type')?.valueChanges.subscribe((selectedValue) => {
      // if the selected value is 6 الصهاريج   then add some values to the exisiting list to the leakAmount
      if (selectedValue == 6) {
        this.showHinitOfTankerImage = true;
        this.leakAmount = [
          // ...this.citizensViolationReportsService.leakAmount,
          {
            value: '2',
            label:
              this.en === 'en'
                ? 'Water tanker not committed to the approved identity'
                : 'ناقلة غير ملتزمة بالهوية المعتمدة',
          },
          {
            value: '3',
            label: this.en === 'en' ? 'Dirty water tanker' : 'ناقلة مياه متسخة',
          },
          {
            value: '4',
            label:
              this.en === 'en'
                ? 'Incomplete information'
                : 'معلومات غير مكتملة',
          },
          {
            value: '5',
            label:
              this.en === 'en' ? 'Leakage from the tanker' : 'تسريب من الناقلة',
          },
        ];
      } else {
        this.showHinitOfTankerImage = false;
        this.leakAmount = this.citizensViolationReportsService.leakAmount;
      }
    });
  }
  popupTemplate = (entry: any) => {
    return `
      <div class="p-2  text-center">
        <div class="font-semibold text-lg mb-4 text-blue-main">${entry.name}</div>
      </div>
    `;
  };
  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }
  checkInquiry() {
    if (this.router.url.includes('inquiry')) {
      this.isInquiry = true;
      this.isLoading = true;
      this.nafathFlag = false;
      this.mainFormFlag = false;
      this.pageName = {
        ar: 'خدمة الاستعلام عن بلاغ',
        en: 'Report inquiry service',
      };
      this.form.disable();
      this.form.get('type')?.disable();
      this.form.get('leakAmount')?.disable();
    }
    this.setMetaTags();
  }

  printFormDetails(): void {
    Object.keys(this.form.controls).forEach((controlName) => {
      const control = this.form.get(controlName);
      console.log(`Control: ${controlName}, Valid: ${control?.valid}`);
    });
  }

  loadIncidentTypes(): void {
    this.waterIncidentReportService.getIncidentTypes().subscribe({
      next: (types) => {
        this.types = types.map((type) => ({
          value: type.order,
          label: this.en === 'en' ? type.nameEn : type.nameAr,
        }));
      },
      error: (err) => {
        console.error('Error loading incident types', err);
        this.sweetAlertService.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? 'Failed to load incident types'
            : 'فشل تحميل أنواع الحوادث',
          this.en === 'en' ? 'OK' : 'موافق'
        );
      },
    });
  }

  startInquiryNafath(nationalId: string) {
    this.showLogo = true;

    this.nafathService
      .startNafathAuthentication(nationalId)
      .pipe(
        take(1),
        finalize(() => {
          this.showLogo = false;
        })
      )
      .subscribe({
        next: (status) => {
          switch (status) {
            case 'COMPLETED':
              this.nafathFlag = false;
              this.mainFormFlag = true;
              sessionStorage.setItem('logged', 'true');

              if (this.report) {
                if (this.report.version == 0) {
                  this.types = this.citizensViolationReportsService.types;
                }
                this.loadMapData();
                this.form.patchValue(this.report);
              }

              if (!this.ratingShown) {
                this.ratingShown = true;
                setTimeout(() => {
                  this.sweetAlertService.successWithRating(
                    this.en == 'en' ? 'Rate the Service' : 'قيّم الخدمة',
                    this.en == 'en'
                      ? 'We appreciate your feedback on this service.'
                      : 'نقدّر تقييمك لهذه الخدمة.'
                  );
                }, 60000);
              }
              break;
            case 'CANCELLED':
            case 'EXPIRED':
            case 'NOTFOUND':
            case 'ERROR':
            default:
              this.report = null;
              this.nafathService.showAuthenticationError(status);
              break;
          }
        },
        error: () => {
          this.report = null;
          this.sweetAlertService.error(
            this.en === 'en' ? 'Error' : 'خطأ',
            this.en === 'en'
              ? 'Nafath verification failed. Please try again.'
              : 'فشل التحقق من نفاذ. يرجى المحاولة مرة أخرى.',
            this.en === 'en' ? 'OK' : 'موافق'
          );
        },
      });
  }

  startAuth() {
    const formValue = this.nafathForm.value;
    const contactNationalId = formValue.nationalId;
    this.showLogo = true;

    this.nafathService
      .startNafathAuthentication(contactNationalId)
      .pipe(take(1))
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            console.log('Nafath verification completed');
            this.showLogo = false;
            this.nafathFlag = false;
            this.mainFormFlag = true;
            sessionStorage.setItem('logged', 'true');
            break;
          case 'CANCELLED':
            this.showLogo = false;
            this.isSending = false;
            this.nafathService.showAuthenticationError(status);
            break;
          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            this.showLogo = false;
            this.isSending = false;
            this.nafathService.showAuthenticationError(status);
            break;
          default:
            this.showLogo = false;
            this.isSending = false;
            break;
        }
      });
  }

  onSubmit() {
    if (this.form.valid) {
      this.showLogo = true;
      this.isSending = true;
      const report: SubmitReportDTO = {
        ...this.form.value,
        violationAddressDetails: {
          iSO3166_2_lvl4: this.locationData?.addressEn.iSO3166_2_lvl4,
          country_code: this.locationData?.addressEn.country_code,
          postcode: this.locationData?.addressEn.postcode,

          // English fields
          cityEn: this.locationData?.addressEn.city,
          countryEn: this.locationData?.addressEn.country,
          provinceEn: this.locationData?.addressEn.province,
          roadEn: this.locationData?.addressEn.road,
          stateEn: this.locationData?.addressEn.state,
          suburbEn: this.locationData?.addressEn.suburb,
          residentialEn: this.locationData?.addressEn.residential,
          municipalityEn: this.locationData?.addressEn.municipality,
          industrialEn: this.locationData?.addressEn.industrial,
          neighbourhoodEn: this.locationData?.addressEn.neighbourhood,
          fullAddressTextEn: this.locationData?.addressEn.fullAddressText,

          // Arabic fields
          cityAr: this.locationData?.addressAr.city,
          countryAr: this.locationData?.addressAr.country,
          provinceAr: this.locationData?.addressAr.province,
          roadAr: this.locationData?.addressAr.road,
          stateAr: this.locationData?.addressAr.state,
          suburbAr: this.locationData?.addressAr.suburb,
          residentialAr: this.locationData?.addressAr.residential,
          municipalityAr: this.locationData?.addressAr.municipality,
          industrialAr: this.locationData?.addressAr.industrial,
          neighbourhoodAr: this.locationData?.addressAr.neighbourhood,
          fullAddressTextAr: this.locationData?.addressAr.fullAddressText,

          // Common fields
          latitude: this.form.value.latitude,
          longitude: this.form.value.longitude,
          locationDescription: this.form.value.locationDescription,
        },
      };
      this.submitRequest(report);
      // Nafath verification
      // this.nafathService
      //   .startNafathAuthentication(report.beneficiaryIdentityNumber)
      //   .pipe(take(1))
      //   .subscribe((status) => {
      //     switch (status) {
      //       case 'COMPLETED':
      //         console.log('Nafath verification completed ---');
      //         this.submitRequest(report);
      //         console.log('1 ---');
      //         this.showLogo = false;

      //         break;
      //       case 'CANCELLED':
      //         this.showLogo = false;
      //         this.isSending = false;
      //         console.log('2 ---');
      //         this.onAuthenticationCancelled();
      //         this.nafathService.showAuthenticationError(status);
      //         break;
      //       case 'EXPIRED':
      //       case 'NOTFOUND':
      //       case 'ERROR':
      //         this.showLogo = false;
      //         this.isSending = false;
      //         this.nafathService.showAuthenticationError(status);
      //         console.log('3 ---');
      //         break;

      //       default:
      //         this.showLogo = false;
      //         this.isSending = false;
      //         console.log('4 ---');
      //         break;
      //     }
      //   });
      this.showLogo = false;
      // this.isSending = false;
    }
  }

  ratingShown = false;
  inquiryReport() {
    if (this.inquiryForm.invalid) return;
    this.isSending = true;

    let query = {
      ...this.inquiryForm.value,
    };
    this.citizensViolationReportsService
      .getById(query.id, query.beneficiaryId)
      .pipe(
        finalize(() => {
          this.isSending = false;
        })
      )
      .subscribe({
        next: (res) => {
          this.report = res;
          this.startInquiryNafath(this.inquiryForm.get('beneficiaryId')?.value);
        },
        error: (err) => {
          this.report = null;
          this.sweetAlertService.error(
            this.en === 'en' ? '' : '',
            this.en === 'en' ? 'There is no report' : 'لا يوجد بلاغ ',

            this.en === 'en' ? 'Ok' : 'موافق'
          );
        },
      });
  }
  loadMapData() {
    if (this.report?.violationAddressDetails) {
      if (
        this.report?.violationAddressDetails &&
        this.report?.violationAddressDetails.latitude &&
        this.report?.violationAddressDetails.longitude
      ) {
        this.mapData.push({
          name: this.en == 'en' ? 'Leak Location' : ' موقع التسرب',
          coords: [this.report.latitude, this.report.longitude],
        });
        this.center = [
          this.report.violationAddressDetails.latitude,
          this.report.violationAddressDetails.longitude,
        ];
      }
      let location = this.report?.violationAddressDetails!;
      this.localizedAddress = {
        iSO3166_2_lvl4: location.iSO3166_2_lvl4,
        country_code: location.country_code,
        postcode: location.postcode,
        city: this.en === 'en' ? location.cityEn : location.cityAr,
        country: this.en === 'en' ? location.countryEn : location.countryAr,
        province: this.en === 'en' ? location.provinceEn : location.provinceAr,
        road: this.en === 'en' ? location.roadEn : location.roadAr,
        state: this.en === 'en' ? location.stateEn : location.stateAr,
        suburb: this.en === 'en' ? location.suburbEn : location.suburbAr,
        residential:
          this.en === 'en' ? location.residentialEn : location.residentialAr,
        municipality:
          this.en === 'en' ? location.municipalityEn : location.municipalityAr,
        industrial:
          this.en === 'en' ? location.industrialEn : location.industrialAr,
        neighbourhood:
          this.en === 'en'
            ? location.neighbourhoodEn
            : location.neighbourhoodAr,
        fullAddressText:
          this.en === 'en'
            ? location.fullAddressTextEn
            : location.fullAddressTextAr,
      };
    }
  }
  private submitRequest(report: SubmitReportDTO) {
    this.citizensViolationReportsService
      .submitReport(report)
      .pipe(
        finalize(() => {
          this.isSending = false;
        })
      )
      .subscribe({
        next: (res) => {
          this.sweetAlertService.successWithRating(
            this.en == 'en'
              ? 'Violation Report Submitted Successfully'
              : 'تم تقديم البلاغ بنجاح',
            this.en == 'en'
              ? `Your Violation Report  # ${res.id} has been received. We will contact you shortly with further details.`
              : `تم استلام  البلاغ رقم # ${res.id} الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.`
          );

          this.resetForm();
          this.router.navigate(['/services/submit-citizens-violation-report']);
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
          ? `A new report cannot be submitted within 30 days of the previous report, except in certain cases.`
          : `لا يمكنك تقديم بلاغ جديد، يمكنك تقديم بلاغ مرة أخرى بعد مضي 30 يوم من البلاغ السابق.`,
        this.en == 'en' ? `OK` : `موافق`
      );
    } else {
      // Handle other types of errors
      this.sweetAlertService.error(
        this.en == 'en' ? 'Error' : 'خطأ',
        this.en == 'en'
          ? `An error occurred while submitting your Report. Please try again later.`
          : `حدث خطأ أثناء تقديم بلاغك. يرجى المحاولة مرة أخرى لاحقًا.`,
        this.en == 'en' ? `OK` : `موافق`
      );
    }
  }

  resetForm() {
    this.form.reset();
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
    input.value = input.value.replace(/[^0-9]/g, ''); // Remove non-numeric characters
    if (input.value.length > 6) {
      input.value = input.value.slice(0, 6); // Limit the input to 6 digits
    }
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

  // map
  openMapModal() {
    this.map.openMapModal();
  }
  getLocationDescription(value: string) {
    this.form.patchValue({
      locationDescription: value,
    });
  }
  onLocationChange(locationData: ILocationAddress) {
    if (!locationData) return;

    this.locationData = locationData;
    this.selectedLocation = {
      lat: this.locationData.latitude,
      lng: this.locationData.longitude,
    };

    this.localizedAddress =
      this.en === 'en' ? locationData.addressEn : locationData.addressAr;
    this.form.patchValue({
      latitude: locationData.latitude,
      longitude: locationData.longitude,
      country: this.localizedAddress?.country || ' - ',
      state: this.localizedAddress?.state || ' - ',
      province: this.localizedAddress?.province || ' - ',
      city: this.localizedAddress?.city || ' - ',
      municipality: this.localizedAddress?.municipality || ' - ',
      neighbourhood: this.localizedAddress?.neighbourhood || ' - ',
      road: this.localizedAddress?.road || ' - ',
      postcode: this.localizedAddress?.postcode || ' - ',
    });

    this.form.markAsDirty();
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | ' + this.pageName.en
        : 'الهيئة السعودية للمياه | ' + this.pageName.ar;
    const description =
      this.en == 'en'
        ? this.pageName.en + ' | ' + this.headerContent.en
        : this.pageName.ar + ' | ' + this.headerContent.ar;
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
          ? 'Saudi Water Authority, SWA, Submit ,Violation reports'
          : 'الهيئة السعودية للمياه, SWA, بلاغ ,تقديم',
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
  // Define this in your component class
  get uploadHints() {
    return [
      {
        id: 1,
        icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
        text:
          this.en === 'en'
            ? 'Ensure the photo clearly shows the tanker data and license plate.'
            : 'تأكد من إرفاق صورة توضح بيانات ولوحة الناقلة بشكل واضح.',
      },
      {
        id: 2,
        icon: 'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z',
        text:
          this.en === 'en'
            ? 'Ensure a clear photo of the violation type is attached.'
            : 'تأكد من إرفاق صورة واضحة لنوع المخالفة.',
      },
    ];
  }
}