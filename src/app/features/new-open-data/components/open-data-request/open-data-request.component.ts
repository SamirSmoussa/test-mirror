import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Title, Meta } from '@angular/platform-browser';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { take, finalize } from 'rxjs';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { OpenDataRequest } from '../../../../_shared/_models/open-data-request';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { UrlService } from '../../../../core/services/url.service';
import { OpenDataService } from '../../../open-data/services/opendata.service';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { StepperComponent } from '../../../../_shared/dga-components/dga-stepper/dga-stepper.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';

@Component({
  selector: 'app-open-data-request',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
    StepperComponent,
    DgaLoaderComponent
  ], templateUrl: './open-data-request.component.html',
  styleUrl: './open-data-request.component.scss'
})
export class OpenDataRequestComponent {

  step = 1;

  en = $localize`:@@en:en`;
  showLogo = true;
  isSending: boolean = false;
  isBrowser?: boolean;
  isSmallScreen = false;
  openDataForm: FormGroup;
  language: string = $localize`:@@en:en`;
  title: string = this.en === 'en' ? 'Request for Data Sharing' : 'طلب مشاركة البيانات';

  isBodyOverlapped: boolean = true;

  pageName: ILocalizedItem = {
    en: 'Request for Data Sharing',
    ar: 'طلب مشاركة البيانات',
  };

