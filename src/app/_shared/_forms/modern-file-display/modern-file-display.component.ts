import { Component, EventEmitter, Input, Output, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileDisplayComponent } from '../file-display/file-display.component';
import { FileService } from '../../_services/file.service';
import { IAttachment, IAttachmentNew } from '../../_models/IAttachment.interface';
import { AlibabaOSSService } from '../../_services/alibabaOSS.service';

@Component({
  selector: 'app-modern-file-display',
  standalone: true,
  imports: [CommonModule, FileDisplayComponent],
  templateUrl: './modern-file-display.component.html',
  styleUrls: ['./modern-file-display.component.scss'],
})
export class ModernFileDisplayComponent {
  @Input() files: IAttachmentNew[] = [];
  @Input() isPrivate: boolean = true;
  @Input() label!: string;

  @Input() canPreview: boolean = true;
  @Input() canDownload: boolean = true;

  @Input() isEditMode: boolean = false;

  @Output() delete = new EventEmitter<number>();
  en = $localize`:@@en:en`;

  @ViewChildren(FileDisplayComponent) fileDisplayComponents!: QueryList<FileDisplayComponent>;

  constructor(private alibabaOSSService: AlibabaOSSService) { }

  handleFileAction(event: { action: 'view' | 'download'; fileName: string }, objectKey: string) {
    this.alibabaOSSService.getFileUrl(objectKey, this.isPrivate).subscribe((res) => {
      window.URL.revokeObjectURL(res.url);
      if (event.action === 'view') {
        const fileDisplayComponent = this.fileDisplayComponents.find(
          (c) => c.fileName === event.fileName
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

  deleteFile(i: number) {
    this.delete.emit(i);
  }
}
