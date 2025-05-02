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
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import {
  IAddressNew,
  ILocationAddress,
} from '../../../../_shared/_models/IAddress.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { AddressDetailsComponent } from '../../../../_shared/components/address-details/address-details.component';
import { LeafletMapComponent } from '../../../../_shared/components/leaflet-map/leaflet-map.component';
import { LocationSelectionComponent } from '../../../../_shared/components/location-selection/location-selection.component';
import { AutoLocationComponent } from '../../../../_shared/components/auto-location/auto-location.component';
import {
  IPreviousRoutes,
  ILink,
} from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ReplaceCommasWithHyphensPipe } from '../../../../_shared/pipes/replace-commas-with-hyphens.pipe';
import { UrlService } from '../../../../core/services/url.service';
import {
  IWaterIncidentReport,
  SubmitWaterIncidentReportDTO,
} from '../../../../_shared/_models/IWaterIncidentReport.interface';
import { WaterIncidentReportService } from '../../services/water-incident-report.service';
import { HttpErrorResponse } from '@angular/common/http';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { AICameraCaptureComponent } from '../../../../_shared/components/ai-camera-capture/ai-camera-capture.component';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-water-incident-report',
  standalone: true,
  templateUrl: './water-incident-report-submission.component.html',
  styleUrl: './water-incident-report-submission.component.scss',
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
    CheckboxInputComponent,
    FormsModule,
    ReactiveFormsModule,
    DgaButtonComponent,
    DropdownInputComponent,
    ReplaceCommasWithHyphensPipe,
    DgaLoaderComponent,
    AddressDetailsComponent,
    LeafletMapComponent,
    AutoLocationComponent,
    FileDropzoneComponent,
    AICameraCaptureComponent,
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
export class WaterIncidentReportSubmissionComponent implements OnInit {
  en = $localize`:@@en:en`;
  isSending: boolean = false;
  isLoading: boolean = false;
  showLogo: boolean = false;
  dataAccuracyChecked: boolean = false;
  isBodyOverlapped: boolean = true;
  locationCollected: boolean = false; // Flag to track if location has been collected

  headerContent: ILocalizedItem = {
    en: 'Submit and track water incident reports, including leaks, overflows, quality issues, and more. Help us respond quickly to protect water resources.',
    ar: 'تقديم وتتبع بلاغات حوادث المياه، بما في ذلك التسربات والفيضانات ومشكلات الجودة وغيرها. ساعدنا على الاستجابة بسرعة لحماية موارد المياه.',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: 'الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Water Incident Reporting Service',
    ar: 'خدمة الإبلاغ عن حوادث المياه',
  };

  form!: FormGroup;
  inquiryForm!: FormGroup;
  incidentTypes: { value: string; label: string }[] = [];
  isInquiry: boolean = false;
  report: IWaterIncidentReport | null = null;

