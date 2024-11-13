import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { LicenseService } from '../../../services/license.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { EServicesService } from '../../_shared/EServices.service';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { VideoBannerComponent } from '../../_shared/components/video-banner/video-banner.component';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';

@Component({
  standalone: true,
  imports: [
    TextInputModernComponent2,
    ReactiveFormsModule,
    FormsModule,
    VideoBannerComponent,
    DropdownComponent,
    DropdownInputComponent,
    CheckboxInputComponent,
  ],
  selector: 'app-license-request-form',
  templateUrl: './license-request-form.component.html',
  styleUrls: ['./license-request-form.component.scss'],
})
export class LicenseRequestFormComponent implements OnInit {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser: boolean = false;
  form!: FormGroup;
  serviceData: any[] = [];
  filterdService: any[] = [];
  title: string = this.en === 'en' ? 'Request a License' : 'طلب رخصة';

  constructor(
    private fb: FormBuilder,
    private service: LicenseService,
    private sweetAlertService: SweetAlertService,
    private eService: EServicesService,
    private router: Router
  ) {
    this.form = this.fb.group({
      licenseCategoryId: ['', Validators.required],
      companyName: ['', Validators.required],
      commercialRegisterNumber: [
        '',
        [Validators.required, Validators.maxLength(10)],
      ],
      fullName: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],

      // Confirmation Checkboxes
      agreement: [false],
      certifyData: [false],
    });
  }

  ngOnInit() {
    this.loadLicenseCategories();
  }

  licenseOptions: { value: string; label: string }[] = [];

  loadLicenseCategories() {
    this.eService.getEservice().subscribe((data: any) => {
      this.serviceData = data;
      this.filterServiceData();
    });
  }

  filterServiceData() {
    this.filterdService = this.serviceData.filter(
      (service: any) => service.category
    );

    this.licenseOptions = this.filterdService.map((catgory) => ({
      value: catgory.id,
      label: this.en === 'en' ? catgory.serviceTitle : catgory.serviceTitleAr,
    }));
  }

  onSubmit() {
    if (this.form.valid) {
      const phoneNumber = this.form.get('mobileNumber')?.value;

      this.sweetAlertService
        .verifyOtp(
          'OTP Verification',
          'Please enter the OTP sent to your device to complete the submission.',
          phoneNumber
        )
        .then(() => {
          // console.log('OTP verification completed ---');
          this.postRequest();
        })
        .catch((error: any) => {
          console.error('OTP verification failed:', error);
          // Handle the error, maybe show a message to the user
        });
    }
  }

  postRequest() {
    const formValue = this.form.value;
    const selectedCategoryId = formValue.licenseCategoryId;

    const selectedCategory = this.filterdService.find(
      (service: any) => service.id === selectedCategoryId
    );

    const payload = {
      ...formValue,
      licenseCategoryNameAr: selectedCategory.serviceTitleAr,
      licenseCategoryName: selectedCategory.serviceTitle,
    };

    this.service.postLicenseForm(payload).subscribe({
      next: () => {
        this.router.navigate(['/services']);

        this.sweetAlertService.successWithRating(
          this.en == 'en'
            ? 'Request Submitted Successfully'
            : 'تم تقديم الطلب بنجاح',
          this.en == 'en'
            ? 'Your request has been received. We will contact you shortly with further details.'
            : 'تم استلام طلب الرخصة الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.'
        );
        this.form.reset();
      },
      error: (err: any) => {
        console.error(err);
      },
    });
  }

  rating() {}
}
