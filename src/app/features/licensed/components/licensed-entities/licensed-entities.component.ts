import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { Router } from "@angular/router";
import { map } from "rxjs";
import { environment } from "../../../../../environments/environment";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { SaudiCitiesService } from "../../../../_shared/_services/saudi-cities.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaButtonComponent } from "../../../../_shared/dga-components/dga-button/dga-button.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaButtonComponent],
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

      <!-- licensed-entities.component.html -->
<div *ngIf="!loading && !error && entities.length > 0" class="mx-auto w-full overflow-x-auto px-4">
  <div data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
    <!-- Desktop Table Wrapper -->
    <div class="hidden md:block min-w-[600px] h-auto overflow-auto no-scrollbar border border-[#D2D6DB] rounded-xl">
      <table class="w-full text-nowrap overflow-hidden">
        <!-- Table Header -->
        <thead class="sticky text-start top-0 z-10 bg-[#F3F4F6] border-b border-[#D2D6DB]">
          <tr class="text-md font-bold">
            <th class="text-start col-span-2 border-l border-[#D2D6DB] px-4 py-2">{{ language == 'en' ? '#' : 'رقم' }}</th>
            <th class="text-start border-l border-[#D2D6DB] px-4 py-2">{{ language == 'en' ? 'Entity Name' : 'اسم الجهة' }}</th>
            <th class="text-start border-l border-[#D2D6DB] px-4 py-2">{{ language == 'en' ? 'Licensed Services' : 'الخدمات المرخصة' }}</th>
            <th class="text-start border-l border-[#D2D6DB] px-4 py-2">{{ language == 'en' ? 'Location' : 'الموقع' }}</th>
            <!-- <th class="text-start px-4 py-2">{{ language == 'en' ? 'Contact Number' : 'رقم التواصل' }}</th> -->
          </tr>
        </thead>
        <!-- Table Body -->
        <tbody data-aos="fade-up" data-aos-duration="500" data-aos-easing="ease-in-out">
          <tr *ngFor="let entity of entities; let i = index"
              [ngClass]="entities.length - 1 == i ? '' : 'border-b-2 border-[#EDEDED]'">
            <td class="col-span-2 px-4 py-2">{{ i + 1 }}</td>
            <td class="px-4 py-2">
              <span class=" py-1 px-2 rounded-md text-sm">
                {{ language == 'en' ? entity.companyNameEnglish : entity.companyName }}
              </span>
            </td>
            <td class="px-4 py-2">
              <div *ngFor="let license of entity.licenses" class="mb-1 last:mb-0">
                <span class="text-sm">
                  {{ language == 'en' ? license.licenseServiceName : license.licenseServiceNameAr }}
                </span>
                <span class="text-xs text-gray-500 ml-2">({{ license.licenseNumber }})</span>
              </div>
            </td>
            <td class="px-4 py-2">
              {{ language == 'ar' ? entity.headOfficeAddress : entity.headOfficeAddressEn }}
            </td>
            <!-- <td  class="px-4 py-2">
              <a *ngIf="entity.mobileNumber.length > 0 " [href]="'tel:' + entity.mobileNumber" class="text-[var(--dga-green-text-color)] active:text-[var(--dga-green-text-color-darker)] font-normal mt-1 hover:underline" >
                {{ entity.mobileNumber }}
              </a>

              <p *ngIf="entity.mobileNumber == '' " class="text-[var(--dga-green-text-color)]  font-normal mt-1" >
                {{ language == 'en' ? 'N/A' : 'غير متوفر' }}
              </p>
            </td> -->
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile Table View -->
    <div class="block md:hidden h-auto">
      <div *ngFor="let entity of entities; let i = index"
        class="mb-7 rounded-2xl border-2 border-[var(--dga-border-color)] bg-white dga-shadow-sm p-4">
        <div class="mb-4">
          <p>{{ i + 1 }} - {{ language == 'en' ? entity.companyNameEnglish : entity.companyName }}</p>
        </div>
        <div class="flex flex-wrap gap-4 mb-4">
          <div *ngFor="let license of entity.licenses">
            <span class="bg-[#F3F4F6] border border-[#E5E7EB]  py-1 px-2 rounded-md text-sm">
              {{ language == 'en' ? license.licenseServiceName : license.licenseServiceNameAr }}
            </span>
            <span class="text-xs text-nowrap text-gray-500 m-1">({{ license.licenseNumber }})</span>
          </div>
        </div>

        <div class="flex mt-14 justify-between items-center">
          <!-- <div class="mb-2">
          <a *ngIf="entity.mobileNumber.length > 0 " [href]="'tel:' + entity.mobileNumber" class="text-[var(--dga-green-text-color)] active:text-[var(--dga-green-text-color-darker)] font-normal mt-1 hover:underline" >
                {{ entity.mobileNumber }}
              </a>

              <p *ngIf="entity.mobileNumber == '' " class="text-[var(--dga-green-text-color)]  font-normal mt-1" >
                {{ language == 'en' ? 'N/A' : 'غير متوفر' }}
              </p>
          </div> -->
          <div>
            <p class="text-sm">{{ language == 'ar' ? entity.headOfficeAddress : entity.headOfficeAddressEn }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Empty State -->
<div *ngIf="!loading && !error && entities.length === 0" class="text-center text-gray-600 mt-4">
  {{ language == 'en' ? 'No licensed entities currently available.' : 'لا توجد منشآت مرخصة حالياً.' }}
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
        console.log(this.entities); // Debugging output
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
