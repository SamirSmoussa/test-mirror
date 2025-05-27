// ai-camera-capture.component.ts (camera-only version)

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
import { environment } from '../../../../../environments/environment';
import { AIImageAnalysisResult } from '../../../../_shared/_models/IWaterIncidentReport.interface';
import { ImageOptimizationService } from '../../../../core/services/image-optmization.service';

// Define interfaces for better type safety
interface CapturedImage {
  file: File;
  url: string;
  aiVerified: boolean;
  descriptionEn: string;
  descriptionAr: string;
  transactionId: string;
  imageHash: string;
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
  @Input() nationalId: string = '';
  @Input() longitude: number | null = null;
  @Input() latitude: number | null = null;

  @Output() fileCaptured = new EventEmitter<File[]>();
  @Output() processingStateChange = new EventEmitter<boolean>();
  @Output() transactionIdReceived = new EventEmitter<string>();

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement') canvasElement!: ElementRef<HTMLCanvasElement>;

  clientName = 'SWA';

  // Component state
  hasCamera = false;
  isBrowser: boolean;
  images: CapturedImage[] = [];
  isCapturing = false;
  isProcessing = false;
  isOptimizing = false;
  errorMessage: string | null = null;

  // Camera-specific properties
  videoStream: MediaStream | null = null;
  showCameraModal = false;
  currentFacingMode: 'user' | 'environment' = 'environment';
  flashEnabled = false;
  gridEnabled = false;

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
    // Clean up camera stream
    this.stopCameraStream();
  }

  /**
   * Subscribe to form control value changes
   */
  private subscribeToValueChanges(): void {
    this.valueChangesSubscription = this.control.valueChanges.subscribe(
      (value) => {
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
   * Open camera modal and start video stream
   */
  async openCamera(): Promise<void> {
    this.clearError();

    if (!this.validateBeforeCapture()) {
      return;
    }

    this.isCapturing = true;

    try {
      await this.startCameraStream();
      this.showCameraModal = true;
      this.isCapturing = false;

      // Set up video element once modal is shown
      setTimeout(() => {
        if (this.videoElement && this.videoStream) {
          this.videoElement.nativeElement.srcObject = this.videoStream;
        }
      }, 100);

    } catch (error) {
      console.error('Camera access error:', error);
      this.isCapturing = false;
      this.setError(
        this.en === 'en'
          ? 'Failed to access camera. Please check permissions.'
          : 'فشل في الوصول للكاميرا. يرجى التحقق من الأذونات.'
      );
    }
  }

  /**
   * Start camera stream with current settings
   */
  private async startCameraStream(): Promise<void> {
    const constraints: MediaStreamConstraints = {
      video: {
        facingMode: this.currentFacingMode,
        width: { ideal: 1920, max: 1920 },
        height: { ideal: 1080, max: 1080 }
      },
      audio: false
    };

    this.videoStream = await navigator.mediaDevices.getUserMedia(constraints);
  }

  /**
   * Toggle between front and back camera
   */
  async flipCamera(): Promise<void> {
    if (!this.videoStream) return;

    // Stop current stream
    this.stopCameraStream();

    // Switch facing mode
    this.currentFacingMode = this.currentFacingMode === 'environment' ? 'user' : 'environment';

    try {
      // Start new stream with different camera
      await this.startCameraStream();

      // Update video element
      if (this.videoElement && this.videoStream) {
        this.videoElement.nativeElement.srcObject = this.videoStream;
      }
    } catch (error) {
      console.error('Camera flip error:', error);
      // Fallback to previous camera
      this.currentFacingMode = this.currentFacingMode === 'environment' ? 'user' : 'environment';
      try {
        await this.startCameraStream();
        if (this.videoElement && this.videoStream) {
          this.videoElement.nativeElement.srcObject = this.videoStream;
        }
      } catch (fallbackError) {
        this.setError(
          this.en === 'en'
            ? 'Failed to switch camera.'
            : 'فشل في تبديل الكاميرا.'
        );
      }
    }
  }

  /**
   * Toggle flash (torch)
   */
  async toggleFlash(): Promise<void> {
    if (!this.videoStream) return;

    try {
      const track = this.videoStream.getVideoTracks()[0];
      const capabilities = track.getCapabilities();

      if ('torch' in capabilities) {
        this.flashEnabled = !this.flashEnabled;
        await track.applyConstraints({
          advanced: [{ torch: this.flashEnabled } as any]
        });
      }
    } catch (error) {
      console.error('Flash toggle error:', error);
      // Silently fail for unsupported devices
    }
  }

  /**
   * Toggle grid overlay
   */
  toggleGrid(): void {
    this.gridEnabled = !this.gridEnabled;
  }

  /**
   * Capture photo from video stream
   */
  capturePhoto(): void {
    if (!this.videoElement || !this.canvasElement || !this.videoStream) {
      return;
    }

    const video = this.videoElement.nativeElement;
    const canvas = this.canvasElement.nativeElement;
    const context = canvas.getContext('2d');

    if (!context) {
      this.setError(
        this.en === 'en'
          ? 'Failed to capture photo.'
          : 'فشل في التقاط الصورة.'
      );
      return;
    }

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw the current video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert canvas to blob
    canvas.toBlob((blob) => {
      if (blob) {
        // Create a file from the blob
        const imageIndex = this.images.length + 1;
        const fileName = `CameraCapture${imageIndex}.jpg`;
        const file = new File([blob], fileName, { type: 'image/jpeg' });

        // Close camera modal
        this.closeCameraModal();

        // Process the captured image
        this.optimizeAndProcessImage(file);
      } else {
        this.setError(
          this.en === 'en'
            ? 'Failed to create image file.'
            : 'فشل في إنشاء ملف الصورة.'
        );
      }
    }, 'image/jpeg', 0.8); // Use JPEG with 80% quality
  }

  /**
   * Close camera modal and stop video stream
   */
  closeCameraModal(): void {
    this.showCameraModal = false;
    this.stopCameraStream();
  }

  /**
   * Stop camera video stream
   */
  private stopCameraStream(): void {
    if (this.videoStream) {
      this.videoStream.getTracks().forEach(track => track.stop());
      this.videoStream = null;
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
    if (!this.hasCamera) {
      this.setError(
        this.en === 'en'
          ? 'No camera found on this device.'
          : 'لم يتم العثور على كاميرا على هذا الجهاز.'
      );
      return false;
    }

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
   * Optimize image and then process it with AI
   */
  private async optimizeAndProcessImage(file: File): Promise<void> {
    try {
      this.isOptimizing = true;

      const originalPreview = URL.createObjectURL(file);
      this.currentImagePreview = originalPreview;

      console.log(`Original image size: ${(file.size / 1024).toFixed(2)}KB`);

      const optimizedFile = await this.imageOptimizationService.optimizeImage(file);

      URL.revokeObjectURL(originalPreview);

      const reader = new FileReader();
      reader.onload = () => {
        this.currentImagePreview = reader.result as string;
        this.isOptimizing = false;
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

    const formData = new FormData();
    formData.append('Image', file);
    formData.append('IncidentTypeCode', this.incidentTypeCode);
    formData.append('NationalId', this.nationalId);
    formData.append('ClientName', this.clientName);

    if (this.latitude !== null) {
      formData.append('Latitude', this.latitude.toString());
    }

    if (this.longitude !== null) {
      formData.append('Longitude', this.longitude.toString());
    }

    this.http.post<AIImageAnalysisResult>(this.aiApiUrl, formData).subscribe({
      next: (result) => {
        this.handleAISuccess(result);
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

    this.images.push({
      file,
      url: this.currentImagePreview,
      aiVerified: true,
      descriptionEn: this.currentAIResult.descriptionEn,
      descriptionAr: this.currentAIResult.descriptionAr,
      transactionId: this.currentAIResult.transactionId,
      imageHash: this.currentAIResult.imageHash,
    });

    this.updateFormControl();
    this.closeAIVerificationModal();
  }

  /**
   * Create a File object from the current image preview
   */
  private createFileFromImage(): File | null {
    if (!this.currentImagePreview) return null;

    try {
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

      const imageIndex = this.images.length + 1;
      const fileExtension = 'jpg';
      const fileName = `IncidentImage${imageIndex}.${fileExtension}`;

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
        transactionId: img.transactionId,
        imageHash: img.imageHash,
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
