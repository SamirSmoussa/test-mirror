import { map, take } from 'rxjs/operators';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CheckboxInputComponent } from '../../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { HttpClient } from '@angular/common/http';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { UrlService } from '../../../../core/services/url.service';
import { Organizational, PublicVisualsService } from '../../services/public-visuals.service';
import { NafathService } from '../../../../_shared/_services/nafath.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { RadioInputComponent } from '../../../../_shared/_forms/radio-input/radio-input.component';
import { response } from 'express';

@Component({
  selector: 'app-survey-form',
  standalone: true,
  imports: [CommonModule,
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
    DgaLoaderComponent,
    RadioInputComponent],
  templateUrl: './survey-form.component.html',
  styleUrl: './survey-form.component.scss'
})
export class SurveyFormComponent {

  en = $localize`:@@en:en`;
  isSending: boolean = false;
  isBrowser?: boolean;
  showLogo = false;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: {
        en: 'Community Participation',
        ar: 'المشاركة المجتمعية'
      }, link: { path: '/community-participation' }
    },
    {
      title: {
        en: 'Public Visuals',
        ar: 'مرئيات العموم',
      }, link: { path: '/public-visuals' }
    },
  ];
  pageName: ILocalizedItem = { en: '', ar: '' };
  title: ILocalizedItem = { en: '', ar: '' };
  form: FormGroup;


  answers: { value: string, labelEn: string, labelAr: string }[] = [
  ]
  headerContent: ILocalizedItem = { en: '', ar: '' };






  allData: Organizational[] = [];
  service: Organizational | null | undefined;
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private metaService: MetaTagsService,
    private urlService: UrlService,
    private publicVisualsService: PublicVisualsService,
    private fb: FormBuilder,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,

  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      identity: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      challenge: ['', Validators.required],
    });

  }


  ngOnInit() {
    // if (this.isBrowser) {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('surveySlug');
      this.loadInitialData(slug);
      this.initializeForm()




    });
  }

  private initializeForm() {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      identity: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      challenge: ['', Validators.required],
    });

    // If you need dynamic form controls for multiple questions:
    if (this.service?.form?.Question) {
      this.service.form.Question.forEach((question, index) => {
        if (index > 0) { // Skip first one since we already have 'challenge'
          this.form.addControl(`challenge_${index}`, this.fb.control('', Validators.required));
        }
      });
    }
  }
  loadInitialData(slug: string | null) {
    console.log("slug:", slug);

    if (!slug) {
      console.warn('No slug provided');
      return;
    }

    this.allData = this.publicVisualsService.organizationalList;
    const foundItem = this.allData.find((item: Organizational) => item.link === slug);
    this.service = foundItem;

    // Clear previous answers
    this.answers = [];

    // For multiple questions, you might want to store answers differently
    if (this.service?.form?.Question) {
      // If you need a combined answers array from all questions
      this.service.form.Question.forEach((question: any) => {
        if (question.answer) {
          question.answer.forEach((item: any) => {
            // Avoid duplicates if answers are shared across questions
            if (!this.answers.find(a => a.value === item.value)) {
              this.answers.push({
                value: item.value,
                labelEn: item.en,
                labelAr: item.ar
              });
            }
          });
        }
      });
    }

    if (foundItem) {
      console.log("Found:", foundItem);
      this.title = foundItem.title;
      this.pageName = foundItem.title;

      if (foundItem && foundItem.desc) {
        this.headerContent = foundItem.desc;
      } else {
        this.headerContent = { en: '', ar: '' }; // or some other default value
      }

      this.showLogo = false;

      let desc = { ar: 'نموذج استبيان ', en: 'Survey Form' };

      this.metaService.setMetaTags(
        {
          en: this.truncateText('Survey ' + this.pageName.en, 35),
          ar: this.truncateText('استبيان ' + this.pageName.ar, 35),
        },
        {
          en: desc.en + ' | ' + this.headerContent.en,
          ar: desc.ar + ' | ' + this.headerContent.ar
        },
        {
          en: 'Saudi Water Authority, SWA, Escalate ,complaints',
          ar: 'الهيئة السعودية للمياه, SWA, شكوى ,تقديم'
        },
        this.en
      );
    } else {
      console.warn("Item not found. Redirecting to 404.");
      this.router.navigate(['/404']);
    }
  }
  truncateText(text: string, maxLength: number): string {
    return text.length <= maxLength ? text : text.slice(0, maxLength).trimEnd() + '...';
  }

  onNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('phoneNumber')?.setValue(input.value);
  }

  onIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('identity')?.setValue(input.value);
  }


  sendSurvey() {
    this.isSending = true;
    this.showLogo = true;
    this.nafathService.startNafathAuthentication(this.form.value.identity).pipe(take(1)).subscribe((status) => {
      switch (status) {
        case 'COMPLETED':
          console.log('Nafath verification completed ---');
          this.submitSurvey();
          console.log('1 ---');
          this.showLogo = false;
          break;
        case 'CANCELLED':
          this.showLogo = false;
          this.isSending = false;
          console.log('2 ---');
          this.onAuthenticationCancelled();
          this.nafathService.showAuthenticationError(status);
          break;
        case 'EXPIRED':
        case 'NOTFOUND':
        case 'ERROR':
          this.showLogo = false;
          this.isSending = false;
          this.nafathService.showAuthenticationError(status);
          console.log('3 ---');
          break;

        default:
          this.showLogo = false;
          this.isSending = false;
          console.log('4 ---');
          break;
      }
    });

  }

  onAuthenticationCancelled() {
    // Handle cancelled authentication
    console.log('Authentication cancelled by user');

    // You can emit an event or call a parent component method here
  }

  submitSurvey() {
    if (this.form.invalid) return;

    this.isSending = true;
    this.showLogo = true;

    const formData = new FormData();
    formData.append('FullName', this.form.value.fullName);
    formData.append('Identity', this.form.value.identity);
    formData.append('PhoneNumber', this.form.value.phoneNumber);
    formData.append('SurveyType', this.service?.SurveyType?.toString() || '0');

    // Add multiple questions and answers
    this.service?.form?.Question?.forEach((question, index) => {
      const challengeKey = index === 0 ? 'challenge' : `challenge_${index}`;
      if (this.form.value[challengeKey]) {
        formData.append(`QuestionsAndAnswers[${index}].Question`, question.Qen);
        formData.append(`QuestionsAndAnswers[${index}].Answer`, this.form.value[challengeKey]);
      }
    });

    this.publicVisualsService.sendSurvey(formData).subscribe({
      next: (res: any) => {
        console.log('Success:', res);
        this.showLogo = false;
        this.isSending = false;
        this.sweetAlertService.successWithRating(
          this.en == 'en'
            ? 'Your survey has been submitted successfully'
            : 'تم تقديم الاستبيان بنجاح',
          this.en == 'en'
            ? 'Thank you for your valuable participation in the survey.'
            : 'شكرًا لمشاركتك القيمة في هذا الاستبيان.'
        ).then(() => {
          this.resetForm();
        })

      },
      error: (err: any) => {
        console.error('Error:', err);
        this.showLogo = false;
        this.isSending = false;
        this.sweetAlertService.error(
          err.error.title,
          err.error.detail,
          this.en === 'en' ? 'OK' : 'موافق'

        ).then(() => {
          this.resetForm();
        })
      }
    });
  }

  resetForm() {
    this.form.reset();
    this.isSending = false;
    this.showLogo = false;

  }

}
