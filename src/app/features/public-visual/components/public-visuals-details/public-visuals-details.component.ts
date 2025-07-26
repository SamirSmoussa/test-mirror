import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DgaBreadcrumbComponent } from '../../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaSuggestionsComponent } from '../../../../_shared/dga-components/dga-suggestions/dga-suggestions.component';
import { ServiceBoxDetailComponent } from '../../../../_shared/dga-components/service-box-detail/service-box-detail.component';
import { SkeletonComponent } from '../../../../_shared/dga-components/skeleton/skeleton.component';
import { environment } from '../../../../../environments/environment';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { Service } from '../../../../_shared/_models/service';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { HttpClient } from '@angular/common/http';
import { Meta } from '@angular/platform-browser';
import { UrlService } from '../../../../core/services/url.service';
import { Organizational, PublicVisualsService } from '../../services/public-visuals.service';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { PublicVisualsDetailsBoxComponent } from '../public-visuals-details-box/public-visuals-details-box.component';

@Component({
  selector: 'app-public-visuals-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SkeletonComponent,
    DgaBreadcrumbComponent,
    DgaButtonComponent,
    PublicVisualsDetailsBoxComponent,
    DgaSuggestionsComponent,
    DgaLoaderComponent,
    ContentComponent
  ], templateUrl: './public-visuals-details.component.html',
  styleUrl: './public-visuals-details.component.scss'
})
export class PublicVisualsDetailsComponent {


  en = $localize`:@@en:en`;

  cdn = environment.cdnUrl

  isSmallScreen = false;
  isBrowser?: boolean;
  title: ILocalizedItem = { en: '', ar: '' };
  showLogo = true;

  isBodyOverlapped: boolean = true;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: {
        en: 'Community Participation',
        ar: 'المشاركة المجتمعية'
      }, link: { path: '/community-participation' }
    },
    {
      title: {
        en: 'Public Visuals',
        ar: 'مرئيات العموم',
      }, link: { path: '/public-visuals' }
    },
  ];

  headerContent: ILocalizedItem = { en: '', ar: '' };

  pageName: ILocalizedItem = { en: '', ar: '' };
  language: string = $localize`:@@en:en`;


  allData: Organizational[] = [];
  service: Organizational | null | undefined;
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private metaService: MetaTagsService,
    private urlService: UrlService,
    private publicVisualsService: PublicVisualsService,

  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);


  }


  ngOnInit() {
    // if (this.isBrowser) {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('surveySlug');
      this.loadInitialData(slug);
      // this.loadInitialDataLicense();




    });
  }

  loadInitialData(slug: string | null) {
    console.log("slug:", slug);

    if (!slug) {
      console.warn('No slug provided');
      // this.router.navigate(['/404']); // اختياري

      return;
    }

    this.allData = this.publicVisualsService.organizationalList;

    const foundItem = this.allData.find((item: Organizational) => item.link === slug);
    this.service = foundItem

    if (foundItem) {
      console.log("Found:", foundItem);
      this.title = foundItem.title;
      this.pageName = foundItem.title;
      if (foundItem && foundItem.desc) {
        this.headerContent = foundItem.desc;
      } else {
        this.headerContent = { en: '', ar: '' }; // or some other default value
      } this.showLogo = false;

      this.metaService.setMetaTags(
        this.pageName,
        this.headerContent,
        { en: 'Saudi Water Authority, SWA, Escalate ,complaints', ar: 'الهيئة السعودية للمياه, SWA, شكوى ,تقديم' },
        this.language
      );
    } else {
      console.warn("Item not found. Redirecting to 404.");
      this.router.navigate(['/404']);
    }
  }


  getInactiveButtonTitle(service: any): string {
    const status = service.status.en;

    if (this.language === 'ar') {
      switch (status) {
        case 'Upcoming':
          return 'لم ينشر بعد';
        case 'Completed':
          return 'منتهي';
        default:
          return 'غير متاح';
      }
    } else {
      switch (status) {
        case 'Upcoming':
          return 'Not published yet';
        case 'Completed':
          return 'Completed';
        default:
          return 'Not available';
      }
    }
  }
}


