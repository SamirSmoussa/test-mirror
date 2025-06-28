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

@Component({
  selector: 'app-camera-capture',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './camera-capture.component.html',
})
export class CameraCaptureComponent implements OnInit, OnDestroy {
  @Input() control: FormControl = new FormControl();
  @Input() label: string = 'Capture Photo';
  @Input() maxImages: number = 3;
  @Input() required: boolean = true;
  @Output() fileCaptured = new EventEmitter<File[]>();
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  hasCamera = false;
  isBrowser: boolean;
  images: { file: File; url: string }[] = [];
  isCapturing = false;
  errorMessage: string | null = null;
  private valueChangesSubscription?: Subscription;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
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
          this.errorMessage = 'Unable to access device cameras.';
        });
    }
  }

  triggerCamera() {
    if (!this.hasCamera) {
      this.errorMessage = 'No camera found on this device.';
      return;
    }

    if (this.images.length >= this.maxImages) {
      this.errorMessage = `Maximum of ${this.maxImages} images allowed. Please delete an image first.`;
      return;
    }

    this.isCapturing = true;
    this.errorMessage = null;
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    this.isCapturing = false;
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    // Validate file type
    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Only image files are accepted.';
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage = 'Image size should not exceed 5MB.';
      return;
    }

    // Create a new blob with a unique name based on index
    const imageIndex = this.images.length + 1;
    const fileExtension = file.name.split('.').pop() || 'jpg';
    const uniqueFile = this.renameFile(
      file,
      `IncidentImage${imageIndex}.${fileExtension}`
    );

    const reader = new FileReader();
    reader.onload = () => {
      this.images.push({
        file: uniqueFile,
        url: reader.result as string,
      });

      this.updateFormControl();
    };

    reader.onerror = () => {
      this.errorMessage = 'Failed to read the selected file.';
    };

    reader.readAsDataURL(file);

    // Reset file input to allow selecting the same file again
    input.value = '';
  }

  // Helper function to rename a file with a new name
  private renameFile(file: File, newName: string): File {
    return new File([file], newName, { type: file.type });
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
      };
    });

    this.updateFormControl();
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
}
