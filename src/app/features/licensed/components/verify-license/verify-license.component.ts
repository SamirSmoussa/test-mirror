import { CommonModule, isPlatformBrowser, isPlatformServer } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, Inject, OnInit, PLATFORM_ID } from "@angular/core";
import { RouterModule, ActivatedRoute } from "@angular/router";
import { Router } from "@angular/router";
import { environment } from "../../../../../environments/environment";
import { DgaToasterService } from "../../../../_shared/_dga-toaster/services/dga-toaster.service";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaLoaderComponent } from "../../../../_shared/dga-components/dga-loader/dga-loader.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { CityByCodePipe } from "../../../../_shared/pipes/CityByCode";
import { RegionByCodePipe } from "../../../../_shared/pipes/region-by-code.pipe";

enum DocumentCategory {
  License,
  ProductionPlant,
  Network,
  TreatmentPlant,
  Storage,
}
@Component({
  selector: 'app-verify-license',
  templateUrl: './verify-license.component.html',
  styleUrls: ['./verify-license.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    CityByCodePipe,
    RegionByCodePipe,
    DgaLoaderComponent

  ],
})
export class VerifyLicenseComponent implements OnInit {
  private readonly baseUrl = `${environment.apiUrl}/api/`;
  DocumentCategory = DocumentCategory;
  commercialRegisterNumber: string = '';
  companyDetails: any = null;
  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Home', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Licensed Entities', ar: 'المنشآت المرخصة' },
      link: { path: '/licensed-entities' },
    },
  ];

  pageName: ILocalizedItem = { en: 'Entity Name', ar: 'اسم المنشأة' };

  keywords: ILocalizedItem = {
    en: 'Licensed Entities, Saudi Water Authority, SWA, Water Management, Water Regulations, Water Security',
    ar: 'المنشآت المرخصة, الهيئة السعودية للمياه, إدارة المياه, تنظيم المياه, الأمن المائي',
  };

  description: ILocalizedItem = {
    en: 'Discover licensed entities under the Saudi Water Authority. Learn more about water management, licensing, and sustainable practices.',
    ar: 'تعرف على المنشآت المرخصة تحت إشراف الهيئة السعودية للمياه. اكتشف المزيد حول إدارة المياه والتراخيص والممارسات المستدامة.',
  };

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router,
    private toastr: DgaToasterService,
    private metaService: MetaTagsService,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) { }

  ngOnInit(): void {
    this.commercialRegisterNumber = this.route.snapshot.paramMap.get('id')!;
    this.fetchCompanyDetailsByLicense();

  }

  showLogo = false;

  viewPdf(category: DocumentCategory, id: string): void {
    if(isPlatformBrowser(this.platformId)){
    let url = '';
    switch (category) {
      case DocumentCategory.License:
        url = `${this.baseUrl}license/generate-public/${id}/true`;
        break;
      case DocumentCategory.ProductionPlant:
        url = `${this.baseUrl}ProductionPlant/generate-assets/${id}/true/true`;
        break;
      case DocumentCategory.Network:
        url = `${this.baseUrl}DistributionNetwork/generate-assets/${id}/true/true`;
        break;
      case DocumentCategory.TreatmentPlant:
        url = `${this.baseUrl}TreatmentPlant/generate-assets/${id}/true/true`;
        break;
      case DocumentCategory.Storage:
        url = `${this.baseUrl}StorageUnit/generate-assets/${id}/true/true`;
        break;
    }
    this.showLogo = true;

    this.http
      .get(url, {
        responseType: 'blob',
      })
      .subscribe(
        (data: Blob) => {
          const fileURL = URL.createObjectURL(data);
          window.open(fileURL, '_blank');
          this.showLogo = false;
        },
        (error) => {
          this.showLogo = false;
          console.error('Error viewing PDF:', error);
          this.toastr.error(error.error.title, 'حدث خطأ أثناء تحميل الملف .');
        }
      );
  }
}

  downloadLoading = false;
  downloadPdf(category: DocumentCategory, id: string): void {
    if(isPlatformBrowser(this.platformId)){
    this.showLogo = true;
    let url = '';
    switch (category) {
      case DocumentCategory.License:
        url = `${this.baseUrl}license/generate-public/${id}/false`;
        break;
      case DocumentCategory.ProductionPlant:
        url = `${this.baseUrl}ProductionPlant/generate-assets/${id}/false/true`;
        break;
      case DocumentCategory.Network:
        url = `${this.baseUrl}DistributionNetwork/generate-assets/${id}/false/true`;
        break;
      case DocumentCategory.TreatmentPlant:
        url = `${this.baseUrl}TreatmentPlant/generate-assets/${id}/false/true`;
        break;
      case DocumentCategory.Storage:
        url = `${this.baseUrl}StorageUnit/generate-assets/${id}/false/true`;
        break;
    }
    this.http
      .get(url, {
        responseType: 'blob',
      })
      .subscribe(
        (data: Blob) => {
          const blob = new Blob([data], { type: 'application/pdf' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `Document_${id}.pdf`;
          a.click();
          window.URL.revokeObjectURL(url);
          this.showLogo = false;
        },
        (error) => {
          this.showLogo = false;
          console.error('Error downloading PDF:', error);
          this.toastr.error(error.error.title, 'حدث خطأ أثناء تحميل الملف .');
        }
      );
  }
}

  fetchCompanyDetailsByLicense(): void {
    this.http
      .get<any>(
        `${this.baseUrl}companies/public/${this.commercialRegisterNumber}`
      )
      .subscribe(
        (data) => {
          console.log(data);
          this.pageName = {
            ar: data.companyName,
            en: data.companyNameEnglish,
          }
          this.metaService.setMetaTags(
            this.pageName,
            this.description,
            this.keywords,
            this.language
          );

          this.companyDetails = data; // يعرض جميع الرخص الخاصة بالشركة
        },
        (error) => {
          this.toastr.error(error.error.title, error.error.detail);

          this.router.navigateByUrl('/');
        }
      );
  }
}
