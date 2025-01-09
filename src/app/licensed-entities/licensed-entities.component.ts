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

      <div *ngIf="!loading && !error" class="bg-white rounded-xl overflow-x-auto border border-gray-200">
  <!-- Wrapper div with horizontal scroll for small screens -->
<div class="overflow-x-auto">
  <table class="w-full border-collapse min-w-[800px]">
    <!-- Table Header -->
    <thead>
      <tr class="bg-[#f2f3f5] border-b border-gray-200">
        <th class="text-center p-2 sm:p-4 w-[10%] font-medium text-xs sm:text-sm">
          {{ language == 'en' ? '#' : 'رقم' }}
        </th>
        <th class="text-start p-2 sm:p-4 w-[25%] font-medium text-xs sm:text-sm">
          {{ language == 'en' ? 'Entity Name' : 'اسم الجهة' }}
        </th>
        <th class="text-start p-2 sm:p-4 w-[35%] font-medium text-xs sm:text-sm">
          {{ language == 'en' ? 'Licensed Services' : 'الخدمات المرخصة' }}
        </th>
        <th class="text-start p-2 sm:p-4 w-[15%] font-medium text-xs sm:text-sm">
          {{ language == 'en' ? 'Location' : 'الموقع' }}
        </th>
        <th class="text-start p-2 sm:p-4 w-[15%] font-medium text-xs sm:text-sm">
          {{ language == 'en' ? 'Contact Number' : 'رقم التواصل' }}
        </th>
      </tr>
    </thead>

    <!-- Table Body -->
    <tbody>
      <tr *ngFor="let entity of entities; let i = index"
          class="border-b border-gray-200 hover:bg-gray-50 transition-all duration-200">
        <td class="text-center p-2 sm:p-4">
          {{ i + 1 }}
        </td>
        <td class="p-2 sm:p-4">
          <span class="text-xs sm:text-sm">
            {{ language == 'en' ? entity.companyNameEnglish : entity.companyName }}
          </span>
        </td>
        <td class="p-2 sm:p-4">
          <div *ngFor="let license of entity.licenses" class="mb-1 last:mb-0">
            <span class="text-xs sm:text-sm text-gray-700">
              {{ language == 'en' ? license.licenseServiceName || 'N/A' : license.licenseServiceNameAr || 'غير متوفر' }}
            </span>
            <span class="text-xs text-gray-500 ml-2">
              ({{ license.licenseNumber }})
            </span>
          </div>
        </td>
        <td class="p-2 sm:p-4">
          <span class="text-xs sm:text-sm break-words">
            {{ language == 'ar' ? entity.headOfficeAddress || 'غير محدد' : entity.headOfficeAddressEn || 'N/A' }}
          </span>
        </td>
        <td class="p-2 sm:p-4">
          <a [href]="'tel:' + entity.mobileNumber"
             class="hover:underline text-xs sm:text-sm">
            {{ entity.mobileNumber ? entity.mobileNumber : language == 'en' ? 'N/A' : 'غير متوفر' }}
          </a>
        </td>
      </tr>
    </tbody>
  </table>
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
