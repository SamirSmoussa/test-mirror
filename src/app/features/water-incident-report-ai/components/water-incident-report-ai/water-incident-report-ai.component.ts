import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  HostListener,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { catchError, EMPTY, finalize, forkJoin, map, take } from 'rxjs';

import { MapService } from '../../../../_shared/_services/map.service';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { UrlService } from '../../../../core/services/url.service';
import { WaterIncidentReportAiService } from '../../service/water-incident-report-ai.service';
import { DgaToasterService } from '../../../../_shared/_dga-toaster/services/dga-toaster.service';

import { AutoLocationComponent } from '../auto-location/auto-location.component';
// import { AICameraCaptureComponent } from '../ai-camera-capture/ai-camera-capture.component';
import { RatingComponent } from '../rating/rating.component';

import {
  IAddressNew,
  ILocationAddress,
} from '../../../../_shared/_models/IAddress.interface';
import { SubmitWaterIncidentReportDTO } from '../../../../_shared/_models/IWaterIncidentReport.interface';
import { environment } from '../../../../../environments/environment';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { AICameraCaptureComponent } from '../ai-camera-capture/ai-camera-capture.component';
import { AddressDetailsComponent } from '../../../../_shared/components/address-details/address-details.component';
import { ReplaceCommasWithHyphensPipe } from '../../../../_shared/pipes/replace-commas-with-hyphens.pipe';

