import { HttpClient } from '@angular/common/http';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ILocalizedItem } from '../../../../src/app/_shared/_models/ILocalizedItem.interface';
import { OpenDataService } from '../../../../src/app/_shared/_services/opendata.service';
import { SweetAlertService } from '../../../../src/app/_shared/_services/sweet-alert.service';
import { IPreviousRoutes } from '../../../../src/app/_shared/components/page-container/IPreviousRoutes.interface';
import { UrlService } from '../../../../src/services/url.service';
import { EventService } from '../../_shared/_services/event-service.service';
import { MetaTagsService } from '../../../../src/app/_shared/_services/meta-tags.service';
import { countries } from '../../../../src/app/_shared/_models/countries-list';
import {
  AcademicQualification,
  WaterResearchDTO,
} from '../../../../src/app/_shared/_models/event.interface';
import { CommonModule } from '@angular/common';
import { EventEmitter } from 'stream';
import { DgaPageContainerComponent } from "../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { TextInputModernComponent2 } from "../../_shared/_forms/text-input-modern2/text-input-modern.component2";
import { DropdownInputComponent } from "../../_shared/_forms/dropdown-input/dropdown-input.component";
import { FileDropzoneComponent } from "../../_shared/_forms/file-dropzone/file-dropzone.component";
import { CheckboxInputComponent } from "../../_shared/_forms/checkbox-input/checkbox-input.component";

@Component({
  selector: 'app-dga-event-form',
  templateUrl: './dga-event-form.component.html',
  styleUrls: ['./dga-event-form.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, TextInputModernComponent2, DropdownInputComponent, FileDropzoneComponent, CheckboxInputComponent, FormsModule, ReactiveFormsModule]
})
export class DgaEventFormComponent {
  isBrowser?: boolean;
  showLogo = true;
  eventForm: FormGroup;
  en: string = $localize`:@@en:en`;
  dataAccuracyChecked: boolean = false;
  isSending: boolean = false;
  FieldsOfInterest = [
    {
      id: 0,
      title: {
        en: 'Sustainability and Advanced Materials',
        ar: 'الاستدامة والمواد المتقدمة',
      },
    },
    {
      id: 1,
      title: {
        en: 'Renewable and Clean Energy',
        ar: 'الطاقة المتجددة والنظيفة',
      },
    },
    {
      id: 2,
      title: { en: 'Process Innovation', ar: 'ابتكار العمليات' },
    },
    {
      id: 3,
      title: { en: 'Circular Economy', ar: 'الاقتصاد الدائري' },
    },
  ];

  previousParticipated = [
    {
      id: 1,
      title: { en: 'Yes', ar: 'نعم' },
    },
    {
      id: 0,
      title: { en: 'No', ar: 'لا' },
    },
  ];

  // List with titles in English and Arabic
  qualificationsList = [
    {
      value: AcademicQualification.PhD,
      label: this.en == 'en' ? 'PhD' : 'دكتوراه',
    },
    {
      value: AcademicQualification.MS,
      label: this.en == 'en' ? "Master's Degree" : 'ماستر',
    },
    {
      value: AcademicQualification.Bachelor,
      label: this.en == 'en' ? "Bachelor's Degree" : 'بكالوريوس',
    },
    {
      value: AcademicQualification.Engineer,
      label: this.en == 'en' ? 'Engineer' : 'مهندس',
    },
  ];

  // list of countries
  countriesList = countries;

  isBodyOverlapped: boolean = true;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: {
        en: 'Water Research Community Event',
        ar: 'فعالية مجتمع أبحاث المياه',
      },
      link: { path: '/event/water-research-community' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Register for a Water Research Community Event',
    ar: 'التسجيل في فعالية مجتمع أبحاث المياه',
  };
  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA, Water Research, Water Conservation, Research Community',
    ar: 'الهيئة السعودية للمياه, SWA, أبحاث المياه, الحفاظ على المياه, مجتمع البحث',
  };
  description: ILocalizedItem = {
    en: 'Join the Water Research Community Event to explore the latest trends in water research and conservation.',
    ar: 'انضم إلى فعالية مجتمع أبحاث المياه لاستكشاف أحدث الاتجاهات في أبحاث المياه والحفاظ عليها.',
  };
  selectedInterests: number[] = [];

  //dropdown list
  entities: { value: string; label: string }[] = [];
  importance: { value: string; label: string }[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private titleService: Title,
    private http: HttpClient,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private metaService: MetaTagsService,
    private opendDtaServices: OpenDataService,
    private sweetAlertService: SweetAlertService,
    private eventService: EventService
  ) {
    this.eventForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.maxLength(50)]],
      phoneNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          Validators.pattern('^05[0-9]{8}$'),
        ],
      ],
      email: ['', [Validators.required, Validators.email]],
      gender: [1, [Validators.required]],
      organization: ['', [Validators.required, Validators.maxLength(250)]],
      jobTitle: ['', [Validators.required, Validators.maxLength(250)]],
      qualification: ['', [Validators.required]],
      nationality: ['', [Validators.required, Validators.maxLength(250)]],
      interestFields: [null, [Validators.required]],
      experience: ['', [Validators.required, Validators.maxLength(250)]],
      attachmentFile: [''],
      previousParticipated: ['', [Validators.required]],
    });
  }

  toggleInterest(id: number): void {
    if (this.selectedInterests.includes(id)) {
      this.selectedInterests = this.selectedInterests.filter(
        (item) => item !== id
      );
    } else {
      this.selectedInterests.push(id);
    }
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.en
    );
  }

  submit() {
    this.isSending = true;
    this.eventForm.value.interestFields = this.selectedInterests;
    let research: WaterResearchDTO = {
      ...this.eventForm.value,
    };

    this.eventService.submit(research).subscribe({
      next: () => {
        this.successMsg();
      },
      error: (error) => {
        this.isSending = false;
        this.errorMsg();
      },
    });
  }

  successMsg() {
    this.sweetAlertService
      .successWithRating(
        this.en == 'en' ? 'Registered Successfully' : 'تم التسجيل بنجاح',
        this.en == 'en' ? `We will contact you soon.` : `سنتواصل معك قريبًا.`
      )
      .then(() => {
        this.router.navigate(['/event/water-research-community']);
      });
  }
  errorMsg() {
    this.sweetAlertService.error(
      this.en === 'en' ? 'Alert' : 'تنبيه',
      this.en === 'en' ? 'Error occured!' : 'حدث خطأ!',
      this.en === 'en' ? 'Ok' : 'موافق'
    );
  }
}
