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
    // { title: { en: 'About the Authority', ar: 'هيئـة المياه' } },
    { title: { en: 'Information Center', ar: 'مركز المعلومات' } },
  ];

  language: string = $localize`:@@en:en`;
  pageName: ILocalizedItem = {
    en: 'Open Data Library',
    ar: 'مكتبة البيانات المفتوحة',
  };

  headerContent: ILocalizedItem = {
    en: 'The Saudi Water Authority provides open data to all website users to promote transparency and encourage digital participation. A collection of datasets is available in machine-readable and reusable formats through a dedicated link on its official portal.',
    ar: 'توفر الهيئة البيانات المفتوحة لجميع مستخدمي الموقع، بهدف تعزيز الشفافية وتشجيع المشاركة الإلكترونية، وتوفر مجموعة من البيانات بصيغ قابلة للمعالجة وإعادة الاستخدام، وذلك من خلال رابط مخصص على بوابتها.',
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

    this.allData()
    this.getOrganization();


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

