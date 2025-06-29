// water-incident-report-submission.component.ts (updated with proper address handling)
import {
  Component,
  OnInit,
  ViewChild,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule, Router } from '@angular/router';
import { take, finalize } from 'rxjs';

// Components
import { CheckboxInputComponent } from '../../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { AddressDetailsComponent } from '../../../../_shared/components/address-details/address-details.component';
import { LeafletMapComponent } from '../../../../_shared/components/leaflet-map/leaflet-map.component';
import { LocationSelectionComponent } from '../../../../_shared/components/location-selection/location-selection.component';
import { AutoLocationComponent } from '../../../../_shared/components/auto-location/auto-location.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ReplaceCommasWithHyphensPipe } from '../../../../_shared/pipes/replace-commas-with-hyphens.pipe';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { AICameraCaptureComponent } from '../../../../_shared/components/ai-camera-capture/ai-camera-capture.component';

// Services
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { UrlService } from '../../../../core/services/url.service';
import { WaterIncidentReportService } from '../../services/water-incident-report.service';
import { MapService } from '../../../../_shared/_services/map.service';

// Models
import {
  IWaterIncidentReport,
  SubmitWaterIncidentReportDTO,
  IncidentStatus,
} from '../../../../_shared/_models/IWaterIncidentReport.interface';
import {
  IAddressNew,
  ILocationAddress,
} from '../../../../_shared/_models/IAddress.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';

// Animations
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { forkJoin, catchError, EMPTY, map } from 'rxjs';

