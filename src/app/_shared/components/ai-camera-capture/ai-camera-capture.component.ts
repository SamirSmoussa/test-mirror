// ai-camera-capture.component.ts

import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  OnInit,
  OnDestroy,
  PLATFORM_ID,
  Inject,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ImageOptimizationService } from '../../../core/services/image-optmization.service';
import { AIImageAnalysisResult } from '../../_models/IWaterIncidentReport.interface';
import { environment } from '../../../../environments/environment';

// Define interfaces for better type safety

interface CapturedImage {
  file: File;
  url: string;
  aiVerified: boolean;
  descriptionEn: string;
  descriptionAr: string;
  transactionId: string; // Added transaction ID
  imageHash: string; // Hash for image validation
}

// Incident type mapping for display
interface IncidentTypeMap {
  [key: string]: { en: string; ar: string };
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
  @Input() nationalId: string = ''; // Added national ID input
  @Input() longitude: number | null = null; // Added longitude input
  @Input() latitude: number | null = null; // Added latitude input

  @Output() fileCaptured = new EventEmitter<File[]>();
  @Output() processingStateChange = new EventEmitter<boolean>();
  @Output() transactionIdReceived = new EventEmitter<string>(); // Added transaction ID output

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  clientName = 'SWA'; // Added client name input

  // Component state
  hasCamera = false;
  isBrowser: boolean;
  images: CapturedImage[] = [];
  isCapturing = false;
  isProcessing = false;
  isOptimizing = false; // New state for optimization process
  errorMessage: string | null = null;
  // aiApiUrl =
  //   'https://atit.sa/ar/api/ATITImageProcessing/detect-possible-water-incident';

  aiApiUrl =
    environment.apiUrl +
    '/api/water-incident-reports/detect-possible-water-incident';

  // Language
  en = $localize`:@@en:en`;

  // AI verification modal state
  showAIVerificationModal = false;
  currentAIResult: AIImageAnalysisResult | null = null;
  currentImagePreview: string | null = null;

  // Incident type mapping
  private incidentTypes: IncidentTypeMap = {
    MAIN_LEAK: { en: 'Main Network Leak', ar: 'تسريب من الشبكة الرئيسية' },
    METER_LEAK: { en: 'Meter Leak', ar: 'تسريب من العداد' },
    PROPERTY_OVERFLOW: { en: 'Property Overflow', ar: 'طفح من عقار' },
    NETWORK_OVERFLOW: { en: 'Network Overflow', ar: 'طفح من الشبكة' },
    MISUSE: { en: 'Water Misuse', ar: 'سوء استخدام' },
    TANKERS: { en: 'Water Tankers', ar: 'صهاريج' },
    QUALITY: { en: 'Water Quality', ar: 'جودة المياه' },
  };

