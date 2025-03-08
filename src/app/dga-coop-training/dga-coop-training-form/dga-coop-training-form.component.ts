import { trigger, state, style, transition, animate } from '@angular/animations';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { Meta, Title } from '@angular/platform-browser';
import { finalize, take } from 'rxjs';
import { UrlService } from '../../../services/url.service';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { VisitPresidentRequest } from '../../_shared/_models/visit-president-request';
import { CompaniesService } from '../../_shared/_services/companies.service';
import { NafathService } from '../../_shared/_services/nafath.service';
import { SaudiCitiesService } from '../../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { VisitPresidentService } from '../../_shared/_services/visit-president.service';
import { IPreviousRoutes, ILink } from '../../_shared/components/page-container/IPreviousRoutes.interface';
import { TarasulDocumentStatusService } from '../../_shared/_services/tarasul-document-status.service';
import { TarasulDocumentRequest } from '../../_shared/_models/tarasul-document-request.interface';
import { MetaTagsService } from '../../_shared/_services/meta-tags.service';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaToasterService } from '../../_shared/_dga-toaster/services/dga-toaster.service';
import { start } from 'repl';
import { DatePickerComponent } from '../../_shared/_forms/date-picker/date-picker.component';
import { RadioInputComponent } from '../../_shared/_forms/radio-input/radio-input.component';
import { InputWithDropdownComponent } from '../../_shared/_forms/input-with-dropdown/input-with-dropdown.component';

