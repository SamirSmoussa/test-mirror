import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  QueryList,
  SimpleChanges,
  ViewChildren,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { FileDisplayComponent } from '../file-display/file-display.component';
import { FileService } from '../../_services/file.service';
import { IAttachment, IAttachmentNew } from '../../_models/IAttachment.interface';
import { ModernFileDisplayComponent } from '../modern-file-display/modern-file-display.component';
import { ToastrService } from 'ngx-toastr';
import { DgaToasterService } from '../../_dga-toaster/services/dga-toaster.service';

export interface IAllFilesData {
  oldFiles: IAttachmentNew[];
  newFiles: File[];
}

@Component({
  selector: 'app-file-dropzone-modern',
  standalone: true,
  imports: [CommonModule, NgxDropzoneModule, FileDisplayComponent, ModernFileDisplayComponent],
  templateUrl: './file-dropzone-modern.component.html',
  styleUrl: './file-dropzone-modern.component.scss',
})
export class FileDropzoneModernComponent implements OnInit, OnChanges {
  en = $localize`:@@en:en`;

  @ViewChildren(FileDisplayComponent) fileDisplayComponents!: QueryList<FileDisplayComponent>;

  @Input() fileName!: string;
  @Input() control: FormControl = new FormControl();
  @Input() label: string = '';
  @Input() uploadFileText: string = this.en == "en" ? "Click to upload or drag and drop" : "اضغط للتحميل أو سحب وإفلات";
  @Input() readOnly = false;
  @Input() isMultiFiles = false; // New input for multi-file support
  @Input() maxFileSize: number = 2 * 1024 * 1024; // 2MB default
  @Input() allowedExtensions: string[] = ['pdf', 'jpg', 'png']; // Default allowed extensions
  @Input() allowDelete = true;
  @Input() isPublic: boolean = false;
  @Input() isImages: boolean = false;

  @Input() canPreview: boolean = true;
  @Input() canDownload: boolean = true;

  @Output() fileChanged = new EventEmitter<IAllFilesData>();

  errorMessage: string = '';
  isDragging = false;

  allFilesData: IAllFilesData = { newFiles: [], oldFiles: [] };

  constructor(private fileService: FileService, private toastr: DgaToasterService) { }
  ngOnChanges(changes: SimpleChanges): void {
    this.control.value && (this.allFilesData = this.control.value);
  }
  ngOnInit(): void {
    this.control.value && (this.allFilesData = this.control.value);
    console.log(this.control.value);
  }

  addFile(event: any) {
    const files = event.addedFiles;

    for (const file of files) {
      const fileExtension = file.name.split('.').pop().toLowerCase();
      if (
        !this.allowedExtensions.map((extension) => extension.toLowerCase()).includes(fileExtension)
      ) {
        this.showError(
          this.en == 'en'
            ? `File type not allowed. Allowed types: ${this.allowedExtensions
              .join(', ')
              .toUpperCase()}`
            : `نوع الملف غير مسموح به. الأنواع المسموح بها: ${this.allowedExtensions
              .join(', ')
              .toUpperCase()}`,
        );
        return;
      }

      if (file.size > this.maxFileSize) {
        this.showError(
          this.en == 'en'
            ? `File size exceeds the limit of ${this.formatFileSize(this.maxFileSize)}`
            : `حجم الملف يتجاوز الحد الأقصى المسموح به وهو ${this.formatFileSize(
              this.maxFileSize,
            )}`,
        );
        return;
      }

      // Check for duplicate file names in both old and new files
      const isDuplicateInOld = this.allFilesData.oldFiles.some(
        (oldFile) => oldFile.fileName === file.name,
      );

      const isDuplicateInNew = this.allFilesData.newFiles.some(
        (newFile) => newFile.name === file.name,
      );

      if (isDuplicateInOld || isDuplicateInNew) {
        this.showError(
          this.en == 'en'
            ? `File "${file.name}" already exists`
            : `الملف "${file.name}" موجود بالفعل`,
        );
        return;
      }

      // Add file to the list of selected files
      if (this.isMultiFiles) {
        this.allFilesData.newFiles.push(file);
      } else {
        this.allFilesData.newFiles = [file]; // Only keep the latest file if not in multi-file mode
      }
    }

    this.errorMessage = ''; // Clear any previous errors
    this.updateControl();
  }

  removeFile(index: any, isOld: boolean) {
    console.log(index, isOld);

    isOld
      ? this.allFilesData.oldFiles.splice(index, 1)
      : this.allFilesData.newFiles.splice(index, 1);
    this.updateControl();
  }
  isRequired(): boolean {
    if (this.control && this.control.validator) {
      const validator = this.control.validator({} as FormControl);
      return validator && validator['required'];
    }
    return false;
  }

  private updateControl() {
    // Update the control value and validity
    this.control.setValue(this.allFilesData);
    this.control.markAsTouched();
    this.control.updateValueAndValidity();
  }

  private showError(message: string) {
    this.errorMessage = message;
    this.toastr.error(this.errorMessage, this.en == 'en' ? 'Validation Error' : 'خطأ إدخال');
    this.isRequired() &&
      this.allFilesData.newFiles.length == 0 &&
      this.allFilesData.oldFiles.length == 0 &&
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

  handleOldFileAction(
    event: { action: 'view' | 'download'; fileName: string },
    storedTitle: string,
  ) {
    this.fileService.getFilesUrl(storedTitle, this.isPublic).subscribe((res) => {
      window.URL.revokeObjectURL(res.url);
      if (event.action === 'view') {
        const fileDisplayComponent = this.fileDisplayComponents.find(
          (c) => c.fileName === event.fileName,
        );
        if (fileDisplayComponent) {
          fileDisplayComponent.openInPopup(res.url);
        }
      } else if (event.action === 'download') {
        const link = document.createElement('a');
        link.href = res.url;
        link.download = event.fileName;
        link.click();
        window.URL.revokeObjectURL(link.href);
      }
    });
  }

  handleFileAction(event: { action: 'view' | 'download'; fileName: string }, file: File) {
    const url = window.URL.createObjectURL(file);
    if (event.action === 'view') {
      const fileDisplayComponent = this.fileDisplayComponents.find(
        (c) => c.fileName === event.fileName,
      );
      if (fileDisplayComponent) {
        fileDisplayComponent.openInPopup(url);
      }
    } else if (event.action === 'download') {
      this.downloadBlob(file, event.fileName);
    }
  }

  private downloadBlob(blob: Blob, fileName: string) {
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(link.href);
  }
}
