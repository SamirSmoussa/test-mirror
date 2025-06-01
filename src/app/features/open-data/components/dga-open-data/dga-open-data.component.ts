import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ViewEncapsulation, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OpenDataService } from '../../services/opendata.service';
import { NgxPaginationModule } from 'ngx-pagination';

import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import {
  ILink,
  IPreviousRoutes,
} from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { Router } from '@angular/router';
import { RatingComponent } from '../../../../_shared/components/rating/rating.component';
import { DgaCardOpenDataComponent } from '../../../../_shared/dga-components/dga-card-open-data/dga-card-open-data.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { SkeletonCardComponent } from '../../../../_shared/dga-components/skeleton-card/skeleton-card.component';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { FormBuilder } from '@angular/forms';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { finalize, forkJoin, map, of, switchMap } from 'rxjs';
import { ReusableHeaderBreadcrumbComponent } from '../../../../_shared/dga-components/components-list/reusable-header-breadcrumb/reusable-header-breadcrumb.component';
import { PaginationComponent } from '../../../../_shared/dga-components/components-list/pagination/pagination.component';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../../core/services/url.service';

@Component({
  selector: 'app-dga-open-data',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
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
  ],
  templateUrl: './dga-open-data.component.html',
  styleUrls: ['./dga-open-data.component.scss'],
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class DgaOpenDataComponent implements OnInit {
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
    // { title: { en: 'About the Authority', ar: 'هيئـة المياه' } },
    { title: { en: 'Information Center', ar: 'مركز المعلومات' } },
  ];

  language: string = $localize`:@@en:en`;
  pageName: ILocalizedItem = { en: 'Open Data', ar: 'البيانات المفتوحة' };
  headerContent: ILocalizedItem = {
    en: 'Open data means that which any individual can use freely, without technical, financial or legal restrictions, as well as reuse and publish it, taking into account the requirements of the legal license under which this data was published through the National Open Data Portal',
    ar: 'يُقصد بالبيانات المفتوحة تلك التي يُمكن لأي فرد استخدامها بحرية، ودون قيود تقنية أو مالية أو قانونية، وأيضًا إعادة استخدامها ونشرها، مع مراعاة متطلبات الرخصة القانونية التي تم نشر هذه البيانات بموجبها من خلال البوابة الوطنية للبيانات المفتوحة',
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
    en: 'Saudi Water Authority | Open Data',
    ar: 'SWA | البيانات المفتوحة',
  };
  description: ILocalizedItem = {
    en: 'Open data means that which any individual can use freely, without technical, financial or legal restrictions, as well as reuse and publish it, taking into account the requirements of the legal license under which this data was published through the National Open Data Portal',
    ar: 'يُقصد بالبيانات المفتوحة تلك التي يُمكن لأي فرد استخدامها بحرية، ودون قيود تقنية أو مالية أو قانونية، وأيضًا إعادة استخدامها ونشرها، مع مراعاة متطلبات الرخصة القانونية التي تم نشر هذه البيانات بموجبها من خلال البوابة الوطنية للبيانات المفتوحة',
  };
  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Vision, 2030, Open data',
    ar: 'البيانات المفتوحة ,الهيئة السعودية للمياه, SWA, الرؤية, '
  };

  selectedDataTyp: any

  constructor(
    private readonly opendataservice: OpenDataService,
    private fb: FormBuilder,
    private router: Router,
    private metaService: Meta,
    private urlService: UrlService,
    private titleService: Title,


  ) { }

  ngOnInit(): void {
    this.allData()
    this.getOrganization();
    this.setMetaTags();


  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  calculateTotalPages() {
    const totalItems = this.dataset[0]?.resources.length || 0;
    this.totalPages = Math.ceil(totalItems / this.itemsPerPage);
  }

  allData() {
    this.showLogo = true;
    this.allFilterd = []; // Reset the array before fetching

    this.opendataservice.getOrganization().pipe(
      switchMap(response => {
        this.all = response.datasets;
        if (!this.all.length) {
          return of([]); // Return empty array if no datasets
        }

        // Create an array of dataset requests
        const datasetRequests = this.all.map((d: any) =>
          this.opendataservice.getDataset(d.id).pipe(
            map(response => response.resources.slice(0, 2)) // Get first 2 resources
          )
        );

        return forkJoin(datasetRequests);
      }),
      finalize(() => {
        this.showLogo = false;
      })
    ).subscribe({
      next: (responses: any) => {
        // Flatten the array of resources
        this.allFilterd = responses.flat();
        this.filteredList = this.allFilterd;
        this.total = this.filteredList.length;
        this.filter = this.fb.group({
          dataType: ['0'],
          fileType: [''],
        });
        this.selectedDatasetId = '0';
        this.selectedDataTyp = null;

      },
      error: (error) => {
        console.error('Error fetching data:', error);
      },
      complete: () => {
        this.showLogo = false;
      }
    });
  }
  getOrganization() {
    this.showLogo = true;

    this.opendataservice.getOrganization().subscribe({
      next: (response) => {
        this.organization = response;
        this.showLogo = false;

        this.organization.datasets.map((d: any) => {
          this.dataType.push({
            value: d.id,
            label: this.en === 'ar' ? d.titleAr : d.titleEn,
          });
        });

        this.filter = this.fb.group({
          dataType: [''],
          fileType: [''],
        });
      },
      error: (error) => {
        this.showLogo = false;
      },
    });
  }

  sendDatasetId(id: any) {
    if (!id) {
      return;
    }

    if (this.selectedDatasetId === id) {
      return;
    }
    this.selectedDatasetId = id;
    this.showLogo = true;

    if (this.selectedDatasetId == '0') {
      this.allData()
    } else {
      // Fetch the dataset
      this.opendataservice.getDataset(id).subscribe({
        next: (response) => {
          this.dataset = response;
          this.filteredList = response.resources;
          this.total = this.filteredList.length;
          this.filter.get('fileType')?.setValue("");
          this.selectedDataTyp = null;



        },
        error: (error) => {
          console.error('Error fetching dataset:', error);
          // Optionally reset state on error
          this.dataset = null;
          this.filteredList = [];
          this.total = 0;
        },
        complete: () => {
          this.showLogo = false;
        }
      });
    }


  }

  downloadUrl(downloadUrl: any) {
    // window.location.href = downloadUrl;
    // window.open(downloadUrl, '_blank');
    this.opendataservice.downloadFile(downloadUrl);
  }

  search(event: any) {


    const searchText = (event.target.value || '').toLowerCase().trim();

    // If search text is empty, reset to original list
    if (!searchText) {
      if (this.selectedDatasetId == '0') {
        this.filteredList = this.allFilterd
      }
      else {
        this.filteredList = this.dataset.resources
      }
      return;
    }

    this.filteredList = this.filteredList.filter((resource: any) => {
      // Get the appropriate description based on language
      const description = this.en === 'en'
        ? resource.descriptionEn
        : resource.descriptionAr;

      // Check if description exists before searching
      return description
        ? description.toLowerCase().includes(searchText)
        : false;
    });
  }

  rate(star: number): void {
    this.rating = star; // Set the rating to the clicked star
  }


  fileTypeChanged(type: any) {

    if (!type) {
      return;
    }
    if (this.selectedDataTyp === type) {
      return;
    }

    // Update selected dataset id and show loading
    this.selectedDataTyp = type;
    if (this.selectedDatasetId == '0') {
      this.filteredList = this.allFilterd
    }
    else {
      this.filteredList = this.dataset.resources
    }
    let fileType = this.selectedDataTyp === '0' ? 'XLSX' : 'CSV';
    this.filteredList = this.filteredList.filter((resource: any) => {
      return resource.format === fileType;
    });
  }


  setMetaTags(): void {
    // Use data from component properties
    const title = this.en === 'en' ? this.title.en : this.title.ar;
    const description = this.en === 'en' ? this.description.en : this.description.ar;
    const keywords = this.en === 'en' ? this.keywords.en : this.keywords.ar;

    // Generate absolute URL for image
    const defaultImage = this.urlService.urlWithoutLang.startsWith('http')
      ? this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png'
      : window.location.origin + this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content: keywords,
    });

    this.metaService.updateTag({
      name: 'description',
      content: description
    });

    // Set Open Graph meta tags
    this.metaService.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      property: 'og:title',
      content: title
    });

    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });

    this.metaService.updateTag({
      property: 'og:image',
      content: defaultImage
    });

    // Twitter Card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });

    this.metaService.updateTag({
      name: 'twitter:site',
      content: '@SaudiWaterAuth',
    });

    this.metaService.updateTag({
      name: 'twitter:creator',
      content: '@SaudiWaterAuth',
    });

    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: title
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });

    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });

    this.metaService.updateTag({
      name: 'twitter:image:alt',
      content: title,
    });

    // Additional Open Graph tags
    this.metaService.updateTag({
      property: 'og:site_name',
      content: this.en === 'en' ? 'Saudi Water Authority' : 'الهيئة السعودية للمياه',
    });

    this.metaService.updateTag({
      property: 'og:locale',
      content: this.en === 'en' ? 'en_US' : 'ar_SA',
    });
  }
}
