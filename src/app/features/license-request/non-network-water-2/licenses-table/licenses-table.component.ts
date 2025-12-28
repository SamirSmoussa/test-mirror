import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-licenses-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './licenses-table.component.html',
})
export class LicensesTableComponent implements OnInit {
  @Input() nationalID!: string;

  // items: any[] = [];
  items: any[] = [
    {
      id: 0,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 1,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 2,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 3,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 4,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 5,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 6,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 7,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 8,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 9,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 10,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 11,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 12,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 13,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 14,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 15,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
    {
      id: 16,
      requestNumber: 'string',
      licenseActivityArabic: 'string',
      licenseActivityEnglish: 'string',
      createdDate: '2025-12-26T16:49:48.439Z',
      requestStatus: 'string',
    },
  ];
  loading = false;

  // pagination
  currentPage = 1;
  pageSize = 10;
  totalPages = 6;

  // modal
  showModal = false;
  pdfUrl: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // this.getData();
  }

  getData(page: number = this.currentPage) {
    this.loading = true;

    this.http
      .get<any>('API_URL', {
        params: {
          nationalID: this.nationalID,
          pageNumber: page,
          pageSize: this.pageSize,
        },
      })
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
    // this.http.get<any>(`API_URL/${itemId}`).subscribe((res) => {
    //   this.pdfUrl = res.pdfUrl;
    //   this.showModal = true;
    // });
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.pdfUrl = null;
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
