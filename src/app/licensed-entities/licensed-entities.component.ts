import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { environment } from '../../../src/environments/environment';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { CommonModule } from '@angular/common';
import { DgaPageContainerComponent } from "../_shared/dga-components/dga-page-container/dga-page-container.component";
import { SaudiCitiesService } from '../_shared/_services/saudi-cities.service';
import { map } from 'rxjs';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent,],
  selector: 'app-licensed-entities',
  template: `
    <app-dga-page-container
      [language]="language"
      [previousRoutes]="previousRoutes"
      [pageName]="pageName"
    >
    </app-dga-page-container>
    <!-- <div class="container mx-auto px-4 py-8"> -->
    <div
      class="mx-auto max-w-[1500px] px-5 sm:px-4 lg:px-20 py-10 lg:py-10 relative"
    >

    <h2
        class="dga-text-30 mb-7 text-[var(--dga-black-text-color)] relative border-s-[6px] ps-4 border-[var(--dga-green-text-color)]">
        {{ pageName[language] }}
      </h2>


      <div *ngIf="loading" class="text-center">
        <p class="text-gray-600">
          {{
            language == 'en' ? 'Loading entities...' : 'جاري تحميل المنشآت...'
          }}
        </p>
      </div>

      <div *ngIf="error" class="text-center text-red-500 mb-4">
        {{ error }}
      </div>

      <div
        *ngIf="!loading && !error"
        class="bg-white shadow-lg rounded-lg overflow-x-auto"
      >
        <div class="min-w-max">
          <div
            class="bg-gray-200 flex items-center text-xs sm:text-sm md:text-base font-semibold"
          >
            <div class="p-2 md:p-3 w-[10%] min-w-[50px] text-center">
              {{ language == 'en' ? '#' : 'رقم' }}
            </div>
            <div class="p-2 md:p-3 w-[25%] min-w-[120px]">
              {{ language == 'en' ? 'Entity Name' : 'اسم الجهة' }}
            </div>
            <!-- <div class="p-2 md:p-3 w-[10%] min-w-[80px]">
              {{ language == 'en' ? 'Entity No.' : 'رقم المنشأة' }}
            </div> -->
            <div class="p-2 md:p-3 w-[35%] min-w-[200px]">
              {{ language == 'en' ? 'Licensed Services' : 'الخدمات المرخصة' }}
            </div>
            <div class="p-2 md:p-3 w-[15%] min-w-[60px]">
              {{ language == 'en' ? 'Location' : 'الموقع' }}
            </div>
            <div class="p-2 md:p-3 w-[15%] min-w-[60px]">
              {{ language == 'en' ? 'Contact Number' : 'رقم التواصل' }}
            </div>
          </div>
          <div
            *ngFor="let entity of entities; let i = index; let even = even"
            [ngClass]="{ 'bg-gray-100': even }"
            class="flex items-center text-xs sm:text-sm md:text-base border-b border-gray-200 hover:bg-gray-50"
          >
            <div class="p-2 md:p-3 w-[10%] min-w-[50px] text-center my-auto">
              {{ i + 1 }}
            </div>
            <div
              class="p-2 md:p-3 w-[25%] min-w-[120px] overflow-hidden text-ellipsis my-auto"
            >
              <!-- Check if id is 1001 or grater then this company did not come from database, instead it was added as static information from api -->
              <ng-container *ngIf="entity.id >= 1001; else dbEntity">
                <span class="text-gray-900">
                  {{
                    language == 'en'
                      ? entity.companyNameEnglish
                      : entity.companyName
                  }}
                </span>
              </ng-container>
              <ng-template #dbEntity>
                <a
                  [routerLink]="[
                    '/licensed-entities',
                    entity.commercialRegisterNumber
                  ]"
                  class="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  {{
                    language == 'en'
                      ? entity.companyNameEnglish
                      : entity.companyName
                  }}
                </a>
              </ng-template>
            </div>
            <!-- <div
              class="p-2 md:p-3 w-[10%] min-w-[80px] overflow-hidden text-ellipsis my-auto"
            >
              {{ entity.commercialRegisterNumber }}
            </div> -->
            <div
              class="p-2 md:p-3 w-[35%] min-w-[200px] flex flex-col justify-center"
            >
              <div
                *ngFor="let license of entity.licenses"
                class="mb-1 last:mb-0"
              >
                <span class="text-gray-700">
                  {{
                    language == 'en'
                      ? license.licenseServiceName || 'N/A'
                      : license.licenseServiceNameAr || 'غير متوفر'
                  }}
                </span>

                <span class="text-gray-500 text-xs ml-2 text-nowrap">
                  ({{ license.licenseNumber }})
                </span>
              </div>
            </div>
            <div class="p-2 md:p-3 w-[15%] min-w-[60px] my-auto">
            {{
                    language == 'ar'
                      ? entity.headOfficeAddress ||'غير محدد'
                      : entity.headOfficeAddressEn || 'N/A'
                  }}

            </div>
            <div dir="ltr" class=" p-2 md:p-3  min-w-[60px] my-auto">
              <a
                class="text-blue-600 hover:text-blue-800 hover:underline"
                *ngIf="entity.mobileNumber"
                [href]="'tel:' + entity.mobileNumber"
              >
                {{ entity.mobileNumber }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        *ngIf="!loading && !error && entities.length === 0"
        class="text-center text-gray-600 mt-4"
      >
        {{
          language == 'en'
            ? 'No licensed entities currently available.'
            : 'لا توجد منشآت مرخصة حالياً.'
        }}
      </div>
    </div>
  `,
  styleUrls: ['./licensed-entities.component.scss'],
})
export class LicensedEntitiesComponent implements OnInit {
  entities: any[] = [];
  loading: boolean = true;
  error: string | null = null;

  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Home', ar: 'الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Affiliated Entities', ar: 'الجهات التابعة' } }];

