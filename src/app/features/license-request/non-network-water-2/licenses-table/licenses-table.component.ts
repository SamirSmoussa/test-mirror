import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { debugPort } from 'process';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-licenses-table',
  standalone: true,
  imports: [CommonModule, DgaLoaderComponent],
  templateUrl: './licenses-table.component.html',
})
export class LicensesTableComponent implements OnInit {
  baseUrl = environment.apiUrl;
  // baseUrl = 'https://e-services-tst-api.swa.gov.sa';
  showLoadingLogo = false;

  nationalID = '';

  items: any[] = [];
  // items: any[] = [
  //   {
  //     id: 0,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 1,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 2,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 3,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 4,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 5,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 6,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 7,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 8,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 9,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 10,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 11,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 12,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 13,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 14,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 15,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  //   {
  //     id: 16,
  //     requestNumber: 'string',
  //     licenseActivityArabic: 'string',
  //     licenseActivityEnglish: 'string',
  //     createdDate: '2025-12-26T16:49:48.439Z',
  //     requestStatus: 'string',
  //   },
  // ];
  loading = false;
  private currentBlobUrl: string | null = null;
  // pagination
  currentPage = 1;
  pageSize = 10;
  totalPages = 0;

  // modal
  pdfUrl: SafeResourceUrl | null = null;
  showModal = false;

  constructor(private http: HttpClient, private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.nationalID = sessionStorage.getItem('userID') ?? '';
    this.getData();
  }

  getData(page: number = this.currentPage) {
    this.loading = true;

    const body = {
      nationalId: String(this.nationalID),
      pageNumber: page,
      pageSize: this.pageSize,
    };

    this.http
      .post<any>(
        this.baseUrl + '/api/NonNetworkWaterLicenseAutomation/user-requests',
        body
      )
      .subscribe((res) => {
        this.items = res.items;
        this.currentPage = res.currentPage;
        this.totalPages = res.totalPages;
        this.loading = false;
      });
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.getData(page);
  }

  openPdf(itemId: number) {
    this.showLoadingLogo = true;

    // Revoke old URL if it exists to free memory
    if (this.currentBlobUrl) {
      URL.revokeObjectURL(this.currentBlobUrl);
    }

    const url = `${this.baseUrl}/api/NonNetworkWaterLicenseAutomation/generate-assets?licenseRequestId=${itemId}&nationalId=${this.nationalID}&forPublicView=false`;

    this.http.get(url, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        // Since responseType is 'blob', the 'blob' variable is already a Blob object.
        // We create a local URL for it.
        this.currentBlobUrl = URL.createObjectURL(blob);

        // Sanitize the URL so Angular allows it in an iframe
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          this.currentBlobUrl
        );

        this.showLoadingLogo = false;
        this.showModal = true;
      },
      error: (err) => {
        console.error('PDF loading failed', err);
        this.showLoadingLogo = false;
      },
    });
  }

  closeModal() {
    this.showModal = false;
    this.pdfUrl = null;
  }

  downloadPdf(itemId: number) {
    const url = `https://e-services-tst-api.swa.gov.sa/api/NonNetworkWaterLicenseAutomation/generate-assets?licenseRequestId=${itemId}&nationalId=${this.nationalID}&forPublicView=false`;

    this.showLoadingLogo = true;
    this.http.get(url, { responseType: 'blob' }).subscribe((blob) => {
      const pdfBlob = new Blob([blob], { type: 'application/pdf' });
      const objectUrl = URL.createObjectURL(pdfBlob);

      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = 'license.pdf';
      a.click();

      URL.revokeObjectURL(objectUrl);
      this.showLoadingLogo = false;
    });
  }

  get paginationPages(): number[] {
    const pages: number[] = [];
    for (
      let i = this.currentPage;
      i <= this.currentPage + 2 && i <= this.totalPages;
      i++
    ) {
      pages.push(i);
    }
    return pages;
  }
}
