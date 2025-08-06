import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { switchMap, of, map, forkJoin, finalize } from 'rxjs';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes, ILink } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { UrlService } from '../../../../core/services/url.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { PaginationComponent } from '../../../../_shared/dga-components/components-list/pagination/pagination.component';
import { ReusableHeaderBreadcrumbComponent } from '../../../../_shared/dga-components/components-list/reusable-header-breadcrumb/reusable-header-breadcrumb.component';
import { DgaCardOpenDataComponent } from '../../../../_shared/dga-components/dga-card-open-data/dga-card-open-data.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { SkeletonCardComponent } from '../../../../_shared/dga-components/skeleton-card/skeleton-card.component';
import { RatingComponent } from '../../../water-incident-report-ai/components/rating/rating.component';
import { UnifiedPaginationComponent, PaginationConfig, PaginationEvent } from '../../../../_shared/dga-components/unified-pagination/unified-pagination.component';
import { OpenDataService } from '../../services/opendata.service';

@Component({
  selector: 'app-open-data-library',
  standalone: true,
  imports: [
    CommonModule,
    ReusableHeaderBreadcrumbComponent,
    NgxPaginationModule,
    PaginationComponent,
    RatingComponent,
    DgaCardOpenDataComponent,
    DgaPageContainerComponent,
    SkeletonCardComponent,
    DropdownInputComponent,
    SearchInputComponent,
    ReactiveFormsModule,
    DgaLoaderComponent,
    UnifiedPaginationComponent
  ],
  templateUrl: './open-data-library.component.html',
  styleUrl: './open-data-library.component.scss'
})
export class OpenDataLibraryComponent implements OnInit {

  en = $localize`:@@en:en`;
  showLogo = true;
  organization: any;
  all: any;
  allFilterd: any;
  dataset: any;

  // Pagination data
  allDatasets: any[] = []; // All datasets from API
  filteredList: any[] = []; // Filtered datasets (this is what we paginate)
  paginatedDatasets: any[] = []; // Current page datasets (this is what we display)
  itemsPerPage: number = 9; // Items per page

  // Pagination configuration for UnifiedPaginationComponent
  paginationConfig: PaginationConfig = {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    itemsPerPage: 9,
    hasNext: false,
    hasPrevious: false,
    language: 'en', // Will be set based on current language
    showPageInfo: true,
    maxVisiblePages: 5
  };

  resourceCount = 0;
  selectedDatasetId: null | string | undefined = null;
  total: number = 0;
  searchText: string = '';

