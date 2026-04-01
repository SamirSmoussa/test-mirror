import { Component, OnInit } from '@angular/core';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { UrlService } from '../../../../core/services/url.service';
import { CitizensViolationReportsService } from '../../../citizens-violation/services/citizens-violation-reports.service';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-license-inquiry',
  standalone: true,
  imports: [
    DgaLoaderComponent,
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    FormsModule,
    ReactiveFormsModule,
    DgaButtonComponent,
  ],
  templateUrl: './license-inquiry.component.html',
  styleUrl: './license-inquiry.component.scss',
})
export class LicenseInquiryComponent implements OnInit {
  language = $localize`:@@en:en`;
  isSending: boolean = false;
  isBrowser?: boolean;
  private readonly baseUrl = `${environment.apiUrl}/api/`;
  showLogo = false;
  ratingShown: boolean = false;

  headerContent: ILocalizedItem = {
    en: 'This service allows individuals and companies to efficiently inquire about and track their water and sewage service licenses for facilities, providing a centralized system for accessing licensing information and status updates.',
    ar: 'تتيح هذه الخدمة للأفراد والشركات الاستعلام بكفاءة عن تراخيص المياه والصرف الصحي للمنشآت وتتبعها، وتوفر نظامًا مركزيًا للوصول إلى معلومات التراخيص وتحديثات الحالة.',
  };

  isBodyOverlapped: boolean = true;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'License Inquiry Service',
    ar: 'خدمة الاستعلام عن التراخيص',
  };
  keywords: ILocalizedItem = {
    en: 'Licensed Entities, Saudi Water Authority, SWA, Water Licensing, Water Permits, Sewage Licensing',
    ar: 'الجهات المرخصة, الهيئة السعودية للمياه, تراخيص المياه, تراخيص الصرف الصحي, تصاريح المياه',
  };
  description: ILocalizedItem = {
    en: 'Explore licensed entities managed by the Saudi Water Authority. Access comprehensive information about water and sewage licensing, regulations, and permit status.',
    ar: 'استكشف الجهات المرخصة التي تديرها الهيئة السعودية للمياه. احصل على معلومات شاملة حول تراخيص المياه والصرف الصحي والتنظيمات وحالة التصاريح.',
  };
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private sweetAlertService: SweetAlertService,
    private metaService: MetaTagsService,
    private urlService: UrlService,
    private http: HttpClient,
    private router: Router
  ) {
    this.form = this.fb.group({
      organization700Number: ['', [Validators.required]],
    });
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }
  ngOnInit(): void { }

  inquiryLicense() {
    const organization700Number = this.form.value.organization700Number;
    if (this.form.invalid || !organization700Number) {
      this.sweetAlertService.error(
        this.language === 'en' ? 'Invalid Input' : 'مدخلات غير صالحة',
        this.language === 'en'
          ? 'Please enter a valid organization number.'
          : 'يرجى إدخال رقم منظمة صالح.',
        this.language === 'en' ? 'OK' : 'حسناً'
      );
      return;
    }
    this.isSending = true;
    this.http
      .get<any>(`${this.baseUrl}companies/public/${organization700Number}`)
      .pipe(finalize(() => {
        this.isSending = false;

        if (!this.ratingShown) {
          this.ratingShown = true;
          setTimeout(() => {
            this.sweetAlertService.successWithRating(
              this.language === 'en' ? 'Rate the Service' : 'قيّم الخدمة',
              this.language === 'en'
                ? 'We appreciate your feedback on this service.'
                : 'نقدّر تقييمك لهذه الخدمة.'
            );
          }, 10000);
        }
      }))
      .subscribe({
        next: () => {
          this.router.navigate(['/licensed-entities/', organization700Number]);
        },
        error: (error) => {
          console.error('Error fetching license data:', error);
          this.sweetAlertService.error(
            error.error.title,
            error.error.detail,
            this.language === 'en' ? 'OK' : 'حسناً'
          );
        },
      });
  }
}
