// ai-camera-capture.component.ts

import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  OnInit,
  PLATFORM_ID,
  Inject,
  OnDestroy,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';

// Define interfaces for better type safety
interface AIImageAnalysisResult {
  isMatch: boolean;
  confidence: number;
  description: string;
}

interface CapturedImage {
  file: File;
  url: string;
  aiVerified: boolean;
  description?: string;
}

@Component({
  selector: 'app-ai-camera-capture',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ai-camera-capture.component.html',
})
export class AICameraCaptureComponent implements OnInit, OnDestroy {
  @Input() control: FormControl = new FormControl();
  @Input() label: string = 'Capture Photo';
  @Input() maxImages: number = 3;
  @Input() required: boolean = true;
  @Input() incidentTypeCode: string = '';

  @Output() fileCaptured = new EventEmitter<File[]>();
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  hasCamera = false;
  isBrowser: boolean;
  images: CapturedImage[] = [];
  isCapturing = false;
  isProcessing = false;
  errorMessage: string | null = null;
  aiApiUrl =
    'https://atit.sa/ar/api/ATITImageProcessing/detect-possible-water-incident';

  // Language setting
  en = $localize`:@@en:en`;

  // UI state for AI verification modal
  showAIVerificationModal = false;
  currentAIResult: AIImageAnalysisResult | null = null;
  currentImagePreview: string | null = null;

  @Output() processingStateChange = new EventEmitter<boolean>();

