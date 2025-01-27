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

  constructor(
    private readonly opendataservice: OpenDataService,
    private fb: FormBuilder,
    private router: Router,
    private metaService: MetaTagsService,
  ) { }

  ngOnInit(): void {
    this.getOrganization();
    this.metaService.setMetaTags(
      this.title,
      this.description,
      this.keywords,
      this.language
    );
    this.opendataservice.getAll().subscribe({
      next: (res) => {
        console.log(res)
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  calculateTotalPages() {
    const totalItems = this.dataset[0]?.resources.length || 0;
    this.totalPages = Math.ceil(totalItems / this.itemsPerPage);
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
          dataType: [this.organization.datasets[0].id],
        });
        this.sendDatasetId(this.organization.datasets[0].id);
      },
      error: (error) => {
        this.showLogo = false;
      },
    });
  }

  sendDatasetId(id: any) {
    const sortOrder = this.filter.value.dataType;

    // If selectedOrder is already applied or is null, set selectedOrder
    if (this.selectedDatasetId === sortOrder) return;
    this.selectedDatasetId = sortOrder;
    this.showLogo = true;

    if (
      this.selectedDatasetId !== null &&
      this.selectedDatasetId !== undefined
    ) {
      this.opendataservice.getDataset(this.selectedDatasetId).subscribe({
        next: (response) => {
          this.dataset = response;
          this.filteredList = response.resources;
          this.total = this.filteredList.length;
          this.showLogo = false;
        },
        error: (error) => {
          this.showLogo = false;
        },
      });
    }
  }

  downloadUrl(downloadUrl: any) {
    // window.location.href = downloadUrl;
    // window.open(downloadUrl, '_blank');
    this.opendataservice.downloadFile(downloadUrl);
  }

  search(event: any) {
    let datasetText = event.target.value;
    if (!!datasetText) {
      this.filteredList = this.dataset.resources.filter((w: any) =>
        this.en == 'en'
          ? w.descriptionEn.toLowerCase().includes(datasetText)
          : w.descriptionAr.toLowerCase().includes(datasetText)
      );
    } else {
      this.filteredList = this.dataset.resources;
    }
  }

  rate(star: number): void {
    this.rating = star; // Set the rating to the clicked star
  }
}