  private valueChangesSubscription?: Subscription;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private http: HttpClient,
    private imageOptimizationService: ImageOptimizationService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.checkCameraAvailability();
      this.subscribeToValueChanges();
    }
  }

  ngOnDestroy() {
    if (this.valueChangesSubscription) {
      this.valueChangesSubscription.unsubscribe();
    }
  }

  /**
   * Subscribe to form control value changes
   */
  private subscribeToValueChanges(): void {
    this.valueChangesSubscription = this.control.valueChanges.subscribe(
      (value) => {
        // Clear images array when control is reset
        if (value === null || value === undefined) {
          this.images = [];
        }
      }
    );
  }

  /**
   * Check if device has camera capabilities
   */
  checkCameraAvailability(): void {
    if (navigator.mediaDevices?.enumerateDevices) {
      navigator.mediaDevices
        .enumerateDevices()
        .then((devices) => {
          this.hasCamera = devices.some((d) => d.kind === 'videoinput');
        })
        .catch(() => {
          this.hasCamera = false;
          this.setError(
            this.en === 'en'
              ? 'Unable to access device cameras.'
              : 'غير قادر على الوصول إلى كاميرات الجهاز.'
          );
        });
    }
  }

  /**
   * Set error message
   */
  private setError(message: string): void {
    this.errorMessage = message;
  }

  /**
   * Clear error message
   */
  private clearError(): void {
    this.errorMessage = null;
  }

  /**
   * Trigger camera/file input
   */
  triggerCamera(): void {
    this.clearError();

    // Validate requirements before capture
    if (this.validateBeforeCapture()) {
      this.isCapturing = true;
      this.fileInput.nativeElement.click();
    }
  }

  /**
   * Validate conditions before camera capture
   */
  private validateBeforeCapture(): boolean {
    // Check if incident type is selected
    if (!this.incidentTypeCode) {
      this.setError(
        this.en === 'en'
          ? 'Please select an incident type before capturing images.'
          : 'يرجى تحديد نوع البلاغ قبل التقاط الصور.'
      );
      return false;
    }

    // Check if national ID and client name are provided
    if (!this.nationalId) {
      this.setError(
        this.en === 'en'
          ? 'National ID is required.'
          : 'رقم الهوية الوطنية مطلوب.'
      );
      return false;
    }

    // Check if camera exists
    // if (!this.hasCamera) {
    //   this.setError(
    //     this.en === 'en'
    //       ? 'No camera found on this device.'
    //       : 'لم يتم العثور على كاميرا على هذا الجهاز.'
    //   );
    //   return false;
    // }

    // Check if we've reached maximum images
    if (this.images.length >= this.maxImages) {
      this.setError(
        this.en === 'en'
          ? `Maximum of ${this.maxImages} images allowed. Please delete an image first.`
          : `الحد الأقصى ${this.maxImages} من الصور مسموح به. يرجى حذف صورة أولاً.`
      );
      return false;
    }

    // Check if an image is already being processed
    if (this.isProcessing) {
      this.setError(
        this.en === 'en'
          ? 'Already analyzing an image. Please wait until the process completes.'
          : 'يتم حالياً تحليل صورة. يرجى الانتظار حتى تكتمل العملية.'
      );
      return false;
    }

    return true;
  }

  /**
   * Handle selected file from input
   */
  onFileSelected(event: Event): void {
    this.isCapturing = false;
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) return;
    const file = input.files[0];

    if (!this.validateFile(file)) return;

    // Start optimization process
    this.optimizeAndProcessImage(file);

    // Reset file input to allow selecting the same file again
    input.value = '';
  }

  /**
   * Optimize image and then process it with AI
   */
  private async optimizeAndProcessImage(file: File): Promise<void> {
    try {
      // Set optimizing state flag
      this.isOptimizing = true;

      // Create a simple preview for the original image
      const originalPreview = URL.createObjectURL(file);
      this.currentImagePreview = originalPreview;

      console.log(`Original image size: ${(file.size / 1024).toFixed(2)}KB`);

      // Optimize the image
      const optimizedFile = await this.imageOptimizationService.optimizeImage(
        file
      );

      // Revoke the original preview URL to free memory
      URL.revokeObjectURL(originalPreview);

      // Create a new preview for the optimized image
      const reader = new FileReader();
      reader.onload = () => {
        this.currentImagePreview = reader.result as string;
        this.isOptimizing = false;

        // Process optimized image with AI
        this.verifyImageWithAI(optimizedFile);
      };
      reader.readAsDataURL(optimizedFile);
    } catch (error) {
      console.error('Image optimization error:', error);
      this.isOptimizing = false;
      this.setError(
        this.en === 'en'
          ? 'Failed to optimize the image. Please try again.'
          : 'فشل في تحسين الصورة. يرجى المحاولة مرة أخرى.'
      );
    }
  }

  /**
   * Validate file type and size
   */
  private validateFile(file: File): boolean {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      this.setError(
        this.en === 'en'
          ? 'Only image files are accepted.'
          : 'يتم قبول ملفات الصور فقط.'
      );
      return false;
    }

    // Validate file size (max 6MB)
    if (file.size > 6 * 1024 * 1024) {
      this.setError(
        this.en === 'en'
          ? 'Image size should not exceed 6MB.'
          : 'يجب ألا يتجاوز حجم الصورة 6 ميجابايت.'
      );
      return false;
    }

    return true;
  }

  /**
   * Verify image using AI API
   */
  verifyImageWithAI(file: File): void {
    if (!this.incidentTypeCode) {
      this.setError(
        this.en === 'en'
          ? 'No incident type selected for AI verification.'
          : 'لم يتم تحديد نوع البلاغ للتحقق من الذكاء الاصطناعي.'
      );
      return;
    }

    this.startProcessing();

    // Create form data for API request
    const formData = new FormData();
    formData.append('Image', file);
    formData.append('IncidentTypeCode', this.incidentTypeCode);
    formData.append('NationalId', this.nationalId); // Add national ID
    formData.append('ClientName', this.clientName); // Add client name

    // Add optional location data if available
    if (this.latitude !== null) {
      formData.append('Latitude', this.latitude.toString());
    }

    if (this.longitude !== null) {
      formData.append('Longitude', this.longitude.toString());
    }

    // Call the AI verification API
    this.http.post<AIImageAnalysisResult>(this.aiApiUrl, formData).subscribe({
      next: (result) => {
        this.handleAISuccess(result);
        // Emit the transaction ID
        if (result.transactionId) {
          this.transactionIdReceived.emit(result.transactionId);
        }
      },
      error: (error) => {
        this.handleAIError(error);
      },
    });
  }

  /**
   * Start processing state
   */
  private startProcessing(): void {
    this.isProcessing = true;
    this.processingStateChange.emit(true);
    this.clearError();
  }

  /**
   * End processing state
   */
  private endProcessing(): void {
    this.isProcessing = false;
    this.processingStateChange.emit(false);
  }

  /**
   * Handle AI verification success
   */
  private handleAISuccess(result: AIImageAnalysisResult): void {
    this.endProcessing();
    this.currentAIResult = result;
    this.showAIVerificationModal = true;
  }

  /**
   * Handle AI verification error
   */
  private handleAIError(error: any): void {
    this.endProcessing();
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

    this.setError(
      this.en === 'en'
        ? `Error verifying image. ${errorDetails}`
        : `خطأ في التحقق من الصورة. ${errorDetails}`
    );
  }

  /**
   * Confirm and add AI verified image
   */
  confirmAIVerifiedImage(): void {
    if (!this.currentImagePreview || !this.currentAIResult) return;

    const file = this.createFileFromImage();
    if (!file) return;

    // Add the image to our collection with the transaction ID
    this.images.push({
      file,
      url: this.currentImagePreview,
      aiVerified: true,
      descriptionEn: this.currentAIResult.descriptionEn,
      descriptionAr: this.currentAIResult.descriptionAr,
      transactionId: this.currentAIResult.transactionId, // Store transaction ID with image
      imageHash: this.currentAIResult.imageHash, // Store image hash for validation
    });

    // Update form control
    this.updateFormControl();

    // Reset modal state
    this.closeAIVerificationModal();
  }

  /**
   * Create a File object from the current image preview
   */
  private createFileFromImage(): File | null {
    if (!this.currentImagePreview) return null;

    try {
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
      return new File([blob], fileName, { type: 'image/jpeg' });
    } catch (error) {
      console.error('Error creating file:', error);
      return null;
    }
  }

  /**
   * Close the AI verification modal
   */
  closeAIVerificationModal(): void {
    this.showAIVerificationModal = false;
    this.currentAIResult = null;
    this.currentImagePreview = null;
  }

  /**
   * Remove image at the specified index
   */
  removeImage(index: number): void {
    this.images.splice(index, 1);
    this.renameRemainingImages();
    this.updateFormControl();
  }

  /**
   * Rename remaining files to maintain sequential naming
   */
  private renameRemainingImages(): void {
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
        descriptionEn: img.descriptionEn,
        descriptionAr: img.descriptionAr,
        transactionId: img.transactionId, // Preserve the transaction ID
        imageHash: img.imageHash, // Preserve the image hash
      };
    });
  }

  /**
   * Rename a file with a new name
   */
  private renameFile(file: File, newName: string): File {
    return new File([file], newName, { type: file.type });
  }

  /**
   * Clear all images
   */
  clear(): void {
    this.images = [];
    this.updateFormControl();
  }

  /**
   * Update form control with current image files
   */
  private updateFormControl(): void {
    const files = this.images.map((img) => img.file);
    this.control.setValue(files.length > 0 ? files : null);
    this.control.markAsTouched();
    this.control.updateValueAndValidity();
    this.fileCaptured.emit(files);
    this.clearError();
  }

  /**
   * Get incident type label for display
   */
  getIncidentTypeLabel(): string {
    if (this.incidentTypeCode && this.incidentTypes[this.incidentTypeCode]) {
      return this.en === 'en'
        ? this.incidentTypes[this.incidentTypeCode].en
        : this.incidentTypes[this.incidentTypeCode].ar;
    }
    return this.incidentTypeCode;
  }

  /**
   * Get transaction IDs for all captured images
   */
  getTransactionIds(): string[] {
    return this.images
      .filter((img) => img.transactionId)
      .map((img) => img.transactionId as string);
  }
}
