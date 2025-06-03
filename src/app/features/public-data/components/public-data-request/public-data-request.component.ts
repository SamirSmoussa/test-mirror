import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormsModule, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { take } from 'rxjs';

import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { StepperComponent } from '../../../../_shared/dga-components/dga-stepper/dga-stepper.component';

import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';

import { PublicDataService } from '../../services/public-data.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';

@Component({
  selector: 'app-public-data-request',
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
  ],
  templateUrl: './public-data-request.component.html',
  styleUrl: './public-data-request.component.scss'
})
export class PublicDataRequestComponent implements OnInit {
  // Form Properties
  publicDataForm!: FormGroup;

  // Language & Display Properties
  language: string = $localize`:@@en:en`;
  en = $localize`:@@en:en`;

  // State Properties
  isBrowser: boolean;
  isBodyOverlapped: boolean = true;
  isSmallScreen = false;
  isSending = false;
  showLogo = false;

  // Navigation Configuration
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: ' مركز المعلومات' },

    },
  ];

  // Localized Content
  pageName: ILocalizedItem = {
    en: 'Public Data Request',
    ar: 'طلب بيانات عامة'
  };

  keywords: ILocalizedItem = {
    en: 'Access to Public Information, Information Rights, Saudi Water Authority, SWA, Transparency, Accountability, Freedom of Information Law',
    ar: 'الوصول إلى المعلومات العامة، حقوق المعلومات، الهيئة السعودية للمياه، SWA، الشفافية، المساءلة، نظام حرية المعلومات'
  };

  description: ILocalizedItem = {
    en: 'The right to access public information allows individuals to obtain non-confidential data produced by public entities, contributing to enhanced transparency and accountability in line with national regulations.',
    ar: 'يتيح حق الوصول إلى المعلومات العامة للأفراد الحصول على البيانات غير السرية التي تنتجها الجهات العامة، بما يعزز من الشفافية والمساءلة، ووفقاً للتنظيمات الوطنية.'
  };

  constructor(
    private fb: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: Object,
    private publicDataService: PublicDataService,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,
    private router: Router,
    private metaService: MetaTagsService

  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );



  }

  private initializeForm(): void {
    this.publicDataForm = this.fb.group({
      applicantName: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
          Validators.pattern(/^[\u0600-\u06FFa-zA-Z\s]+$/)
        ]
      ],
      identityNumber: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[12][0-9]{9}$/)
        ]
      ],
      mobileNumber: [
        '',
        [
          Validators.required,
          Validators.pattern(/^05[0-9]{8}$/)
        ]
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],
      dataDescription: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(1000)
        ]
      ],
      requestPurpose: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(500)
        ]
      ]
    });
  }

  submit(): void {
    if (this.publicDataForm.invalid) {
      this.publicDataForm.markAllAsTouched();
      return;
    }

    this.isSending = true;

    this.nafathService
      .startNafathAuthentication(this.publicDataForm.value.identityNumber!)
      .pipe(take(1))
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            console.log('Nafath verification completed ---');
            this.addRequest();
            console.log('1 ---');
            break;

          case 'CANCELLED':
            console.log('2 ---');
            this.handleNafathError(status);
            break;

          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            console.log('3 ---');
            this.handleNafathError(status);
            break;

          default:
            console.log('4 ---');
            this.isSending = false;
            break;
        }
      });
  }

  private addRequest(): void {
    this.publicDataService.addNewRequest(this.publicDataForm.value).subscribe({
      next: (res) => {
        console.log('Success response:', res);
        this.handleSuccessSubmission();
      },
      error: (err) => {
        console.error('Submission error:', err);
        this.handleErrorSubmission();
      }
    });
  }

  private handleNafathError(status: string): void {
    this.nafathService.showAuthenticationError(status);
    this.showLogo = false;
    this.isSending = false;
  }

  private handleSuccessSubmission(): void {
    setTimeout(() => {
      this.sweetAlertService
        .successWithRating(
          this.en === 'en'
            ? 'Request Submitted Successfully'
            : 'تم تقديم الطلب بنجاح',
          this.en === 'en'
            ? `Your request has been received. We will contact you shortly.`
            : `تم استلام الطلب الخاص بك. سنتواصل معك قريبًا.`
        )
        .then(() => {
          this.resetFormAndNavigate();
        })
        .catch((alertError) => {
          console.error('Sweet Alert error:', alertError);
          // Even if alert fails, still navigate
        })
        .finally(() => {
          this.isSending = false;
        });
    }, 2000); // 2 seconds delay
  }

  private handleErrorSubmission(): void {
    this.isSending = false;

    this.sweetAlertService.error(
      this.en === 'en' ? 'Submission Failed' : 'فشل في الإرسال',
      this.en === 'en'
        ? 'An error occurred while submitting your request. Please try again.'
        : 'حدث خطأ أثناء إرسال طلبك. يرجى المحاولة مرة أخرى.',
      this.en === 'en' ? 'OK' : 'موافق'
    );
  }

  private resetFormAndNavigate(): void {
    // Reset form after successful submission
    this.publicDataForm.reset();

    // Navigate with page refresh
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/public-data-request']);
    });
  }
}