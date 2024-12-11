import { trigger, state, style, transition, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { Meta, Title } from '@angular/platform-browser';
import { take } from 'rxjs';
import { UrlService } from '../../../services/url.service';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { VisitPresidentRequest } from '../../_shared/_models/visit-president-request';
import { CompaniesService } from '../../_shared/_services/companies.service';
import { NafathService } from '../../_shared/_services/nafath.service';
import { SaudiCitiesService } from '../../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { VisitPresidentService } from '../../_shared/_services/visit-president.service';
import { IPreviousRoutes, ILink } from '../../_shared/components/page-container/IPreviousRoutes.interface';
import { TarasulDocumentStatusService } from '../../_shared/_services/tarasul-document-status.service';
import { TarasulDocumentRequest } from '../../_shared/_models/tarasul-document-request.interface';

@Component({
  selector: 'app-dga-transaction-inquery-form',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaToggleButtonGroupComponent, TextInputModernComponent2, DropdownInputComponent, FileDropzoneComponent, CheckboxInputComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './dga-transaction-inquery-form.component.html',
  styleUrl: './dga-transaction-inquery-form.component.scss',
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})

export class DgaTransactionInqueryFormComponent {

  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;
  hasMetRelevantParty?: boolean = false;
  presentOfRelevantParty?: boolean = false;
  agreementChecked: boolean = false;
  dataAccuracyChecked: boolean = false;
  previousProvinceCode?: any;
  onOthers: boolean = false;
  title: string =
    this.en === 'en'
      ? 'Request an Appointment with the President of the Saudi Water Authority'
      : 'طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه';
  showLogo = false;

  headerContent: ILocalizedItem = {
    en: 'Contact the President',
    ar: 'التواصل هو ركيزة أعمالنا، ونسعى دائمًا إلى الارتقاء بجودة آليات التواصل مع المستفيدين في قطاع المياه، ولتعزيز التواصل، تم إتاحة خدمة مقابلة معالي رئيس الهيئة السعودية للمياه، حرصًا على تلقي استفساراتكم واقتراحاتكم بشكل مباشر.',
  };

  isBodyOverlapped: boolean = true;
  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },
    {
      title: {
        en: 'Inquiries about transactions',
        ar: 'الاستعلام عن المعاملات',
      }, link: { path: '/request-transaction-inquiry' }
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Request Inquiries about transactions',
    ar: 'طلب الاستعلام عن المعاملات'
  };
  form!: FormGroup;
  requestType: string = '';
  requestTypeOptions = [
    {
      value: 'created',
      label:
        this.en === 'en'
          ? 'Transaction of an establishment with the Authority'
          : 'معاملة منشأة بالهيئة',
    },
    {
      value: 'received',
      label:
        this.en === 'en' ? 'Treatment received by the Authority' : 'معاملة واردة للهيئة',
    },
  ];
  result: any = null

  select = [
    {
      value: 'Descending',
      label:
        this.en === 'en' ? 'Descending' : 'تنازلي',
    },
    {
      value: 'Ascending',
      label:
        this.en === 'en'
          ? 'Ascending'
          : 'تصاعدي',
    },
  ];


  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private companyService: CompaniesService,
    private visitPresidentService: VisitPresidentService,
    private nafathService: NafathService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private tarasulDocumentStatus: TarasulDocumentStatusService
  ) {
    this.initializeForm();

  }

  ngOnInit(): void {
    this.form.get('complainRelatedAuthorityName')?.valueChanges.subscribe(() => {
      this.cdr.detectChanges();  // Trigger change detection
    });

    this.requestType = 'created';
    this.setMetaTags();
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  onFileChange(event: any, field: string) {
    if (event.addedFiles.length > 0) {
      const file = event.addedFiles[0];
      this.form.patchValue({
        [field]: file,
      });
      this.form.get(field)?.updateValueAndValidity();
    }
  }

  onSubmit() {
    if (this.form.valid) {
      console.log(this.form.value);
      this.nafathService.startNafathAuthentication(this.form.get('id')?.value).subscribe({
        next: (res) => {
          console.log(res)
          console.log('done')
          this.result = res
          this.submitForm(); //Submits the form and gets the document status after Nafath authentication
        },
        error: () => {
          console.log('err')
        }
      })
    }
  }

  initializeForm() {
    this.form = this.fb.group({
      id: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      transition_number: [''],
      transition_date: ['']


    });
    // Dynamically add controls based on requestType
    this.updateFormControls();
  }
  updateFormControls() {
    if (this.requestType === 'created') {
      this.form = this.fb.group({
        id: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
        transition_number: [''],
        transition_date: ['']


      });

    } else if (this.requestType === 'received') {
      this.form = this.fb.group({
        id: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
        received_ID: [''],
        received_date: [''],
        received_company: ['']


      });

    }
  }



  resetForm() {
    this.form.reset();
    this.form.patchValue({
      agreement: false,
      certifyData: false,
    });

    this.agreementChecked = false;
    this.dataAccuracyChecked = false;
  }
  onNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('beneficiaryMobileNumber')?.setValue(input.value);
  }
  onIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('beneficiaryIdentityNumber')?.setValue(input.value);
  }

  submitForm(){
    const reqBody: TarasulDocumentRequest = {
      cabId: "11603",
      docNo: "534656",
      docYear: "1444",
      docOrgnSrc: "null", //Optional
      bSysDocNo: true,
      lang: 1, //0 for arabic and 1 for english
      userId: "name"
  }  // This should be fetched from UI Form
  this.tarasulDocumentStatus.tarasulGetDocumentStatus(reqBody).subscribe({
    next: (response) => {
      if(response.ErrorCode==null){
        console.log('Response:', response);
      }
      else{
      //99 Unknown error or exception from system.
      //1 Invalid Authorization.
      //2 Invalid Input Parameters.
      //3 Document Not Found.
      //Handle these - Errorcode with ErrorDesc
      }
    },
    error: (error) => {
      console.error('Error:', error);
    }
  });
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Request an Appointment with the President of SWA'
        : 'الهيئة السعودية للمياه | طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه';
    const description =
      this.en === 'en'
        ? 'Request an Appointment with the President of the Saudi Water Authority'
        : 'طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Appointment with the President of the Saudi Water Authority'
          : 'الهيئة السعودية للمياه, SWA, مقابلة معالي رئيس الهيئة السعودية للمياه',
    });

    this.metaService.updateTag({ name: 'description', content: description });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: description });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }
}