  headerContent: ILocalizedItem = {
    en: `The Data Sharing Service enables access to data to support transparency and foster collaboration across entities.
  This page includes a data sharing request form designed to captures essential information such as requester information, type of data being requested, and the purpose for its use.
  The objective is to facilitate access to the data in accordance with the sharing policy issued by Saudi Authority for Data and Artificial Intelligence (SADAIA).`,

    ar: `تتيح خدمة مشاركة البيانات الوصول الى البيانات لدعم الشفافية وتعزيز التعاون بين الجهات.
  تحتوي الصفحة على نموذج طلب مشاركة بيانات يشمل معلومات مقدم الطلب، نوع البيانات المطلوبة، والغرض من استخدامها.
  الهدف تسهيل الوصول للبيانات وفقاً لسياسة مشاركة البيانات الصادرة من الهيئة السعودية للبيانات والذكاء الاصطناعي.`,
  };


  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: ' مركز المعلومات' },
    },
  ];

  serviceStep = [
    {
      title: this.en === 'ar' ? 'الخطوة الأولى' : 'Step One',
      subtitle: this.en === 'ar' ? 'معلومات التواصل' : 'Contact Information'
    },
    {
      title: this.en === 'ar' ? 'الخطوة الثانية' : 'Step Two',
      subtitle: this.en === 'ar' ? 'بيانات الطلب' : 'Request Details'
    },
    {
      title: this.en === 'ar' ? 'الخطوة الثالثة' : 'Step Three',
      subtitle: this.en === 'ar' ? 'معلومات هامة' : 'Important Information'
    }
  ]


  //dropdown list
  entities: { value: string; label: string }[] = [];
  importance: { value: string; label: string }[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private titleService: Title,
    private http: HttpClient,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private metaService: Meta,
    private opendDtaServices: OpenDataService,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService
  ) {
    this.openDataForm = this.fb.group({
      entityName: ['', [Validators.required, Validators.maxLength(50)]],

      applicantName: ['', [Validators.required, Validators.maxLength(50)]],
      mobileNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          Validators.pattern('^05[0-9]{8}$'),
        ],
      ],
      email: ['', [Validators.required, Validators.email]],
      identityNumber: [],
      entityType: [],
      requestImportance: [],
      sharedInfoAgreementsCheck: [false],
      dataDescription: ['', [Validators.required, Validators.maxLength(500)]],
      importanceClarifications: [
        '',
        [Validators.maxLength(250)],
      ],
      dataPurpose: ['', [Validators.required, Validators.maxLength(250)]],
      personalDataCheck: [false],
      entityDataOfficeCheck: [false],
      entityLegalJustificationCheck: [false],
    });

    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width < 768;
  }

  ngOnInit(): void {
    this.entities = this.opendDtaServices.getAllEntityType().map((entity) => ({
      value: entity.id,
      label: this.en === 'en' ? entity.nameEn : entity.nameAr,
    }));

    this.importance = this.opendDtaServices
      .getAllRequestImportance()
      .map((reqImportance) => ({
        value: reqImportance.id,
        label: this.en === 'en' ? reqImportance.nameEn : reqImportance.nameAr,
      }));

    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      setTimeout(() => {
        this.showLogo = false;
      }, 2000); // 2000ms = 2 seconds
    }

    this.setMetaTags();
  }

  submit() {
    const trimmedFormValues = Object.fromEntries(
      Object.entries(this.openDataForm.value).map(([key, value]) => [
        key,
        typeof value === 'string' ? value.trim() : value,
      ])
    );
    const openDataRequest: OpenDataRequest = {
      ...trimmedFormValues,
    };
    if (!openDataRequest.identityNumber) {
      this.sweetAlertService.error(
        this.en == 'en' ? 'Error' : 'خطأ',
        this.en == 'en'
          ? 'Please enter your identity number'
          : 'يرجى إدخال رقم الهوية',
        this.en == 'en' ? 'Ok' : 'حسنا'
      );
    }
    this.showLogo = true;
    this.isSending = true;
    // Nafath verification
    this.nafathService
      .startNafathAuthentication(openDataRequest.identityNumber!)
      .pipe(take(1))
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            console.log('Nafath verification completed ---');
            this.submitRequest(openDataRequest);
            console.log('1 ---');

            break;
          case 'CANCELLED':
            console.log('2 ---');
            this.nafathService.showAuthenticationError(status);
            this.showLogo = false;
            this.isSending = false;
            break;
          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            this.nafathService.showAuthenticationError(status);
            console.log('3 ---');
            this.showLogo = false;
            this.isSending = false;
            break;

          default:
            console.log('4 ---');
            this.isSending = false;
            break;
        }
      });
  }
  submitRequest(openDataRequest: OpenDataRequest) {
    this.opendDtaServices
      .addNewRequest(openDataRequest)
      .pipe(
        finalize(() => {
          this.showLogo = false;
        })
      )
      .subscribe(
        (response) => {
          setTimeout(() => {
            this.sweetAlertService
              .successWithRating(
                this.en == 'en'
                  ? 'Request Submitted Successfully'
                  : 'تم تقديم الطلب بنجاح',
                this.en == 'en'
                  ? `Your request has been received. We will contact you shortly.`
                  : `تم استلام الطلب الخاص بك. سنتواصل معك قريبًا.`
              )
              .then(() => {
                this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
                  this.router.navigate(['/open-data-request']);
                });
              });
            this.isSending = false;
          }, 2000); // 2000ms = 2 seconds
        },
        (error) => {
          console.error('Error creating request:', error);
          this.sweetAlertService.error(
            error.error.title,
            error.error.detail,
            this.en == 'en' ? 'Ok' : 'حسنا'
          );
          this.isSending = false;
        }
      );
  }

  check() {

  }

  // entityNameInputChange(event: any) {
  //   const input = event.target as HTMLInputElement;
  //   let sanitized = input.value.replace(/[^a-zA-Z\s\u0600-\u06FF']/g, ''); // Allow alphabets, spaces, Arabic characters, and apostrophes
  //   sanitized = sanitized.slice(0, 50); // Limit to 50 characters
  //   if (sanitized !== input.value) {
  //     input.value = sanitized;
  //     this.openDataForm.get('entityName')?.setValue(sanitized);
  //   }
  // }

  // applicantNameInputChange(event: any) {
  //   const input = event.target as HTMLInputElement;
  //   let sanitized = input.value.replace(/[^a-zA-Z\s\u0600-\u06FF']/g, ''); // Allow alphabets, spaces, Arabic characters, and apostrophes
  //   sanitized = sanitized.slice(0, 50); // Limit to 50 characters
  //   if (sanitized !== input.value) {
  //     input.value = sanitized;
  //     this.openDataForm.get('applicantName')?.setValue(sanitized);
  //   }
  // }



  checkFormSteep(): boolean {
    if (!this.openDataForm) return false;

    const controls = this.openDataForm.controls;

    if (this.step === 1) {
      return !!controls['entityName']?.valid &&
        !!controls['entityType']?.valid &&
        !!controls['applicantName']?.valid &&
        !!controls['identityNumber']?.valid &&
        !!controls['mobileNumber']?.valid &&
        !!controls['email']?.valid;
    }

    if (this.step === 2) {
      return !!controls['requestImportance']?.valid &&
        !!controls['dataDescription']?.valid &&
        !!controls['dataPurpose']?.valid;
    }

    if (this.step === 3) {
      return !!controls['sharedInfoAgreementsCheck']?.valid &&
        !!controls['personalDataCheck']?.valid &&
        !!controls['entityDataOfficeCheck']?.valid &&
        !!controls['entityLegalJustificationCheck']?.valid;
    }

    return false;
  }



  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Request for Data Sharing'
        : 'الهيئة السعودية للمياه | طلب مشاركة البيانات';

    const description =
      this.en === 'en'
        ? 'The Data Sharing Request service enables entities to access specific datasets to ensure the availability of critical information that supports growth and innovation, while complying with legal and regulatory requirements. Access to accurate data is essential for informed decision-making.'
        : 'تتيح خدمة طلب البيانات للجهات الحصول على مجموعات بيانات محددة لضمان توافر المعلومات اللازمة لدعم النمو والابتكار، مع الامتثال للمتطلبات القانونية والتنظيمية. الوصول إلى البيانات الدقيقة أمر بالغ الأهمية لاتخاذ قرارات مستنيرة.';

    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Data Request, Data Sharing, Open Data, Public Data'
          : 'الهيئة السعودية للمياه, SWA, طلب بيانات, مشاركة البيانات, البيانات المفتوحة, البيانات العامة',
    });

    this.metaService.updateTag({ name: 'description', content: description });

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

