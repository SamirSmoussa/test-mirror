import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, OnInit, PLATFORM_ID, ViewChild, AfterViewInit, OnDestroy, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { Location } from '@angular/common';
import { MapService } from '../../../../_shared/_services/map.service';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { UrlService } from '../../../../core/services/url.service';
import { WaterIncidentReportAiService } from '../../service/water-incident-report-ai.service';
import { Router } from '@angular/router';
import { AutoLocationComponent } from '../auto-location/auto-location.component';
import { IAddressNew, ILocationAddress } from '../../../../_shared/_models/IAddress.interface';
import { SubmitWaterIncidentReportDTO } from '../../../../_shared/_models/IWaterIncidentReport.interface';
import { catchError, EMPTY, finalize, forkJoin, map, take } from 'rxjs';
import { DgaToasterService } from '../../../../_shared/_dga-toaster/services/dga-toaster.service';
import { AICameraCaptureComponent } from '../ai-camera-capture/ai-camera-capture.component';
import { RatingComponent } from '../rating/rating.component';

@Component({
  selector: 'app-water-incident-report-ai',
  standalone: true,
  imports: [CommonModule, AutoLocationComponent, ReactiveFormsModule, AICameraCaptureComponent, FormsModule, RatingComponent],
  templateUrl: './water-incident-report-ai.component.html',
  styleUrl: './water-incident-report-ai.component.scss'
})
export class WaterIncidentReportAiComponent implements OnInit, AfterViewInit, OnDestroy {
  // ✅ Fixed ViewChild declaration with proper property name
  @ViewChild(AICameraCaptureComponent)
  aiCameraComponent!: AICameraCaptureComponent;
  en = $localize`:@@en:en`;
  stopAnimatedBorder = false;
  step = 1;
  introMovedUp = false;
  text = `
   <p class="line delay-1">مرحبا انا <span>نهلة </span></p>
          <p class="line delay-2">مساعدتك الذكية في الابلاغ عن حوادث المياه</p>
  `;

  form!: FormGroup;
  feedbackForm!: FormGroup;
  incidentTypes: { value: string; label: string }[] = [];
  dataAccuracyChecked = false;
  showLogo = false;
  isSending = false;

  // Location properties
  locationCollected = false;
  selectedLocation: { lat: number; lng: number } | null = null;
  localizedAddress: IAddressNew | null = null;
  locationTouched = false;
  locationData: ILocationAddress | null = null;

  // AI Image Processing related
  isIncidentTypeLocked = false;
  isProcessingImage = false;

  // Transaction IDs from AI verification
  imageTransactionIds: string[] = [];

  // Signal
  stepSignal = this.waterIncidentReportService.step;