  rating = 0;
  hoverRating = 0;
  isBodyOverlapped: boolean = true;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Information Center', ar: 'مركز المعلومات' } },
  ];

  language: string = $localize`:@@en:en`;
  pageName: ILocalizedItem = {
    en: 'Open Data Library',
    ar: 'مكتبة البيانات المفتوحة',
  };

  headerContent: ILocalizedItem = {
    en: 'To promote transparency and foster digital collaboration, the Saudi Water Authority provides open data to all website users. A wide selection of machine-readable and reusable datasets can be accessed through the following ',
    ar: 'توفر الهيئة البيانات المفتوحة لجميع مستخدمي الموقع، بهدف تعزيز الشفافية وتشجيع المشاركة الإلكترونية، وتوفر مجموعة من البيانات بصيغ قابلة للمعالجة وإعادة الاستخدام، وذلك من خلال رابط مخصص على  ',
  };

  form = this.fb.group({
    search: [''],
  });

  filter = this.fb.group({
    dataType: [''],
    fileType: [''],
  });

  dataType: any = [{
    value: '0',
    label: this.en === 'ar' ? 'الكل' : 'All',
  }];

  fileType: any = [{
    value: '0',
    label: 'XLSX',
  },
  {
    value: '1',
    label: 'CSV',
  }];

  title: ILocalizedItem = {
    en: 'Open Data Library | Saudi Water Authority',
    ar: 'مكتبة البيانات المفتوحة | الهيئة السعودية للمياه',
  };

  description: ILocalizedItem = {
    en: 'The Saudi Water Authority provides open data to all portal users to promote transparency and encourage digital participation. A variety of datasets are available in reusable and machine-readable formats through a dedicated section on its official portal.',
    ar: 'توفر الهيئة السعودية للمياه البيانات المفتوحة لجميع مستخدمي الموقع، بهدف تعزيز الشفافية وتشجيع المشاركة الإلكترونية، وتوفر مجموعة من البيانات بصيغ قابلة للمعالجة وإعادة الاستخدام، وذلك من خلال رابط مخصص على بوابتها.',
  };

  keywords: ILocalizedItem = {
    en: 'Open Data, Saudi Water Authority, SWA, Vision 2030, Data Library, Transparency, Participation',
    ar: 'البيانات المفتوحة, الهيئة السعودية للمياه, SWA, مكتبة البيانات, الشفافية, المشاركة, رؤية 2030',
  };

  isError = false;
  selectedDataTyp: any;

  constructor(
    private readonly opendataservice: OpenDataService,
    private fb: FormBuilder,
    private router: Router,
    private metaService: Meta,
    private urlService: UrlService,
    private titleService: Title,
  ) {
    // Set pagination language based on current language
    this.paginationConfig.language = this.en === 'en' ? 'en' : 'ar';
    this.setMetaTags();
  }

  ngOnInit(): void {
    this.getOrganization();
  }

  /**
   * Update pagination configuration based on filtered data
   */
  private updatePaginationConfig(): void {
    const totalPages = Math.ceil(this.filteredList.length / this.itemsPerPage);

    this.paginationConfig = {
      ...this.paginationConfig,
      totalPages: totalPages > 0 ? totalPages : 1, // Ensure at least 1 page
      totalCount: this.filteredList.length,
      hasNext: this.paginationConfig.currentPage < totalPages,
      hasPrevious: this.paginationConfig.currentPage > 1
    };

    // console.log('Updated pagination config:', this.paginationConfig);
  }

  /**
   * Update the displayed datasets for current page
   */
  private updatePaginatedDatasets(): void {
    const startIndex = (this.paginationConfig.currentPage - 1) * this.itemsPerPage;
    const endIndex = Math.min(startIndex + this.itemsPerPage, this.filteredList.length);
    this.paginatedDatasets = this.filteredList.slice(startIndex, endIndex);

    // console.log('Updated paginated datasets:', {
    //   startIndex,
    //   endIndex,
    //   currentPage: this.paginationConfig.currentPage,
    //   totalFiltered: this.filteredList.length,
    //   displayedCount: this.paginatedDatasets.length
    // });
  }

  /**
   * Handle pagination events from UnifiedPaginationComponent
   */
  onPageChange(event: PaginationEvent): void {
    // console.log('Page change event:', event);

    switch (event.action) {
      case 'next':
        this.handleNextPage();
        break;
      case 'previous':
        this.handlePreviousPage();
        break;
      case 'goto':
        this.handleGoToPage(event.page);
        break;
    }
  }

  /**
   * Handle next page navigation
   */
  private handleNextPage(): void {
    if (this.paginationConfig.hasNext) {
      this.paginationConfig = {
        ...this.paginationConfig,
        currentPage: this.paginationConfig.currentPage + 1
      };
      this.updatePaginationConfig();
      this.updatePaginatedDatasets();
    }
  }

  /**
   * Handle previous page navigation
   */
  private handlePreviousPage(): void {
    if (this.paginationConfig.hasPrevious) {
      this.paginationConfig = {
        ...this.paginationConfig,
        currentPage: this.paginationConfig.currentPage - 1
      };
      this.updatePaginationConfig();
      this.updatePaginatedDatasets();
    }
  }

  /**
   * Handle go to specific page
   */
  private handleGoToPage(page: number): void {
    if (page !== this.paginationConfig.currentPage && page >= 1 && page <= this.paginationConfig.totalPages) {
      this.paginationConfig = {
        ...this.paginationConfig,
        currentPage: page
      };
      this.updatePaginationConfig();
      this.updatePaginatedDatasets();
    }
  }

  getOrganization() {
    this.showLogo = true;
    this.isError = false;

    this.opendataservice.getOrganization().subscribe({
      next: (response) => {
        // console.log('Organization response:', response);
        this.organization = response;

        if (!this.organization?.datasets || this.organization.datasets.length === 0) {
          // console.log('No datasets found');
          this.showLogo = false;
          this.filteredList = [];
          this.allDatasets = [];
          this.paginatedDatasets = [];
          this.updatePaginationConfig();
          return;
        }

        const datasetRequests = this.organization.datasets.map((d: any) =>
          this.opendataservice.getDataset(d.id).pipe(
            map((datasetResponse) => {
              return {
                ...d,
                description: {
                  ar: datasetResponse.resources?.[0]?.descriptionAr || '',
                  en: datasetResponse.resources?.[0]?.descriptionEn || ''
                },
                excelUrl: datasetResponse.resources?.[0]?.format === 'XLSX'
                  ? datasetResponse.resources[0].downloadUrl
                  : datasetResponse.resources?.[1]?.downloadUrl || '',
                csvUrl: datasetResponse.resources?.[0]?.format === 'CSV'
                  ? datasetResponse.resources[0].downloadUrl
                  : datasetResponse.resources?.[1]?.downloadUrl || '',
                lastUpdated: datasetResponse.resources?.[0]?.updatedAt || new Date().toISOString(),
                resources: datasetResponse.resources?.[0] || {}
              };
            })
          )
        );

        forkJoin(datasetRequests).subscribe({
          next: (results) => {
            // console.log('All datasets fetched:', results);
            this.organization.datasets = results;
            this.finalizeData();
          },
          error: (error) => {
            console.error('Error fetching one or more datasets:', error);
            this.showLogo = false;
            this.isError = true;
          }
        });
      },
      error: (error) => {
        console.error('Error fetching organization:', error);
        this.showLogo = false;
        this.isError = true;
      }
    });
  }

  private finalizeData() {
    // console.log('Finalizing data...');

    // Sort the datasets by last updated date
    this.allDatasets = this.organization.datasets.sort((a: any, b: any) => {
      const dateA = new Date(a.lastUpdated);
      const dateB = new Date(b.lastUpdated);
      return dateB.getTime() - dateA.getTime();
    });

    // Initialize filtered list with all datasets
    this.filteredList = [...this.allDatasets];

    // console.log('All datasets:', this.allDatasets.length);
    // console.log('Filtered list:', this.filteredList.length);

    // Reset to first page
    this.paginationConfig = {
      ...this.paginationConfig,
      currentPage: 1
    };

    // Update pagination and display
    this.updatePaginationConfig();
    this.updatePaginatedDatasets();

    // Hide logo only after all data is processed
    this.showLogo = false;

    // console.log('Data finalized. Showing:', this.paginatedDatasets.length, 'items');
  }

  onSearch() {
    const searchValue = (this.form.value.search || '').trim().toLowerCase();
    // console.log('Search value:', searchValue);

    if (!searchValue) {
      this.filteredList = [...this.allDatasets];
    } else {
      this.filteredList = this.allDatasets.filter((item: any) =>
      (item.titleEn?.toLowerCase().includes(searchValue) ||
        item.titleAr?.toLowerCase().includes(searchValue))
      );
    }

    // console.log('Filtered results:', this.filteredList.length);

    // Reset to first page after search
    this.paginationConfig = {
      ...this.paginationConfig,
      currentPage: 1
    };

    this.updatePaginationConfig();
    this.updatePaginatedDatasets();
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Open Data'
        : 'الهيئة السعودية للمياه | البيانات المفتوحه';
    const description =
      this.en === 'en'
        ? 'Open Data at the SWA is dedicated to promoting, providing, and enabling the effective use of publicly available data.'
        : 'تهدف البيانات المفتوحة في المؤسسة إلى تشجيع وتوفير وتمكين الاستخدام الفعّال للبيانات المتاحة للجميع';

    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Open Data'
          : 'الهيئة السعودية للمياه, SWA, البيانات المفتوحة',
    });

    this.metaService.updateTag({ name: 'description', content: description });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: description });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }

  // Legacy properties for backward compatibility - can be removed after template update
  /**
   * @deprecated Use paginatedDatasets instead
   */
  get displayedDatasets(): any[] {
    return this.paginatedDatasets;
  }

  /**
   * @deprecated Use paginationConfig.currentPage instead
   */
  get p(): number {
    return this.paginationConfig.currentPage;
  }

  set p(value: number) {
    this.handleGoToPage(value);
  }

  /**
   * @deprecated Use paginationConfig.totalPages instead
   */
  get totalPages(): number {
    return this.paginationConfig.totalPages;
  }

  trackByFn(index: number, item: any): any {
    return item.id || index;
  }
}