  pageName: ILocalizedItem = { en: 'Licensed Entities', ar: 'الجهات المرخصة' };
  keywords: ILocalizedItem = {
    en: 'Licensed Entities, Saudi Water Authority, SWA, Water Licensing',
    ar: 'الجهات المرخصة, الهيئة السعودية للمياه, SWA, تراخيص المياه',
  };
  description: ILocalizedItem = {
    en: 'Explore licensed entities managed by the Saudi Water Authority. Access detailed information about water licensing and regulations.',
    ar: 'استكشف الجهات المرخصة التي تديرها الهيئة السعودية للمياه. احصل على معلومات تفصيلية حول تراخيص المياه والتنظيمات.',
  };

  city = this.SaudiCities.getAllCities();
  constructor(private http: HttpClient, private router: Router, private metaService: MetaTagsService, private SaudiCities: SaudiCitiesService
  ) { }

  ngOnInit(): void {
    this.fetchEntities();
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
    // console.log(this.city);
  }

  fetchEntities(): void {
    const apiUrl = environment.apiUrl;
    this.loading = true;

    this.http.get<any[]>(`${apiUrl}/api/companies/public`).pipe(
      map((data) => {
        return data.map((item) => {
          const matchingCity = this.city.find((city) => item.headOfficeAddress.includes(city.nameAr));
          if (matchingCity) {
            return { ...item, headOfficeAddressEn: matchingCity.nameEn };
          }
          if (item.headOfficeAddress == 'غير محدد') {
            return { ...item, headOfficeAddressEn: 'N/A' };
          }
          return item;
        });
      })
    ).subscribe(
      (data) => {
        this.entities = data; // Assign the transformed data
        // console.log(this.entities); // Debugging output
        this.loading = false; // Stop loading
      },
      (error) => {
        this.error = error.message; // Capture the error message
        console.error('Error fetching entities:', error); // Log the error
        this.loading = false; // Stop loading
      }
    );
  }


  getArabicStatus(status: string): string {
    const statusMap: { [key: string]: string } = {
      Active: 'نشط',
      Pending: 'قيد الانتظار',
      Disabled: 'معطل',
      SentForEdit: 'مرسل للتعديل',
    };
    return statusMap[status] || status;
  }
}
