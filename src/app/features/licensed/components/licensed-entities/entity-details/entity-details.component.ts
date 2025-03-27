import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { RouterModule, ActivatedRoute } from "@angular/router";
import { environment } from "../../../../../../environments/environment";
import { ILocalizedItem } from "../../../../../_shared/_models/ILocalizedItem.interface";
import { IPreviousRoutes } from "../../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { PageContainerComponent } from "../../../../../_shared/components/page-container/page-container.component";
import { PdfViewerModule } from 'ng2-pdf-viewer';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent, PdfViewerModule],
  selector: 'app-entity-details-verification',
  template: `
    <app-page-container
      [language]="language"
      [previousRoutes]="previousRoutes"
      [pageName]="pageName"
    >
    </app-page-container>
    <div *ngIf="company" class="container mx-auto px-4 py-8">
      <h2 class="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
        {{
          language === 'en'
            ? 'Entity Details and Licenses'
            : 'تفاصيل المنشأة والتراخيص'
        }}
      </h2>
      <div class="grid grid-cols-1 gap-8">
        <div class="company-info">
          <div class="bg-white shadow-lg rounded-lg overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full min-w-max">
                <tr class="bg-gray-100">
                  <th class="p-3 text-right">
                    {{ language === 'en' ? 'Entity Name' : 'اسم المنشأة' }}
                  </th>
                  <td class="p-3">{{ company.companyName }}</td>
                </tr>
                <tr>
                  <th class="p-3 text-right">
                    {{ language === 'en' ? 'English Name' : 'الاسم الإنجليزي' }}
                  </th>
                  <td class="p-3">{{ company.companyNameEnglish }}</td>
                </tr>
                <tr class="bg-gray-100">
                  <th class="p-3 text-right">
                    {{
                      language === 'en'
                        ? 'Commercial Register No.'
                        : 'رقم السجل التجاري'
                    }}
                  </th>
                  <td class="p-3">{{ company.commercialRegisterNumber }}</td>
                </tr>
                <tr>
                  <th class="p-3 text-right">
                    {{
                      language === 'en' ? 'Registration Date' : 'تاريخ التسجيل'
                    }}
                  </th>
                  <td class="p-3">
                    {{
                      company.commercialRegisterEntryDate | date : 'yyyy-MM-dd'
                    }}
                  </td>
                </tr>
              </table>
            </div>
          </div>
        </div>

        <div class="licenses-info">
          <h3 class="text-xl md:text-2xl font-semibold mb-4 text-gray-700">
            {{ language === 'en' ? 'Licenses' : 'التراخيص' }}
          </h3>
          <div class="bg-white shadow-lg rounded-lg overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full min-w-max">
                <thead class="bg-gray-200">
                  <tr>
                    <th class="p-3 text-start">
                      {{ language === 'en' ? 'License No.' : 'رقم الترخيص' }}
                    </th>
                    <th class="p-3 text-start">
                      {{ language === 'en' ? 'Start Date' : 'تاريخ البدء' }}
                    </th>
                    <th class="p-3 text-start">
                      {{ language === 'en' ? 'Expiry Date' : 'تاريخ الانتهاء' }}
                    </th>
                    <th class="p-3 text-center">
                      {{ language === 'en' ? 'Actions' : 'الإجراءات' }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    *ngFor="let license of company.licenses; let even = even"
                    [ngClass]="{ 'bg-gray-100': even }"
                  >
                    <td class="p-3">{{ license.licenseNumber }}</td>
                    <td class="p-3">
                      {{ license.licenseStartDate | date : 'yyyy-MM-dd' }}
                    </td>
                    <td class="p-3">
                      {{ license.expiryDate | date : 'yyyy-MM-dd' }}
                    </td>
                    <td class="p-3 text-center">
                      <a
                        [href]="
                          apiUrl +
                          '/api/license/generate-public/' +
                          license.id +
                          '/true'
                        "
                        target="_blank"
                        class="inline-block px-3 py-1 text-xs md:text-sm md:px-4 md:py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition duration-300 me-1 md:me-2"
                      >
                        {{ language === 'en' ? 'View' : 'عرض' }}
                      </a>
                      <a
                        [href]="
                          apiUrl +
                          '/api/license/generate-public/' +
                          license.id +
                          '/false'
                        "
                        class="inline-block px-3 py-1 text-xs md:text-sm md:px-4 md:py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition duration-300"
                      >
                        {{ language === 'en' ? 'Download' : 'تحميل' }}
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div
            *ngFor="let license of company.licenses; let i = index"
            class="pdf-container"
          >
            <h3 class="text-lg md:text-xl font-semibold mb-4 text-gray-700">
              {{ language === 'en' ? 'View License' : 'عرض الترخيص' }} ({{
                i + 1
              }}):
            </h3>
            <div
              class="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200"
            >
              <pdf-viewer
                [src]="getPdfSrc(license.id)"
                [render-text]="true"
                [original-size]="false"
                [fit-to-page]="true"
                [zoom]="1"
                [show-all]="false"
                [autoresize]="true"
                class="w-full h-[35vh] md:h-[40vh]"
              >
              </pdf-viewer>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noLicense>
        <p *ngIf="errorMessage" class="text-red-500 mt-4">{{ errorMessage }}</p>
      </ng-template>
    </div>
  `,
})
export class EntityDetailsComponent implements OnInit {
  apiUrl = environment.apiUrl;
  company: any;
  errorMessage: string = '';

  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Home', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Licensed Entities', ar: 'المنشآت المرخصة' },
      link: { path: '/licensed-entities' },
    },
  ];

  pageName: ILocalizedItem = { en: 'Entity Name', ar: 'اسم المنشأة' };

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    public sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    this.getCompanyDetails();
  }

  getCompanyDetails() {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage =
        this.language === 'en'
          ? 'Company ID not provided'
          : 'لم يتم توفير رقم الشركة';
      return;
    }

    this.http.get(`${this.apiUrl}/api/companies/public/${id}`).subscribe(
      (data: any) => {
        this.company = data;
        if (
          !this.company ||
          !this.company.licenses ||
          this.company.licenses.length === 0
        ) {
          this.errorMessage =
            this.language === 'en'
              ? 'No licenses found for this company.'
              : 'لم يتم العثور على تراخيص لهذه الشركة.';
        }
        // Update pageName with the company name
        this.updatePageName();
      },
      (error) => {
        this.errorMessage =
          this.language === 'en'
            ? 'Unable to find company data or an error occurred during loading'
            : 'تعذر العثور على بيانات الشركة أو حدث خطأ أثناء التحميل';
      }
    );
  }

  updatePageName() {
    if (this.company) {
      this.pageName = {
        en: this.company.companyNameEnglish || 'Entity',
        ar: this.company.companyName || 'المنشأة',
      };
    }
  }

  getPdfSrc(licenseId: string): string {
    return `${this.apiUrl}/api/license/generate-public/${licenseId}/true`;
  }
}