@Component({
  selector: 'app-water-incident-report-ai',
  standalone: true,
  imports: [
    CommonModule,
    AutoLocationComponent,
    ReactiveFormsModule,
    AICameraCaptureComponent,
    FormsModule,
    RatingComponent,
    AddressDetailsComponent,
    ReplaceCommasWithHyphensPipe,
  ],
  templateUrl: './water-incident-report-ai.component.html',
  styleUrls: ['./water-incident-report-ai.component.scss'],
})
export class WaterIncidentReportAiComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  // ===== VIEW CHILD =====
  @ViewChild(AICameraCaptureComponent)
  aiCameraComponent!: AICameraCaptureComponent;

  // ===== LANGUAGE =====
  en = $localize`:@@en:en`;

  // ===== UI STATE =====
  stopAnimatedBorder = false;
  step = 1;
  introMovedUp = false;
  showLogo = false;
  isSending = false;
  showModal = false;

  // ===== TEXT CONTENT =====
  text = `
   <p class="line delay-1">مرحبا انا <span>نهلة </span></p>
          <p class="line delay-2">مساعدتك الذكية في الابلاغ عن حوادث المياه</p>
  `;

  // ===== FORMS =====
  form!: FormGroup;
  feedbackForm!: FormGroup;

  localizedAddress: IAddressNew | null = null;

  // ===== INCIDENT TYPES =====
  incidentTypes: { value: string; label: string }[] = [];

  // ===== DATA VALIDATION =====
  dataAccuracyChecked = false;

  // ===== LOCATION PROPERTIES =====
  locationCollected = false;
  selectedLocation: { lat: number; lng: number } | null = null;
  locationTouched = false;
  locationData: ILocationAddress | null = null;

  // ===== AI IMAGE PROCESSING =====
  isIncidentTypeLocked = false;
  isProcessingImage = false;
  imageTransactionIds: string[] = [];

  // ===== SIGNALS =====
  stepSignal = this.waterIncidentReportService.step;

  // ===== MODAL DATA =====
  referenceNumber: string = '';

  pageName: ILocalizedItem = {
    en: 'AI-Powered Water Incident Reporting (Nahla)',
    ar: 'تقديم بلاغات المياه باستخدام الذكاء الاصطناعي (نهلة)',
  };

  keywords: ILocalizedItem = {
    en: 'AI, water incidents, leaks, overflows, quality issues, Nahla, smart reporting, Saudi Water Authority',
    ar: 'الذكاء الاصطناعي، بلاغات المياه، تسربات، فيضانات، جودة المياه، نهلة، الإبلاغ الذكي، الهيئة السعودية للمياه',
  };

  description: ILocalizedItem = {
    en: 'Submit and track water incident reports using AI with Nahla from the Saudi Water Authority. Detect leaks, overflows, and quality issues faster to help protect water resources efficiently.',
    ar: 'قدّم وتتبع بلاغات حوادث المياه باستخدام الذكاء الاصطناعي مع "نهلة" من الهيئة السعودية للمياه. ساهم في اكتشاف التسربات والفيضانات ومشكلات الجودة بسرعة وفعالية لحماية موارد المياه.',
  };
  isBrowser?: boolean;

  // ===== CONSTRUCTOR =====
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,
    private waterIncidentReportService: WaterIncidentReportAiService,
    private router: Router,
    private toast: DgaToasterService,
    private mapService: MapService,
    private location: Location,
    private http: HttpClient,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // ===== LIFECYCLE HOOKS =====
  ngOnInit(): void {
    // Move intro up after animation (e.g. 2.5s)
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.introMovedUp = true;
      }, 3500);
    }

    this.initForms();
    this.loadIncidentTypes();
    this.setMetaTags();
  }

  ngAfterViewInit(): void {
    this.subscribeToAICameraProcessingState();
  }

  ngOnDestroy(): void {}

  // ===== FORM INITIALIZATION =====
  private initForms(): void {
    this.form = this.fb.group({
      identityNumber: [
        '',
        [Validators.required, Validators.pattern('^[12]\\d{9}$')],
      ],
      mobileNumber: [
        '',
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
      // Incident details
      incidentTypeCode: [{ value: '', label: '' }],
      UserComment: [''],
      images: [null, Validators.required],
      dataAccuracyChecked: [false, [Validators.requiredTrue]], // Requires checkbox to be checked
    });

    this.feedbackForm = this.fb.group({
      experienceRating: [''],
      applicationRating: [''],
      feedback: [''],
      locationDescription: [''],
    });
  }

  // ===== DATA LOADING METHODS =====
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

  getLocationDescription(value: string) {
    this.form.patchValue({
      locationDescription: value,
    });
  }

  // ===== NAVIGATION METHODS =====
  selectIncidentType(typeCode: { value: string; label: string }): void {
    console.log('Incident type selected:', typeCode);
    this.form.patchValue({ incidentTypeCode: typeCode });
    this.nextStep();
    console.log('Form value after incident type selection:', this.form.value);
  }

  nextStep(): void {
    this.stepSignal.update((step) => step + 1);
  }

  prevStep(): void {
    if (this.stepSignal() === 1) {
      this.router.navigate(['/services']);
      return;
    }
    if (this.stepSignal() === 2 && this.showChangeReportTypeModal === false) {
      this.openChangeReportTypeModal();
      return;
    }
    this.stepSignal.update((step) => step - 1);
    this.resetForm();
  }

  // ===== LOCATION METHODS =====
  onAutoLocationChange(location: { lat: number; lng: number }): void {
    if (!location) return;

    console.log(`Location update received: ${location.lat}, ${location.lng}`);

    // Update form with coordinates
    this.form.patchValue({
      latitude: location.lat,
      longitude: location.lng,
    });

    // Fetch location details using MapService
    this.fetchAddressDetails(location.lat, location.lng);
  }

  onAutoLocationCollectedChange(collected: boolean): void {
    this.locationCollected = collected;
  }

  onLocationChange(locationData: ILocationAddress): void {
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

  private formatCoordinate(value: number): number {
    return Number(value.toFixed(8));
  }

  // ===== CAMERA METHODS =====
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

  onTransactionIdReceived(transactionId: string): void {
    console.log('Transaction ID received in parent:', transactionId);
    if (transactionId && !this.imageTransactionIds.includes(transactionId)) {
      this.imageTransactionIds.push(transactionId);
      console.log(`Transaction ID added: ${transactionId}`);
      console.log('All transaction IDs:', this.imageTransactionIds);
    }
  }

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

  // ===== VALIDATION METHODS =====

  private convertArabicToEnglishNumbers(input: string): string {
    const arabicNumbers = '٠١٢٣٤٥٦٧٨٩';
    const englishNumbers = '0123456789';

    return input.replace(/[٠-٩]/g, (match) => {
      return englishNumbers[arabicNumbers.indexOf(match)];
    });
  }

  // منع إدخال أي شيء غير الأرقام
  onKeyPress(event: KeyboardEvent): void {
    const charCode = event.which || event.keyCode;
    const char = String.fromCharCode(charCode);

    // السماح بالأرقام الإنجليزية والعربية فقط
    const isEnglishDigit = /[0-9]/.test(char);
    const isArabicDigit = /[٠-٩]/.test(char);

    if (!isEnglishDigit && !isArabicDigit) {
      event.preventDefault();
    }
  }

  // التعامل مع اللصق
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedText = event.clipboardData?.getData('text') || '';
    const convertedText = this.convertArabicToEnglishNumbers(pastedText);
    const numbersOnly = convertedText.replace(/[^0-9]/g, '');

    if (numbersOnly.length <= 10) {
      const target = event.target as HTMLInputElement;
      target.value = numbersOnly;

      // تحديث قيمة الفورم
      const controlName = target.getAttribute('formControlName');
      if (controlName) {
        this.form.get(controlName)?.setValue(numbersOnly);
      }
    }
  }

  onQueryIdNumberInput(event: any): void {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // تحويل الأرقام العربية إلى إنجليزية
    value = this.convertArabicToEnglishNumbers(value);

    // إزالة أي شيء غير الأرقام
    value = value.replace(/[^0-9]/g, '');

    // تحديد الحد الأقصى بـ 10 أرقام
    if (value.length > 10) {
      value = value.substring(0, 10);
    }

    // تحديث حقل الإدخال والقيمة في النموذج
    input.value = value;
    this.form.get('identityNumber')?.setValue(value, { emitEvent: false });
  }

  onMobileNumberInput(event: any): void {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // تحويل الأرقام العربية إلى إنجليزية
    value = this.convertArabicToEnglishNumbers(value);

    // إزالة أي شيء غير الأرقام
    value = value.replace(/[^0-9]/g, '');

    // تحديد الحد الأقصى بـ 10 أرقام
    if (value.length > 10) {
      value = value.substring(0, 10);
    }

    input.value = value;
    this.form.get('mobileNumber')?.setValue(value);
  }
  // ===== FORM SUBMISSION =====

  isDuplicate: boolean = false;
  isIncidentOwner: boolean = false;
  IncidentReferenceNumber = '';
  supportedUsersCount = 0;
  supportModal = false;
  closeSupportModal() {
    this.supportModal = false;
  }
  closeIncidentOwnerModal() {
    this.isIncidentOwner = false;
  }
  checkIsDuplicate(report: SubmitWaterIncidentReportDTO) {
    const formData = new FormData();
    formData.append('latitude', this.form.value.latitude);
    formData.append('longitude', this.form.value.longitude);
    formData.append('incidentTypeCode', this.form.value.incidentTypeCode.value);
    formData.append('userNationalId', this.form.value.identityNumber);

    this.waterIncidentReportService.checkDuplicate(formData).subscribe({
      next: (res) => {
        console.log('Report isDuplicate', res);
        this.isDuplicate =
          res.isDuplicateOpenIncident === true && res.isIncidentOwner === false;
        this.isIncidentOwner =
          res.isIncidentOwner || res.isAlreadySupportedUser;

        if (this.isDuplicate === true && res.isAlreadySupportedUser == false) {
          this.supportModal = true;
          this.IncidentReferenceNumber = res.incidentReferenceNumber;
          this.supportedUsersCount = res.supportedUsersCount;

          this.showLogo = false;
          this.isSending = false;
        }
        if (
          res.isDuplicateOpenIncident == false &&
          (res.isIncidentOwner == false || res.isAlreadySupportedUser == false)
        ) {
          this.submitReport(report);
          return; // Don't reset loading here, let submitReport handle it
        }

        // Only reset loading if not proceeding to submit
        this.showLogo = false;
        this.isSending = false;
      },

      error: (err: HttpErrorResponse) => {
        this.showLogo = false;
        this.isSending = false;
        console.log(err);
      },
    });
  }

  supportReport() {
    // Get the latest data from AI camera component
    let finalTransactionIds: string[] = [];
    let finalImageHashes: string[] = [];

    if (this.aiCameraComponent) {
      finalTransactionIds = this.aiCameraComponent.getTransactionIds();
      finalImageHashes = this.aiCameraComponent.images.map((image) => {
        return image.imageHash;
      });

      console.log('Final transaction IDs from component:', finalTransactionIds);
      console.log('Final image hashes from component:', finalImageHashes);
      console.log('AI Camera component images:', this.aiCameraComponent.images);
    }

    // Set loading state for support
    this.showLogo = true;
    this.isSending = true;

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
      incidentTypeCode: this.form.value.incidentTypeCode.value,
      UserComment: this.form.value.UserComment,
      images: this.form.value.images,
      imageTransactionIds:
        finalTransactionIds.length > 0 ? finalTransactionIds : undefined,
      imageHashes: finalImageHashes.length > 0 ? finalImageHashes : undefined,
      IncidentReferenceNumber: this.IncidentReferenceNumber,
    };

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

    // Log image hashes if available
    if (report.imageHashes && report.imageHashes.length > 0) {
      console.log(
        `Submitting ${report.imageHashes.length} image hashes:`,
        report.imageHashes
      );
    }

    this.waterIncidentReportService.addSupportReport(report).subscribe({
      next: (res) => {
        console.log('Report submitted successfully:', res);
        this.referenceNumber = res.incidentReferenceNumber;
        this.showLogo = false;
        this.isSending = false;
        this.nextStep();
        this.resetForm();
      },
      error: (err: HttpErrorResponse) => {
        this.showLogo = false;
        this.isSending = false;
        this.handleSubmissionError(err);
      },
    });
  }

  onSubmit(): void {
    console.log('=== Form Submission ===');
    console.log('Form valid:', this.form.valid);
    console.log('Form value:', this.form.value);
    console.log('Location data exists:', !!this.locationData);
    console.log('Location collected:', this.locationCollected);

    if (this.form.invalid || (!this.locationData && !this.locationCollected)) {
      this.form.markAllAsTouched();
      this.locationTouched = true;
      console.log('Form validation failed');
      return;
    }

    this.showLogo = true;
    this.isSending = true;

    // Get the latest data from AI camera component
    let finalTransactionIds: string[] = [];
    let finalImageHashes: string[] = [];

    if (this.aiCameraComponent) {
      finalTransactionIds = this.aiCameraComponent.getTransactionIds();
      finalImageHashes = this.aiCameraComponent.images.map((image) => {
        return image.imageHash;
      });

      console.log('Final transaction IDs from component:', finalTransactionIds);
      console.log('Final image hashes from component:', finalImageHashes);
      console.log('AI Camera component images:', this.aiCameraComponent.images);
    }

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
      incidentTypeCode: this.form.value.incidentTypeCode.value,
      UserComment: this.form.value.UserComment,
      images: this.form.value.images,
      imageTransactionIds:
        finalTransactionIds.length > 0 ? finalTransactionIds : undefined,
      imageHashes: finalImageHashes.length > 0 ? finalImageHashes : undefined,
    };

    console.log('=== Final Report Data ===');
    console.log('Report:', report);
    console.log('Transaction IDs:', report.imageTransactionIds);
    console.log('Image Hashes:', report.imageHashes);

    this.nafathService
      .startNafathAuthentication(report.reportedByUser.identityNumber)
      .pipe(
        take(1),
        finalize(() => {
          // Only reset loading if authentication failed
          // Successful authentication will continue to checkIsDuplicate
        })
      )
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            this.checkIsDuplicate(report);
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

  /**
   * Submit report to the API
   */
  private submitReport(report: SubmitWaterIncidentReportDTO): void {
    // Ensure loading state continues from previous step
    this.showLogo = true;
    this.isSending = true;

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

    // Log image hashes if available
    if (report.imageHashes && report.imageHashes.length > 0) {
      console.log(
        `Submitting ${report.imageHashes.length} image hashes:`,
        report.imageHashes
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
          console.log('Report submitted successfully:', res);
          this.referenceNumber = res.incidentReferenceNumber;
          this.nextStep();
          this.resetForm();
        },
        error: (err: HttpErrorResponse) => {
          this.handleSubmissionError(err);
        },
      });
  }

  // ===== ERROR HANDLING =====
  private handleSubmissionError(err: HttpErrorResponse): void {
    // Log error details for debugging
    console.error('=== Submit Report Error ===');
    console.error('Status:', err.status);
    console.error('Headers:', err.headers);
    console.error('Error body:', err.error);
    console.error('Message:', err.message);

    // Build error message
    let title = err.error.title;
    let detail = err.error.detail;

    // Show error alert
    this.toast.error(title, detail, 5000);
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

  // ===== FORM RESET =====
  resetForm(): void {
    console.log('=== Resetting Form ===');

    // Reset form and state
    this.form.reset();
    this.feedbackForm.reset();
    this.aiCameraComponent?.clear();
    this.locationData = null;
    this.locationCollected = false;
    this.dataAccuracyChecked = false;
    this.isIncidentTypeLocked = false;
    this.isProcessingImage = false;
    this.imageTransactionIds = []; // Reset transaction IDs
    this.isDuplicate = false;
    this.IncidentReferenceNumber = '';
    this.supportModal = false;
    this.isIncidentOwner = false;

    // Clear camera captured images
    if (this.aiCameraComponent) {
      this.aiCameraComponent.clear();
      console.log('AI Camera component cleared');
    }

    // Set default values
    this.form.patchValue({
      identityNumber: '',
      mobileNumber: '',
    });

    console.log('Form reset complete');
  }

  // ===== MODAL METHODS =====
  closeModal(): void {
    this.showModal = false;
  }

  openModal(): void {
    this.showModal = true;
  }

  newSubmitReport() {
    if (isPlatformBrowser(this.platformId)) {
      window.location.href =
        'services/request-service/submit-citizens-violation-report-ai';
      this.resetForm();
    }
  }

  showChangeReportTypeModal = false;
  closeShowChangeReportTypeModal() {
    this.showChangeReportTypeModal = false;
  }
  openChangeReportTypeModal() {
    this.showChangeReportTypeModal = true;
  }
  changeReportType() {
    this.prevStep();
    this.closeShowChangeReportTypeModal();
  }

  userIp: string = '';

  getUserIp(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http
        .get<{ ip: string }>('https://api.ipify.org?format=json')
        .subscribe(
          (response: any) => {
            this.userIp = response.ip;
            resolve();
          },
          (error) => {
            console.error('Error fetching IP:', error);
            this.userIp = 'Unable to fetch IP';
            reject(error);
          }
        );
    });
  }

  apiUrl = environment.apiUrl;

  async submitRating() {
    try {
      await this.getUserIp();
    } catch (error) {
      console.warn('IP fetch failed, continuing with submission');
    }

    const fullUrl = window.location.href;
    const submissionData = {
      experienceRating: this.feedbackForm.value.experienceRating,
      applicationProcessRating: this.feedbackForm.value.applicationRating,
      feedback: this.feedbackForm.value.feedback?.trim() || '',
      fullUrl: fullUrl,
      userIp: this.userIp,
    };

    console.log('Submission data:', submissionData);

    this.http
      .post(`${this.apiUrl}/api/ServiceRatingFeedback`, submissionData)
      .subscribe(
        (response: any) => {
          console.log('Rating submitted successfully:', response);
          this.newSubmitReport();
        },
        (error: HttpErrorResponse) => {
          console.error('Error submitting rating:', error);
          if (error.status === 400) {
            console.error('Bad request - Invalid data');
          } else if (error.status === 500) {
            console.error('Server error');
          } else {
            console.error('Unexpected error occurred');
          }
        }
      );
  }

  setMetaTags() {
    const title = this.pageName[this.en];

    const description =
      this.en === 'en' ? this.description.en : this.description.ar;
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
      content: this.keywords[this.en],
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
}
