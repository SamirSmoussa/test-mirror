import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { TruncatePipe } from '../../directives/truncate.pipe';

@Component({
  selector: 'app-file-dropzone',
  standalone: true,
  imports: [CommonModule, NgxDropzoneModule, TruncatePipe],
  templateUrl: './file-dropzone.component.html',
  styleUrls: ['./file-dropzone.component.scss'],
})
export class FileDropzoneComponent {
  en = $localize`:@@en:en`;
  @Input() control: FormControl = new FormControl();
  @Input() label: string = '';
  @Input() isEditMode = true;
  @Input() maxFileSize: number = 2 * 1024 * 1024; // 2MB default
  @Input() allowedExtensions: string[] = ['pdf', 'jpg', 'png']; // Default allowed extensions
  @Input() description: string | TemplateRef<any> | null = null;
  @Input() isRequired: boolean = true;

  @Output() fileChanged = new EventEmitter<File>();
  @Output() fileRemoved = new EventEmitter<void>();

  errorMessage: string = '';
  isDragging = false;

  onFileChange(event: any) {
    if (event.addedFiles.length > 0) {
      const file = event.addedFiles[0];

      // Check file extension
      const fileExtension = file.name.split('.').pop().toLowerCase();
      if (!this.allowedExtensions.map(extension => extension.toLowerCase()).includes(fileExtension)) {
        this.showError(
          this.en == 'en'
            ? `File type not allowed. Allowed types: ${this.allowedExtensions
              .join(', ')
              .toUpperCase()}`
            : `نوع الملف غير مسموح به. الأنواع المسموح بها: ${this.allowedExtensions
              .join(', ')
              .toUpperCase()}`
        );
        return;
      }

      // Check file size
      if (file.size > this.maxFileSize) {
        this.showError(
          this.en == 'en'
            ? `File size exceeds the limit of ${this.formatFileSize(
              this.maxFileSize
            )}`
            : `حجم الملف يتجاوز الحد الأقصى المسموح به وهو ${this.formatFileSize(
              this.maxFileSize
            )}`
        );
        return;
      }

      this.errorMessage = ''; // Clear any previous errors
      this.control.setValue(file);
      this.control.markAsTouched();
      this.control.updateValueAndValidity();
      this.fileChanged.emit(file);
    }
  }

  removeFile(event: any) {
    event.stopPropagation();
    this.control.setValue(null);
    this.control.markAsTouched();
    this.control.updateValueAndValidity();
    this.fileRemoved.emit();
  }

  // isRequired(): boolean {
  //   if (this.control && this.control.validator) {
  //     const validator = this.control.validator({} as FormControl);
  //     return validator && validator['required'];
  //   }
  //   return false;
  // }

  private showError(message: string) {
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

  isTemplateRef(value: any): value is TemplateRef<any> {
    return value instanceof TemplateRef;
  }
}
