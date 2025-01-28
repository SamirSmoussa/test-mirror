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
import { MetaTagsService } from '../../_shared/_services/meta-tags.service';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';

@Component({
  selector: 'app-dga-transaction-inquery-form',
  standalone: true,
  imports: [CommonModule, DgaLoaderComponent, RouterModule, DgaPageContainerComponent, DgaToggleButtonGroupComponent, TextInputModernComponent2, DropdownInputComponent, FileDropzoneComponent, CheckboxInputComponent, FormsModule, ReactiveFormsModule],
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
      ? 'Request Document Status Inquiry'
      : 'طلب الاستعلام عن المعاملات';
  showLogo = false;


  headerContent: ILocalizedItem = {
    en: 'The Document Status Inquiry Service in the Water Sector empowers individuals and organizations to seamlessly track the status of their transactions with transparency and ease. The service provides comprehensive insights into the various stages of the process, along with detailed information designed to enhance response efficiency and drive greater operational effectiveness.',
    ar: 'تتيح خدمة الاستعلام عن المعاملات بقطاع المياه للأفراد والمؤسسات متابعة حالة معاملاتهم بكل سهولة وشفافية، بما في ذلك تفاصيل المراحل التي مرت بها ومعلومات إضافية تسهم في تسريع عملية الاستجابة وتحقيق الكفاءة.',
  };

  description: ILocalizedItem = {
    en: 'The Document Status Inquiry Service in the Water Sector empowers individuals and organizations to seamlessly track the status of their transactions with transparency and ease. The service provides comprehensive insights into the various stages of the process, along with detailed information designed to enhance response efficiency and drive greater operational effectiveness.',
    ar: 'تتيح خدمة الاستعلام عن المعاملات بقطاع المياه للأفراد والمؤسسات متابعة حالة معاملاتهم بكل سهولة وشفافية، بما في ذلك تفاصيل المراحل التي مرت بها ومعلومات إضافية تسهم في تسريع عملية الاستجابة وتحقيق الكفاءة.',
  };
  keywords: ILocalizedItem = {
    en: 'Track transactions, monitor water sector processes, follow up on service requests, transparency in transaction stages, improve response efficiency',
    ar: 'متابعة المعاملات، مراقبة عمليات قطاع المياه، تتبع طلبات الخدمة، شفافية في مراحل المعاملات، تحسين كفاءة الاستجابة'
  };



  isBodyOverlapped: boolean = true;
  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
    {
      title: {
        en: 'Document Status Inquiry',
        ar: 'الاستعلام عن المعاملات',
      }, link: { path: '/request-transaction-inquiry' }
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Request Document Status Inquiry',
    ar: 'طلب الاستعلام عن المعاملات'
  };
  form!: FormGroup;
  requestType: string = '';
  requestTypeOptions = [
    {
      value: 'created',
      label:
        this.en === 'en'
          ? 'Document of an establishment with the Authority'
          : 'معاملة منشأة بالهيئة',
    },
    // {
    //   value: 'received',
    //   label:
    //     this.en === 'en' ? 'Treatment received by the Authority' : 'معاملة واردة للهيئة',
    // },
  ];
  result: any = null
  noResult: any = null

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
    private metaService: MetaTagsService,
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
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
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
      this.showLogo = true
      this.nafathService.startNafathAuthentication(this.form.get('id')?.value).subscribe({
        next: (res) => {
          if (res === 'COMPLETED') {
            this.submitForm(); //Submits the form and gets the document status after Nafath authentication
          }
          this.showLogo = false
        },
        error: () => {
          console.log('err')
          this.showLogo = false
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

  submitForm() {
    this.noResult = null
    this.result = null
    // this.showLogo = true
    const date = this.form.get('transition_date')?.value
    const docNo = this.form.get('transition_number')?.value
    const reqBody: TarasulDocumentRequest = {
      cabId: "11603",
      docNo: docNo, //534656
      docYear: date, //1444
      docOrgnSrc: "null", //Optional
      bSysDocNo: true,
      lang: this.en === 'en' ? 1 : 0, //0 for arabic and 1 for english
      userId: "name"
    }  // This should be fetched from UI Form
    this.tarasulDocumentStatus.tarasulGetDocumentStatus(reqBody).subscribe({
      next: (response) => {
        if (response.ErrorCode == null) {
          console.log('Response:', response);
          this.result = response;
          console.log('Result:', this.result);
        }
        else {

          if (response.ErrorCode == '1') {
            this.noResult = this.en === 'en' ? 'Invalid Authorization' : 'المصادقة غير صحيحة'
          } else if (response.ErrorCode == '2') {
            this.noResult = this.en === 'en' ? 'Invalid Input Parameters' : 'خطاء في الادخال'
          } else if (response.ErrorCode == '3') {
            this.noResult = this.en === 'en' ? 'Document Not Found' : 'المعاملة غير موجودة'
          }
          else {
            this.noResult = this.en === 'en' ? 'Unknown error or exception from system.' : 'خطاء غير معروف من النظام'
          }
        }


        //99 Unknown error or exception from system.
        //1 Invalid Authorization.
        //2 Invalid Input Parameters.
        //3 Document Not Found.
        //Handle these - Errorcode with ErrorDesc

        // this.showLogo = false
      },
      error: (error) => {
        console.error('Error:', error);
      }
    });
  }

}
