import { trigger, state, style, transition, animate } from "@angular/animations";
import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, Inject, PLATFORM_ID, ChangeDetectorRef } from "@angular/core";
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Title } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { Router } from "@angular/router";
import { DgaToasterService } from "../../../../_shared/_dga-toaster/services/dga-toaster.service";
import { CheckboxInputComponent } from "../../../../_shared/_forms/checkbox-input/checkbox-input.component";
import { DropdownInputComponent } from "../../../../_shared/_forms/dropdown-input/dropdown-input.component";
import { FileDropzoneComponent } from "../../../../_shared/_forms/file-dropzone/file-dropzone.component";
import { TextInputModernComponent2 } from "../../../../_shared/_forms/text-input-modern2/text-input-modern.component2";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { TarasulDocumentRequest } from "../../../../_shared/_models/tarasul-document-request.interface";
import { TarasulDocumentIncomingRequest } from "../../../../_shared/_models/tarasul-document-incoming-request.interface";
import { CompaniesService } from "../../../../_shared/_services/companies.service";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { NafathService } from "../../../../_shared/_services/nafath.service";
import { SaudiCitiesService } from "../../../../_shared/_services/saudi-cities.service";
import { SweetAlertService } from "../../../../_shared/_services/sweet-alert.service";
import { TarasulDocumentStatusService } from "../../../../_shared/_services/tarasul-document-status.service";
import { VisitPresidentService } from "../../../Communicate-with-president/services/visit-president.service";
import { IPreviousRoutes, ILink } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaLoaderComponent } from "../../../../_shared/dga-components/dga-loader/dga-loader.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { DgaToggleButtonGroupComponent } from "../../../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component";
import { UrlService } from "../../../../core/services/url.service";
import { TarasulDocumentResponse } from "../../../../_shared/_models/tarasul-document-response.interface";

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



  description: ILocalizedItem = {
    en: 'Use the Document Status Inquiry Service to submit your transaction details and track their progress seamlessly. This smart tool ensures transparent updates and enhances response efficiency across all stages.',
    ar: 'استخدم خدمة الاستعلام عن حالة المعاملة لتقديم تفاصيل معاملتك وتتبع تقدمها بسهولة. تتيح لك الأداة الذكية الحصول على تحديثات شفافة وتسهم في تسريع الاستجابة في جميع المراحل.',
  };
  keywords: ILocalizedItem = {
    en: 'Submit inquiry, track water transactions, follow transaction status, real-time updates, water sector services',
    ar: 'إرسال استعلام، تتبع معاملات المياه، متابعة حالة المعاملة، تحديثات فورية، خدمات قطاع المياه',
  };



  isBodyOverlapped: boolean = false;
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
      }, link: { path: '/services/request-service/request-transaction-inquiry' }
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
          : 'معاملة منشأة من الهيئة',
    },
    {
      value: 'received',
      label:
        this.en === 'en' ? 'Treatment received by the Authority' : 'معاملة واردة للهيئة',
    },
  ];
  result: TarasulDocumentResponse | null = null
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

  depList = [
    {
      value: '1',
      label: ''
    }
  ]

  checkNafath = false
  checkNafathText = this.en == 'en' ? 'Check Nafath' : 'تحقق من نفاذ'
  isCheckNafath = false

  countDown = ''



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
    private tarasulDocumentStatus: TarasulDocumentStatusService,
    private toastr: DgaToasterService

  ) {
    this.isBrowser = isPlatformBrowser(platformId);

    this.initializeForm();

  }

  ngOnInit(): void {
    this.requestType = 'created';
    // console.log({
    //   title: this.pageName,
    //   description: this.description,
    //   keywords: this.keywords,
    //   language: this.language
    // })
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );

    //To list out all the external Departments
    // Initialize your depList with a default empty option

    // Subscribe to the API call and transform the response
    this.tarasulDocumentStatus.tarasulGetExternalDepartmentList().subscribe({
      next: (response) => {
        // console.log("response", response);

        // Check if response has DEPTLIST
        if (response && response.DEPTLIST && Array.isArray(response.DEPTLIST)) {
          // Transform the data into the format you need
          const transformedDepts = response.DEPTLIST.map((dept: any) => {
            return {
              value: dept.DEPT_NO,
              // label: dept.DEPT_DSCR_AR // or DEPT_DSCR based on language preference
              label: dept.DEPT_DSCR
            };
          });

          // Append the transformed departments to your existing depList
          this.depList = [...transformedDepts];

          // console.log("Transformed department list:", this.depList);
        } else {
          console.warn("Response doesn't contain DEPTLIST or it's not an array", response);
        }
      },
      error: (error) => console.error('Error fetching Sectors:', error)
    });

    /* **NOTE** 
     * //// Commented out the following because 
     * //// it was giving 400 Bad Request "Error: Document Not Found" for these parameters 
     * ****/

    // const reqBody: TarasulDocumentIncomingRequest = {
    //   cabId: "11601", //11601 - Incoming to SWA, 11602 - Within SWA, 11603 - Outgoing from SWA
    //   docNo: "5000", //534656
    //   docYear: "1446", //1444
    //   docOrgnSrc: "null", //Optional
    //   bSysDocNo: true, // False to pass InDocNo
    //   bExtDocNo: true,
    //   fcntctId: "777001367",//From External Department List
    //   lang: this.en === 'en' ? 1 : 0, //0 for arabic and 1 for english
    //   userId: "name"
    // }
    // this.tarasulDocumentStatus.tarasulGetDocumentStatus(reqBody).subscribe({
    //   next: (response) => {
    //     // console.log(response);
    //   },
    //   error: (err) => { }
    // });
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  checkNafathAuth() {
    const idValue = this.form.get('id')?.value;
    if (!idValue) {
      this.toastr.error(
        this.en === 'en' ? 'Please enter ID number' : 'الرجاء إدخال رقم الهوية',
        this.en === 'en' ? '' : ''
      );
      return;
    }

    this.showLogo = true;
    this.checkNafath = true;

    this.nafathService.startNafathAuthentication(idValue).subscribe({
      next: (res) => {
        console.log(res);
        if (res === 'COMPLETED') {
          this.startCountdown();
          this.isCheckNafath = true;
          console.log("isCheckNafath", this.isCheckNafath);
          this.showLogo = false;
          this.checkNafathText = this.en === 'en' ? 'Verified' : 'تم التحقق';
          this.toastr.success(
            this.en === 'en' ? 'Successfully verified with Nafath' : 'تم التحقق بنجاح من خلال نفاذ',
            this.en === 'en' ? '' : ''
          );
          this.checkNafath = true;
        } else {

          this.toastr.error(
            this.en === 'en' ? 'Verification failed' : 'فشل التحقق',
            this.en === 'en' ? '' : ''
          );
          this.showLogo = false;
          this.checkNafath = false;
        }
        this.showLogo = false;

      },
      error: (error) => {
        console.error('Nafath verification error:', error);
        this.toastr.error(
          this.en === 'en' ? 'Error during verification' : 'حدث خطأ أثناء التحقق',
          this.en === 'en' ? 'Error during verification' : 'حدث خطأ أثناء التحقق',
        );
        this.showLogo = false;
        this.checkNafath = false;
      },
      complete: () => {
        this.showLogo = false;
      }
    });

  }

  // Add these properties
  TIMER = 600;
  timeLeft: number = this.TIMER; // 10 minutes in seconds
  countdownInterval: any;
  showCountdown: boolean = false;


  startCountdown() {
    console.log(this.isBrowser);

    if (this.isBrowser) {
      this.showCountdown = true;

      // Clear any existing countdown interval
      if (this.countdownInterval) {
        clearInterval(this.countdownInterval);
      }

      // Reset timeLeft before starting a new countdown
      this.timeLeft = this.TIMER;  // or any initial time value you want to set for each countdown
      this.countDown = this.formatTime(this.timeLeft);  // Ensure the display is updated

      // Start a new countdown
      this.countdownInterval = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft--;
          this.countDown = this.formatTime(this.timeLeft);  // Update the countdown display
        } else {
          this.resetCounter();  // Reset when countdown finishes
        }
      }, 1000);
    }
  }

  resetCounter() {
    clearInterval(this.countdownInterval);
    this.showCountdown = false;
    this.checkNafath = false;
    this.checkNafathText = '';
    this.countDown = '';
    this.isCheckNafath = false;
    console.log("isCheckNafath", this.isCheckNafath);

    this.resetForm();

  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  }

  // Don't forget to clean up
  ngOnDestroy() {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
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
  ratingShown = false
  submitForm() {
    this.noResult = null
    this.result = null
    let DocumentRequestBody: TarasulDocumentRequest = {
      cabId: "11601",
      docNo: "", //534656
      docYear: "", //1444
      docOrgnSrc: "null", //Optional
      bSysDocNo: false,
      lang: this.en === 'en' ? 1 : 0, //0 for arabic and 1 for english
      userId: "name"
    }
    let DocumentIncomingRequestBody: TarasulDocumentIncomingRequest = {
      cabId: "11601", //11601 - Incoming to SWA, 11602 - Within SWA, 11603 - Outgoing from SWA
      docNo: "", //534656
      docYear: "", //1444
      docOrgnSrc: "null", //Optional
      bSysDocNo: false, // False to pass InDocNo
      bExtDocNo:true,
      fcntctId: "777001367",//From External Department List
      lang: this.en === 'en' ? 1 : 0, //0 for arabic and 1 for english
      userId: "name"
    }
    // this.showLogo = true
    if (this.requestType === 'created') {
      const date = this.form.get('transition_date')?.value
      const docNo = this.form.get('transition_number')?.value

      DocumentRequestBody = {
        cabId:"11601",
        docNo:docNo, //534656
        docYear:date, //1444
        docOrgnSrc:"null", //Optional
        bSysDocNo:false,
        lang:this.en === 'en' ? 1 : 0, //0 for arabic and 1 for english
        userId:"name"
      }
    }
    else {
      const date = this.form.get('received_date')?.value
      const docNo = this.form.get('received_ID')?.value
      const dep = this.form.get('received_company')?.value
      DocumentIncomingRequestBody = {
        cabId:"11601", //11601 - Incoming to SWA, 11602 - Within SWA, 11603 - Outgoing from SWA
        docNo:docNo, //534656
        docYear:date, //1444
        docOrgnSrc:"null", //Optional
        bSysDocNo:false, // False to pass InDocNo
        fcntctId:dep, //From External Department List
        lang:this.en === 'en' ? 1 : 0, //0 for arabic and 1 for english
        userId:"name",
        bExtDocNo:true
      }
    }



    this.showLogo = true
    this.tarasulDocumentStatus.tarasulGetDocumentStatus(this.requestType === 'created' ? DocumentRequestBody : DocumentIncomingRequestBody).subscribe({
      next: (response) => {
        if (response.errorCode == null) {

          this.result = response;
          if (!this.ratingShown) {
            this.ratingShown = true;
            setTimeout(() => {
              this.sweetAlertService.successWithRating(
                this.en == 'en'
                  ? 'Rate the Service'
                  : 'قيّم الخدمة',
                this.en == 'en'
                  ? 'We appreciate your feedback on this service.'
                  : 'نقدّر تقييمك لهذه الخدمة.'
              );
            }, 30000);
          }
        }
        else {

          if (response.errorCode == '1') {
            this.noResult = this.en === 'en' ? 'Invalid Authorization' : 'المصادقة غير صحيحة'
          } else if (response.errorCode == '2') {
            this.noResult = this.en === 'en' ? 'Invalid Input Parameters' : 'خطاء في الادخال'
          } else if (response.errorCode == '3') {
            this.noResult = this.en === 'en' ? 'Document Not Found' : 'المعاملة غير موجودة'
          }
          else {
            this.noResult = this.en === 'en' ? 'Unknown error or exception from system.' : 'خطاء غير معروف من النظام'
          }
        }


        this.resetForm();
      },
      error: (error) => {
        console.error('Error:', error);
      },
      complete: () => {
        this.showLogo = false
      }
    });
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
        id: [this.form.get('id')?.value || '', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
        transition_number: [''],
        transition_date: ['']


      });

    } else if (this.requestType === 'received') {
      this.form = this.fb.group({
        id: [this.form.get('id')?.value || '', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
        received_ID: [''],
        received_date: [''],
        received_company: ['']


      });

    }
    this.result = null
    this.noResult = null
  }

  resetForm() {
    this.form.get('transition_number')?.reset();
    this.form.get('transition_date')?.reset();
    this.form.get('received_ID')?.reset();
    this.form.get('received_date')?.reset();
    this.form.get('received_company')?.reset();
  }
  onNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('beneficiaryMobileNumber')?.setValue(input.value);
  }
  onIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('id')?.setValue(input.value);
  }



}
