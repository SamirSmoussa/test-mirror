import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, Inject, OnInit, PLATFORM_ID, ViewChild, AfterViewInit, OnDestroy, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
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
import { AICameraCaptureComponent } from '../ai-camera-capture/ai-camera-capture.component';
import { RatingComponent } from '../rating/rating.component';

import { IAddressNew, ILocationAddress } from '../../../../_shared/_models/IAddress.interface';
import { SubmitWaterIncidentReportDTO } from '../../../../_shared/_models/IWaterIncidentReport.interface';

@Component({
  selector: 'app-water-incident-report-ai',
  standalone: true,
  imports: [
    CommonModule,
    AutoLocationComponent,
    ReactiveFormsModule,
    AICameraCaptureComponent,
    FormsModule,
    RatingComponent
  ],
  templateUrl: './water-incident-report-ai.component.html',
  styles: [
    `
.bg-color-static {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999999;
  width: 100%;
  height: 100svh;
  overflow: hidden;
  background: radial-gradient(
    61.85% 61.85% at 50% 38.15%,
    #2b303c 0.38%,
    #191c23 100%
  );

  // Remove pseudo-element effects
  &::before,
  &::after {
    display: none !important;
  }
}

.bg-color {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999999;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  background: radial-gradient(
    61.85% 61.85% at 50% 38.15%,
    #2b303c 0.38%,
    #191c23 100%
  );
}

/* Animated Border for Section - Enhanced */

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Enhanced fancy blur effect centered with shadow */
.blur-effect {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 50%;
  height: 30%;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    rgba(25, 113, 229, 0.35) 0%,
    rgba(25, 113, 229, 0.25) 30%,
    rgba(255, 255, 255, 0.08) 50%,
    rgba(25, 113, 229, 0.25) 70%,
    rgba(25, 113, 229, 0.35) 100%
  );
  filter: blur(50px);
  animation: pulse 4s ease-in-out infinite;
  backdrop-filter: blur(25px);
  box-shadow: 0 0 80px rgba(25, 113, 229, 0.5),
    0 0 120px rgba(25, 113, 229, 0.4), inset 0 0 40px rgba(25, 113, 229, 0.3);
  will-change: transform, opacity;
}

.blur-effect {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate3d(-50%, -50%, 0);
  width: min(50vw, 300px);
  height: min(30vh, 180px);
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    rgba(25, 113, 229, 0.2) 0%,
    rgba(25, 113, 229, 0.15) 30%,
    rgba(255, 255, 255, 0.05) 50%,
    rgba(25, 113, 229, 0.15) 70%,
    rgba(25, 113, 229, 0.2) 100%
  );
  filter: blur(clamp(20px, 5vw, 40px));
  animation: pulse 4s ease-in-out infinite;
  will-change: transform;
  contain: layout style paint;
  pointer-events: none;
}

@keyframes pulse {
  0%,
  100% {
    transform: translate3d(-50%, -50%, 0) scale(1);
    opacity: 0.8;
  }
  50% {
    transform: translate3d(-50%, -50%, 0) scale(1.1);
    opacity: 0.6;
  }
}

/* Mobile optimizations */
@media (max-width: 768px) {
  .blur-effect {
    width: 60vw;
    height: 25vh;
    filter: blur(15px);
    background: linear-gradient(
      135deg,
      rgba(25, 113, 229, 0.15) 0%,
      rgba(25, 113, 229, 0.1) 50%,
      rgba(25, 113, 229, 0.15) 100%
    );
  }
}

@media (max-width: 480px) {
  .blur-effect {
    width: 70vw;
    height: 20vh;
    filter: blur(10px);
  }
}

/* Reduce motion for better performance */
@media (prefers-reduced-motion: reduce) {
  .blur-effect {
    animation: none;
  }
}

/* GPU acceleration for better performance */
.blur-effect::before {
  content: "";
  position: absolute;
  inset: -10%;
  background: inherit;
  filter: inherit;
  opacity: 0.3;
  z-index: -1;
  transform: scale(0.8);
}
@keyframes pulse {
  0%,
  100% {
    opacity: 0.6;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.1);
  }
}

/* Enhanced content styling */
.content {
  position: relative;
  z-index: 999;
  width: 100%;
  height: 100%;
  color: white;
}

/* Enhanced slower, thicker border */
.slow-border::before {
  animation-duration: 6s;
  background: conic-gradient(
    transparent,
    transparent,
    #1971e5,
    #00ff88,
    #ff0066,
    #1971e5,
    transparent,
    transparent
  );
}

/* Enhanced corner sweep effect */
.corner-sweep::before {
  background: linear-gradient(
    45deg,
    transparent 0%,
    transparent 40%,
    #1971e5 45%,
    #00ff88 50%,
    #1971e5 55%,
    transparent 60%,
    transparent 100%
  );
  background-size: 300% 300%;
  animation: cornerMove 3s linear infinite;
}

@keyframes cornerMove {
  0% {
    background-position: 0% 0%;
  }
  100% {
    background-position: 400% 400%;
  }
}

/* Enhanced pulsing border */
.pulsing-border::before {
  background: conic-gradient(from 0deg, #1971e5, #00ff88, #1971e5);
  animation: spinPulse 3s ease-in-out infinite;
}

@keyframes spinPulse {
  0%,
  100% {
    transform: rotate(0deg) scale(1);
    opacity: 0.8;
  }
  50% {
    transform: rotate(180deg) scale(1.02);
    opacity: 1;
  }
}

.selectBtn {
  background: linear-gradient(
    125.56deg,
    rgba(153, 153, 153, 0.04) 0%,
    rgba(255, 255, 255, 0.04) 48.5%,
    rgba(153, 153, 153, 0.04) 100%
  );
  min-height: 90px;
  min-width: 90px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.1);
  font-size: 14px;

  &:hover {
    background: linear-gradient(
      125.56deg,
      rgba(153, 153, 153, 0.08) 0%,
      rgba(255, 255, 255, 0.08) 48.5%,
      rgba(153, 153, 153, 0.08) 100%
    );
  }

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.3) 2.4%,
      rgba(204, 202, 202, 0.08) 25.22%,
      rgba(255, 255, 255, 0) 50.12%,
      rgba(204, 202, 202, 0.08) 73.89%,
      rgba(255, 255, 255, 0.4) 100%
    );
    border-radius: 8px;
    padding: 1px;
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: xor;
    -webkit-mask-composite: xor;
    z-index: -1;
  }
}

/* Intro animation: fade-in with scale, then move up */
@keyframes introFadeScaleMoveUp {
  0% {
    opacity: 0;
    transform: scale(0.9) translateY(0);
  }
  50% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  100% {
    transform: scale(1) translateY(-30px);
  }
}

/* Buttons: simple fade-in after intro */
@keyframes btnsFadeIn {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

.animate-intro-opacity-scale {
  animation: introFadeScaleMoveUp 2.4s ease forwards;
  animation-delay: 0s;
}

.animate-btns-fade-in {
  animation: btnsFadeIn 0.5s ease forwards;
  animation-delay: 2.6s;
}

@keyframes btnFadeIn {
  0% {
    opacity: 0;
    transform: scale(0.95);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-btn-fade-in {
  animation: btnFadeIn 0.4s ease-out forwards;
}

/* Clean gradient border with radial gradient background */
.custom-input {
  background: #1e2738;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 16px;
  color: #ffffff;
  font-size: 16px;
  outline: none;
  width: 100%;
  font-family: inherit;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  position: relative;
  background-image: radial-gradient(61.85% 61.85% at 50% 38.15%, #2d3340 100%),
    linear-gradient(
      145deg,
      #1971e5 2.15%,
      rgba(23, 101, 203, 0) 15.37%,
      rgba(23, 101, 203, 0) 38.37%,
      rgba(26, 217, 199, 0) 85.54%,
      #1ad9c7 100%
    );
  background-origin: border-box;
  background-clip: padding-box, border-box;
}

.custom-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
  opacity: 1;
}

.custom-input:focus {
  box-shadow: 0 0 20px rgba(25, 113, 229, 0.3);
  background-image: radial-gradient(61.85% 61.85% at 50% 38.15%, #2d3340 100%),
    linear-gradient(
      145deg,
      #1971e5 2.15%,
      rgba(23, 101, 203, 0) 15.37%,
      rgba(23, 101, 203, 0) 38.37%,
      rgba(26, 217, 199, 0) 85.54%,
      #1ad9c7 100%
    );
}

.custom-input:hover {
  box-shadow: 0 0 15px rgba(25, 113, 229, 0.2);
}

/* For textarea specific styling */
textarea.custom-input {
  resize: none;
  min-height: 120px;
}

/* Alternative approach using pseudo-element (more compatible) */
.custom-input-alt {
  background: radial-gradient(61.85% 61.85% at 50% 38.15%, #1e2738 100%);
  border-radius: 8px;
  padding: 16px;
  color: #ffffff;
  font-size: 16px;
  outline: none;
  width: 100%;
  font-family: inherit;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  position: relative;
  border: none;
}

.custom-input-alt::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1px;
  background: linear-gradient(
    145deg,
    #1971e5 2.15%,
    rgba(23, 101, 203, 0) 15.37%,
    rgba(23, 101, 203, 0) 38.37%,
    rgba(26, 217, 199, 0) 85.54%,
    #1ad9c7 100%
  );
  border-radius: 12px;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: xor;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  z-index: -1;
}

@keyframes breathe {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

::ng-deep input[type="checkbox"] {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  border: 1px solid #9ca3af; /* border-gray-400 */
  border-radius: 0.25rem; /* rounded */
  background: linear-gradient(63.44deg, #1a66c9 16.72%, #21b371 83.39%);
  position: relative;
  cursor: pointer;
  flex-shrink: 0;
  margin-top: 0.25rem; /* mt-1 */
}

::ng-deep input[type="checkbox"]:checked {
  background: linear-gradient(63.44deg, #1a66c9 16.72%, #21b371 83.39%);
  border-color: transparent;
}

::ng-deep input[type="checkbox"]:checked::after {
  content: "✓";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 12px;
  font-weight: bold;
}

::ng-deep input[type="checkbox"]:not(:checked) {
  background: transparent;
  border: 1px solid #9ca3af;
}

::ng-deep input[type="checkbox"]:hover {
  border-color: #21b371;
}

::ng-deep input[type="checkbox"]:focus {
  outline: 2px solid #21b371;
  outline-offset: 2px;
}

@keyframes rotate {
  0% {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  100% {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

@keyframes pulseGlow {
  0%,
  100% {
    opacity: 0.8;
    filter: blur(3px) brightness(1);
  }
  50% {
    opacity: 1;
    filter: blur(2px) brightness(1.2);
  }
}

@keyframes innerPulse {
  0%,
  100% {
    box-shadow: inset 0 0 40px rgba(0, 255, 255, 0.3),
      inset 0 0 40px rgba(0, 255, 255, 0.15),
      inset 0 0 50px rgba(25, 113, 229, 0.1);
  }
  50% {
    box-shadow: inset 0 0 20px rgba(0, 255, 255, 0.4),
      inset 0 0 30px rgba(0, 255, 255, 0.2),
      inset 0 0 40px rgba(25, 113, 229, 0.15);
  }
}

.conic {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999999;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  background: radial-gradient(
    61.85% 61.85% at 50% 38.15%,
    #2b303c 0.38%,
    #191c23 100%
  );

  // Outer rotating animated border
  &::before {
    content: "";
    position: absolute;
    z-index: -2;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 300%;
    height: 300%;
    background-repeat: no-repeat;
    background-position: center;
    background-image: conic-gradient(
      from 0deg,
      #1971e5 0deg,
      #1dc780 72deg,
      #498eea 144deg,
      #1574f2 216deg,
      #1dc780 288deg,
      #1971e5 360deg
    );
    animation: rotate 8s linear infinite, pulseGlow 4s ease-in-out infinite;
    will-change: transform;
  }

  // Inner content box
}

/* Enhanced version with extra effects */
.conic.enhanced::before {
  background-image: conic-gradient(
    from 0deg,
    #1971e5 0deg,
    #1dc780 60deg,
    #498eea 120deg,
    #1574f2 180deg,
    #ff6b9d 240deg,
    #1dc780 300deg,
    #1971e5 360deg
  );
  filter: blur(2px) brightness(1.1);
}

.conic.enhanced::after {
  box-shadow: inset 0 0 30px rgba(0, 255, 255, 0.4),
    inset 0 0 10px rgba(25, 113, 229, 0.2),
    inset 0 0 10px rgba(29, 199, 128, 0.1), 0 0 10px rgba(25, 113, 229, 0.1);
}

/* Additional utility classes */
.conic.slow {
  animation-duration: 12s;
}

.conic.fast {
  animation-duration: 4s;
}

.conic.no-blur::before {
  filter: none;
}

.animate-fade-in {
  opacity: 0;
  transform: translateY(10px);
  animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

    `
  ]
})
export class WaterIncidentReportAiComponent implements OnInit, AfterViewInit, OnDestroy {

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

  // ===== INCIDENT TYPES =====
  incidentTypes: { value: string; label: string }[] = [];

  // ===== DATA VALIDATION =====
  dataAccuracyChecked = false;

  // ===== LOCATION PROPERTIES =====
  locationCollected = false;
  selectedLocation: { lat: number; lng: number } | null = null;
  localizedAddress: IAddressNew | null = null;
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

  // ===== CONSTRUCTOR =====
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
  }

  ngAfterViewInit(): void {
    this.subscribeToAICameraProcessingState();
  }

  ngOnDestroy(): void {
  }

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
      comments: [''],
      images: [null, Validators.required],
      dataAccuracyChecked: [false, [Validators.requiredTrue]] // Requires checkbox to be checked
    });

    this.feedbackForm = this.fb.group({
      starts: [''],
      comment: ['']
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
      },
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
      this.router.navigate(['/']);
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

    input.value = value;
    this.form.get('identityNumber')?.setValue(value);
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
      // latitude: 26.36564,
      // longitude: 35.866,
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

    // Submit report
    this.submitReport(report);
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

  // ===== ERROR HANDLING =====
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
      window.location.reload();
      this.resetForm();
    }
  }
}