@Component({
  selector: 'app-dga-coop-training-form',
  standalone: true,
  imports: [CommonModule, DgaLoaderComponent, InputWithDropdownComponent, RadioInputComponent, DatePickerComponent, RouterModule, DgaPageContainerComponent, TextInputModernComponent2, DropdownInputComponent, FileDropzoneComponent, CheckboxInputComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './dga-coop-training-form.component.html',
  styleUrl: './dga-coop-training-form.component.scss',
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})

export class DgaCoopTrainingFormComponent {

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
      ? 'Apply for Cooperative Training'
      : 'التقديم على التدريب التعاوني';
  showLogo = false;

  headerContent: ILocalizedItem = {
    en: 'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.',
    ar: 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه، والاستعلام عن حالة الطلب ومتابعة تفاصيله بكل سهولة.',
  };

  description: ILocalizedItem = {
    en: 'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.',
    ar: 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه، والاستعلام عن حالة الطلب ومتابعة تفاصيله بكل سهولة.',
  };

  keywords: ILocalizedItem = {
    en: 'Co-op training, water sector internship, practical skills development, student training program, professional mentorship, industry experience',
    ar: 'التدريب التعاوني، التدريب الداخلي في قطاع المياه، تطوير المهارات العملية، برنامج تدريب الطلاب، الإرشاد المهني، الخبرة في الصناعة'
  };

  isBodyOverlapped: boolean = true;
  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
    {
      title: {
        en: 'Cooperative Training Request',
        ar: 'طلب تدريب تعاوني',
      }, link: { path: '/request-coop-training-program' }
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Apply for Cooperative Training',
    ar: "التقديم على التدريب التعاوني"
  };


  form!: FormGroup;

  provinces: { value: string; label: string }[] = [];
  UniversityMajorList: { value: string; label: string }[] = [];
  UniversityNameList: { value: string; label: string }[] = [];
  TrainingFieldList: { value: string; label: string }[] = [];
  genderOptions = [
    { value: true, labelEn: 'Male', labelAr: 'ذكر' },
    { value: false, labelEn: 'Female', labelAr: 'أنثى' }
  ];
  UniversityQualificationOptions = [
    { value: 'Diploma', labelEn: 'Diploma', labelAr: 'دبلوم' },
    { value: 'Bachelor', labelEn: 'Bachelor', labelAr: 'بكالوريوس' },
    { value: 'Master', labelEn: 'Master', labelAr: 'ماجستير' },
    { value: 'PhD', labelEn: 'PhD', labelAr: 'دكتوراه' }

  ]
  gpaScales = [
    { value: 4, labelEn: 'out of 4', labelAr: 'من 4' },
    { value: 5, labelEn: 'out of 5', labelAr: 'من 5' },
    { value: 100, labelEn: 'out of 100', labelAr: 'من 100' }
  ];



  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private nafathService: NafathService,
    private metaService: MetaTagsService,
    private titleService: Title,
    private urlService: UrlService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private toastr: DgaToasterService

  ) {
    this.isBrowser = isPlatformBrowser(platformId);

    this.initializeForm();

  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );

    this.loadConstants();
  }


  loadConstants() {
    // allProvinces
    const allProvinces = this.saudiCitiesService.getProvinces();
    this.provinces = allProvinces.map((province) => ({
      value: province.code,
      label: this.en === 'en' ? province.nameEn : province.nameAr,
    }));


    // UniversityNameList
    this.UniversityNameList = [
      { value: 'KSU', label: this.en == 'en' ? 'King Saud University' : 'جامعة الملك سعود' },
      { value: 'KAU', label: this.en == 'en' ? 'King Abdulaziz University' : 'جامعة الملك عبدالعزيز' },
      { value: 'KFUPM', label: this.en == 'en' ? 'King Fahd University of Petroleum and Minerals' : 'جامعة الملك فهد للبترول والمعادن' },
      { value: 'KKU', label: this.en == 'en' ? 'King Khalid University' : 'جامعة الملك خالد' },
      { value: 'KFU', label: this.en == 'en' ? 'King Faisal University' : 'جامعة الملك فيصل' },
      { value: 'IMAMU', label: this.en == 'en' ? 'Imam Muhammad Ibn Saud Islamic University' : 'جامعة الإمام محمد بن سعود الإسلامية' },
      { value: 'IAU', label: this.en == 'en' ? 'Imam Abdulrahman Bin Faisal University' : 'جامعة الإمام عبدالرحمن بن فيصل' },
      { value: 'PNU', label: this.en == 'en' ? 'Princess Nourah bint Abdulrahman University' : 'جامعة الأميرة نورة بنت عبدالرحمن' },
      { value: 'QU', label: this.en == 'en' ? 'Qassim University' : 'جامعة القصيم' },
      { value: 'TU', label: this.en == 'en' ? 'Taif University' : 'جامعة الطائف' },
      { value: 'JU', label: this.en == 'en' ? 'University of Jeddah' : 'جامعة جدة' },
      { value: 'UQU', label: this.en == 'en' ? 'Umm Al-Qura University' : 'جامعة أم القرى' },
      { value: 'NU', label: this.en == 'en' ? 'Najran University' : 'جامعة نجران' },
      { value: 'TU', label: this.en == 'en' ? 'University of Tabuk' : 'جامعة تبوك' },
      { value: 'JU', label: this.en == 'en' ? 'Jazan University' : 'جامعة جازان' },
      { value: 'SU', label: this.en == 'en' ? 'Shaqra University' : 'جامعة شقراء' },
      { value: 'HAU', label: this.en == 'en' ? 'University of Hail' : 'جامعة حائل' },
      { value: 'UH', label: this.en == 'en' ? 'Hafr Al-Batin University' : 'جامعة حفر الباطن' },
      { value: 'NBU', label: this.en == 'en' ? 'Northern Border University' : 'جامعة الحدود الشمالية' },
      { value: 'SEU', label: this.en == 'en' ? 'Prince Sattam Bin Abdulaziz University' : 'جامعة الأمير سطام بن عبدالعزيز' },
      { value: 'MU', label: this.en == 'en' ? 'Majmaah University' : 'جامعة المجمعة' },
      { value: 'KBU', label: this.en == 'en' ? 'University of Bisha' : 'جامعة بيشة' },
      { value: 'UJ', label: this.en == 'en' ? 'Saudi Electronic University' : 'الجامعة السعودية الإلكترونية' },
      { value: 'KAUST', label: this.en == 'en' ? 'King Abdullah University of Science and Technology' : 'جامعة الملك عبدالله للعلوم والتقنية' },
      { value: 'MBSC', label: this.en == 'en' ? 'Prince Mohammad Bin Salman College' : 'كلية محمد بن سلمان للأعمال' },
      { value: 'ALFAISAL', label: this.en == 'en' ? 'Alfaisal University' : 'جامعة الفيصل' },
      { value: 'EFFAT', label: this.en == 'en' ? 'Effat University' : 'جامعة عفت' },
      { value: 'DAR_ALULOOM', label: this.en == 'en' ? 'Dar Al Uloom University' : 'جامعة دار العلوم' },
      { value: 'PSU', label: this.en == 'en' ? 'Prince Sultan University' : 'جامعة الأمير سلطان' },
      { value: 'OTHER', label: this.en == 'en' ? 'Other' : 'أخرى' }
    ];
    // TrainingFieldList
    this.UniversityMajorList = [
      { value: 'COMP_SCI', label: this.en == 'en' ? 'Computer Science' : 'علوم الحاسب' },
      { value: 'COMP_ENG', label: this.en == 'en' ? 'Computer Engineering' : 'هندسة الحاسب' },
      { value: 'IT', label: this.en == 'en' ? 'Information Technology' : 'تقنية المعلومات' },
      { value: 'IS', label: this.en == 'en' ? 'Information Systems' : 'نظم المعلومات' },
      { value: 'AI', label: this.en == 'en' ? 'Artificial Intelligence' : 'الذكاء الاصطناعي' },
      { value: 'CYBER_SEC', label: this.en == 'en' ? 'Cybersecurity' : 'الأمن السيبراني' },
      { value: 'DATA_SCI', label: this.en == 'en' ? 'Data Science' : 'علوم البيانات' },
      { value: 'SOFTWARE_ENG', label: this.en == 'en' ? 'Software Engineering' : 'هندسة البرمجيات' },
      { value: 'NET_COMM', label: this.en == 'en' ? 'Networks and Communications' : 'الشبكات والاتصالات' },
      { value: 'CIVIL_ENG', label: this.en == 'en' ? 'Civil Engineering' : 'الهندسة المدنية' },
      { value: 'MECH_ENG', label: this.en == 'en' ? 'Mechanical Engineering' : 'الهندسة الميكانيكية' },
      { value: 'ELEC_ENG', label: this.en == 'en' ? 'Electrical Engineering' : 'الهندسة الكهربائية' },
      { value: 'CHEM_ENG', label: this.en == 'en' ? 'Chemical Engineering' : 'الهندسة الكيميائية' },
      { value: 'PETRO_ENG', label: this.en == 'en' ? 'Petroleum Engineering' : 'هندسة البترول' },
      { value: 'IND_ENG', label: this.en == 'en' ? 'Industrial Engineering' : 'الهندسة الصناعية' },
      { value: 'ENV_ENG', label: this.en == 'en' ? 'Environmental Engineering' : 'الهندسة البيئية' },
      { value: 'ARCH_ENG', label: this.en == 'en' ? 'Architecture Engineering' : 'الهندسة المعمارية' },
      { value: 'MEDICINE', label: this.en == 'en' ? 'Medicine' : 'الطب' },
      { value: 'DENTISTRY', label: this.en == 'en' ? 'Dentistry' : 'طب الأسنان' },
      { value: 'PHARMACY', label: this.en == 'en' ? 'Pharmacy' : 'الصيدلة' },
      { value: 'NURSING', label: this.en == 'en' ? 'Nursing' : 'التمريض' },
      { value: 'MED_SCIENCE', label: this.en == 'en' ? 'Medical Sciences' : 'العلوم الطبية' },
      { value: 'BUSINESS_ADMIN', label: this.en == 'en' ? 'Business Administration' : 'إدارة الأعمال' },
      { value: 'ACCOUNTING', label: this.en == 'en' ? 'Accounting' : 'المحاسبة' },
      { value: 'FINANCE', label: this.en == 'en' ? 'Finance' : 'المالية' },
      { value: 'MARKETING', label: this.en == 'en' ? 'Marketing' : 'التسويق' },
      { value: 'HR', label: this.en == 'en' ? 'Human Resources Management' : 'إدارة الموارد البشرية' },
      { value: 'ECONOMICS', label: this.en == 'en' ? 'Economics' : 'الاقتصاد' },
      { value: 'LAW', label: this.en == 'en' ? 'Law' : 'القانون' },
      { value: 'SHARIA', label: this.en == 'en' ? 'Islamic Law (Sharia)' : 'الشريعة الإسلامية' },
      { value: 'ARABIC', label: this.en == 'en' ? 'Arabic Language' : 'اللغة العربية' },
      { value: 'ENGLISH', label: this.en == 'en' ? 'English Language' : 'اللغة الإنجليزية' },
      { value: 'TRANSLATION', label: this.en == 'en' ? 'Translation' : 'الترجمة' },
      { value: 'EDUCATION', label: this.en == 'en' ? 'Education' : 'التربية' },
      { value: 'PSYCHOLOGY', label: this.en == 'en' ? 'Psychology' : 'علم النفس' },
      { value: 'SOCIOLOGY', label: this.en == 'en' ? 'Sociology' : 'علم الاجتماع' },
      { value: 'MEDIA', label: this.en == 'en' ? 'Media Studies' : 'الإعلام' },
      { value: 'PHYSICS', label: this.en == 'en' ? 'Physics' : 'الفيزياء' },
      { value: 'CHEMISTRY', label: this.en == 'en' ? 'Chemistry' : 'الكيمياء' },
      { value: 'BIOLOGY', label: this.en == 'en' ? 'Biology' : 'الأحياء' },
      { value: 'MATHEMATICS', label: this.en == 'en' ? 'Mathematics' : 'الرياضيات' },
      { value: 'STATISTICS', label: this.en == 'en' ? 'Statistics' : 'الإحصاء' },
      { value: 'GEOLOGY', label: this.en == 'en' ? 'Geology' : 'الجيولوجيا' },
      { value: 'AGRICULTURE', label: this.en == 'en' ? 'Agriculture' : 'الزراعة' },
      { value: 'FOOD_SCI', label: this.en == 'en' ? 'Food Science' : 'علوم الأغذية' },
      { value: 'TOURISM', label: this.en == 'en' ? 'Tourism and Hospitality' : 'السياحة والضيافة' },
      { value: 'PHYSICAL_ED', label: this.en == 'en' ? 'Physical Education' : 'التربية البدنية' },
      { value: 'SPECIAL_ED', label: this.en == 'en' ? 'Special Education' : 'التربية الخاصة' },
      { value: 'ISLAMIC_STUDIES', label: this.en == 'en' ? 'Islamic Studies' : 'الدراسات الإسلامية' },
      { value: 'HISTORY', label: this.en == 'en' ? 'History' : 'التاريخ' },
      { value: 'GEOGRAPHY', label: this.en == 'en' ? 'Geography' : 'الجغرافيا' },
      { value: 'POLITICAL_SCI', label: this.en == 'en' ? 'Political Science' : 'العلوم السياسية' },
      { value: 'PUBLIC_ADMIN', label: this.en == 'en' ? 'Public Administration' : 'الإدارة العامة' },
      { value: 'INTERIOR_DESIGN', label: this.en == 'en' ? 'Interior Design' : 'التصميم الداخلي' },
      { value: 'GRAPHIC_DESIGN', label: this.en == 'en' ? 'Graphic Design' : 'التصميم الجرافيكي' },
      { value: 'ART', label: this.en == 'en' ? 'Art' : 'الفنون' },
      { value: 'WATER_ENG', label: this.en == 'en' ? 'Water Engineering' : 'هندسة المياه' },
      { value: 'URBAN_PLANNING', label: this.en == 'en' ? 'Urban Planning' : 'التخطيط العمراني' },
      { value: 'OTHER', label: this.en == 'en' ? 'Other' : 'أخرى' }
    ];

    this.TrainingFieldList = [
      { value: 'OFFICE', label: this.en == 'en' ? 'Office Training' : 'مكتبي' },
      { value: 'FIELD', label: this.en == 'en' ? 'Field Training' : 'ميداني' }
    ];
  }


  initializeForm() {
    this.form = this.fb.group({
      id: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      nameAr: ['', [Validators.required]],
      nameEn: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      bornDate: ['', [Validators.required]],
      provinces: ['', [Validators.required]],
      sex: ['', [Validators.required]],

      universityQualification: ['', [Validators.required]],
      universityName: ['', [Validators.required]],
      universityDegree: [{ value: '', dropdown: 5 }, [Validators.required]],
      universityDegreeUnit: ['100', [Validators.required]],
      universityMajor: ['', [Validators.required]],
      guraduationDate: ['', [Validators.required]],
      trainingField: ['', [Validators.required]],
      startTrainingDate: ['', [Validators.required]],
      endTrainingDate: ['', [Validators.required]],

      idAtatchment: ['', [Validators.required]],
      academicAttatchment: ['', [Validators.required]],
      universitySpeechAttatchment: ['', [Validators.required]],


    });

  }




  // filter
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


  submet() {
    console.log(this.form.value)
    this.sendForm()

    // if (this.form.valid) {
    //   this.showLogo = true;
    //   this.nafathService
    //     .startNafathAuthentication(this.form.get('id')?.value)
    //     .pipe(
    //       take(1), // Take only the first emission and then complete
    //       finalize(() => {
    //         this.showLogo = false;
    //       })
    //     ).subscribe((status) => {
    //       switch (status) {
    //         case 'COMPLETED':
    //           console.log('Nafath verification completed ---');

    //           break;
    //         case 'CANCELLED':
    //           console.log('2 ---');
    //           break;
    //         case 'EXPIRED':
    //         case 'NOTFOUND':
    //         case 'ERROR':
    //           console.log("kjhgfghjk")
    //           break;

    //         default:
    //           console.log('4 ---');
    //           break;
    //       }
    //     });
    // }


  }

  sendForm() {

    this.sweetAlertService.success(
      this.en === 'en' ? 'Request received successfully' : 'تم استلام الطلب بنجاح',
      this.en === 'en' ? 'Request #234 has been successfully received, you will be notified of the request result on the email attached to the request within 5 days' : 'تم استلام الطلب رقم #234 بنجاح، سيتم إعلامك بنتيجة الطلب على البريد الإلكتروني المرفق في الطلب خلال 5 أيام',
      this.en === 'en' ? 'OK' : 'حسناً'
    );
    this.form.reset();
  }


  checkDate() {
    const startDate = this.form.get('startTrainingDate')?.value;
    const endDate = this.form.get('endTrainingDate')?.value;

    if (startDate && endDate) {
      // Convert to Date objects if they aren't already
      const start = startDate instanceof Date ? startDate : new Date(startDate);
      const end = endDate instanceof Date ? endDate : new Date(endDate);

      // Return true (show error) if end date is the same as or before start date
      return start >= end || end <= start;
    }
    return false; // Don't show error if dates aren't both selected
  }


  checkGpa() {

    const gpa = this.form.get('universityDegree')?.value;
    const scale = gpa.dropdown;

    console.log(gpa, scale)
    if (gpa.value && scale) {
      return gpa.value > scale;
    }
    return false;
  }



}
