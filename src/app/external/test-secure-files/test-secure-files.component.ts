import { Component, PLATFORM_ID, inject } from '@angular/core';
import { FileService } from '../../_shared/_services/file.service';
import { SafeUrl, DomSanitizer } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-test-secure-files',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './test-secure-files.component.html',
  styleUrl: './test-secure-files.component.scss'
})
export class TestSecureFilesComponent {
  imageUrl: SafeUrl | undefined;
  companyId = 6;
  filename = 'Example Company_CommercialRegisterCertificate_20240621031304.png';
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';

  constructor(private fileService: FileService, private sanitizer: DomSanitizer) { }

  ngOnInit() {
    if (this.isBrowser) {
      this.displayImage(this.companyId, this.filename);
    }
  }

  displayImage(companyId: number, filename: string): void {
    // Not recomended to use old way of subscriple in modern Angular
    this.fileService.downloadFile(companyId, filename).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      this.imageUrl = this.sanitizer.bypassSecurityTrustUrl(url);
    }, error => {
      console.error('File download error:', error);
    });
  }

  downloadImage(companyId: number, filename: string): void {
    this.fileService.downloadFile(companyId, filename).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }, error => {
      console.error('File download error:', error);
    });
  }
}
