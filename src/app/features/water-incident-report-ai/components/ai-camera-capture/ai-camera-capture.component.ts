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

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  clientName = 'SWA';

  // Component state
  hasCamera = false;
  hasRealCamera = false; // للتمييز بين الكاميرا الحقيقية والمحاكاة
  isBrowser: boolean;
  images: CapturedImage[] = [];
  isCapturing = false;
  isProcessing = false;
  isOptimizing = false;
  isAnalyzing = false;
  errorMessage: string | null = null;

  // Desktop camera state
  showDesktopCamera = false;
  desktopVideoStream: MediaStream | null = null;

  // AI Camera UI State
  particles: Array<{ x: number, y: number, delay: number }> = [];
  detectionGrid: number[] = Array(48).fill(0);
  cameraStatus: string = '';
  powerLevel: number = 100;
  isCameraReady: boolean = false;
  imageQuality = {
    lighting: false,
    focus: false,
    stability: false
  };

  private statusMessages = {
    en: [
      'Initializing AI systems...',
      'Camera sensors online...',
      'Neural networks ready...',
      'AI analysis active...',
      'Ready for capture...'
    ],
    ar: [
      'تهيئة أنظمة الذكاء الاصطناعي...',
      'أجهزة استشعار الكاميرا متصلة...',
      'الشبكات العصبية جاهزة...',
      'تحليل الذكاء الاصطناعي نشط...',
      'جاهز للالتقاط...'
    ]
  };

  private statusInterval: any;
  private qualityInterval: any;

  aiApiUrl =
    environment.apiUrl +
    '/api/water-incident-reports/detect-possible-water-incident';

  // Language
  en = $localize`:@@en:en`;

  // AI verification modal state
  showAIVerificationModal = false;
  currentAIResult: AIImageAnalysisResult | null = null;
  currentImagePreview: string | null = null;
  currentCaptureIndex: number | undefined = 0;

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
      this.initializeAIEffects();
    }
  }

  ngOnDestroy() {
    if (this.valueChangesSubscription) {
      this.valueChangesSubscription.unsubscribe();
    }

    // Clean up AI intervals
    if (this.statusInterval) {
      clearInterval(this.statusInterval);
    }
    if (this.qualityInterval) {
      clearInterval(this.qualityInterval);
    }

    // Clean up desktop camera stream
    if (this.desktopVideoStream) {
      this.desktopVideoStream.getTracks().forEach(track => track.stop());
      this.desktopVideoStream = null;
    }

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

  getVisibleButtonsCount(): number {
    // احسب عدد الصور الموجودة
    const currentImagesCount = this.images.filter(img => img != null).length;

    // إذا لم توجد صور، اظهر زر واحد فقط
    if (currentImagesCount === 0) {
      return 1;
    }

    // إذا كان عدد الصور أقل من الحد الأقصى، اظهر زر إضافي
    if (currentImagesCount < this.maxImages) {
      return currentImagesCount + 1;
    }

    // إذا وصلنا للحد الأقصى، اظهر الصور فقط
    return currentImagesCount;
  }

  /**
   * Check if device has camera capabilities with enhanced detection
   */
  async checkCameraAvailability(): Promise<void> {
    try {
      if (!navigator.mediaDevices?.enumerateDevices) {
        this.hasCamera = false;
        this.hasRealCamera = false;
        return;
      }

      // First check for video input devices
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(d => d.kind === 'videoinput');
      this.hasCamera = videoDevices.length > 0;

      if (!this.hasCamera) {
        this.hasRealCamera = false;
        this.setError(
          this.en === 'en'
            ? 'No camera devices found on this device.'
            : 'لم يتم العثور على أجهزة كاميرا في هذا الجهاز.'
        );
        return;
      }

      // Try to actually access the camera to verify it's real
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });

        // If we got here, we have real camera access
        this.hasRealCamera = true;

        // Clean up the test stream immediately
        stream.getTracks().forEach(track => track.stop());

        console.log('✅ Real camera access confirmed');

      } catch (cameraError) {
        console.warn('⚠️ Camera devices found but access failed:', cameraError);
        this.hasRealCamera = false;

        // Don't show error immediately - user might grant permission later
        // Just mark that we don't have confirmed camera access
      }

    } catch (error) {
      console.error('Camera availability check failed:', error);
      this.hasCamera = false;
      this.hasRealCamera = false;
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
   * Enhanced mobile device detection
   */
  private isMobileDevice(): boolean {
    // Check user agent
    const mobileUserAgents = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    const hasUserAgentMobile = mobileUserAgents.test(navigator.userAgent);

    // Check touch capabilities
    const hasTouchPoints = Boolean(navigator.maxTouchPoints && navigator.maxTouchPoints > 2);

    // Check screen size (mobile-like dimensions)
    const hasSmallScreen = window.innerWidth <= 768 && window.innerHeight <= 1024;

    // Check orientation API (usually available on mobile)
    const hasOrientationAPI = 'orientation' in window;

    // Check for mobile-specific APIs
    const hasMobileAPIs = 'ontouchstart' in window || 'ondevicemotion' in window;

    // Enhanced detection: require multiple indicators for mobile
    const mobileIndicators = [
      hasUserAgentMobile,
      hasTouchPoints,
      hasSmallScreen,
      hasOrientationAPI,
      hasMobileAPIs
    ].filter(Boolean).length;

    const isMobile = mobileIndicators >= 2;

    console.log('Mobile detection:', {
      userAgent: hasUserAgentMobile,
      touchPoints: hasTouchPoints,
      smallScreen: hasSmallScreen,
      orientation: hasOrientationAPI,
      mobileAPIs: hasMobileAPIs,
      indicators: mobileIndicators,
      isMobile
    });

    return isMobile;
  }

  /**
   * Check if we're running in a development environment (like DevTools device emulation)
   */
  private isDevEnvironment(): boolean {
    // Check for common dev environment indicators
    const devIndicators = [
      // DevTools device emulation usually doesn't have real camera access
      !this.hasRealCamera && this.hasCamera,
      // Check for dev tools
      (window as any).chrome?.runtime?.onConnect,
      // Check for typical dev server ports
      location.port === '4200' || location.port === '3000',
      // Check for localhost
      location.hostname === 'localhost' || location.hostname === '127.0.0.1',
      // Check for file protocol
      location.protocol === 'file:'
    ];

    return devIndicators.some(Boolean);
  }

  /**
   * Validate camera-only requirements
   */
  private validateCameraOnly(): boolean {
    if (!this.hasCamera) {
      this.setError(
        this.en === 'en'
          ? 'This service requires camera access to capture new photos. Please ensure your device has a camera.'
          : 'هذه الخدمة تتطلب الوصول للكاميرا لالتقاط صور جديدة. يرجى التأكد من أن جهازك يحتوي على كاميرا.'
      );
      return false;
    }
    return true;
  }

  /**
   * Validate conditions before camera capture
   */
  private validateBeforeCapture(): boolean {
    // First validate camera-only requirements
    if (!this.validateCameraOnly()) {
      return false;
    }

    // Check if incident type is selected
    if (!this.incidentTypeCode) {
      this.setError(
        this.en === 'en'
          ? 'Please select an incident type before capturing images.'
          : 'يرجى تحديد نوع البلاغ قبل التقاط الصور.'
      );
      return false;
    }

    // Check if national ID is provided
    if (!this.nationalId) {
      this.setError(
        this.en === 'en'
          ? 'National ID is required.'
          : 'رقم الهوية الوطنية مطلوب.'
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
   * Smart camera opening with enhanced detection
   */
  openDeviceCamera(index?: number): void {
    this.currentCaptureIndex = index;
    this.clearError();

    if (!this.validateBeforeCapture()) {
      return;
    }

    const isMobile = this.isMobileDevice();
    const isDev = this.isDevEnvironment();

    console.log('📱 Camera opening decision:', {
      isMobile,
      isDev,
      hasCamera: this.hasCamera,
      hasRealCamera: this.hasRealCamera,
      userAgent: navigator.userAgent
    });

    // Decision logic:
    if (isDev) {
      // In development environment, always use desktop camera interface
      console.log('🔧 Development environment detected - using desktop camera');
      this.tryDesktopCamera();
    } else if (isMobile && this.hasRealCamera) {
      // Real mobile device with confirmed camera access
      console.log('📱 Real mobile device - using native camera');
      this.useNativeMobileCamera();
    } else if (!isMobile) {
      // Desktop device
      console.log('💻 Desktop device - using desktop camera');
      this.tryDesktopCamera();
    } else {
      // Mobile device but no confirmed camera access - try both approaches
      console.log('📱 Mobile device with uncertain camera - trying native first');
      this.useNativeMobileCamera();
    }
  }

  /**
   * Use native mobile camera
   */
  private useNativeMobileCamera(): void {
    // Set capture attribute for mobile
    this.fileInput.nativeElement.setAttribute('capture', 'environment');

    // iOS prefers 'camera', Android works better with 'environment'
    if (navigator.userAgent.includes('iPhone') || navigator.userAgent.includes('iPad')) {
      this.fileInput.nativeElement.setAttribute('capture', 'camera');
    }

    this.fileInput.nativeElement.click();
  }

  /**
   * Try desktop camera with fallback
   */
  private async tryDesktopCamera(): Promise<void> {
    try {
      // Check if getUserMedia is available
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('getUserMedia not supported');
      }

      // Try to open desktop camera
      await this.openDesktopCamera();
    } catch (error) {
      console.warn('Desktop camera failed, falling back to file input:', error);

      // Fallback to file input without capture attribute
      this.fileInput.nativeElement.removeAttribute('capture');
      this.fileInput.nativeElement.click();
    }
  }

  /**
   * Open desktop camera interface
   */
  private async openDesktopCamera(): Promise<void> {
    try {
      this.isCapturing = true;

      // Request camera access with better error handling
      this.desktopVideoStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1920, min: 640 },
          height: { ideal: 1080, min: 480 }
        }
      });

      this.showDesktopCamera = true;
      this.isCapturing = false;
      this.hasRealCamera = true; // Confirmed real camera access

      // Start AI effects
      this.startAIStatusCycling();

      // Wait for video element to be available
      setTimeout(() => {
        const videoElement = document.getElementById('desktopVideoElement') as HTMLVideoElement;
        if (videoElement && this.desktopVideoStream) {
          videoElement.srcObject = this.desktopVideoStream;
          videoElement.play().catch(console.error);
        }
      }, 100);

    } catch (error) {
      console.error('Desktop camera access error:', error);
      this.isCapturing = false;
      this.handleDesktopCameraError(error);
    }
  }

  /**
   * Handle desktop camera access error with specific error messages
   */
  private handleDesktopCameraError(error: any): void {
    let errorMessage = '';

    if (error.name === 'NotAllowedError') {
      errorMessage = this.en === 'en'
        ? 'Camera access was denied. Please allow camera permission and try again.'
        : 'تم رفض الوصول للكاميرا. يرجى السماح بصلاحية الكاميرا والمحاولة مرة أخرى.';
    } else if (error.name === 'NotFoundError') {
      errorMessage = this.en === 'en'
        ? 'No camera found on this device.'
        : 'لم يتم العثور على كاميرا في هذا الجهاز.';
    } else if (error.name === 'NotReadableError') {
      errorMessage = this.en === 'en'
        ? 'Camera is already in use by another application.'
        : 'الكاميرا قيد الاستخدام من قبل تطبيق آخر.';
    } else {
      errorMessage = this.en === 'en'
        ? 'Camera access failed. Please try again or use the file input option.'
        : 'فشل الوصول للكاميرا. يرجى المحاولة مرة أخرى أو استخدام خيار اختيار الملف.';
    }

    this.setError(errorMessage);
  }

  /**
   * Capture photo from desktop camera
   */
  captureDesktopPhoto(): void {
    const videoElement = document.getElementById('desktopVideoElement') as HTMLVideoElement;

    if (!videoElement || !this.desktopVideoStream) {
      this.setError('Camera not ready. Please try again.');
      return;
    }

    // ✨ تفعيل isAnalyzing فور التقاط الصورة من كاميرا سطح المكتب
    this.isAnalyzing = true;

    // Create canvas to capture frame
    const canvas = document.createElement('canvas');
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;

    const context = canvas.getContext('2d');
    if (context) {
      // Draw current frame
      context.drawImage(videoElement, 0, 0);

      // Convert to blob
      canvas.toBlob((blob) => {
        if (blob) {
          // Create file from blob
          const file = new File([blob], 'webcam-capture.jpg', { type: 'image/jpeg' });
          this.closeDesktopCamera();
          this.processSelectedFile(file);
        } else {
          // إيقاف isAnalyzing في حالة فشل إنشاء الـ blob
          this.isAnalyzing = false;
          this.setError('Failed to capture photo. Please try again.');
        }
        canvas.remove();
      }, 'image/jpeg', 0.8);
    } else {
      // إيقاف isAnalyzing في حالة فشل الحصول على context
      this.isAnalyzing = false;
      this.setError('Failed to capture photo. Please try again.');
      canvas.remove();
    }
  }

  /**
   * Close desktop camera interface
   */
  closeDesktopCamera(): void {
    this.showDesktopCamera = false;
    this.stopAIEffects();

    if (this.desktopVideoStream) {
      this.desktopVideoStream.getTracks().forEach(track => track.stop());
      this.desktopVideoStream = null;
    }
  }

  /**
   * Initialize AI visual effects
   */
  private initializeAIEffects(): void {
    // Generate random particles
    this.particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 6
    }));

    // Initialize detection grid
    this.detectionGrid = Array.from({ length: 48 }, (_, i) => i);
  }

  /**
   * Start AI status cycling
   */
  private startAIStatusCycling(): void {
    const messages = this.en === 'en' ? this.statusMessages.en : this.statusMessages.ar;
    let currentIndex = 0;

    this.cameraStatus = messages[0];

    this.statusInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % messages.length;
      this.cameraStatus = messages[currentIndex];

      // Simulate power level changes
      this.powerLevel = Math.max(85, Math.min(100, this.powerLevel + (Math.random() - 0.5) * 10));

      // Set camera ready when reaching last message
      if (currentIndex === messages.length - 1) {
        this.isCameraReady = true;
        this.startQualitySimulation();
      }
    }, 2000);
  }

  /**
   * Start image quality simulation
   */
  private startQualitySimulation(): void {
    let step = 0;
    this.qualityInterval = setInterval(() => {
      switch (step) {
        case 0:
          this.imageQuality.lighting = true;
          break;
        case 1:
          this.imageQuality.focus = true;
          break;
        case 2:
          this.imageQuality.stability = true;
          break;
      }
      step++;
      if (step > 2) {
        clearInterval(this.qualityInterval);
      }
    }, 1000);
  }

  /**
   * Stop AI effects
   */
  private stopAIEffects(): void {
    if (this.statusInterval) {
      clearInterval(this.statusInterval);
      this.statusInterval = null;
    }
    if (this.qualityInterval) {
      clearInterval(this.qualityInterval);
      this.qualityInterval = null;
    }
    this.resetAIState();
  }

  /**
   * Reset AI state
   */
  private resetAIState(): void {
    this.cameraStatus = '';
    this.powerLevel = 100;
    this.isCameraReady = false;
    this.imageQuality = {
      lighting: false,
      focus: false,
      stability: false
    };
  }

  /**
   * Handle file selection from device camera
   */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.processSelectedFile(file);
    }

    // Clear the input so the same file can be selected again
    input.value = '';
  }

  /**
   * Process the selected file from device camera
   */
  private processSelectedFile(file: File): void {
    console.log('📸 Processing selected file:', {
      name: file.name,
      size: `${(file.size / 1024).toFixed(2)}KB`,
      type: file.type,
      lastModified: new Date(file.lastModified).toISOString()
    });

    // ✨ تفعيل isAnalyzing فور التقاط الصورة
    this.isAnalyzing = true;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      // إيقاف isAnalyzing في حالة الخطأ
      this.isAnalyzing = false;
      this.setError(
        this.en === 'en'
          ? 'Invalid file type. Please capture a new photo using the camera.'
          : 'نوع ملف غير صالح. يرجى التقاط صورة جديدة باستخدام الكاميرا.'
      );
      return;
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      // إيقاف isAnalyzing في حالة الخطأ
      this.isAnalyzing = false;
      this.setError(
        this.en === 'en'
          ? 'Image file is too large. Maximum size is 10MB. Please try capturing again.'
          : 'ملف الصورة كبير جداً. الحد الأقصى للحجم 10 ميجابايت. يرجى المحاولة مرة أخرى.'
      );
      return;
    }

    // Validate minimum file size (to ensure it's not a placeholder)
    const minSize = 1024; // 1KB
    if (file.size < minSize) {
      // إيقاف isAnalyzing في حالة الخطأ
      this.isAnalyzing = false;
      this.setError(
        this.en === 'en'
          ? 'Image file seems too small. Please capture a new photo.'
          : 'ملف الصورة يبدو صغير جداً. يرجى التقاط صورة جديدة.'
      );
      return;
    }

    console.log('✅ File validation passed, proceeding with optimization...');
    this.optimizeAndProcessImage(file);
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

      // ✨ إيقاف جميع حالات المعالجة في حالة الخطأ
      this.isOptimizing = false;
      this.isAnalyzing = false;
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
    // isAnalyzing already set to true in processSelectedFile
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
    this.isAnalyzing = false;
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
          this.openDeviceCamera();
          break;
      }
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
   * Force mobile camera mode (for testing in DevTools)
   */
  forceMobileCamera(): void {
    console.log('🧪 Force mobile camera - testing purposes only');
    this.useNativeMobileCamera();
  }

  /**
   * Force desktop camera mode (for testing)
   */
  forceDesktopCamera(): void {
    console.log('🧪 Force desktop camera - testing purposes only');
    this.tryDesktopCamera();
  }

  /**
   * Get comprehensive debug info
   */
  getDebugInfo(): any {
    return {
      // Device detection
      device: {
        isMobile: this.isMobileDevice(),
        isDev: this.isDevEnvironment(),
        userAgent: navigator.userAgent,
        touchPoints: navigator.maxTouchPoints,
        screenSize: `${window.innerWidth}x${window.innerHeight}`,
        orientation: window.orientation,
        pixelRatio: window.devicePixelRatio
      },

      // Camera capabilities
      camera: {
        hasCamera: this.hasCamera,
        hasRealCamera: this.hasRealCamera,
        hasMediaDevices: Boolean(navigator.mediaDevices),
        hasGetUserMedia: Boolean(navigator.mediaDevices?.getUserMedia),
        hasEnumerateDevices: Boolean(navigator.mediaDevices?.enumerateDevices)
      },

      // Environment
      environment: {
        protocol: location.protocol,
        hostname: location.hostname,
        port: location.port,
        isSecure: location.protocol === 'https:',
        hasServiceWorker: 'serviceWorker' in navigator
      },

      // Component state
      state: {
        images: this.images.length,
        isProcessing: this.isProcessing,
        isOptimizing: this.isOptimizing,
        showDesktopCamera: this.showDesktopCamera,
        hasStream: Boolean(this.desktopVideoStream)
      }
    };
  }
}