  // Map-related properties
  selectedLocation: { lat: number; lng: number } | null = null;
  localizedAddress: IAddressNew | null = null;
  locationTouched: boolean = false;
  locationData: ILocationAddress | null = null;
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
    private waterIncidentReportService: WaterIncidentReportService,
    private router: Router,
    private http: HttpClient
  ) {
    this.initForms();
  }

  private initForms(): void {
    this.form = this.fb.group({
      identityNumber: [
        '1097405326',
        [Validators.required, Validators.pattern('^[12]\\d{9}$')],
      ],
      mobileNumber: [
        '0595399393',
        [Validators.required, Validators.pattern('^05\\d{8}$')],
      ],

      latitude: [
        null,
        [Validators.required, Validators.min(-90), Validators.max(90)],
      ],
      longitude: [
        null,
        [Validators.required, Validators.min(-180), Validators.max(180)],
      ],

      buildingNumber: [null],
      additionalNumber: [null],
      shortAddress: [null],
      locationDescription: [''],

      incidentTypeCode: ['MAIN_LEAK', Validators.required],
      comments: [''],

      images: [null, Validators.required],

      // Fields for UI display
      province: [null],
      city: [null],
      suburb: [null],
      road: [null],
      postcode: [null],
    });

    this.inquiryForm = this.fb.group({
      incidentReferenceNumber: ['', Validators.required],
      identityNumber: [
        '',
        [Validators.required, Validators.pattern('^[12]\\d{9}$')],
      ],
    });
  }

  // Add these properties to your component class
  apiValues: string[] = [];
  apiTestError: string | null = null;
  isTestingApi: boolean = false;

  // Add this method to your component
  testApiConnection(): void {
    this.isTestingApi = true;
    this.apiValues = [];
    this.apiTestError = null;

    this.http
      .get<string[]>('https://atit.sa/ar/api/values')
      .pipe(
        finalize(() => {
          this.isTestingApi = false;
        })
      )
      .subscribe({
        next: (response) => {
          this.apiValues = response;
          console.log('API response:', response);
        },
        error: (error: HttpErrorResponse) => {
          this.apiTestError = `Error: ${error.status} - ${error.statusText}`;
          console.error('API connection error:', error);
        },
      });
  }

  testPostApiConnection(): void {
    this.isTestingApi = true;
    this.apiValues = [];
    this.apiTestError = null;

    const formData = new FormData();
    formData.append('value', 'test');

    this.http
      .post<string[]>('https://atit.sa/ar/api/values', formData)
      .pipe(finalize(() => (this.isTestingApi = false)))
      .subscribe({
        next: (response) => {
          console.log('POST response:', response);
          this.apiValues = response;
        },
        error: (error: HttpErrorResponse) => {
          console.error('POST error:', error);
          // status 0 usually means CORS or network issue
          this.apiTestError = `Error: ${error.status} – ${
            error.statusText || 'Network/CORS error'
          }`;
        },
      });
  }

  // Call this in ngOnInit() to test on page load
  ngOnInit(): void {
    this.checkInquiry();
    this.loadIncidentTypes();
    this.testApiConnection(); // Test API connection on initialization
  }

  loadIncidentTypes(): void {
    this.waterIncidentReportService.getIncidentTypes().subscribe({
      next: (types) => {
        this.incidentTypes = types.map((type) => ({
          value: type.code,
          label: this.en === 'en' ? type.nameEn : type.nameAr,
        }));
      },
      error: (err) => {
        console.error('Error loading incident types', err);
        this.sweetAlertService.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? 'Failed to load incident types'
            : 'فشل في تحميل أنواع الحوادث',
          this.en === 'en' ? 'OK' : 'موافق'
        );
      },
    });
  }

  popupTemplate = (entry: any) => {
    return `
       <div class="p-2 text-center">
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
      this.pageName = {
        ar: 'خدمة الاستعلام عن بلاغ حوادث المياه',
        en: 'Water Incident Report Inquiry',
      };
      this.form.disable();
      this.form.get('incidentTypeCode')?.disable();
    }
    this.setMetaTags();
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Water Incident Report'
        : 'الهيئة السعودية للمياه | بلاغ حوادث المياه';

    const description =
      this.en === 'en' ? this.headerContent.en : this.headerContent.ar;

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
          ? 'Saudi Water Authority, SWA, Water Incident, Water Leak, Quality Issue, Report'
          : 'الهيئة السعودية للمياه, تسريب المياه, جودة المياه, بلاغ',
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
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }

  inquiryReport() {
    if (this.inquiryForm.invalid) return;

    this.isSending = true;
    const query = {
      incidentReferenceNumber: this.inquiryForm.value.incidentReferenceNumber,
      identityNumber: this.inquiryForm.value.identityNumber,
    };

    this.waterIncidentReportService
      .getReportByReference(query.incidentReferenceNumber, query.identityNumber)
      .pipe(finalize(() => (this.isSending = false)))
      .subscribe({
        next: (res) => {
          this.report = res;
          this.loadMapData();
          this.patchFormWithReport();
        },
        error: (err) => {
          this.report = null;
          this.sweetAlertService.error(
            this.en === 'en' ? 'Error' : 'خطأ',
            this.en === 'en'
              ? 'No report found with the provided information'
              : 'لم يتم العثور على بلاغ بالمعلومات المقدمة',
            this.en === 'en' ? 'OK' : 'موافق'
          );
        },
      });
  }

  patchFormWithReport(): void {
    if (!this.report) return;

    this.form.patchValue({
      identityNumber: this.report.reportedByUser?.identityNumber,
      mobileNumber: this.report.reportedByUser?.mobileNumber,
      incidentTypeCode: this.report.incidentTypeCode,
      comments: this.report.comments,
      latitude: this.report.incidentAddress?.latitude,
      longitude: this.report.incidentAddress?.longitude,
    });
  }

  loadMapData() {
    if (!this.report || !this.report.incidentAddress) return;

    if (
      this.report.incidentAddress.latitude &&
      this.report.incidentAddress.longitude
    ) {
      this.mapData.push({
        name: this.en === 'en' ? 'Incident Location' : 'موقع الحادث',
        coords: [
          this.report.incidentAddress.latitude,
          this.report.incidentAddress.longitude,
        ],
      });

      this.center = [
        this.report.incidentAddress.latitude,
        this.report.incidentAddress.longitude,
      ];
    }

    const location = this.report.incidentAddress;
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
        this.en === 'en' ? location.neighbourhoodEn : location.neighbourhoodAr,
      fullAddressText:
        this.en === 'en'
          ? location.fullAddressTextEn
          : location.fullAddressTextAr,
    };
  }

  onSubmit() {
    if (
      this.form.invalid ||
      !this.dataAccuracyChecked ||
      (!this.locationData && !this.locationCollected)
    ) {
      this.form.markAllAsTouched();
      this.locationTouched = true;
      return;
    }

    this.showLogo = true;
    this.isSending = true;

    // Create a FormData object for the server request
    const report: SubmitWaterIncidentReportDTO = {
      reportedByUser: {
        identityNumber: this.form.value.identityNumber,
        mobileNumber: this.form.value.mobileNumber,
      },
      latitude: this.form.value.latitude,
      longitude: this.form.value.longitude,
      buildingNumber: this.form.value.buildingNumber,
      additionalNumber: this.form.value.additionalNumber,
      shortAddress: this.form.value.shortAddress,
      incidentTypeCode: this.form.value.incidentTypeCode,
      comments: this.form.value.comments,
      images: this.form.value.images,
    };

    // Nafath verification - Disabled for testing purposes
    // this.nafathService
    //   .startNafathAuthentication(report.reportedByUser.identityNumber)
    //   .pipe(take(1))
    //   .subscribe((status) => {
    //     switch (status) {
    //       case 'COMPLETED':
    //         this.submitReport(report);
    //         break;
    //       case 'CANCELLED':
    //         this.showLogo = false;
    //         this.isSending = false;
    //         this.onAuthenticationCancelled();
    //         this.nafathService.showAuthenticationError(status);
    //         break;
    //       case 'EXPIRED':
    //       case 'NOTFOUND':
    //       case 'ERROR':
    //         this.showLogo = false;
    //         this.isSending = false;
    //         this.nafathService.showAuthenticationError(status);
    //         break;
    //       default:
    //         this.showLogo = false;
    //         this.isSending = false;
    //         break;
    //     }
    //   });

    this.submitReport(report);
  }

  private submitReport(report: SubmitWaterIncidentReportDTO) {
    // If the report contains images, make sure they're properly named
    if (report.images && Array.isArray(report.images)) {
      // Log the files being sent to the API
      console.log(`Submitting ${report.images.length} images to API:`);
      report.images.forEach((file, i) => {
        console.log(`Image ${i + 1}:`, file.name, file.type, file.size);
      });
    }

    this.waterIncidentReportService
      .submitReport(report)
      .pipe(
        finalize(() => {
          this.showLogo = false;
          this.isSending = false;
        })
      )
      .subscribe({
        next: (res) => {
          this.sweetAlertService.successWithRating(
            this.en === 'en'
              ? 'Water Incident Report Submitted Successfully'
              : 'تم تقديم بلاغ حادث المياه بنجاح',
            this.en === 'en'
              ? `Your Water Incident Report #${res.incidentReferenceNumber} has been received. We will address it promptly.`
              : `تم استلام بلاغ حادث المياه رقم #${res.incidentReferenceNumber} الخاص بك. سنعالجه في أقرب وقت.`
          );

          // Reset the form to allow for a new submission
          this.resetForm();

          // Remove the router navigation to stay on the same page
          // this.router.navigate(['/services/request-service/submit-citizens-violation-report2']);
        },
        error: (err: HttpErrorResponse) => {
          // Error handling code remains the same...
          // 1) Log everything locally
          console.error('=== Submit Report Error ===');
          console.error('Status:', err.status);
          console.error('Headers:', err.headers);
          console.error('Error body:', err.error);
          console.error('Message:', err.message);

          // 2) Build a concise detail string
          let detail = '';
          if (err.error) {
            detail =
              typeof err.error === 'string'
                ? err.error
                : JSON.stringify(err.error, null, 2);
          } else {
            detail = err.message;
          }

          // 3) Show it in SweetAlert so you can copy it off your phone
          this.sweetAlertService.error(
            this.en === 'en'
              ? `Error ${err.status}`
              : `خطأ ${err.status} ${err.headers} ${err.error} ${err.message}`,
            detail,
            this.en === 'en' ? 'Copy Details' : 'نسخ التفاصيل'
          );
        },
      });
  }

  private handleError(error: any) {
    if (error.status === 400 && error.error?.title === 'Duplicate incident') {
      this.sweetAlertService.error(
        this.en === 'en' ? 'Duplicate Report' : 'بلاغ مكرر',
        this.en === 'en'
          ? 'A similar incident has already been reported in this area and is still active.'
          : 'تم بالفعل الإبلاغ عن حادث مماثل في هذه المنطقة ولا يزال نشطًا.',
        this.en === 'en' ? 'OK' : 'موافق'
      );
    } else {
      this.sweetAlertService.error(
        this.en === 'en' ? 'Error' : 'خطأ',
        this.en === 'en'
          ? 'An error occurred while submitting your report. Please try again later.'
          : 'حدث خطأ أثناء تقديم بلاغك. يرجى المحاولة مرة أخرى لاحقًا.',
        this.en === 'en' ? 'OK' : 'موافق'
      );
    }
  }

  @ViewChild(AICameraCaptureComponent)
  aiCameraComponent!: AICameraCaptureComponent;

  @ViewChild(AutoLocationComponent)
  autoLocationComponent!: AutoLocationComponent;

  resetForm() {
    this.form.reset();
    this.locationData = null;
    this.localizedAddress = null;
    this.locationCollected = false;
    this.dataAccuracyChecked = false;

    // Clear camera captured images if component exists
    if (this.aiCameraComponent) {
      this.aiCameraComponent.clear();
    }

    // Re-trigger auto location collection using the new method
    if (this.autoLocationComponent) {
      this.autoLocationComponent.resetAndGetLocation();
    }

    // Initialize the form with default values if needed
    this.form.patchValue({
      // Add any default values you want to set after reset
      // For example:
      identityNumber: '1097405326',
      mobileNumber: '0595399393',
    });
  }

  // Input validation methods
  onIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('identityNumber')?.setValue(input.value);
  }

  onMobileNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('mobileNumber')?.setValue(input.value);
  }

  onQueryRefNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^A-Za-z0-9-]/g, '');
    this.inquiryForm.get('incidentReferenceNumber')?.setValue(input.value);
  }

  onQueryIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.inquiryForm.get('identityNumber')?.setValue(input.value);
  }

  // Authentication handlers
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

  // Map methods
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

  onImagesChanged(files: File[]): void {
    console.log('Images selected:', files);

    // Update the form control with the selected images
    if (files && files.length > 0) {
      // Make sure we're sending all files to the backend
      this.form.get('images')?.setValue(files);
      this.form.get('images')?.markAsDirty();
      this.form.get('images')?.updateValueAndValidity();

      // Log each file name for troubleshooting
      files.forEach((file, index) => {
        console.log(`Image ${index + 1} name:`, file.name);
      });
    } else {
      // If no files, set to null so form validation can catch it
      this.form.get('images')?.setValue(null);
    }
  }

  // New methods for automatic location
  onAutoLocationCollectedChange(collected: boolean): void {
    this.locationCollected = collected;
  }

  onAutoLocationChange(location: { lat: number; lng: number }): void {
    if (!location) return;

    // Update the form with latitude and longitude
    this.form.patchValue({
      latitude: location.lat,
      longitude: location.lng,
    });

    // Use reverse geocoding service to get address (would need implementation)
    // For now, just setting location details manually
    this.fetchAddressDetails(location.lat, location.lng);
  }

  // Simple mock implementation - in a real app, you would use a geocoding service
  private fetchAddressDetails(lat: number, lng: number): void {
    // For demo purposes, let's create a simple address
    // In a real app, you'd make an API call to a geocoding service
    const mockAddress: IAddressNew = {
      country: 'Saudi Arabia',
      province: 'Riyadh Province',
      city: 'Riyadh',
      road: 'Main Street',
      fullAddressText: `${lat.toFixed(6)}, ${lng.toFixed(
        6
      )} - Riyadh, Saudi Arabia`,
    };

    this.localizedAddress = mockAddress;

    // Here you would normally update the form with the fetched address details
    this.form.patchValue({
      country: mockAddress.country || ' - ',
      province: mockAddress.province || ' - ',
      city: mockAddress.city || ' - ',
      road: mockAddress.road || ' - ',
    });
  }
}
