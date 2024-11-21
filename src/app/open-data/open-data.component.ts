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
import { Router, RouterLink, RouterModule } from '@angular/router';
import { RatingComponent } from '../_shared/components/rating/rating.component';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { UrlService } from '../../../src/services/url.service';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-open-data',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [
    CommonModule,
    ReusableHeaderBreadcrumbComponent,
    NgxPaginationModule,
    PaginationComponent,
    RatingComponent,
    RouterLink,
  ],
  templateUrl: './open-data.component.html',
  styleUrls: ['./open-data.component.scss'],
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class OpenDataComponent implements OnInit {
  en = $localize`:@@en:en`;
  showLogo = true;
  organization: any;
  dataset: any;
  p: number = 1; // Current page
  itemsPerPage: number = 10; // Items per page
  totalPages: number = 1; // Total pages
  resourceCount = 0;
  selectedDatasetId!: string;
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
  constructor(
    private readonly opendataservice: OpenDataService,
    private router: Router,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) { }


  ngOnInit(): void {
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
  getOrganization() {
    this.showLogo = true;

    this.opendataservice.getOrganization().subscribe({
      next: (response) => {
        this.organization = response;
        console.log(this.organization);
        this.showLogo = false;

        this.sendDatasetId(this.organization.datasets[0].id);
      },
      error: (error) => {
        this.showLogo = false;
      },
    });
  }

  sendDatasetId(id: any) {
    console.log(id);
    if (id.target != undefined) {
      this.selectedDatasetId = id.target.value;
    } else {
      this.selectedDatasetId = id;
    }
    this.showLogo = true;

    this.opendataservice.getDataset(this.selectedDatasetId).subscribe({
      next: (response) => {
        console.log(response);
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

  setMetaTags() {
    const title = (this.en === 'en' ? 'SWA| Open data' : 'الهيئة السعودية للمياه | البيانات المفتوحة');
    const description = (this.en === 'en' ? 'About Us Page | Saudi Water Authority' : 'الصفحة البيانات المفتوحة | الهيئة السعودية للمياه');
    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);
    this.metaService.updateTag({ rel: 'canonical', href: this.urlService.fullUrl });

    this.metaService.updateTag({ name: 'keywords', content: (this.en === 'en' ? 'Saudi Water Authority, SWA, Open data' : 'الهيئة السعودية للمياه, SWA, البيانات المفتوحة') });
    this.metaService.updateTag({ name: 'description', content: description });

    this.metaService.updateTag({ property: 'twitter:card', content: description });

    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });

  }

}
