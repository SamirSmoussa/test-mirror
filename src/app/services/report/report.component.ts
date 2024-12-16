import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { take, finalize } from 'rxjs';
import { UrlService } from '../../../services/url.service';
import {
  IComplaint,
  CreateComplaintDTO,
  ReopenComplaintDto,
} from '../../_shared/_models/IComplaint.interface';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { CompaniesService } from '../../_shared/_services/companies.service';
import { ComplaintService } from '../../_shared/_services/complaint.service';
import { NafathService } from '../../_shared/_services/nafath.service';
import { SaudiCitiesService } from '../../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import {
  IPreviousRoutes,
  ILink,
} from '../../_shared/components/page-container/IPreviousRoutes.interface';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaButtonComponent } from '../../_shared/dga-components/dga-button/dga-button.component';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ReportingService } from '../../_shared/_services/reporting.service';
import {
  IReport,
  SubmitReportDTO,
} from '../../_shared/_models/IReporting.interface';
import { ILocation } from '../../_shared/_models/IAddress.interface';
import { ReplaceCommasWithHyphensPipe } from '../../_shared/pipes/replace-commas-with-hyphens.pipe';
import { LocationSelectionComponent } from '../../_shared/components/location-selection/location-selection.component';

@Component({
  selector: 'app-report',
  standalone: true,
  templateUrl: './report.component.html',
  styleUrl: './report.component.scss',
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
    DropdownInputComponent,
    ReplaceCommasWithHyphensPipe,
    LocationSelectionComponent,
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
export class ReportComponent implements OnInit {
  en = $localize`:@@en:en`;
  isSending: boolean = false;
  isSmallScreen = false;
  isBrowser?: boolean;
  hasMetRelevantParty?: boolean = false;
  presentOfRelevantParty?: boolean = false;
  dataAccuracyChecked: boolean = false;
  onOthers: boolean = false;

  showLogo = false;

  headerContent: ILocalizedItem = {
    en: 'This platform allows users to efficiently submit, track, and manage official reports, providing a centralized system for documenting and addressing various issues.',
    ar: 'تتيح هذه المنصة للمستخدمين تقديم وتتبع البلاغات الرسمية بكفاءة، وتوفر نظامًا مركزيًا لتوثيق ومعالجة مختلف القضايا.',
  };

  isBodyOverlapped: boolean = true;
  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Reporting Service',
    ar: ' خدمة تقديم البلاغات',
  };

  serviceData: any[] = [];
  filterdService: any[] = [];
  visitType: string = 'On-Site';
  form: FormGroup;
  inquiryForm: FormGroup;
  types: { value: string; label: string }[] = [];
  leakAmount: { value: string; label: string }[] = [];

  showOnBehalf = false;

  requestFilePath: string = '';
  requestFile?: File;

  meetingAddress: string = '';
  // meetingAddressAr: string = '';
  minutesOfMeeting: string = '';
  statuses: any[] = [];
  isInquiry: boolean = false;
  report: IReport | null = null;

  minLength: number | null = null;
  maxLength: number | null = null;

  // map
  selectedLocation: { lat: number; lng: number } | null = null;
  locationTouched: boolean = false;
  locationData: ILocation | null = null;

  @ViewChild(LocationSelectionComponent) map!: LocationSelectionComponent;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private reportingService: ReportingService,
    private router: Router
  ) {
    this.form = this.fb.group({
      beneficiaryFirstName: [''],
      beneficiaryLastName: [''],
      beneficiaryIdentityNumber: [''],
      beneficiaryMobileNumber: [''],

      longitude: [null],
      latitude: [null],
      locationDescription: [''],

      type: [''],
      leakAmount: [''],

      description: [''],
      attachment: [undefined],

      // address data for ui
      province: [null],
      city: [null],
      suburb: [null],
      road: [null],
      postcode: [null],
    });
    this.inquiryForm = this.fb.group({
      id: ['', [Validators.required]],
      beneficiaryId: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.checkInquiry();
    this.statuses = this.reportingService.status;
    this.types = this.reportingService.types;
    this.leakAmount = this.reportingService.leakAmount;
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }
  checkInquiry() {
    if (this.router.url.includes('inquiry')) {
      this.isInquiry = true;
      this.pageName = {
        ar: 'خدمة الاستعلام عن الشكوى',
        en: 'Complaint inquiry service',
      };
    }
    this.setMetaTags();
  }

  printFormDetails(): void {
    Object.keys(this.form.controls).forEach((controlName) => {
      const control = this.form.get(controlName);
      console.log(`Control: ${controlName}, Valid: ${control?.valid}`);
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.isSending = true;
      const report: CreateComplaintDTO = {
        ...this.form.value,
      };      
      // Nafath verification
      this.showLogo = true;
      this.nafathService
        .startNafathAuthentication(report.beneficiaryIdentityNumber)
        .pipe(take(1))
        .subscribe((status) => {
          switch (status) {
            case 'COMPLETED':
              console.log('Nafath verification completed ---');
              this.submitRequest(report);

              console.log('1 ---');
              this.showLogo = false;

              break;
            case 'CANCELLED':
              this.showLogo = false;
              console.log('2 ---');
              this.onAuthenticationCancelled();

              break;
            case 'EXPIRED':
            case 'NOTFOUND':
            case 'ERROR':
              this.showLogo = false;
              this.onAuthenticationFailure(status);
              console.log('3 ---');
              break;

            default:
              this.showLogo = false;
              // this.onAuthenticationFailure(status);
              console.log('4 ---');
              break;
          }
        });

      // this.resetForm(); // for testing

      // this.showLogo = false;
    }
  }
  inquiryReport() {
    if (this.inquiryForm.invalid) return;
    this.isSending = true;
    let query = {
      ...this.inquiryForm.value,
    };
    this.reportingService
      .getById(query.id, query.beneficiaryId)
      .pipe(
        finalize(() => {
          this.isSending = false;
        })
      )
      .subscribe({
        next: (res) => {
          this.report = res;
          this.form.patchValue(this.report);
        },
        error: (err) => {
          this.report = null;
          this.sweetAlertService.error(
            this.en === 'en' ? '' : '',
            this.en === 'en'
              ? 'There is no report'
              : 'لا يوجد بلاغ ',

            this.en === 'en' ? 'Ok' : 'موافق'
          );
        },
      });
  }
  private submitRequest(report: SubmitReportDTO) {
    this.reportingService
      .submitReport(report)
      .pipe(
        finalize(() => {
          this.isSending = false;
        })
      )
      .subscribe({
        next: (res) => {
          this.sweetAlertService.successWithRating(
            this.en == 'en'
              ? 'Request Submitted Successfully'
              : 'تم تقديم الطلب بنجاح',
            this.en == 'en'
              ? `Your Report  # ${res.id} has been received. We will contact you shortly with further details.`
              : `تم استلام  البلاغ رقم # ${res.id} الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.`
          );

          this.resetForm();
          this.router.navigate(['/submit-report-request']);
        },
        error: (err) => {
          this.sweetAlertService.error(
            this.en === 'en' ? 'Alert' : 'تنبيه',
            this.en === 'en' ? 'Error occured!' : 'حدث خطأ!',
            this.en === 'en' ? 'Ok' : 'موافق'
          );
        },
      });
  }
  // onReopen() {
  //   if (this.form.invalid) return;
  //   if (
  //     this.report?.id &&
  //     this.report?.beneficiaryIdentityNumber &&
  //     this.report?.canReOpen
  //   ) {
  //     this.isSending = true;
  //     const dto: ReopenComplaintDto = {
  //       id: this.report?.id,
  //       BeneficiaryId: this.report?.beneficiaryIdentityNumber,
  //     };

  //     // Nafath verification
  //     this.showLogo = true;
  //     this.nafathService
  //       .startNafathAuthentication(this.report.beneficiaryIdentityNumber)
  //       .pipe(take(1))
  //       .subscribe((status) => {
  //         switch (status) {
  //           case 'COMPLETED':
  //             console.log('Nafath verification completed ---');
  //             this.reOpenComplaint(dto);

  //             console.log('1 ---');
  //             this.showLogo = false;

  //             break;
  //           case 'CANCELLED':
  //             this.showLogo = false;
  //             this.isSending = false;
  //             console.log('2 ---');
  //             this.onAuthenticationCancelled();

  //             break;
  //           case 'EXPIRED':
  //           case 'NOTFOUND':
  //           case 'ERROR':
  //             this.showLogo = false;
  //             this.isSending = false;
  //             this.onAuthenticationFailure(status);
  //             console.log('3 ---');
  //             break;

  //           default:
  //             this.showLogo = false;
  //             this.isSending = false;
  //             // this.onAuthenticationFailure(status);
  //             console.log('4 ---');
  //             break;
  //         }
  //       });
  //   }
  // }
  // reOpenComplaint(dto: ReopenComplaintDto) {
  //   this.complaintService
  //     .reOpenComplaint(dto)
  //     .pipe(
  //       finalize(() => {
  //         this.isSending = false;
  //       })
  //     )
  //     .subscribe({
  //       next: () => {
  //         this.sweetAlertService.success(
  //           this.en === 'en'
  //             ? 'Request Reopened Successfully'
  //             : 'تم إعادة تقديم الطلب بنجاح',
  //           this.en === 'en'
  //             ? `Your complaint # ${this.report?.id} has been reopened.`
  //             : `تم إعادة تقديم الشكوى رقم #${this.report?.id} الخاصة بك.`,
  //           this.en === 'en' ? 'Ok' : 'موافق'
  //         );
  //         this.router.navigate(['/escalate-complaints-request']);
  //       },
  //       error: (err) => {
  //         this.onAuthenticationFailure(err);
  //       },
  //     });
  // }
  private handleError(error: any) {
    if (error.status === 401) {
      this.sweetAlertService.error(
        this.en == 'en' ? 'Unauthorized' : 'غير مصرح',
        this.en == 'en'
          ? `A new request cannot be submitted within 30 days of the previous request, except in certain cases.`
          : `لا يمكنك تقديم طلب جديد، يمكنك تقديم طلب مرة أخرى بعد مضي 30 يوم من الطلب السابق.`,
        this.en == 'en' ? `OK` : `موافق`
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
  }

  markAsTouched() {
    this.form.markAllAsTouched();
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
  }

  onQueryComplaintIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.inquiryForm.get('id')?.setValue(input.value);
  }
  onQueryIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.inquiryForm.get('beneficiaryId')?.setValue(input.value);
  }

  onAuthenticationSuccess() {
    // Handle successful authentication
    console.log('Authentication successful');
    // You can emit an event or call a parent component method here
  }

  onAuthenticationCancelled() {
    // Handle cancelled authentication
    console.log('Authentication cancelled by user');

    // You can emit an event or call a parent component method here
  }

  onAuthenticationFailure(reason: string) {
    // Handle authentication failure
    console.log('Authentication failed:', reason);
    this.handleError(reason);
    // You can emit an event or call a parent component method here
  }

  shouldShowComplaintNumber(): boolean {
    const complainRelatedAuthorityName = this.form.get(
      'complainRelatedAuthorityName'
    )?.value;
    this.onOthers = true;
    return complainRelatedAuthorityName != 3;
  }
  openMapModal() {
    this.map.openMapModal();
  }
  onLocationChange(locationData: ILocation) {
    this.locationData = locationData;
    this.selectedLocation = {
      lat: locationData.latitude,
      lng: locationData.longitude,
    };
    this.form.patchValue({
      latitude: locationData.latitude,
      longitude: locationData.longitude,
      province:
        locationData?.address.state || locationData?.address.province || ' - ',
      city:
        locationData?.address.city || locationData?.address.province || ' - ',
      suburb:
        locationData?.address.neighbourhood ||
        locationData?.address.suburb ||
        locationData?.address.municipality ||
        ' - ',
      road: locationData?.address.road || ' - ',
      postcode: locationData?.address.postcode || ' - ',
    });

    this.form.markAsDirty();
  }
  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Request to submit report'
        : 'الهيئة السعودية للمياه | طلب تقديم بلاغ';
    const description =
      this.en == 'en' ? this.headerContent.en : this.headerContent.ar;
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
          ? 'Saudi Water Authority, SWA, Submit ,reports'
          : 'الهيئة السعودية للمياه, SWA, بلاغ ,تقديم',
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
