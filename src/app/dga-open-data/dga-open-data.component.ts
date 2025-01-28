import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit, ViewEncapsulation, Input } from '@angular/core';

import { CommonModule } from '@angular/common';
import { ReusableHeaderBreadcrumbComponent } from '../components-list/reusable-header-breadcrumb/reusable-header-breadcrumb.component';
import { OpenDataService } from '../_shared/_services/opendata.service';
import { NgxPaginationModule } from 'ngx-pagination';
import { IconsBoxComponent } from '../components-list/icons-box/icons-box.component';
import { PaginationComponent } from '../components-list/pagination/pagination.component';

import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import {
  ILink,
  IPreviousRoutes,
} from '../_shared/components/page-container/IPreviousRoutes.interface';
import { Router } from '@angular/router';
import { RatingComponent } from '../_shared/components/rating/rating.component';
import { DgaCardOpenDataComponent } from '../_shared/dga-components/dga-card-open-data/dga-card-open-data.component';
import { DgaPageContainerComponent } from '../_shared/dga-components/dga-page-container/dga-page-container.component';
import { SkeletonCardComponent } from '../skeleton-card/skeleton-card.component';
// import { AppModule } from '../app.module';
import { DropdownInputComponent } from '../_shared/_forms/dropdown-input/dropdown-input.component';
import { SearchInputComponent } from '../_shared/_forms/search-input/search-input.component';
import { FormBuilder } from '@angular/forms';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { DgaLoaderComponent } from '../_shared/dga-components/dga-loader/dga-loader.component';
import { finalize, Subject, takeUntil } from 'rxjs';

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
  });
  dataType: any = [];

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
  private destroy$ = new Subject<void>();

  constructor(
    private readonly opendataservice: OpenDataService,
    private fb: FormBuilder,
    private router: Router,
    private metaService: MetaTagsService,
  ) { }

  ngOnInit(): void {
    this.getOrganization();

    // Optional: Listen for filter changes
    this.filter.get('dataType')?.valueChanges
      .pipe(
        takeUntil(this.destroy$)  // Don't forget to implement OnDestroy
      )
      .subscribe(value => {
        if (value) this.sendDatasetId(value);
      });
    this.metaService.setMetaTags(
      this.title,
      this.description,
      this.keywords,
      this.language
    );

  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }


  calculateTotalPages() {
    const totalItems = this.dataset[0]?.resources.length || 0;
    this.totalPages = Math.ceil(totalItems / this.itemsPerPage);
  }

  allData() {
    this.showLogo = true
    this.opendataservice.getAll()
      .subscribe({
        next: (res) => {
          const allData = res.resources.map((data: any) => data.resources);
          this.filteredList = allData.reduce((acc: any[], curr: any[]) => {
            if (curr[0]) acc.push(curr[0]);
            if (curr[1]) acc.push(curr[1]);
            return acc;
          }, []);

          this.originalList = [...this.filteredList];
          this.total = this.filteredList.length;
          this.showLogo = false

        },
        error: (err) => {
          console.error('Error fetching all data:', err);
          this.showLogo = false

          // Handle error - maybe show a toast
        }
      });
  }

  getOrganization() {
    this.showLogo = true;
    this.opendataservice.getOrganization()
      .pipe(
        finalize(() => this.showLogo = false)
      )
      .subscribe({
        next: (response) => {
          this.organization = response;

          this.dataType = [
            // Add "All" option
            { value: '0', label: this.en === 'ar' ? 'الكل' : 'All' },
            // Map other options
            ...this.organization.datasets.map((d: any) => ({
              value: d.id,
              label: this.en === 'ar' ? d.titleAr : d.titleEn,
            }))
          ];

          // Initialize with first dataset
          this.filter.patchValue({ dataType: this.dataType[0].value });
          this.sendDatasetId('0');
        },
        error: (error) => {
          console.error('Error fetching organization:', error);
          // Handle error - maybe show a toast
        }
      });
  }

  sendDatasetId(id: any) {
    console.log(id)
    if (!id || this.selectedDatasetId === id) return;

    this.selectedDatasetId = id;
    this.showLogo = true;

    if (id === '0') {
      this.allData();
    } else {

      this.opendataservice.getDataset(id)
        .pipe(
          finalize(() => this.showLogo = false)
        )
        .subscribe({
          next: (response) => {
            this.dataset = response;
            this.filteredList = response.resources;
            this.originalList = [...this.filteredList];
            this.total = this.filteredList.length;
          },
          error: (error) => {
            console.error('Error fetching dataset:', error);
            // Handle error - maybe show a toast
          }
        });
    }
  }

  downloadUrl(downloadUrl: any) {
    // window.location.href = downloadUrl;
    // window.open(downloadUrl, '_blank');
    this.opendataservice.downloadFile(downloadUrl);
  }
  originalList: any[] = []
  search(event: any) {
    const searchText = event.target.value?.toLowerCase().trim();

    if (!searchText) {
      this.filteredList = [...this.originalList];
      return;
    }

    this.filteredList = this.originalList.filter((item: any) => {
      const description = this.en === 'en'
        ? item.descriptionEn?.toLowerCase()
        : item.descriptionAr?.toLowerCase();

      return description?.includes(searchText);
    });
  }

  rate(star: number): void {
    this.rating = star; // Set the rating to the clicked star
  }
}
