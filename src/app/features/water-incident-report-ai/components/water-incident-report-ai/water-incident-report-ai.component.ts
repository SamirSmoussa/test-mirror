import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { MapService } from '../../../../_shared/_services/map.service';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { UrlService } from '../../../../core/services/url.service';
import { WaterIncidentReportAiService } from '../../service/water-incident-report-ai.service';
import { Router } from '@angular/router';
import { AutoLocationComponent } from '../auto-location/auto-location.component';
import { ILocationAddress } from '../../../../_shared/_models/IAddress.interface';
import { AICameraCaptureComponent } from '../ai-camera-capture/ai-camera-capture.component';

@Component({
  selector: 'app-water-incident-report-ai',
  standalone: true,
  imports: [CommonModule, AutoLocationComponent, ReactiveFormsModule, AICameraCaptureComponent],
  templateUrl: './water-incident-report-ai.component.html',
  styleUrl: './water-incident-report-ai.component.scss'
})
export class WaterIncidentReportAiComponent implements OnInit {
  en = $localize`:@@en:en`;
  stopAnimatedBorder = false;
  step = 1;
  introMovedUp = false;
  text = `
   <p class="line delay-1">مرحبا انا <span>نهلة </span></p>
          <p class="line delay-2">مساعدتك الذكية في الابلاغ عن حوادث المياه</p>
  `




  form!: FormGroup;
  incidentTypes: { value: string; label: string }[] = [];

  // location
  locationData: ILocationAddress | null = null;
  locationCollected = false;


  // AI Image Processing related
  isIncidentTypeLocked = false;
  isProcessingImage = false;
  aiCameraComponent!: AICameraCaptureComponent;

  // Transaction IDs from AI verification
  imageTransactionIds: string[] = [];



  // signal
  stepSignal = this.waterIncidentReportService.step

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private waterIncidentReportService: WaterIncidentReportAiService,
    private router: Router,
    private http: HttpClient,
    private mapService: MapService
  ) {
  }

  ngOnInit(): void {
    // Move intro up after animation (e.g. 2.5s)
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.introMovedUp = true;
      }, 3500);

    }

    this.loadIncidentTypes();
    this.initForms();
  }

  private initForms(): void {
    this.form = this.fb.group({
      identityNumber: [
        '',
        [Validators.required, Validators.pattern('^[12]\\d{9}$'), Validators.maxLength(10)],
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
      buildingNumber: [null],
      additionalNumber: [null],
      shortAddress: [null],
      locationDescription: [''],

      // Incident details
      incidentTypeCode: ['', Validators.required],
      comments: [''],
      images: [null, Validators.required],

      // UI display fields
      province: [null],
      city: [null],
      suburb: [null],
      road: [null],
      postcode: [null],
    });
  }



  // load incident types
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
    console.log('Incident type selected:', this.form.value);
  }


  nextStep(): void {
    this.stepSignal.update((step) => step + 1)
  }
  prevStep(): void {
    if (this.stepSignal() === 1) {
      this.router.navigate(['/']);
      return;
    }
    this.stepSignal.update((step) => step - 1)
  }



  // location
  onAutoLocationCollectedChange(collected: boolean): void {
    this.locationCollected = collected;
  }

  onAutoLocationChange(location: { lat: number; lng: number }): void {
    if (!location) return;

    console.log(`Location update received: ${location.lat}, ${location.lng}`);

    // Update form with coordinates
    this.form.patchValue({
      latitude: location.lat,
      longitude: location.lng,
    });

  }


  // camera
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
    if (transactionId && !this.imageTransactionIds.includes(transactionId)) {
      this.imageTransactionIds.push(transactionId);
      console.log(`Transaction ID added: ${transactionId}`);
    }
  }


  // validation
  onQueryIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('identityNumber')?.setValue(input.value);
  }



  // info modal
  showModal = false;
  closeModal() {
    this.showModal = false
  }
  openModal() {
    this.showModal = true;

  }

}