  private valueChangesSubscription?: Subscription;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private http: HttpClient
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    // Only check for camera if running in browser
    if (this.isBrowser) {
      this.checkCameraAvailability();

      // Watch for form resets
      this.valueChangesSubscription = this.control.valueChanges.subscribe(
        (value) => {
          // If control is reset to null/undefined, also clear the local image array
          if (value === null || value === undefined) {
            this.images = [];
          }
        }
      );
    }
  }

  ngOnDestroy() {
    // Clean up subscription
    if (this.valueChangesSubscription) {
      this.valueChangesSubscription.unsubscribe();
    }
  }

  checkCameraAvailability() {
    if (navigator.mediaDevices?.enumerateDevices) {
      navigator.mediaDevices
        .enumerateDevices()
        .then((devices) => {
          this.hasCamera = devices.some((d) => d.kind === 'videoinput');
        })
        .catch(() => {
          this.hasCamera = false;
          this.errorMessage =
            this.en === 'en'
              ? 'Unable to access device cameras.'
              : 'غير قادر على الوصول إلى كاميرات الجهاز.';
        });
    }
  }

  triggerCamera() {
    // Clear any previous error messages
    this.errorMessage = null;

    // Check if incident type is selected
    if (!this.incidentTypeCode) {
      this.errorMessage =
        this.en === 'en'
          ? 'Please select an incident type before capturing images.'
          : 'يرجى تحديد نوع البلاغ قبل التقاط الصور.';
      return;
    }

    // Check if camera exists
    if (!this.hasCamera) {
      this.errorMessage =
        this.en === 'en'
          ? 'No camera found on this device.'
          : 'لم يتم العثور على كاميرا على هذا الجهاز.';
      return;
    }

    // Check if we've reached maximum images
    if (this.images.length >= this.maxImages) {
      this.errorMessage =
        this.en === 'en'
          ? `Maximum of ${this.maxImages} images allowed. Please delete an image first.`
          : `الحد الأقصى ${this.maxImages} من الصور مسموح به. يرجى حذف صورة أولاً.`;
      return;
    }

    // Check if an image is already being processed
    if (this.isProcessing) {
      this.errorMessage =
        this.en === 'en'
          ? 'Already analyzing an image. Please wait until the process completes.'
          : 'يتم حالياً تحليل صورة. يرجى الانتظار حتى تكتمل العملية.';
      return;
    }

    // All checks passed, trigger camera
    this.isCapturing = true;
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    this.isCapturing = false;
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    // Validate file type
    if (!file.type.startsWith('image/')) {
      this.errorMessage =
        this.en === 'en'
          ? 'Only image files are accepted.'
          : 'يتم قبول ملفات الصور فقط.';
      return;
    }

    // Validate file size (max 6MB) - We tried 5MB but iphone 15 pro sometimes takes 5MB+
    if (file.size > 6 * 1024 * 1024) {
      this.errorMessage =
        this.en === 'en'
          ? 'Image size should not exceed 6MB.'
          : 'يجب ألا يتجاوز حجم الصورة 6 ميجابايت.';
      return;
    }

    // Create a preview for AI verification
    const reader = new FileReader();
    reader.onload = () => {
      this.currentImagePreview = reader.result as string;
      this.verifyImageWithAI(file);
    };
    reader.readAsDataURL(file);

    // Reset file input to allow selecting the same file again
    input.value = '';
  }

  verifyImageWithAI(file: File) {
    if (!this.incidentTypeCode) {
      this.errorMessage =
        this.en === 'en'
          ? 'No incident type selected for AI verification.'
          : 'لم يتم تحديد نوع البلاغ للتحقق من الذكاء الاصطناعي.';
      return;
    }

    this.isProcessing = true;
    // Emit processing state change - this is crucial
    this.processingStateChange.emit(true);
    this.errorMessage = null;

    // Create form data for API request
    const formData = new FormData();
    formData.append('Image', file);
    formData.append('IncidentTypeCode', this.incidentTypeCode);

    // Call the AI verification API
    this.http.post<AIImageAnalysisResult>(this.aiApiUrl, formData).subscribe({
      next: (result) => {
        this.isProcessing = false;
        // Emit processing state change is complete
        this.processingStateChange.emit(false);
        this.currentAIResult = result;
        this.showAIVerificationModal = true;
      },
      error: (error) => {
        this.isProcessing = false;
        // Emit processing state change is complete
        this.processingStateChange.emit(false);
        console.error('AI verification error:', error);

        // Construct a detailed error message
        let errorDetails = '';
        if (error.message) errorDetails += error.message;
        if (error.error)
          errorDetails +=
            ' ' +
            (typeof error.error === 'string'
              ? error.error
              : JSON.stringify(error.error));
        if (error.status) errorDetails += ' (Status: ' + error.status + ')';

        this.errorMessage =
          this.en === 'en'
            ? `Error verifying image. ${errorDetails}`
            : `خطأ في التحقق من الصورة. ${errorDetails}`;
      },
    });
  }

  confirmAIVerifiedImage() {
    if (!this.currentImagePreview || !this.currentAIResult) return;

    // Extract the file from the preview
    const base64Data = this.currentImagePreview.split(',')[1];
    const byteCharacters = atob(base64Data);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += 512) {
      const slice = byteCharacters.slice(offset, offset + 512);
      const byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }

    // Create a unique name for the file
    const imageIndex = this.images.length + 1;
    const fileExtension = 'jpg'; // Assuming JPEG for base64 images
    const fileName = `IncidentImage${imageIndex}.${fileExtension}`;

    // Create a File object
    const blob = new Blob(byteArrays, { type: 'image/jpeg' });
    const file = new File([blob], fileName, { type: 'image/jpeg' });

    // Add the image to our collection
    this.images.push({
      file,
      url: this.currentImagePreview,
      aiVerified: true,
      description: this.currentAIResult.description,
    });

    // Update form control
    this.updateFormControl();

    // Reset modal state
    this.closeAIVerificationModal();
  }

  closeAIVerificationModal() {
    this.showAIVerificationModal = false;
    this.currentAIResult = null;
    this.currentImagePreview = null;
  }

  removeImage(index: number) {
    this.images.splice(index, 1);

    // Rename remaining files to maintain sequential naming
    this.images = this.images.map((img, idx) => {
      const fileExtension = img.file.name.split('.').pop() || 'jpg';
      const renamedFile = this.renameFile(
        img.file,
        `IncidentImage${idx + 1}.${fileExtension}`
      );
      return {
        file: renamedFile,
        url: img.url,
        aiVerified: img.aiVerified,
        description: img.description,
      };
    });

    this.updateFormControl();
  }

  // Helper function to rename a file with a new name
  private renameFile(file: File, newName: string): File {
    return new File([file], newName, { type: file.type });
  }

  clear() {
    this.images = [];
    this.updateFormControl();
  }

  private updateFormControl() {
    const files = this.images.map((img) => img.file);
    this.control.setValue(files.length > 0 ? files : null);
    this.control.markAsTouched();
    this.control.updateValueAndValidity();
    this.fileCaptured.emit(files);
    this.errorMessage = null;
  }

  // Helper method to get incident type label for display
  getIncidentTypeLabel(): string {
    // This would normally connect to the service, but for now just show the code
    const incidentTypes: { [key: string]: { en: string; ar: string } } = {
      MAIN_LEAK: { en: 'Main Network Leak', ar: 'تسريب من الشبكة الرئيسية' },
      METER_LEAK: { en: 'Meter Leak', ar: 'تسريب من العداد' },
      PROPERTY_OVERFLOW: { en: 'Property Overflow', ar: 'طفح من عقار' },
      NETWORK_OVERFLOW: { en: 'Network Overflow', ar: 'طفح من الشبكة' },
      MISUSE: { en: 'Water Misuse', ar: 'سوء استخدام' },
      TANKERS: { en: 'Water Tankers', ar: 'صهاريج' },
      QUALITY: { en: 'Water Quality', ar: 'جودة المياه' },
    };

    if (this.incidentTypeCode && incidentTypes[this.incidentTypeCode]) {
      return this.en === 'en'
        ? incidentTypes[this.incidentTypeCode].en
        : incidentTypes[this.incidentTypeCode].ar;
    }

    return this.incidentTypeCode;
  }
}
