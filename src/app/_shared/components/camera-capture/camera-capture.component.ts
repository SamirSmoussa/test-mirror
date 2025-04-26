import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';
import { DgaButtonComponent } from '../../dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../dga-components/dga-loader/dga-loader.component';

@Component({
  selector: 'app-camera-capture',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DgaButtonComponent,
    DgaLoaderComponent,
  ],
  templateUrl: './camera-capture.component.html',
  styleUrls: ['./camera-capture.component.scss'],
})
export class CameraCaptureComponent implements OnInit, OnDestroy {
  en = $localize`:@@en:en`;

  @Input() control: FormControl = new FormControl();
  @Input() label: string = '';
  @Input() isRequired: boolean = true;
  @Input() maxImages: number = 3;
  @Input() maxFileSize: number = 5 * 1024 * 1024; // 5MB default
  @Input() description: string = '';

  @Output() imagesChanged = new EventEmitter<File[]>();

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement') canvasElement!: ElementRef<HTMLCanvasElement>;

  stream: MediaStream | null = null;
  capturedImages: { file: File; preview: string }[] = [];
  isCapturing: boolean = false;
  errorMessage: string = '';
  isCameraAvailable: boolean = true;
  isLoading: boolean = false;
  isBrowser: boolean = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    // Only check for camera availability in browser environment
    if (this.isBrowser) {
      // Check if browser supports getUserMedia
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this.isCameraAvailable = false;
        this.showError(
          this.en === 'en'
            ? 'Camera access is not supported in this browser'
            : 'الوصول إلى الكاميرا غير مدعوم في هذا المتصفح'
        );
      }
    } else {
      // In SSR, mark camera as not available
      this.isCameraAvailable = false;
    }
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }

  startCamera(): void {
    if (!this.isBrowser || !this.isCameraAvailable) return;

    this.isLoading = true;
    this.errorMessage = '';

    navigator.mediaDevices
      .getUserMedia({
        video: {
          facingMode: 'environment', // Prefer back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })
      .then((stream) => {
        this.stream = stream;
        this.isCapturing = true;
        this.isLoading = false;

        // Need to wait for DOM to update before accessing video element
        setTimeout(() => {
          if (this.videoElement && this.videoElement.nativeElement) {
            this.videoElement.nativeElement.srcObject = stream;
          }
        }, 100);
      })
      .catch((err) => {
        this.isLoading = false;
        this.isCameraAvailable = false;
        console.error('Error accessing camera:', err);
        this.showError(
          this.en === 'en'
            ? 'Unable to access camera. Please ensure camera permissions are granted.'
            : 'غير قادر على الوصول إلى الكاميرا. يرجى التأكد من منح أذونات الكاميرا.'
        );
      });
  }

  stopCamera(): void {
    if (!this.isBrowser) return;

    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    this.isCapturing = false;
  }

  captureImage(): void {
    if (
      !this.isBrowser ||
      !this.isCapturing ||
      !this.canvasElement ||
      !this.videoElement
    )
      return;

    const video = this.videoElement.nativeElement;
    const canvas = this.canvasElement.nativeElement;

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw the current video frame to the canvas
    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert canvas to blob
      canvas.toBlob(
        (blob) => {
          if (blob) {
            // Create a file from the blob with a timestamp to ensure uniqueness
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const file = new File([blob], `camera-capture-${timestamp}.jpg`, {
              type: 'image/jpeg',
            });

            // Check file size
            if (file.size > this.maxFileSize) {
              this.showError(
                this.en === 'en'
                  ? `Image size exceeds the limit of ${this.formatFileSize(
                      this.maxFileSize
                    )}`
                  : `حجم الصورة يتجاوز الحد الأقصى المسموح به وهو ${this.formatFileSize(
                      this.maxFileSize
                    )}`
              );
              return;
            }

            // Create image preview
            const reader = new FileReader();
            reader.onload = (e) => {
              const preview = e.target?.result as string;

              this.capturedImages.push({ file, preview });
              this.updateFormControl();

              // If reached max images, close camera
              if (this.capturedImages.length >= this.maxImages) {
                this.stopCamera();
              }
            };
            reader.readAsDataURL(file);
          }
        },
        'image/jpeg',
        0.85 // Quality (0.85 is a good balance between quality and file size)
      );
    }
  }

  removeImage(index: number): void {
    this.capturedImages.splice(index, 1);
    this.updateFormControl();
  }

  private updateFormControl(): void {
    // Extract all files from capturedImages
    const files = this.capturedImages.map((item) => item.file);

    if (files.length === 0) {
      // No images selected
      this.control.setValue(null);
    } else {
      // Always set the raw array of files to the control
      // This ensures consistent handling in the form submission
      this.control.setValue(files);

      console.log(`Updated form control with ${files.length} images`);
    }

    // Mark control as touched and validate
    this.control.markAsTouched();
    this.control.updateValueAndValidity();

    // Emit the images changed event with the files
    this.imagesChanged.emit(files);
  }

  private showError(message: string): void {
    this.errorMessage = message;
    this.control.setErrors({ custom: true });
    this.control.markAsTouched();
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}
