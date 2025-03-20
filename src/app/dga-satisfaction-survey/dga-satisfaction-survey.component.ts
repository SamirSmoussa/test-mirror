import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SatisfactionSurveyService } from '../_shared/_services/satisfaction-survey.service';
import { DgaStarRatingComponent } from '../dga-star-rating/dga-star-rating.component';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectorRef, Inject, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CheckboxInputComponent } from '../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaPageContainerComponent } from '../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { Meta, Title } from '@angular/platform-browser';
import { finalize, take } from 'rxjs';
import { UrlService } from '../../services/url.service';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { VisitPresidentRequest } from '../_shared/_models/visit-president-request';
import { CompaniesService } from '../_shared/_services/companies.service';
import { NafathService } from '../_shared/_services/nafath.service';
import { SaudiCitiesService } from '../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../_shared/_services/sweet-alert.service';
import { VisitPresidentService } from '../_shared/_services/visit-president.service';
import { IPreviousRoutes, ILink } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { TarasulDocumentStatusService } from '../_shared/_services/tarasul-document-status.service';
import { TarasulDocumentRequest } from '../_shared/_models/tarasul-document-request.interface';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { DgaLoaderComponent } from '../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaToasterService } from '../_shared/_dga-toaster/services/dga-toaster.service';
import { start } from 'repl';
import { DatePickerComponent } from '../_shared/_forms/date-picker/date-picker.component';
import { RadioInputComponent } from '../_shared/_forms/radio-input/radio-input.component';
import { InputWithDropdownComponent } from '../_shared/_forms/input-with-dropdown/input-with-dropdown.component';


@Component({
  selector: 'app-dga-satisfaction-survey',
  templateUrl: './dga-satisfaction-survey.component.html',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, DgaStarRatingComponent, DgaLoaderComponent, InputWithDropdownComponent, RadioInputComponent, DatePickerComponent, RouterModule, DgaPageContainerComponent, TextInputModernComponent2, DropdownInputComponent, FileDropzoneComponent, CheckboxInputComponent, FormsModule, ReactiveFormsModule],
})
export class DgaSatisfactionSurveyComponent implements OnInit {
  en = $localize`:@@en:en`;
  language = this.en == 'en' ? 'en' : 'ar';

  surveyForm: FormGroup;
  loading = true;
  isSubmitting = false;
  surveyExpired = false;
  surveyCompleted = false;
  referenceId = '';
  surveyToken: string | null = null;

  serviceTypeOptions = [
    { value: 1, label: this.en == 'en' ? 'Escalation (Complaint)' : 'شكوى', labelEn: 'Escalation (Complaint)', labelAr: 'شكوى' },
    { value: 2, label: this.en == 'en' ? 'Violation' : 'بلاغ', labelEn: 'Violation', labelAr: 'بلاغ' }
  ];

  previousRoutes: IPreviousRoutes[] = [
    {
      title: { en: 'Home', ar: 'الرئيسية' },
      link: { path: '/home' }
    }
  ];

  pageName: ILocalizedItem = {
    en: 'Satisfaction Survey',
    ar: 'استبيان رضا العملاء'
  };


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private surveyService: SatisfactionSurveyService,
    private location: Location
  ) {
    this.surveyForm = this.fb.group({
      serviceType: [null, [Validators.required, Validators.pattern(/^[1-2]$/)]],
      speedRating: [0, [Validators.required, Validators.min(1), Validators.max(5), Validators.pattern(/^[1-5]$/)]],
      qualityRating: [0, [Validators.required, Validators.min(1), Validators.max(5), Validators.pattern(/^[1-5]$/)]],
      overallRating: [0, [Validators.required, Validators.min(1), Validators.max(5), Validators.pattern(/^[1-5]$/)]],
      qualityFeedback: ['', [Validators.maxLength(1000), this.noHtmlValidator(), this.noSqlInjectionValidator()]],
      feedback: ['', [Validators.maxLength(1000), this.noHtmlValidator(), this.noSqlInjectionValidator()]]
    });

  }

  ngOnInit(): void {
    // Get the token from the URL
    this.route.queryParams.subscribe(params => {
      this.surveyToken = params['token'];

      if (!this.surveyToken) {
        this.location.replaceState('/');
        window.location.reload();
        return;
      }

      this.verifySurveyToken();
    });

    this.surveyForm.get('qualityRating')?.valueChanges.subscribe(value => {
      const qualityFeedbackControl = this.surveyForm.get('qualityFeedback');
      if (value >= 1 && value <= 3) {
        qualityFeedbackControl?.setValidators(Validators.required);
      } else {
        qualityFeedbackControl?.clearValidators();
      }
      qualityFeedbackControl?.updateValueAndValidity();
    });
  }

  verifySurveyToken(): void {
    if (!this.surveyToken) return;

    this.loading = true;
    this.surveyService.verifySurveyToken(this.surveyToken).subscribe({
      next: (response) => {
        if (response.isValid) {
          this.referenceId = response.referenceId;

          // If the service type is already known, set it
          if (response.serviceType) {
            this.surveyForm.get('serviceType')?.setValue(response.serviceType);
          }
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error verifying survey token:', error);

        if (error.status === 400) {
          // Check if expired or already completed
          if (error.error?.message?.includes('expired')) {
            this.surveyExpired = true;
          } else if (error.error?.message?.includes('completed')) {
            this.surveyCompleted = true;
          }
        }

        this.loading = false;
      }
    });
  }

  getServiceTypeLabel(value: number | null): string {
    if (!value) return '';
    const option = this.serviceTypeOptions.find(opt => opt.value === value);
    return option ? (this.en === 'en' ? option.labelEn : option.labelAr) : '';
  }

  submitSurvey(): void {
    if (this.surveyForm.invalid || !this.surveyToken) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.surveyForm.controls).forEach(key => {
        const control = this.surveyForm.get(key);
        control?.markAsTouched();
      });
      return;
    }

    const formData = this.surveyForm.value;

    this.isSubmitting = true;
    this.surveyService.submitSurvey(this.surveyToken, formData).subscribe({
      next: (response) => {
        console.log('Survey submitted successfully:', response);
        this.surveyCompleted = true;
        this.isSubmitting = false;
      },
      error: (error) => {
        console.error('Error submitting survey:', error);

        // Handle specific error cases
        if (error.status === 400) {
          if (error.error?.message?.includes('expired')) {
            this.surveyExpired = true;
          } else if (error.error?.message?.includes('completed')) {
            this.surveyCompleted = true;
          }
        }

        this.isSubmitting = false;

        // You might want to add a toast/notification here for general errors
      }
    });
  }

  conditionalValidator(predicate: () => boolean, validator: ValidatorFn): ValidatorFn {
    return (control: AbstractControl) => {
      if (predicate()) {
        return validator(control);
      }
      return null;
    };
  }

  noHtmlValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }
      // Check for HTML tags
      const htmlPattern = /<[^>]*>/;
      return htmlPattern.test(value) ? { html: true } : null;
    };
  }

  noSqlInjectionValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }
      // Check for common SQL injection patterns
      const sqlPattern = /('|--|;|\/\*|\*\/|xp_|sp_|exec|UNION|SELECT|INSERT|UPDATE|DELETE|DROP|ALTER)/i;
      return sqlPattern.test(value) ? { sqlInjection: true } : null;
    };
  }

}