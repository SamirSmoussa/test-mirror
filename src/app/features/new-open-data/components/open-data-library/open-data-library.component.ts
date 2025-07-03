import { Component } from '@angular/core';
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
    DgaLoaderComponent
  ], templateUrl: './open-data-library.component.html',
  styleUrl: './open-data-library.component.scss'
})
export class OpenDataLibraryComponent {

  en = $localize`:@@en:en`;
  showLogo = true;
  organization: any;
  all: any;
  allFilterd: any;
  dataset: any;
  p: number = 1; // Current page
  itemsPerPage: number = 10; // Items per page
  totalPages: number = 1; // Total pages
  resourceCount = 0;
  selectedDatasetId: null | string | undefined = null;
  total: number = 0;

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
    ar: 'توفر الهيئة البيانات المفتوحة لجميع مستخدمي الموقع، بهدف تعزيز الشفافية وتشجيع المشاركة الإلكترونية، وتوفر مجموعة من البيانات بصيغ قابلة للمعالجة وإعادة الاستخدام، وذلك من خلال رابط مخصص على  ',
  };

  searchText: string = '';
  filteredList: any;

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
  },
  ];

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


  selectedDataTyp: any

  constructor(
    private readonly opendataservice: OpenDataService,
    private fb: FormBuilder,
    private router: Router,
    private metaService: Meta,
    private urlService: UrlService,
    private titleService: Title,


  ) {
    this.setMetaTags();

  }

  ngOnInit(): void {
    this.getOrganization();


  }

  getOrganization() {
    this.showLogo = true;

    this.opendataservice.getOrganization().subscribe({
      next: (response) => {
        this.organization = response;

        if (!this.organization.datasets || this.organization.datasets.length === 0) {
          // No datasets to process, hide logo immediately
          this.showLogo = false;
          this.filteredList = [];
          return;
        }

        // Keep track of completed requests
        let completedRequests = 0;
        const totalRequests = this.organization.datasets.length;

        // Fetch detailed data for each dataset
        this.organization.datasets.forEach((d: any, index: number) => {
          this.opendataservice.getDataset(d.id).subscribe({
            next: (datasetResponse) => {
              d.description = {
                ar: datasetResponse.resources[0].descriptionAr,
                en: datasetResponse.resources[0].descriptionEn
              };
              d.excelUrl = datasetResponse.resources[0].format === 'XLSX' ? datasetResponse.resources[0].downloadUrl : datasetResponse.resources[1].downloadUrl;
              d.csvUrl = datasetResponse.resources[0].format === 'CSV' ? datasetResponse.resources[0].downloadUrl : datasetResponse.resources[1].downloadUrl;
              d.lastUpdated = datasetResponse.resources[0].updatedAt;
              d.resources = datasetResponse.resources[0];

              // Increment completed requests
              completedRequests++;

              // Check if all requests are completed
              if (completedRequests === totalRequests) {
                this.finalizeData();
              }
            },
            error: (error) => {
              console.error(`Error fetching dataset with ID ${d.id}:`, error);
              d.fullResponse = null;
              d.resources = [];

              // Increment completed requests even on error
              completedRequests++;

              // Check if all requests are completed
              if (completedRequests === totalRequests) {
                this.finalizeData();
              }
            }
          });
        });
      },
      error: (error) => {
        console.error('Error fetching organization:', error);
        this.showLogo = false;
      },
    });
  }


  private finalizeData() {
    // Sort the datasets by last updated date
    this.filteredList = this.organization.datasets.sort((a: any, b: any) => {
      const dateA = new Date(a.lastUpdated);
      const dateB = new Date(b.lastUpdated);
      return dateB.getTime() - dateA.getTime();
    });

    // Hide logo only after all data is processed
    this.showLogo = false;

  }


  onSearch() {
    const searchValue = (this.form.value.search || '').trim().toLowerCase();

    if (!searchValue) {
      this.filteredList = this.organization.datasets;
      return;
    }

    this.filteredList = this.organization.datasets.filter((item: any) =>
    (item.titleEn?.toLowerCase().includes(searchValue) ||
      item.titleAr?.toLowerCase().includes(searchValue))
    );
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

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set keywords meta tags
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




}