  // Modal methods
  showModal = false;
  referenceNumber: string = '';

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,
    private metaService: Meta,
    private waterIncidentReportService: WaterIncidentReportAiService,
    private router: Router,
    private toast: DgaToasterService,
    private mapService: MapService,
    private location: Location
  ) { }

  ngOnInit(): void {
    // Move intro up after animation (e.g. 2.5s)
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.introMovedUp = true;
      }, 3500);

      this.initBackButtonPrevention();
    }

    this.initForms();
    this.loadIncidentTypes();
  }

  ngAfterViewInit(): void {
    this.subscribeToAICameraProcessingState();
  }

  ngOnDestroy(): void {
    this.removeAllListeners();
  }

  private initForms(): void {
    this.form = this.fb.group({
      identityNumber: [
        '1097405326',
        [Validators.required],
      ],
      mobileNumber: [
        '0595399393',
        [Validators.required],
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
      comments: [''],
      images: [null, Validators.required],
      dataAccuracyChecked: [false, [Validators.requiredTrue]] // Requires checkbox to be checked
    });

    this.feedbackForm = this.fb.group({
      starts: [''],
      comment: ['']
    });
  }

  // Load incident types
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
      },
    });
  }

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
      this.removeAllListeners(); // Clean up before navigation
      this.router.navigate(['/']);
      return;
    }
    this.stepSignal.update((step) => step - 1);
  }

  // Location methods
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

  // Camera methods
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

  // Validation methods
  onQueryIdNumberInput(event: any): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('identityNumber')?.setValue(input.value);
  }

  // Submit form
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
      // latitude: this.form.value.latitude,
      // longitude: this.form.value.longitude,
      latitude: 26.36564,
      longitude: 35.866,
      buildingNumber: this.form.value.buildingNumber,
      additionalNumber: this.form.value.additionalNumber,
      shortAddress: this.form.value.shortAddress,
      incidentTypeCode: this.form.value.incidentTypeCode.value,
      comments: this.form.value.comments,
      images: this.form.value.images,
      // Use the latest transaction IDs
      imageTransactionIds: finalTransactionIds.length > 0 ? finalTransactionIds : undefined,
      // Use the latest image hashes
      imageHashes: finalImageHashes.length > 0 ? finalImageHashes : undefined,
    };

    console.log('=== Final Report Data ===');
    console.log('Report:', report);
    console.log('Transaction IDs:', report.imageTransactionIds);
    console.log('Image Hashes:', report.imageHashes);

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

    // Submit report
    // this.submitReport(report);
  }

  /**
   * Submit report to the API
   */
  private submitReport(report: SubmitWaterIncidentReportDTO): void {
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
          this.referenceNumber = res.incidentReferenceNumber
          this.nextStep()
          this.resetForm();
        },
        error: (err: HttpErrorResponse) => {
          this.handleSubmissionError(err);
        },
      });
  }

  private handleSubmissionError(err: HttpErrorResponse): void {
    // Log error details for debugging
    console.error('=== Submit Report Error ===');
    console.error('Status:', err.status);
    console.error('Headers:', err.headers);
    console.error('Error body:', err.error);
    console.error('Message:', err.message);

    // Build error message
    let detail = err.error.title;

    // Show error alert
    this.sweetAlertService.error(
      this.en === 'en' ? `Error ${err.status}` : `خطأ ${err.status}`,
      detail,
      this.en === 'en' ? 'Copy Details' : 'نسخ التفاصيل'
    );

    this.toast.error(
      this.en === 'en' ? `Error` : `خطأ`,
      detail,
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

  resetForm(): void {
    console.log('=== Resetting Form ===');

    // Reset form and state
    this.form.reset();
    this.locationData = null;
    this.locationCollected = false;
    this.dataAccuracyChecked = false;
    this.isIncidentTypeLocked = false;
    this.isProcessingImage = false;
    this.imageTransactionIds = []; // Reset transaction IDs

    // Clear camera captured images
    if (this.aiCameraComponent) {
      this.aiCameraComponent.clear();
      console.log('AI Camera component cleared');
    }

    // Set default values
    this.form.patchValue({
      identityNumber: '1097405326',
      mobileNumber: '0595399393',
    });

    console.log('Form reset complete');
  }

  // Modal methods
  closeModal(): void {
    this.showModal = false;
  }

  openModal(): void {
    this.showModal = true;
  }

  newSubmitReport() {
    if (isPlatformBrowser(this.platformId)) {
      window.location.reload();
      this.resetForm();
    }
  }

  // ==================== BACK BUTTON PREVENTION METHODS ====================

  // Setup back button prevention - IMPROVED VERSION
  private setupBackButtonPrevention(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Method 1: Add a hash to create history entry
    if (!window.location.hash) {
      window.location.hash = 'no-back';
    }

    // Method 2: Listen for hashchange
    window.addEventListener('hashchange', this.handleHashChange.bind(this));

    // Method 3: Listen for popstate as backup
    window.addEventListener('popstate', this.handleBackButton.bind(this));

    // Method 4: Push state as additional backup
    history.pushState({ page: 'water-incident' }, '', window.location.href);
  }

  // Handle hash change (primary method)
  private handleHashChange(event: HashChangeEvent): void {
    const message = this.en === 'en'
      ? 'Are you sure you want to leave this page? Your progress might be lost.'
      : 'هل أنت متأكد من أنك تريد مغادرة هذه الصفحة؟ قد يتم فقدان تقدمك.';

    const shouldLeave = confirm(message);

    if (!shouldLeave) {
      // Prevent navigation by restoring hash
      window.location.hash = 'no-back';
    } else {
      // Allow navigation - remove listeners first to prevent loops
      this.removeAllListeners();
      window.history.back();
    }
  }

  // Handle browser back button (backup method)
  private handleBackButton(event: PopStateEvent): void {
    const message = this.en === 'en'
      ? 'Are you sure you want to leave this page? Your progress might be lost.'
      : 'هل أنت متأكد من أنك تريد مغادرة هذه الصفحة؟ قد يتم فقدان تقدمك.';

    const shouldLeave = confirm(message);

    if (!shouldLeave) {
      // Prevent navigation by pushing state again
      history.pushState({ page: 'water-incident' }, '', window.location.href);
      window.location.hash = 'no-back';
    } else {
      // Allow navigation
      this.removeAllListeners();
    }
  }

  // Remove all listeners to prevent conflicts
  private removeAllListeners(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('popstate', this.handleBackButton.bind(this));
      window.removeEventListener('hashchange', this.handleHashChange.bind(this));
    }
  }

  // REMOVED: beforeunload handler so page reload works normally
  // No @HostListener('window:beforeunload') - this allows normal page refresh

  // Helper method to determine if leaving should be prevented (still used for back button logic)
  private shouldPreventLeaving(): boolean {
    return (
      this.form?.dirty ||
      this.stepSignal() > 1 ||
      this.imageTransactionIds.length > 0 ||
      this.locationCollected ||
      this.form?.get('incidentTypeCode')?.value?.value
    );
  }

  // Initialize back button prevention
  private initBackButtonPrevention(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.setupBackButtonPrevention();
      }, 1000); // Increased delay to ensure page is fully loaded
    }
  }

  // Add this method to clean up when navigating away properly
  onRouteChange(): void {
    this.removeAllListeners();
  }
}