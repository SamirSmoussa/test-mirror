import {trigger, state, style, transition, animate} from '@angular/animations';
import { CommonModule } from '@angular/common';
import {ChangeDetectorRef, Component, Inject, OnInit, PLATFORM_ID} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import {Router, RouterModule } from '@angular/router';
import {finalize, Subject, take} from 'rxjs';
import { VisitPresidentRequest } from '../../../../_shared/_models/visit-president-request';
import { CompaniesService } from '../../../../_shared/_services/companies.service';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SaudiCitiesService } from '../../../../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { VisitPresidentService } from '../../services/visit-president.service';
import { UrlService } from '../../../../core/services/url.service';
import {ILink, IPreviousRoutes} from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../../../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { CheckboxInputComponent } from '../../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { ComplaintService } from '../../../complaint-v1/services/complaint.service';
import { EscalationsService } from '../../../complaint-v2/services/escalations.service';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { environment } from '../../../../../environments/environment';
import { StepperComponent } from "../../../../_shared/dga-components/dga-stepper/dga-stepper.component";

@Component({
  selector: 'app-dga-visit-president-v2',
  templateUrl: './dga-visit-president-v2.component.html',
  styleUrls: ['./dga-visit-president-v2.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    DgaToggleButtonGroupComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
    FileDropzoneComponent,
    CheckboxInputComponent,
    FormsModule,
    ReactiveFormsModule,
    DgaLoaderComponent,
    StepperComponent
],
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class DgaVisitV2Component implements OnInit {
  en = $localize`:@@en:en`;
  step = 1;
  agreementChecked: boolean = false;
  dataAccuracyChecked: boolean = false;
  previousProvinceCode?: any;
  onOthers: boolean = false;
  title: string =
    this.en === 'en'
      ? 'Request an Appointment with the President of the Saudi Water Authority '
      : 'طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه ';
  showLogo = false;
  isSending = false;
  currentStep = 1; // Track current step
  isNafathVerified = false;
  nafathVerifiedNid: string | null = null; // Track which NID was verified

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
      title: { en: 'Contact the President', ar: 'تواصل مع معالي الرئيس' },
      link: { path: '/request-visit' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Request an Appointment with the President of the Saudi Water Authority ',
    ar: 'طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه ',
  };


  visitType: string = 'On-Site';
  form: FormGroup;
  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];
  companies: { value: string; label: string }[] = [];
  requestType: string = '';
  meetingType: string = '';

  requestTypeOptions = [
    {
      value: 'Suggestion',
      label:
        this.en === 'en'
          ? 'Suggestion Visit Request'
          : 'طلب مقابلة لتقديم إقتراح',
    },
    {
      value: 'Complaint',
      label:
        this.en === 'en' ? 'Complaint Visit Request' : 'طلب مقابلة لتقديم شكوى',
    },
  ];

  visitTypeOptions = [
    {
      value: 'In-Person',
      label:
        this.en === 'en' ? 'President Office (Riyadh)' : 'مكتب الرئيس (الرياض)',
    },
    {
      value: 'Online',
      label:
        this.en === 'en'
          ? 'Online (Virtual Meeting)'
          : 'عبر الإنترنت (اجتماع عبر الاتصال المرئي)',
    },
  ];

  minLength: number | null = null;
  maxLength: number | null = null;

  // Stepper configuration
  serviceStep = [
    {
      title: this.en === 'en' ? 'Step One' : 'الخطوة الأولى',
      subtitle: this.en === 'en' ? 'Personal Information' : 'المعلومات الشخصية'
    },
    {
      title: this.en === 'en' ? 'Step Two' : 'الخطوة الثانية',
      subtitle: this.en === 'en' ? 'Visit Details' : 'تفاصيل المقابلة'
    }
  ];

  

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private companyService: CompaniesService,
    private visitPresidentService: VisitPresidentService,
    private complaintService: ComplaintService,
    private escalationsService: EscalationsService,
    private nafathService: NafathService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.form = this.fb.group({
      requestNumber: [0],
      requestType: [''],
      requestStatus: ['Under Review '],
      requestSubject: [''],
      requestMessage: [''],
      requestFilePath: [''],
      requestFile: [undefined],
      beneficiaryFirstName: [''],
      beneficiaryLastName: [''],
      beneficiaryIdentityNumber: [''],
      beneficiaryMobileNumber: [''],
      beneficiaryRegion: [''],
      beneficiaryCity: [''],
      onBehalf: [false],
      onBehalfIdentityNumber: [undefined],
      onBehalfMobileNumber: [undefined],

      onOther: [false],
      complaintId: [''],
      complainRelatedAuthorityName: [''],
      complainRelatedAuthorityComplaintNumber: [undefined],
      complainRelatedAuthorityMeetingHeld: [false],
      complainRelatedAuthorityPreferPresence: [false],
      meetingType: [''],
      certifyData: [false],
    });
  }

  ngOnInit(): void {
    this.loadLocations();
    this.loadCompanies();
    this.setupProvinceChangeListener();
    this.setupOnBehalfChangeListener();
    this.form.get('complainRelatedAuthorityName')?.disable();

    // this.requestTypeAr = 'إقتراحات';
    this.requestType = 'Suggestion';
    this.meetingType = 'In-Person';
    this.setMetaTags();
  }

  checkFormStep1(): boolean {
    if (!this.form) return false;
    
    const controls = this.form.controls;
    
    return !!(
      controls['beneficiaryFirstName']?.valid &&
      controls['beneficiaryLastName']?.valid &&
      controls['beneficiaryIdentityNumber']?.valid &&
      controls['beneficiaryMobileNumber']?.valid &&
      controls['beneficiaryRegion']?.valid &&
      controls['beneficiaryCity']?.valid
    );
  }

  // Check if Step 2 fields are valid
  checkFormStep2(): boolean {
    if (!this.form) return false;
    
    const controls = this.form.controls;
    
    // For Complaint type
    if (this.requestType === 'Complaint') {
      return !!(
        controls['complaintId']?.valid &&
        controls['requestSubject']?.valid &&
        controls['requestMessage']?.valid
      );
    }
    
    // For non-Complaint type
    return !!(
      controls['requestSubject']?.valid &&
      controls['requestMessage']?.valid
    );
  }

  checkType() {
    if (this.requestType === 'Complaint') {
      const beneficiaryControl = this.form.get('beneficiaryIdentityNumber');
      if (beneficiaryControl) {
        beneficiaryControl.reset();
      }
    }
  }

  onSubmit() {
    this.showLogo = true;
    
    if (this.form.invalid || !this.dataAccuracyChecked) {
      this.showLogo = false;
      return;
    }

    if (this.form.valid) {
      // Set request type
      if (this.requestType == 'Suggestion') {
        this.form.get('requestType')?.patchValue('Suggestion');
      } else if (this.requestType == 'Complaint') {
        this.form.get('requestType')?.patchValue('Complaint');
      }

      this.form.get('requestStatus')?.patchValue('Under Review');

      // Set meeting type
      if (this.meetingType == 'In-Person') {
        this.form.get('meetingType')?.patchValue('In-Person');
      } else if (this.meetingType == 'Online') {
        this.form.get('meetingType')?.patchValue('Online');
      }

      // Set meeting address
      this.form
        .get('meetingAddress')
        ?.patchValue(
          'Prince Muhammad Ibn Abd Al Aziz street, Al Olaya, Riyadh 12213'
        );

      const IdentityNumber = this.form.get('beneficiaryIdentityNumber')?.value;
      const visitPresidentRequest: VisitPresidentRequest = {
        ...this.form.value,
      };

      // Nafath verification
      this.nafathService
        .startNafathAuthentication(IdentityNumber)
        .pipe(
          take(1),
          finalize(() => {
            this.showLogo = false;
          })
        )
        .subscribe((status) => {
          switch (status) {
            case 'COMPLETED':
              console.log('Nafath verification completed');
              this.submitRequest(visitPresidentRequest);
              break;
            case 'CANCELLED':
            case 'EXPIRED':
            case 'NOTFOUND':
            case 'ERROR':
              this.nafathService.showAuthenticationError(status);
              break;
          }
        });
    }
  }

  private submitRequest(visitPresidentRequest: VisitPresidentRequest) {
    this.visitPresidentService.addNewRequest(visitPresidentRequest).subscribe(
      (response) => {
        console.log('Request created successfully:', response);
        
        // Show success + rating survey
        this.sweetAlertService
          .successWithRating(
            this.en == 'en'
              ? 'Request Submitted Successfully'
              : 'تم تقديم الطلب بنجاح',
            this.en == 'en'
              ? `Your visit request #R${response.requestNumber} has been received. We will contact you shortly.`
              : `تم استلام طلب الزيارة رقم #R${response.requestNumber}. سنتواصل معك قريبًا.`
          )
          .then(() => {
            // Reset everything after survey
            this.resetFormAndStep();
          });
      },
      (error) => {
        console.error('Error creating request:', error);
        this.handleError(error);
        this.showLogo = false;
      }
    );
  }

  private resetFormAndStep() {
    // Reset form
    this.form.reset();
    this.form.patchValue({
      requestType: 'Suggestion',
      meetingType: 'In-Person',
      requestStatus: 'Under Review',
      certifyData: false,
    });

    // Reset UI state
    this.dataAccuracyChecked = false;
    this.step = 1;
    this.isNafathVerified = false;
    this.nafathVerifiedNid = null;
    this.complaintList = [];
    this.requestType = 'Suggestion';
    this.meetingType = 'In-Person';
    this.cities = [];
    this.showLogo = false;
    this.isSending = false;
  }

  private handleError(error: any) {
    const errorResponse = error.error;

    if (error.status === 401) {
      this.sweetAlertService.error(
        this.en == 'en' ? 'Unauthorized' : 'غير مصرح',
        this.en == 'en'
          ? `A new request cannot be submitted within 30 days of the previous request, except in certain cases.`
          : `لا يمكنك تقديم طلب جديد، يمكنك تقديم طلب مرة أخرى بعد مضي 30 يوم من الطلب السابق.`,
        this.en == 'en' ? `OK` : `موافق`
      );
    } else if (errorResponse && errorResponse.title) {
      this.sweetAlertService.error(
        errorResponse.title,
        errorResponse.detail,
        this.en === 'en' ? 'OK' : 'موافق'
      );
    } else {
      // Handle other types of errors
      this.sweetAlertService.error(
        this.en == 'en' ? 'Error' : 'خطأ',
        this.en == 'en'
          ? `An error occurred while submitting your request. Please try again later.`
          : `حدث خطأ أثناء تقديم طلبك. يرجى المحاولة مرة أخرى لاحقًا.`,
        this.en == 'en' ? `OK` : `موافق`
      );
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

  loadLocations() {
    const allProvinces = this.saudiCitiesService.getProvinces();
    this.provinces = allProvinces.map((province) => ({
      value: province.code,
      label: this.en === 'en' ? province.nameEn : province.nameAr,
    }));

    const allCities = this.saudiCitiesService.getAllCities();
    this.cities = allCities.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));
  }

  //for NWC and Marafig
  loadCompanies() {
    const allCompanies = this.companyService.getAllCompanies();
    this.companies = allCompanies.map((company) => ({
      value: company.id,
      label: this.en === 'en' ? company.nameEn : company.nameAr,
    }));

    const allCities = this.saudiCitiesService.getAllCities();
    this.cities = allCities.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));
  }

  setupProvinceChangeListener() {
    this.form
      .get('beneficiaryRegion')
      ?.valueChanges.subscribe((provinceCode) => {
        if (provinceCode !== this.previousProvinceCode) {
          this.updateCities(provinceCode);
          this.previousProvinceCode = provinceCode;
        }
      });
  }

  setupOnBehalfChangeListener() {
    this.form.get('onBehalf')?.valueChanges.subscribe((onBehalf) => {
      const fieldsToUpdate = ['onBehalfIdentityNumber', 'onBehalfMobileNumber'];

      fieldsToUpdate.forEach((fieldName) => {
        const field = this.form.get(fieldName);
        if (field) {
          field.setValue('');
          field.setValidators(onBehalf ? [Validators.required] : null);
          field.updateValueAndValidity();
          field.markAsUntouched();
        }
      });
    });
  }

  updateCities(provinceCode: string) {
    this.form.get('beneficiaryCity')?.setValue('');
    const citiesInProvince =
      this.saudiCitiesService.getCitiesByProvince(provinceCode);
    this.cities = citiesInProvince.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));
  }

  onInputChange(event: any) {
    const input = event.target as HTMLInputElement;
    const sanitized = input.value.replace(/[^a-zA-Z\s\u0600-\u06FF'-]/g, '');
    if (sanitized !== input.value) {
      input.value = sanitized;
      this.form.get('beneficiaryFirstName')?.setValue(sanitized);
    }
  }
  onLastNameInputChange(event: any) {
    const input = event.target as HTMLInputElement;
    const sanitized = input.value.replace(/[^a-zA-Z\s\u0600-\u06FF'-]/g, '');
    if (sanitized !== input.value) {
      input.value = sanitized;
      this.form.get('beneficiaryLasttName')?.setValue(sanitized);
    }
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
    const nid = this.form.get('beneficiaryIdentityNumber')?.value;
    
    // If user changes NID, reset Nafath status
    if (this.nafathVerifiedNid && this.nafathVerifiedNid !== nid) {
      console.log('NID changed - resetting Nafath verification');
      this.isNafathVerified = false;
      this.nafathVerifiedNid = null;
      this.complaintList = [];
    }
  }

  shouldShowComplaintNumber(): boolean {
    const complainRelatedAuthorityName = this.form.get(
      'complainRelatedAuthorityName'
    )?.value;
    this.onOthers = true;
    return complainRelatedAuthorityName != 3;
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

  getCustomErrorMsg(minLength: any, maxLength: any): string {
    if (this.selectValidation == 1) {
      return this.en === 'ar'
        ? ` الرقم يجب ان يكون من ${maxLength}  خانات`
        : `The number must be ${maxLength} digits`;
    } else if (this.selectValidation == 2) {
      return this.en === 'ar'
        ? `الرقم يجب ان يكون من ${minLength} الى ${maxLength} خانة`
        : `The number must be between ${minLength} and ${maxLength} digits`;
    } else {
      return '';
    }
  }
  selectValidation: any = null;
  excaxt: any = null;

  private destroy$ = new Subject<void>();

  complaintList: {
    value: string;
    label: string;
    creationDate: string;
    disabledMsg: string;
  }[] = [];
 
  onComplaintSelection(selectedId: any) {
    const selectedComplaint = this.complaintList.find(
      (c) => c.value === selectedId
    );
    if (selectedComplaint) {
      this.form.patchValue({
        complainRelatedAuthorityName: '1',
        complainRelatedAuthorityComplaintNumber: selectedComplaint.value,
      });
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  proceedToStep2() {
    if (!this.checkFormStep1()) {
      this.sweetAlertService.error(
        this.en === 'en' ? 'Incomplete Information' : 'معلومات غير مكتملة',
        this.en === 'en' 
          ? 'Please fill all required fields' 
          : 'يرجى تعبئة جميع الحقول المطلوبة',
        this.en === 'en' ? 'Ok' : 'حسناً'
      );
      return;
    }

    const nid = this.form.get('beneficiaryIdentityNumber')?.value;

    if (this.requestType === 'Complaint') {
      // Check if Nafath was already done for this NID
      if (this.isNafathVerified && this.nafathVerifiedNid === nid) {
        // ✅ Already verified - just move to step 2
        console.log('Nafath already verified, skipping...');
        this.step = 2;
      } else {
        // ❌ Not verified yet OR different NID - trigger Nafath
        console.log('Starting Nafath verification...');
        this.fetchUserComplaints(nid);
      }
    } else {
      // No Nafath needed for non-complaint requests
      this.step = 2;
    }
  }

  backToStep1() {
    this.step = 1;
  }

  private fetchUserComplaints(id: string) {
    this.showLogo = true;
    this.isSending = true;

    this.nafathService
      .startNafathAuthentication(id)
      .pipe(take(1))
      .subscribe({
        next: (nafathResponse) => {
          if (nafathResponse === 'COMPLETED') {
            // ✅ Mark as verified and store the NID
            this.isNafathVerified = true;
            this.nafathVerifiedNid = id;
            
            this.escalationsService
              .getByNID(id)
              .pipe(
                finalize(() => {
                  this.showLogo = false;
                  this.isSending = false;
                })
              )
              .subscribe({
                next: (res: any) => {
                  if (!res.data || res.data.length === 0) {
                    this.complaintList = [];
                    this.sweetAlertService.warning(
                      this.en === 'en' ? 'No Complaints Found' : 'لا توجد شكاوى',
                      this.en === 'en'
                        ? 'No complaints found for this National ID'
                        : 'لم يتم العثور على شكاوى',
                      this.en === 'en' ? 'Ok' : 'حسناً'
                    );
                    this.step = 2;
                    return;
                  }

                  this.complaintList = res.data.map((item: any) => ({
                    value: item.id,
                    label: `${item.id} - ${item.title.substring(0, 20)}${
                      item.title.length > 20 ? '...' : ''
                    }`,
                    creationDate: item.creationDate,
                    disabled: false,
                    disabledMsg: '',
                  }));

                  this.step = 2;
                },
                error: (error) => {
                  this.complaintList = [];
                  this.isNafathVerified = false;
                  this.nafathVerifiedNid = null;
                  console.error('Error fetching complaints:', error);
                  
                  this.sweetAlertService.error(
                    this.en === 'en' ? 'Error' : 'خطأ',
                    this.en === 'en'
                      ? 'Failed to load complaints'
                      : 'فشل تحميل الشكاوى',
                    this.en === 'en' ? 'Ok' : 'حسناً'
                  );
                },
              });
          } else {
            // Nafath failed
            this.showLogo = false;
            this.isSending = false;
            this.isNafathVerified = false;
            this.nafathVerifiedNid = null;
            
            this.sweetAlertService.error(
              this.en === 'en' ? 'Authentication Failed' : 'فشلت المصادقة',
              this.en === 'en'
                ? 'Nafath authentication was not completed'
                : 'لم يتم إكمال مصادقة نفاذ',
              this.en === 'en' ? 'Ok' : 'حسناً'
            );
          }
        },
        error: (error) => {
          this.showLogo = false;
          this.isSending = false;
          this.isNafathVerified = false;
          this.nafathVerifiedNid = null;
          
          console.error('Nafath error:', error);
          
          this.sweetAlertService.error(
            this.en === 'en' ? 'Authentication Error' : 'خطأ في المصادقة',
            this.en === 'en'
              ? 'An error occurred during authentication'
              : 'حدث خطأ أثناء المصادقة',
            this.en === 'en' ? 'Ok' : 'حسناً'
          );
        },
      });
  }
  
}
