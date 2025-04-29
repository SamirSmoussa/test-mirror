import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { finalize, take } from 'rxjs';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { ElmComplaintEscalationService, ComplaintClassification, ELMComplaintEscalationRequest } from '../../_shared/_services/elm-complaint-escalation.service';
import { NafathService } from '../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { IPreviousRoutes, ILink } from '../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaButtonComponent } from '../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';
import { UrlService } from '../../core/services/url.service';


@Component({
  selector: 'app-elm-complaint-escalation',
  templateUrl: './elm-complaint-escalation.component.html',
  styleUrls: ['./elm-complaint-escalation.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
    FileDropzoneComponent,
    CheckboxInputComponent,
    FormsModule,
    ReactiveFormsModule,
    DgaButtonComponent,
    DgaLoaderComponent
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
export class ElmComplaintEscalationComponent implements OnInit {
  en = $localize`:@@en:en`; // Current language
  form: FormGroup;
  isSubmitting = false;
  showLoader = false;
  dataAccuracyChecked = false;

  // Classification-specific controls visibility
  showInvoiceFields = false;
  showTankerFields = false;
  showQualityOfServiceFields = false;
  showViolationFields = false;
  showWaterQualityFields = false;
  showWaterSourceFields = false;

  // Quality of service type selection for conditional fields
  isQualityOfServiceOther = false;

  // Location data
  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];
  previousProvinceCode?: string;

  // Required field validation
  minLength: number | null = null;
  maxLength: number | null = null;
  exactLength: number | null = null;

  // UI Configuration
  headerContent: ILocalizedItem = {
    en: 'This platform allows all beneficiaries to escalate water and sewage complaints to service providers in case of dissatisfaction with the service.',
    ar: 'تتيح هذه المنصة لجميع المستفيدين تصعيد شكاوى المياه والصرف الصحي على مقدمي الخدمة في حال عدم الرضا على الخدمة.',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  // pageName: ILocalizedItem = {
  //   en: 'ELM Complaint Escalation Service',
  //   ar: 'خدمة تصعيد الشكوى عبر ELM',
  // };

  pageName: ILocalizedItem = {
    en: 'Complaint escalation service',
    ar: 'خدمة تصعيد الشكوى',
  };

  // Dropdown options
  classificationOptions: { value: string; label: string }[] = [];
  invoicingTypeOptions: { value: string; label: string }[] = [];
  tankerTypeOptions: { value: string; label: string }[] = [];
  qualityOfServiceTypeOptions: { value: string; label: string }[] = [];
  waterQualityTypeOptions: { value: string; label: string }[] = [];
  waterSourceTypeOptions: { value: string; label: string }[] = [];
  waterOutageTypeOptions: { value: string; label: string }[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private elmService: ElmComplaintEscalationService,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private router: Router
  ) {
    // Initialize form with default values
    this.form = this.fb.group({
      // Beneficiary Information
      beneficiaryFirstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      beneficiaryLastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      beneficiaryIdentityNumber: ['', [Validators.required, Validators.pattern(/^[12]\d{9}$/)]],
      beneficiaryMobileNumber: ['', [Validators.required, Validators.pattern(/^(05\d{8})$/)]],
      beneficiaryRegion: ['', Validators.required],
      beneficiaryCity: ['', Validators.required],

      // Complaint Information
      relatedAuthorityName: [1, Validators.required], // Default to NWC (1)
      relatedAuthorityComplaintNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(2000)]],

      // Classification
      classification: [ComplaintClassification.GeneralComplaint.toString(), Validators.required],

      // Classification-specific fields (optional, added conditionally)
      invoicingComplaintsType: [null],
      invoiceNumber: [''],
      qualityOfServiceType: [null],
      serviceQualityNote: [''],
      tankerComplaintType: [null],
      tankerRequestNumber: [''],
      violationReason: [''],
      violationNumber: [''],
      waterQualityType: [null],
      waterSourceType: [null],
      waterOutageType: [null],

      // Optional Attachment
      attachment: [null]
    });
  }

  ngOnInit(): void {
    this.loadLocations();
    this.setupProvinceChangeListener();
    this.setupClassificationListener();
    this.initializeDropdownOptions();
    this.setupQualityOfServiceListener();
    this.setMetaTags();
  }

  // Initialize all dropdown options
  initializeDropdownOptions(): void {
    // Classification dropdown options
    this.classificationOptions = [
      { value: ComplaintClassification.InvoicingComplaints.toString(), label: this.en === 'en' ? 'Invoicing Complaints' : 'الفوترة' },
      { value: ComplaintClassification.Tanker.toString(), label: this.en === 'en' ? 'Tanker' : 'محطة ناقلة' },
      { value: ComplaintClassification.GeneralComplaint.toString(), label: this.en === 'en' ? 'General Complaint' : 'شكوى عامة' },
      { value: ComplaintClassification.QualityOfService.toString(), label: this.en === 'en' ? 'Quality of Service' : 'جودة خدمة' },
      { value: ComplaintClassification.Violation.toString(), label: this.en === 'en' ? 'Violation' : 'مخالفة' },
      { value: ComplaintClassification.WaterQuality.toString(), label: this.en === 'en' ? 'Water Quality' : 'جودة مياه' },
      { value: ComplaintClassification.WaterSource.toString(), label: this.en === 'en' ? 'Water Source' : 'مصدر مياه' }
    ];

    // Transform service arrays into options for dropdowns
    this.invoicingTypeOptions = this.elmService.invoicingTypes.map(t => ({
      value: t.id.toString(),
      label: t.title[this.en]
    }));

    this.tankerTypeOptions = this.elmService.tankerTypes.map(t => ({
      value: t.id.toString(),
      label: t.title[this.en]
    }));

    this.qualityOfServiceTypeOptions = this.elmService.qualityOfServiceTypes.map(t => ({
      value: t.id.toString(),
      label: t.title[this.en]
    }));

    this.waterQualityTypeOptions = this.elmService.waterQualityTypes.map(t => ({
      value: t.id.toString(),
      label: t.title[this.en]
    }));

    this.waterSourceTypeOptions = this.elmService.waterSourceTypes.map(t => ({
      value: t.id.toString(),
      label: t.title[this.en]
    }));

    this.waterOutageTypeOptions = this.elmService.waterOutageTypes.map(t => ({
      value: t.id.toString(),
      label: t.title[this.en]
    }));
  }

  // Load regions and cities
  loadLocations(): void {
    // Load regions
    this.provinces = this.elmService.getRegionsForDropdown(this.en);

    // Load all cities
    this.cities = this.elmService.getAllCitiesForDropdown(this.en);
  }

  // Update city dropdown when province changes
  setupProvinceChangeListener(): void {
    this.form.get('beneficiaryRegion')?.valueChanges.subscribe((provinceCode) => {
      if (provinceCode !== this.previousProvinceCode) {
        this.updateCities(provinceCode);
        this.previousProvinceCode = provinceCode;
      }
    });
  }

  // Show/hide fields based on classification
  setupClassificationListener(): void {
    this.form.get('classification')?.valueChanges.subscribe((classification) => {
      this.resetClassificationFields();
      this.updateValidators(Number(classification));

      // Show relevant fields based on classification
      switch (Number(classification)) {
        case ComplaintClassification.InvoicingComplaints:
          this.showInvoiceFields = true;
          break;
        case ComplaintClassification.Tanker:
          this.showTankerFields = true;
          break;
        case ComplaintClassification.QualityOfService:
          this.showQualityOfServiceFields = true;
          break;
        case ComplaintClassification.Violation:
          this.showViolationFields = true;
          break;
        case ComplaintClassification.WaterQuality:
          this.showWaterQualityFields = true;
          break;
        case ComplaintClassification.WaterSource:
          this.showWaterSourceFields = true;
          break;
      }
    });
  }

  // Monitor quality of service type for conditional fields
  setupQualityOfServiceListener(): void {
    this.form.get('qualityOfServiceType')?.valueChanges.subscribe((type) => {
      this.isQualityOfServiceOther = Number(type) === 3;

      // Add or remove validators for serviceQualityNote based on selection
      const serviceQualityNoteControl = this.form.get('serviceQualityNote');
      if (this.isQualityOfServiceOther) {
        serviceQualityNoteControl?.setValidators([Validators.required, Validators.minLength(5)]);
      } else {
        serviceQualityNoteControl?.clearValidators();
      }
      serviceQualityNoteControl?.updateValueAndValidity();
    });
  }

  // Update cities dropdown based on selected province
  updateCities(provinceCode: string): void {
    this.form.get('beneficiaryCity')?.setValue('');
    this.cities = this.elmService.getCitiesByRegion(provinceCode, this.en);
  }

  // Reset classification-specific fields
  resetClassificationFields(): void {
    this.showInvoiceFields = false;
    this.showTankerFields = false;
    this.showQualityOfServiceFields = false;
    this.showViolationFields = false;
    this.showWaterQualityFields = false;
    this.showWaterSourceFields = false;
    this.isQualityOfServiceOther = false;

    // Reset form values
    this.form.patchValue({
      invoicingComplaintsType: null,
      invoiceNumber: '',
      qualityOfServiceType: null,
      serviceQualityNote: '',
      tankerComplaintType: null,
      tankerRequestNumber: '',
      violationReason: '',
      violationNumber: '',
      waterQualityType: null,
      waterSourceType: null,
      waterOutageType: null
    });
  }

  // Set validators based on classification
  updateValidators(classification: number): void {
    // Remove all validators from classification-specific fields
    Object.keys(this.form.controls).forEach(key => {
      if (['invoicingComplaintsType', 'invoiceNumber', 'qualityOfServiceType',
        'serviceQualityNote', 'tankerComplaintType', 'tankerRequestNumber',
        'violationReason', 'violationNumber', 'waterQualityType',
        'waterSourceType', 'waterOutageType'].includes(key)) {
        this.form.get(key)?.clearValidators();
        this.form.get(key)?.updateValueAndValidity();
      }
    });

    // Add validators based on classification
    switch (classification) {
      case ComplaintClassification.InvoicingComplaints:
        this.form.get('invoicingComplaintsType')?.setValidators([Validators.required]);
        this.form.get('invoiceNumber')?.setValidators([Validators.maxLength(15)]);
        break;
      case ComplaintClassification.Tanker:
        this.form.get('tankerComplaintType')?.setValidators([Validators.required]);
        this.form.get('tankerRequestNumber')?.setValidators([Validators.required, Validators.maxLength(15)]);
        break;
      case ComplaintClassification.QualityOfService:
        this.form.get('qualityOfServiceType')?.setValidators([Validators.required]);
        break;
      case ComplaintClassification.Violation:
        this.form.get('violationReason')?.setValidators([Validators.required]);
        this.form.get('violationNumber')?.setValidators([Validators.required, Validators.maxLength(15)]);
        break;
      case ComplaintClassification.WaterQuality:
        this.form.get('waterQualityType')?.setValidators([Validators.required]);
        break;
      case ComplaintClassification.WaterSource:
        this.form.get('waterSourceType')?.setValidators([Validators.required]);
        this.form.get('waterOutageType')?.setValidators([Validators.required]);
        break;
    }

    // Update validity
    Object.keys(this.form.controls).forEach(key => {
      if (['invoicingComplaintsType', 'invoiceNumber', 'qualityOfServiceType',
        'serviceQualityNote', 'tankerComplaintType', 'tankerRequestNumber',
        'violationReason', 'violationNumber', 'waterQualityType',
        'waterSourceType', 'waterOutageType'].includes(key)) {
        this.form.get(key)?.updateValueAndValidity();
      }
    });
  }

  // Handle form submission
  async onSubmit(): Promise<void> {
    if (this.form.invalid || !this.dataAccuracyChecked) {
      this.markFormGroupTouched(this.form);
      return;
    }

    this.showLoader = true;
    this.isSubmitting = true;

    try {
      // Format the request
      const formValues = this.form.value;

      // Format mobile number
      formValues.beneficiaryMobileNumber = this.elmService.formatMobileNumber(formValues.beneficiaryMobileNumber);

      // Check if complaint already exists
      this.elmService.checkComplaintExists(formValues.relatedAuthorityComplaintNumber)
        .pipe(
          finalize(() => {
            // Only hide loader if we're not proceeding
          })
        )
        .subscribe({
          next: (exists) => {
            if (exists) {
              this.showLoader = false;
              this.isSubmitting = false;
              this.sweetAlertService.warning(
                this.en === 'en' ? 'Duplicate Complaint' : 'شكوى مكررة',
                this.en === 'en'
                  ? `A Complaint with number #${formValues.relatedAuthorityComplaintNumber} has already been escalated.`
                  : `تم تصعيد شكوى رقم ${formValues.relatedAuthorityComplaintNumber}# مسبقاً.`,
                this.en === 'en' ? 'OK' : 'موافق'
              );
              return;
            }

            // Proceed with Nafath authentication
            this.proceedWithNafathAuthentication(formValues);
          },
          error: (error) => {
            this.showLoader = false;
            this.isSubmitting = false;
            this.handleError(error);
          }
        });
    } catch (error: any) {
      this.showLoader = false;
      this.isSubmitting = false;
      this.handleError(error);
    }
  }

  // Process Nafath authentication
  private proceedWithNafathAuthentication(formValues: any): void {
    this.nafathService
      .startNafathAuthentication(formValues.beneficiaryIdentityNumber)
      .pipe(take(1))
      .subscribe({
        next: (status) => {
          switch (status) {
            case 'COMPLETED':
              // Proceed with submission after successful authentication
              this.submitEscalation(formValues);
              break;
            case 'CANCELLED':
              this.showLoader = false;
              this.isSubmitting = false;
              this.nafathService.showAuthenticationError(status);
              break;
            case 'EXPIRED':
            case 'NOTFOUND':
            case 'ERROR':
              this.showLoader = false;
              this.isSubmitting = false;
              this.nafathService.showAuthenticationError(status);
              break;
            default:
              this.showLoader = false;
              this.isSubmitting = false;
              break;
          }
        },
        error: (error) => {
          this.showLoader = false;
          this.isSubmitting = false;
          this.handleError(error);
        },
      });
  }

  // Submit the escalation to the backend
  private submitEscalation(formValues: any): void {
    const request: ELMComplaintEscalationRequest = {
      ...formValues,
      classification: Number(formValues.classification)
    };

    if (formValues.invoicingComplaintsType) {
      request.invoicingComplaintsType = Number(formValues.invoicingComplaintsType);
    }

    if (formValues.qualityOfServiceType) {
      request.qualityOfServiceType = Number(formValues.qualityOfServiceType);
    }

    if (formValues.tankerComplaintType) {
      request.tankerComplaintType = Number(formValues.tankerComplaintType);
    }

    if (formValues.waterQualityType) {
      request.waterQualityType = Number(formValues.waterQualityType);
    }

    if (formValues.waterSourceType) {
      request.waterSourceType = Number(formValues.waterSourceType);
    }

    if (formValues.waterOutageType) {
      request.waterOutageType = Number(formValues.waterOutageType);
    }

    this.elmService.escalateComplaint(request)
      .pipe(
        finalize(() => {
          this.showLoader = false;
          this.isSubmitting = false;
        })
      )
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.sweetAlertService.successWithRating(
              this.en == 'en'
                ? 'Complaint Escalated Successfully'
                : 'تم تصعيد الشكوى بنجاح',
              this.en == 'en'
                ? `Your complaint has been escalated successfully. Reference number: ${response.crmTicketNumber}`
                : `تم تصعيد الشكوى بنجاح. رقم المرجع: ${response.crmTicketNumber}`
            );
            this.resetForm();
            this.router.navigate(['/services']);
          } else {
            this.sweetAlertService.error(
              this.en === 'en' ? 'Error' : 'خطأ',
              response.message,
              this.en === 'en' ? 'OK' : 'موافق'
            );
          }
        },
        error: (error) => {
          this.handleError(error);
        }
      });
  }

  // Handle file upload event
  onFileChange(event: any): void {
    if (event.addedFiles && event.addedFiles.length > 0) {
      const file = event.addedFiles[0];
      this.form.patchValue({
        attachment: file
      });
      this.form.get('attachment')?.updateValueAndValidity();
    }
  }

  // Input sanitization for names (letters and spaces only)
  onNameInputChange(event: any, controlName: string): void {
    const input = event.target as HTMLInputElement;
    const sanitized = input.value.replace(/[^a-zA-Z\s\u0600-\u06FF'-]/g, '');
    if (sanitized !== input.value) {
      input.value = sanitized;
      this.form.get(controlName)?.setValue(sanitized);
    }
  }

  // // Input sanitization for numeric fields
  // onNumberInputChange(event: any, controlName: string): void {
  //   const input = event.target as HTMLInputElement;
  //   const sanitized = input.value.replace(/[^0-9]/g, '');
  //   if (sanitized !== input.value) {
  //     input.value = sanitized;
  //     this.form.get(controlName)?.setValue(sanitized);
  //   }
  // }

  onNumberInputChange(event: any, controlName: string, minLength?: number, maxLength?: number): void {
    const input = event.target as HTMLInputElement;
    const control = this.form.get(controlName);

    // Remove non-numeric characters
    let sanitized = input.value.replace(/[^0-9]/g, '');

    // Apply maximum length constraint if provided
    if (maxLength && sanitized.length > maxLength) {
      sanitized = sanitized.slice(0, maxLength);

      // Important fix: set selection range to the end to prevent cursor jumping
      // This must happen in the next event cycle
      setTimeout(() => {
        input.value = sanitized;
        input.setSelectionRange(sanitized.length, sanitized.length);
      }, 0);
    }

    // Update input value if needed
    if (sanitized !== input.value) {
      input.value = sanitized;
    }

    // Update form control value
    if (control && control.value !== sanitized) {
      control.setValue(sanitized);

      // Check if value is valid after sanitization
      if (sanitized.length >= (minLength || 0) &&
        sanitized.length <= (maxLength || Number.MAX_SAFE_INTEGER)) {
        // Value is now valid, so we need to clear any previous validation errors
        // that might have been triggered during typing
        control.updateValueAndValidity();
      }
    }
  }

  onTextInputChange(event: any, controlName: string, minLength?: number, maxLength?: number): void {
    const input = event.target as HTMLInputElement | HTMLTextAreaElement;
    const control = this.form.get(controlName);
    if (!control) return;

    let text = input.value;

    // Apply maximum length constraint if provided
    if (maxLength && text.length > maxLength) {
      text = text.slice(0, maxLength);

      // Update the input value and maintain cursor position
      setTimeout(() => {
        input.value = text;
        input.setSelectionRange(text.length, text.length);
      }, 0);
    }

    // Update form control
    control.setValue(text);

    // Handle validation cleanup similar to the number input
    if (maxLength && text.length <= maxLength &&
      text.length >= (minLength || 0)) {
      control.updateValueAndValidity();

      const errors = control.errors;
      if (errors && errors['maxlength']) {
        const newErrors = { ...errors };
        delete newErrors['maxlength'];

        if (Object.keys(newErrors).length === 0) {
          control.setErrors(null);
        } else {
          control.setErrors(newErrors);
        }
      }
    }
  }

  /**
 * Get the character count display for text fields
 * @param controlName - The name of the form control
 * @param maxLength - The maximum allowed length
 * @returns A string showing current/max character count
 */
  getCharacterCount(controlName: string, maxLength: number): string {
    const control = this.form.get(controlName);
    const currentLength = control?.value?.length || 0;

    return this.en === 'en'
      ? `${currentLength}/${maxLength} characters`
      : `${currentLength}/${maxLength} حرف`;
  }

  getCounterClass(controlName: string, minLength: number, maxLength: number): string {
    const control = this.form.get(controlName);
    const currentLength = control?.value?.length || 0;

    if (currentLength < minLength) {
      return 'text-[#b52218] text-xs';  // Error color
    } else if (currentLength > maxLength * 0.8) {
      return 'text-amber-500 text-xs';  // Warning color
    } else {
      return 'text-gray-500 text-xs';   // Normal color
    }
  }

  // Set meta tags for SEO
  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Request to escalate complaints'
        : 'الهيئة السعودية للمياه | طلب تصعيد الشكاوى';
    const description =
      this.en === 'en'
        ? 'This platform allows all beneficiaries to escalate water and sanitation complaints against service providers in the event of dissatisfaction with the service.'
        : 'تتيح هذه المنصة لجميع المستفيدين تصعيد شكاوى المياه والصرف الصحي على مقدمي الخدمة في حال عدم الرضا على الخدمة.';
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
          ? 'Saudi Water Authority, SWA, Escalate ,complaints'
          : 'الهيئة السعودية للمياه, SWA, شكوى ,تقديم',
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

  // Reset form to initial state
  resetForm(): void {
    this.form.reset();
    this.dataAccuracyChecked = false;
    this.form.patchValue({
      relatedAuthorityName: 1,
      classification: ComplaintClassification.GeneralComplaint.toString()
    });

    // Reset classification-specific fields
    this.resetClassificationFields();
  }

  // Mark all form fields as touched to show validation
  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Error handling
  private handleError(error: any): void {
    let errorMessage = this.en === 'en'
      ? 'An error occurred while processing your request. Please try again later.'
      : 'حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى لاحقًا.';

    if (typeof error === 'string') {
      errorMessage = error;
    } else if (error.message) {
      errorMessage = error.message;
    }

    this.sweetAlertService.error(
      this.en === 'en' ? 'Error' : 'خطأ',
      errorMessage,
      this.en === 'en' ? 'OK' : 'موافق'
    );
  }

  // Custom error message for complaint number validation
  getCustomErrorMsg(minLength: number | null, maxLength: number | null): string {
    if (maxLength && !minLength) {
      return this.en === 'ar'
        ? ` الرقم يجب ان يكون من ${maxLength} خانات`
        : `The number must be ${maxLength} digits`;
    } else if (minLength && maxLength) {
      return this.en === 'ar'
        ? `الرقم يجب ان يكون من ${minLength} إلى ${maxLength} خانة`
        : `The number must be between ${minLength} and ${maxLength} digits`;
    }
    return '';
  }

  // Navigation helper
  navigateTo(link: ILink): void {
    if (link.fragment) {
      this.router.navigate([link.path], { fragment: link.fragment });
    } else {
      this.router.navigate([link.path]);
    }
  }
}