@Component({
  selector: 'app-water-incident-report',
  standalone: true,
  templateUrl: './water-incident-report-submission.component.html',
  styleUrls: ['./water-incident-report-submission.component.scss'],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    // Form components
    TextInputModernComponent2,
    DropdownInputComponent,
    CheckboxInputComponent,
    // FileDropzoneComponent,
    // DGA components
    DgaPageContainerComponent,
    DgaButtonComponent,
    DgaLoaderComponent,
    // Map/location components
    AddressDetailsComponent,
    LeafletMapComponent,
    AutoLocationComponent,
    // LocationSelectionComponent,
    // AI components
    AICameraCaptureComponent,
    // Pipes
    // ReplaceCommasWithHyphensPipe,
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
  // Language settings
  en = $localize`:@@en:en`;

  // UI state
  isSending = false;
  isLoading = false;
  showLogo = false;
  dataAccuracyChecked = false;
  isBodyOverlapped = true;
  locationCollected = false;

  // Component text content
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
    ar: 'خدمة البلاغات عن حوادث المياه',
  };

  // Forms
  form!: FormGroup;
  inquiryForm!: FormGroup;

  // Data
  incidentTypes: { value: string; label: string }[] = [];
  isInquiry = false;
  report: IWaterIncidentReport | null = null;

  // Transaction IDs from AI verification
  imageTransactionIds: string[] = [];

  // Map-related properties
  selectedLocation: { lat: number; lng: number } | null = null;
  localizedAddress: IAddressNew | null = null;
  locationTouched = false;
  locationData: ILocationAddress | null = null;
  mapData: any[] = [];
  center: [number, number] = [24.0, 45.0]; // Default Saudi Arabia center
  zoom = 15;

  // AI Image Processing related
  isIncidentTypeLocked = false;
  isProcessingImage = false;

  // ViewChild components
  @ViewChild(AICameraCaptureComponent)
  aiCameraComponent!: AICameraCaptureComponent;
  @ViewChild(LocationSelectionComponent) map!: LocationSelectionComponent;
  @ViewChild(AutoLocationComponent)
  autoLocationComponent!: AutoLocationComponent;

  // Map configuration functions
  iconSelector = () => 'blue';
  isDraggable = () => false;
  popupTemplate = (entry: any) => `
    <div class="p-2 text-center">
      <div class="font-semibold text-lg mb-4 text-blue-main">${entry.name}</div>
    </div>
  `;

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
    private http: HttpClient,
    private mapService: MapService
  ) {
    this.initForms();
  }

  /**
   * Initialize form groups with validators
   */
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

      // Location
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

      // Incident details
      incidentTypeCode: ['', Validators.required],
      UserComment: [''],
      images: [null, Validators.required],

      // UI display fields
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

  ngOnInit() {
    this.checkInquiry();
    this.loadIncidentTypes();
    this.subscribeToAICameraProcessingState();
  }

  ngAfterViewInit() {
    this.subscribeToAICameraProcessingState();
  }

  /**
   * Subscribe to the AI camera component's processing state
   */
  private subscribeToAICameraProcessingState(): void {
    if (this.aiCameraComponent) {
      this.aiCameraComponent.processingStateChange.subscribe((isProcessing) => {
        this.isProcessingImage = isProcessing;
      });

      // Subscribe to transaction ID events
      this.aiCameraComponent.transactionIdReceived.subscribe(
        (transactionId) => {
          if (
            transactionId &&
            !this.imageTransactionIds.includes(transactionId)
          ) {
            this.imageTransactionIds.push(transactionId);
            console.log(`Transaction ID received: ${transactionId}`);
          }
        }
      );
    }
  }

  /**
   * Load incident types from the service
   */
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
        this.showErrorAlert('Failed to load incident types');
      },
    });
  }

  /**
   * Check if we're in inquiry mode
   */
  checkInquiry() {
    if (this.router.url.includes('inquiry')) {
      this.isInquiry = true;
      this.isLoading = true;
      this.pageName = {
        ar: 'خدمة الاستعلام عن بلاغات المياه',
        en: 'Water Incident Report Inquiry',
      };
      this.form.disable();
      this.form.get('incidentTypeCode')?.disable();
    }
    this.setMetaTags();
  }

  /**
   * Set meta tags for SEO
   */
  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Water Incident Report Service'
        : 'الهيئة السعودية للمياه | خدمة بلاغات المياه';

    const description =
      this.en === 'en' ? this.headerContent.en : this.headerContent.ar;
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Page title
    this.titleService.setTitle(title);

    // Update canonical URL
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

  /**
   * Handle inquiry form submission
   */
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
        error: () => {
          this.report = null;
          this.showErrorAlert('No report found with the provided information');
        },
      });
  }

  /**
   * Populate form with report data from inquiry
   */
  patchFormWithReport(): void {
    if (!this.report) return;

    this.form.patchValue({
      identityNumber: this.report.reportedByUser?.identityNumber,
      mobileNumber: this.report.reportedByUser?.mobileNumber,
      incidentTypeCode: this.report.incidentTypeCode,
      UserComment: this.report.UserComment,
      latitude: this.report.incidentAddress?.latitude,
      longitude: this.report.incidentAddress?.longitude,
    });
  }

  /**
   * Load map data from report
   */
  loadMapData() {
    if (!this.report || !this.report.incidentAddress) return;

    if (
      this.report.incidentAddress.latitude &&
      this.report.incidentAddress.longitude
    ) {
      this.mapData.push({
        name: this.en === 'en' ? 'Incident Location' : 'موقع البلاغ',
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

    this.localizedAddress = this.getLocalizedAddress(
      this.report.incidentAddress
    );
  }

  /**
   * Extract localized address from geographical location
   */
  private getLocalizedAddress(location: any): IAddressNew {
    return {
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

  /**
   * Handle main form submission
   */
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

    // Get incident type code regardless of locked state
    const incidentTypeCode = this.isIncidentTypeLocked
      ? this.form.getRawValue().incidentTypeCode
      : this.form.value.incidentTypeCode;

    // Create report DTO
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
      incidentTypeCode: incidentTypeCode,
      UserComment: this.form.value.UserComment,
      images: this.form.value.images,
      // transaction IDs if available
      imageTransactionIds:
        this.imageTransactionIds.length > 0
          ? this.imageTransactionIds
          : undefined,
      imageHashes: this.aiCameraComponent
        ? this.aiCameraComponent.images.map((img) => img.imageHash)
        : undefined,
    };

    // In a production environment, we would use Nafath authentication
    // Currently disabled for testing purposes
    /*
    this.nafathService
      .startNafathAuthentication(report.reportedByUser.identityNumber)
      .pipe(take(1))
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            this.submitReport(report);
            break;
          case 'CANCELLED':
            this.showLogo = false;
            this.isSending = false;
            this.onAuthenticationCancelled();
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
    */

    // Directly submit report for testing
    this.submitReport(report);
  }

  /**
   * Submit report to the API
   */
  private submitReport(report: SubmitWaterIncidentReportDTO) {
    // Log image information for debugging
    if (report.images && Array.isArray(report.images)) {
      console.log(`Submitting ${report.images.length} images to API:`);
      report.images.forEach((file, i) => {
        console.log(`Image ${i + 1}:`, file.name, file.type, file.size);
      });
    }

    // Log transaction IDs if available
    if (report.imageTransactionIds && report.imageTransactionIds.length > 0) {
      console.log(
        `Submitting ${report.imageTransactionIds.length} transaction IDs:`,
        report.imageTransactionIds
      );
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
          this.showSuccessAlert(res.incidentReferenceNumber);
          // Reset the form to allow for a new submission
          this.resetForm();
        },
        error: (err: HttpErrorResponse) => {
          this.handleSubmissionError(err);
        },
      });
  }

  /**
   * Show success alert for submission
   */
  private showSuccessAlert(referenceNumber: string): void {
    this.sweetAlertService.successWithRating(
      this.en === 'en'
        ? 'Water Incident Report Submitted Successfully'
        : 'تم تقديم البلاغ بنجاح',
      this.en === 'en'
        ? `Your Water Incident Report #${referenceNumber} has been received. We will address it promptly.`
        : `تم استلام بلاغ المياه رقم #${referenceNumber} الخاص بك. سنعالجه في أقرب وقت.`
    );
  }

  /**
   * Handle error in API submission
   */
  private handleSubmissionError(err: HttpErrorResponse): void {
    // Log error details for debugging
    console.error('=== Submit Report Error ===');
    console.error('Status:', err.status);
    console.error('Headers:', err.headers);
    console.error('Error body:', err.error);
    console.error('Message:', err.message);

    // Build error message
    let detail = '';
    if (err.error) {
      detail =
        typeof err.error === 'string'
          ? err.error
          : JSON.stringify(err.error, null, 2);
    } else {
      detail = err.message;
    }

    // Show error alert
    this.sweetAlertService.error(
      this.en === 'en' ? `Error ${err.status}` : `خطأ ${err.status}`,
      detail,
      this.en === 'en' ? 'Copy Details' : 'نسخ التفاصيل'
    );
  }

  /**
   * Generic error alert
   */
  private showErrorAlert(messageKey: string): void {
    const messages = {
      'Failed to load incident types': {
        en: 'Failed to load incident types',
        ar: 'فشل في تحميل أنواع البلاغات',
      },
      'No report found with the provided information': {
        en: 'No report found with the provided information',
        ar: 'لم يتم العثور على بلاغ بالمعلومات المقدمة',
      },
      'Duplicate Report': {
        en: 'A similar incident has already been reported in this area and is still active.',
        ar: 'تم تقديم بلاغ مماثل في هذه المنطقة ولا يزال نشطًا.',
      },
      'General Error': {
        en: 'An error occurred while submitting your report. Please try again later.',
        ar: 'حدث خطأ أثناء تقديم بلاغك. يرجى المحاولة مرة أخرى لاحقًا.',
      },
    };

    const titleText = this.en === 'en' ? 'Error' : 'خطأ';
    const message =
      messages[messageKey as keyof typeof messages] ||
      messages['General Error'];
    const buttonText = this.en === 'en' ? 'OK' : 'موافق';

    this.sweetAlertService.error(
      titleText,
      this.en === 'en' ? message.en : message.ar,
      buttonText
    );
  }

  /**
   * Reset form to initial state
   */
  resetForm() {
    // Reset form and state
    this.form.reset();
    this.locationData = null;
    this.localizedAddress = null;
    this.locationCollected = false;
    this.dataAccuracyChecked = false;
    this.isIncidentTypeLocked = false;
    this.isProcessingImage = false;
    this.imageTransactionIds = []; // Reset transaction IDs
    this.mapData = [];

    // Clear camera captured images
    if (this.aiCameraComponent) {
      this.aiCameraComponent.clear();
    }

    // Re-trigger auto location collection
    if (this.autoLocationComponent) {
      this.autoLocationComponent.resetAndGetLocation();
    }

    // Set default values
    this.form.patchValue({
      identityNumber: '1097405326',
      mobileNumber: '0595399393',
    });
  }

  // UI Handlers

  /**
   * Open map modal for location selection
   */
  openMapModal() {
    this.map.openMapModal();
  }

  /**
   * Handle location description update
   */
  getLocationDescription(value: string) {
    this.form.patchValue({
      locationDescription: value,
    });
  }

  /**
   * Handle location change from map component
   */
  onLocationChange(locationData: ILocationAddress) {
    if (!locationData) return;

    this.locationData = locationData;
    this.selectedLocation = {
      lat: this.locationData.latitude,
      lng: this.locationData.longitude,
    };

    this.localizedAddress =
      this.en === 'en' ? locationData.addressEn : locationData.addressAr;

    this.updateFormWithLocation(locationData);
  }

  /**
   * Update form with location data
   */
  private updateFormWithLocation(locationData: ILocationAddress): void {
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

  /**
   * Handle image selection
   */
  onImagesChanged(files: File[]): void {
    if (files && files.length > 0) {
      // Update form control
      this.form.get('images')?.setValue(files);
      this.form.get('images')?.markAsDirty();
      this.form.get('images')?.updateValueAndValidity();

      // Log files for troubleshooting
      files.forEach((file, index) => {
        console.log(`Image ${index + 1} name:`, file.name);
      });

      // Lock incident type when images are present
      this.isIncidentTypeLocked = true;

      // Collect transaction IDs from AI camera component
      if (this.aiCameraComponent) {
        this.imageTransactionIds = this.aiCameraComponent.getTransactionIds();
        console.log('Transaction IDs collected:', this.imageTransactionIds);
      }
    } else {
      // Clear images
      this.form.get('images')?.setValue(null);
      this.isIncidentTypeLocked = false;
      this.imageTransactionIds = [];
    }
  }

  /**
   * Handle transaction ID received from AI camera
   */
  onTransactionIdReceived(transactionId: string): void {
    if (transactionId && !this.imageTransactionIds.includes(transactionId)) {
      this.imageTransactionIds.push(transactionId);
      console.log(`Transaction ID added: ${transactionId}`);
    }
  }

  /**
   * Track auto location collection status
   */
  onAutoLocationCollectedChange(collected: boolean): void {
    this.locationCollected = collected;
  }

  /**
   * Handle auto location coordinates
   */
  onAutoLocationChange(location: { lat: number; lng: number }): void {
    if (!location) return;

    console.log(`Location update received: ${location.lat}, ${location.lng}`);

    // Update form with coordinates
    this.form.patchValue({
      latitude: location.lat,
      longitude: location.lng,
    });

    // Update map data for visualization
    this.mapData = [
      {
        name: this.en === 'en' ? 'Incident Location' : 'موقع البلاغ',
        coords: [location.lat, location.lng],
      },
    ];
    this.center = [location.lat, location.lng];

    // Fetch location details using MapService (similar to CitizensViolationReportsComponent)
    this.fetchAddressDetails(location.lat, location.lng);
  }

  /**
   * Properly fetch address details from coordinates using MapService
   * This is the key fix to ensure addresses are loaded correctly in both languages
   */
  private fetchAddressDetails(lat: number, lng: number): void {
    // Format coordinates to fixed precision
    const latitude = this.formatCoordinate(lat);
    const longitude = this.formatCoordinate(lng);

    // Create observables for both language requests (English and Arabic)
    const enRequest$ = this.mapService.getLocationDetailsNew(
      longitude,
      latitude,
      'en'
    );
    const arRequest$ = this.mapService.getLocationDetailsNew(
      longitude,
      latitude,
      'ar'
    );

    // Combine both requests using forkJoin to get both language versions
    forkJoin({
      en: enRequest$,
      ar: arRequest$,
    })
      .pipe(
        map(({ en: enResponse, ar: arResponse }) => ({
          latitude: latitude,
          longitude: longitude,
          // English address data
          addressEn: {
            iSO3166_2_lvl4: enResponse.address['ISO3166-2-lvl4'],
            country_code: enResponse.address.country_code,
            postcode: enResponse.address.postcode,
            city: enResponse.address.city,
            country: enResponse.address.country,
            province: enResponse.address.province,
            road: enResponse.address.road,
            state: enResponse.address.state,
            suburb: enResponse.address.suburb,
            residential: enResponse.address.residential,
            municipality: enResponse.address.municipality,
            industrial: enResponse.address.industrial,
            neighbourhood: enResponse.address.neighbourhood,
            fullAddressText: enResponse.display_name,
          },
          // Arabic address data
          addressAr: {
            iSO3166_2_lvl4: arResponse.address['ISO3166-2-lvl4'],
            country_code: arResponse.address.country_code,
            postcode: arResponse.address.postcode,
            city: arResponse.address.city,
            country: arResponse.address.country,
            province: arResponse.address.province,
            road: arResponse.address.road,
            state: arResponse.address.state,
            suburb: arResponse.address.suburb,
            residential: arResponse.address.residential,
            municipality: arResponse.address.municipality,
            industrial: arResponse.address.industrial,
            neighbourhood: arResponse.address.neighbourhood,
            fullAddressText: arResponse.display_name,
          },
        })),
        catchError((error) => {
          console.error('Error fetching location details:', error);
          return EMPTY;
        })
      )
      .subscribe((locationData) => {
        // Save the full location data
        this.locationData = locationData;

        // Set localized address based on current language
        this.localizedAddress =
          this.en === 'en' ? locationData.addressEn : locationData.addressAr;

        // Update form with the address details
        this.updateFormWithLocation(locationData);

        console.log('Address details fetched successfully:', locationData);
      });
  }

  /**
   * Format coordinate to the specified precision for API calls
   */
  private formatCoordinate(value: number): number {
    return Number(value.toFixed(8));
  }

  /**
   * Input validation helpers
   */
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

  /**
   * Authentication event handlers
   */
  onAuthenticationSuccess() {
    console.log('Authentication successful');
  }

  onAuthenticationCancelled() {
    console.log('Authentication cancelled by user');
  }

  onAuthenticationFailure(reason: string) {
    console.log('Authentication failed:', reason);
    this.showErrorAlert('General Error');
  }
}
