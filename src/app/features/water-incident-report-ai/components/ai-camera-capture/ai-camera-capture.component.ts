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
import { trigger, transition, style, animate } from '@angular/animations';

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
  styleUrls: ['./ai-camera-capture.component.scss'],
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ transform: 'translateX(-20px)', opacity: 0 }),
        animate('300ms ease-in-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ])
  ]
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

    // Clean up any object URLs
    this.images.forEach(image => {
      if (image.url.startsWith('blob:')) {
        URL.revokeObjectURL(image.url);
      }
    });

    // Clean up current image preview
    if (this.currentImagePreview && this.currentImagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(this.currentImagePreview);
    }
  }

  /**
   * Subscribe to form control value changes
   */
  private subscribeToValueChanges(): void {
    this.valueChangesSubscription = this.control.valueChanges.subscribe(
      (value) => {
        if (value === null || value === undefined) {
          this.images.forEach(image => {
            if (image.url.startsWith('blob:')) {
              URL.revokeObjectURL(image.url);
            }
          });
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
   * Set error message with auto-clear
   */
  private setError(message: string): void {
    this.errorMessage = message;
    // Auto-clear error after 5 seconds
    setTimeout(() => {
      if (this.errorMessage === message) {
        this.clearError();
      }
    }, 5000);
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
  currentCaptureIndex: number | undefined = 0;
  async openCamera(index?: number): Promise<void> {
    this.currentCaptureIndex = index;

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
          // Ensure video plays on mobile devices
          this.videoElement.nativeElement.play().catch(console.error);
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
        this.videoElement.nativeElement.play().catch(console.error);
      }
    } catch (error) {
      console.error('Camera flip error:', error);
      // Fallback to previous camera
      this.currentFacingMode = this.currentFacingMode === 'environment' ? 'user' : 'environment';
      try {
        await this.startCameraStream();
        if (this.videoElement && this.videoStream) {
          this.videoElement.nativeElement.srcObject = this.videoStream;
          this.videoElement.nativeElement.play().catch(console.error);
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
      } else {
        // Flash not supported on this device
        console.log('Flash/torch not supported on this device');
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

  isAnalyzing = false;
  capturePhoto(): void {
    this.isAnalyzing = true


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

        this.closeCameraModal();

        // Close camera modal first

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
    if (this.isProcessing || this.isOptimizing) {
      this.setError(
        this.en === 'en'
          ? 'Already processing an image. Please wait until the process completes.'
          : 'يتم حالياً معالجة صورة. يرجى الانتظار حتى تكتمل العملية.'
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
      // Start optimization phase
      this.isOptimizing = true;
      this.processingStateChange.emit(true);

      // Create preview URL for the original image
      const originalPreview = URL.createObjectURL(file);
      this.currentImagePreview = originalPreview;

      console.log(`Original image size: ${(file.size / 1024).toFixed(2)}KB`);

      // Optimize the image
      const optimizedFile = await this.imageOptimizationService.optimizeImage(file);

      // Clean up the original preview URL
      URL.revokeObjectURL(originalPreview);

      // Create preview for optimized image
      const reader = new FileReader();
      reader.onload = () => {
        this.currentImagePreview = reader.result as string;
        // Transition from optimization to AI processing
        this.isOptimizing = false;
        this.verifyImageWithAI(optimizedFile);
      };
      reader.readAsDataURL(optimizedFile);

    } catch (error) {
      console.error('Image optimization error:', error);
      this.isOptimizing = false;
      this.processingStateChange.emit(false);
      this.cleanupCurrentImage();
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

    // Start AI processing phase
    this.isProcessing = true;
    this.clearError();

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
        this.isAnalyzing = false;
        this.handleAISuccess(result);
        if (result.transactionId) {
          this.transactionIdReceived.emit(result.transactionId);
        }
      },
      error: (error) => {
        this.isAnalyzing = false;

        this.handleAIError(error);
      },
    });
  }

  /**
   * Handle AI verification success
   */
  private handleAISuccess(result: AIImageAnalysisResult): void {
    this.isProcessing = false;
    this.isAnalyzing = false;
    this.processingStateChange.emit(false);
    this.currentAIResult = result;
    this.showAIVerificationModal = true;
  }

  /**
   * Handle AI verification error
   */
  private handleAIError(error: any): void {
    this.isProcessing = false;
    this.processingStateChange.emit(false);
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

    // Clean up current image since processing failed
    this.cleanupCurrentImage();
  }

  /**
   * Clean up current image preview
   */
  private cleanupCurrentImage(): void {
    if (this.currentImagePreview && this.currentImagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(this.currentImagePreview);
    }
    this.currentImagePreview = null;
    this.currentAIResult = null;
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
      url: this.currentImagePreview, // Keep the preview URL for display
      aiVerified: true,
      descriptionEn: this.currentAIResult.descriptionEn,
      descriptionAr: this.currentAIResult.descriptionAr,
      transactionId: this.currentAIResult.transactionId,
      imageHash: this.currentAIResult.imageHash,
    });

    console.log('Images after adding:', this.images.length);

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
    this.isAnalyzing = false;
    this.currentAIResult = null;

    // Don't cleanup currentImagePreview here if we're keeping it for the gallery
    // Only cleanup if the image was rejected
    if (this.currentImagePreview && !this.images.some(img => img.url === this.currentImagePreview)) {
      if (this.currentImagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(this.currentImagePreview);
      }
    }
    this.currentImagePreview = null;
  }

  /**
   * View image in new tab/window
   */
  viewImage(url: string): void {
    window.open(url, '_blank');
  }

  /**
   * Remove image at the specified index
   */
  removeImage(index: number): void {
    if (index >= 0 && index < this.images.length) {
      const imageToRemove = this.images[index];

      // Clean up the blob URL if it's a blob
      if (imageToRemove.url.startsWith('blob:')) {
        URL.revokeObjectURL(imageToRemove.url);
      }

      this.images.splice(index, 1);
      this.renameRemainingImages();
      this.updateFormControl();
      this.clearError();
    }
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
        ...img,
        file: renamedFile
      };
    });
  }

  /**
   * Rename a file with a new name
   */
  private renameFile(file: File, newName: string): File {
    return new File([file], newName, {
      type: file.type,
      lastModified: file.lastModified
    });
  }

  /**
   * Clear all images
   */
  clear(): void {
    // Clean up all blob URLs
    this.images.forEach(image => {
      if (image.url.startsWith('blob:')) {
        URL.revokeObjectURL(image.url);
      }
    });

    this.images = [];
    this.updateFormControl();
    this.clearError();
  }

  /**
   * Get image hashes for all captured images
   */
  getImageHashes(): string[] {
    return this.images
      .filter((img) => img.imageHash)
      .map((img) => img.imageHash);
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
  }

  /**
   * Get incident type label for display
   */
  getIncidentTypeLabel(): string {
    if (this.incidentTypeCode && this.incidentTypes[this.incidentTypeCode]) {
      return this.en === 'en'
        ? this.incidentTypes[this.incidentTypeCode].ar
        : this.incidentTypes[this.incidentTypeCode].en;
    }
    return this.incidentTypeCode || '';
  }

  /**
   * Get transaction IDs for all captured images
   */
  getTransactionIds(): string[] {
    return this.images
      .filter((img) => img.transactionId)
      .map((img) => img.transactionId);
  }

  /**
   * Get current capture button state
   */
  get captureButtonDisabled(): boolean {
    return this.isProcessing || this.isOptimizing || this.isCapturing || this.images.length >= this.maxImages;
  }

  /**
   * Get progress percentage for processing
   */
  get processingProgress(): number {
    if (this.isOptimizing) return 30;
    if (this.isProcessing) return 70;
    return 0;
  }

  /**
   * Handle keyboard events for accessibility
   */
  onKeyDown(event: KeyboardEvent, action: string): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      switch (action) {
        case 'capture':
          this.openCamera();
          break;
        case 'closeCamera':
          this.closeCameraModal();
          break;
        case 'capturePhoto':
          this.capturePhoto();
          break;
        case 'flipCamera':
          this.flipCamera();
          break;
        case 'toggleFlash':
          this.toggleFlash();
          break;
        case 'toggleGrid':
          this.toggleGrid();
          break;
      }
    }
  }

  /**
   * Handle window resize for camera modal
   */
  onWindowResize(): void {
    if (this.showCameraModal && this.videoElement && this.videoStream) {
      // Refresh video element on window resize
      setTimeout(() => {
        if (this.videoElement?.nativeElement) {
          this.videoElement.nativeElement.play().catch(console.error);
        }
      }, 100);
    }
  }

  /**
   * Check if device supports flash
   */
  checkFlashSupport(): boolean {
    if (!this.videoStream) return false;

    try {
      const track = this.videoStream.getVideoTracks()[0];
      const capabilities = track.getCapabilities();
      return 'torch' in capabilities;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get file size in human readable format
   */
  getFileSize(file: File): string {
    const size = file.size;
    if (size < 1024) return size + ' B';
    if (size < 1024 * 1024) return (size / 1024).toFixed(1) + ' KB';
    return (size / (1024 * 1024)).toFixed(1) + ' MB';
  }

  /**
   * Format timestamp for display
   */
  formatTimestamp(timestamp: string): string {
    try {
      const date = new Date(timestamp);
      return date.toLocaleString();
    } catch (error) {
      return timestamp;
    }
  }

  /**
   * Check if component is in a valid state
   */
  get isValid(): boolean {
    return this.images.length > 0 && this.images.length <= this.maxImages;
  }

  /**
   * Get validation error message
   */
  get validationError(): string | null {
    if (this.required && this.images.length === 0) {
      return this.en === 'en'
        ? 'مطلوب صورة واحدة على الأقل'
        : 'At least one photo is required';
    }

    if (this.images.length > this.maxImages) {
      return this.en === 'en'
        ? `الحد الأقصى ${this.maxImages} صور مسموح`
        : `Maximum ${this.maxImages} photos allowed`;
    }

    return null;
  }

  /**
   * Export component state for debugging
   */
  exportState(): any {
    return {
      images: this.images.length,
      hasCamera: this.hasCamera,
      isProcessing: this.isProcessing,
      isOptimizing: this.isOptimizing,
      isCapturing: this.isCapturing,
      incidentType: this.incidentTypeCode,
      nationalId: this.nationalId,
      maxImages: this.maxImages,
      currentFacingMode: this.currentFacingMode,
      flashEnabled: this.flashEnabled,
      gridEnabled: this.gridEnabled
    };
  }
}
