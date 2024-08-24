import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TruncatePipe } from '../../directives/truncate.pipe';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-file-display',
  standalone: true,
  imports: [TruncatePipe, CommonModule],
  templateUrl: './file-display.component.html',
  styleUrls: ['./file-display.component.scss'],
})
export class FileDisplayComponent {
  @Input() fileName!: string;
  @Input() companyId!: number;
  @Input() label!: string;
  @Input() isEditMode: boolean = false;
  @Input() isShowcase: boolean = false;
  @Input() showcaseUrl: string = ''; // New input for showcase URL
  @Output() delete = new EventEmitter<void>();
  @Output() fileAction = new EventEmitter<{ action: 'view' | 'download'; fileName: string }>();

  showPopup = false;
  popupUrl: SafeResourceUrl | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  onDelete() {
    this.delete.emit();
  }

  onView() {
    this.fileAction.emit({ action: 'view', fileName: this.fileName });
    if (this.isShowcase) {
      this.openInPopup(this.showcaseUrl);
    }
  }

  onDownload() {
    this.fileAction.emit({ action: 'download', fileName: this.fileName });
  }

  openInPopup(url: string) {
    this.popupUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
    this.popupUrl = null;
  }

  isPdfOrImage(): boolean {
    const ext = this.fileName.split('.').pop()?.toLowerCase();
    return ['pdf', 'jpg', 'jpeg', 'png', 'gif'].includes(ext || '');
  }

  isPdfFile(): boolean {
    return this.fileName.toLowerCase().endsWith('.pdf');
  }
}
