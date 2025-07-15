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
import { SearchInputComponent } from "../../../../_shared/_forms/search-input/search-input.component";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaButtonComponent, SearchInputComponent, FormsModule,
    ReactiveFormsModule,],
  selector: 'app-licensed-entities',
  templateUrl: './licensed-entities.component.html',
  styleUrls: ['./licensed-entities.component.scss'],
})
export class LicensedEntitiesComponent implements OnInit {
  entities: any[] = [];
  allEntities: any[] = []; // النسخة الأصلية من البيانات
  loading: boolean = false;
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

  isLicenseDropdownOpen: boolean[] = [];

  form = this.fb.group({
    search: [''],
  });


  constructor(private http: HttpClient, private router: Router, private metaService: MetaTagsService, private SaudiCities: SaudiCitiesService, private fb: FormBuilder,

  ) { }

  ngOnInit(): void {
    this.fetchEntities();
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
    this.initializeDropdownStates();

    // console.log(this.city);
  }

  private initializeDropdownStates() {
    this.isLicenseDropdownOpen = new Array(this.entities.length).fill(false);
  }

  toggleLicenseDropdown(index: number) {
    this.isLicenseDropdownOpen[index] = !this.isLicenseDropdownOpen[index];

    // Optional: Close other dropdowns when opening one (uncomment if needed)
    this.isLicenseDropdownOpen.forEach((_, i) => {
      if (i !== index) {
        this.isLicenseDropdownOpen[i] = false;
      }
    });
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
        this.entities = data;
        this.allEntities = data; // حفظ النسخة الكاملة
        this.loading = false;
      },
      (error) => {
        this.error = error.message; // Capture the error message
        console.error('Error fetching entities:', error); // Log the error
        this.loading = false; // Stop loading
      }
    );
  }

  onSearch(event: Event): void {
    const searchTerm = this.form.get('search')?.value?.toLowerCase() || '';

    if (!searchTerm) {
      this.entities = [...this.allEntities]; // إعادة كل البيانات
      return;
    }

    this.entities = this.allEntities.filter((entity) => {
      const nameAr = entity.companyName?.toLowerCase() || '';
      const nameEn = entity.companyNameEnglish?.toLowerCase() || '';
      const addressAr = entity.headOfficeAddress?.toLowerCase() || '';
      const addressEn = entity.headOfficeAddressEn?.toLowerCase() || '';
      return nameAr.includes(searchTerm) || nameEn.includes(searchTerm) || addressAr.includes(searchTerm) || addressEn.includes(searchTerm);
    });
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
