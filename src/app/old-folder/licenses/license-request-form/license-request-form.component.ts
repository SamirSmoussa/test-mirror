import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Meta, Title } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { Router } from "@angular/router";
import { LicenseService } from "../../../../old_services/license.service";
import { UrlService } from "../../../core/services/url.service";
import { CheckboxInputComponent } from "../../../_shared/_forms/checkbox-input/checkbox-input.component";
import { DropdownInputComponent } from "../../../_shared/_forms/dropdown-input/dropdown-input.component";
import { TextInputModernComponent2 } from "../../../_shared/_forms/text-input-modern2/text-input-modern.component2";
import { SweetAlertService } from "../../../_shared/_services/sweet-alert.service";
import { VideoBannerComponent } from "../../../_shared/components/video-banner/video-banner.component";
import { EServicesService } from "../../../core/services/EServices.service";

@Component({
  selector: 'app-license-request-form',
  templateUrl: './license-request-form.component.html',
  styleUrls: ['./license-request-form.component.scss'],
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, RouterModule, VideoBannerComponent, DropdownInputComponent, TextInputModernComponent2, CheckboxInputComponent]
})
export class LicenseRequestFormComponent implements OnInit {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;
  form!: FormGroup;
  serviceData: any[] = [];
  filterdService: any[] = [];
  title: string = this.en === 'en' ? 'Request a License' : 'طلب رخصة';

  constructor(
    private fb: FormBuilder,
    private service: LicenseService,
    private sweetAlertService: SweetAlertService,
    private eService: EServicesService,
    private router: Router,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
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
    this.setMetaTags();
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

  rating() { }

  setMetaTags() {
    const title = this.en === 'en' ? 'SWA | Request a License' : 'الهيئة السعودية للمياه | طلب رخصة';
    const description = this.en === 'en' ? 'Request a License' : 'طلب رخصة';
    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({ rel: 'canonical', href: this.urlService.fullUrl });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Request a License'
          : 'الهيئة السعودية للمياه, SWA, طلب رخصة',
    });

    this.metaService.updateTag({ name: 'description', content: description });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    // Set Twitter card meta tags
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'twitter:title', content: description });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });
  }
}
