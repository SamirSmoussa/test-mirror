import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  OnInit,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-camera-capture',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './camera-capture.component.html',
})
export class CameraCaptureComponent implements OnInit {
  @Input() control: FormControl = new FormControl();
  @Input() label: string = 'Capture Photo';
  @Output() fileCaptured = new EventEmitter<File>();
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  hasCamera = false;
  previewUrl: string | null = null;

  ngOnInit() {
    if (navigator.mediaDevices?.enumerateDevices) {
      navigator.mediaDevices
        .enumerateDevices()
        .then((devices) => {
          this.hasCamera = devices.some((d) => d.kind === 'videoinput');
        })
        .catch(() => {
          this.hasCamera = false;
        });
    }
  }

  triggerCamera() {
    if (!this.hasCamera) {
      alert('No camera found on this device.');
      return;
    }
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    this.control.setValue(file);
    this.control.markAsTouched();
    this.control.updateValueAndValidity();
    this.fileCaptured.emit(file);

    const reader = new FileReader();
    reader.onload = () => (this.previewUrl = reader.result as string);
    reader.readAsDataURL(file);
  }
}
