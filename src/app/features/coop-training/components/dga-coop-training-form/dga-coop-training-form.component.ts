import { catchError, finalize, forkJoin, map, of, take, tap } from 'rxjs';
import { trigger, state, style, transition, animate } from "@angular/animations";
import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, Inject, PLATFORM_ID, ChangeDetectorRef } from "@angular/core";
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from "@angular/forms";
import { Title } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { Router } from "@angular/router";
import { UrlService } from "../../../../core/services/url.service";
import { DgaToasterService } from "../../../../_shared/_dga-toaster/services/dga-toaster.service";
import { CheckboxInputComponent } from "../../../../_shared/_forms/checkbox-input/checkbox-input.component";
import { DatePickerComponent } from "../../../../_shared/_forms/date-picker/date-picker.component";
import { DropdownInputComponent } from "../../../../_shared/_forms/dropdown-input/dropdown-input.component";
import { FileDropzoneComponent } from "../../../../_shared/_forms/file-dropzone/file-dropzone.component";
import { InputWithDropdownComponent } from "../../../../_shared/_forms/input-with-dropdown/input-with-dropdown.component";
import { RadioInputComponent } from "../../../../_shared/_forms/radio-input/radio-input.component";
import { TextInputModernComponent2 } from "../../../../_shared/_forms/text-input-modern2/text-input-modern.component2";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { NafathService } from "../../../../_shared/_services/nafath.service";
import { SaudiCitiesService } from "../../../../_shared/_services/saudi-cities.service";
import { SweetAlertService } from "../../../../_shared/_services/sweet-alert.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaLoaderComponent } from "../../../../_shared/dga-components/dga-loader/dga-loader.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { CooperativeTrainingRequest, CoopTrainingService } from "../../services/coop-training.service";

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
    ar: 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه.',
  };

  description: ILocalizedItem = {
    en: 'This service allows beneficiaries to apply for cooperative training at the Saudi Water Authority, and to inquire about the status of their application and follow up on its details with ease.',
    ar: 'تتيح هذه الخدمة للمستفيدين التقديم على طلب تدريب تعاوني لدى الهيئة السعودية للمياه.',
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
  LocationList: { value: string; label: string }[] = [];
  genderOptions: { value: string, labelEn: string, labelAr: string }[] = [
  ];
  UniversityQualificationOptions: { value: string, labelEn: string, labelAr: string }[] = [
  ]
  gpaScales = [
    { value: 4, labelEn: 'out of 4', labelAr: 'من 4' },
    { value: 5, labelEn: 'out of 5', labelAr: 'من 5' },
    { value: 100, labelEn: 'out of 100', labelAr: 'من 100' }
  ];

  gradeFromApi = [

    { id: 1, name: 4 },


    { id: 2, name: 5 },


    { id: 3, name: 100 }
  ]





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
    private toastr: DgaToasterService,
    private coopTrainingService: CoopTrainingService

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

    // this.loadConstants();


    //Enabled the console.log for testing, Ahmed please remove the console.log or comment out the code
    //Get All Sectors - language can be 1 (Arabic) or 2 (English)
    // this.coopTrainingService.getSectors(1).subscribe(
    //   {
    //     next: (response) => response.forEach((sector: any) => {
    //       this.TrainingFieldList.push({ value: sector.id, label: sector.name });
    //     }),
    //     error: (error) => console.error('Error fetching Sectors:', error)
    //   }
    // )

    this.loadInitialData()
    //Get All Departments - Sector ID to be passed from Sectors lookup & language can be 1 (Arabic) or 2 (English)
    // this.coopTrainingService.getAllDepartments(1, 1).subscribe(
    //   (response) => console.log('Departments response:', response),
    //   (error) => console.error('Error fetching Departments:', error)
    // );

    // Get All Genders - language can be 1 (Arabic) or 2 (English)


    //Get All Universities - language can be 1 (Arabic) or 2 (English)


    //Get All GPA Types - language can be 1 (Arabic) or 2 (English)
    // this.coopTrainingService.getGPATypes(1).subscribe(
    //   (response) => console.log('GPA Type response:', response),
    //   (error) => console.error('Error fetching GPA Types:', error)
    // );




    //This will create a dummy file to test
    const dummyFileContent = 'Test file content';
    const academicRegistryBlob = new Blob([dummyFileContent], { type: 'application/pdf' });
    const academicLetterBlob = new Blob([dummyFileContent], { type: 'application/pdf' });
    // Convert Blob to File object
    const academicRegistryFile = new File([academicRegistryBlob], 'academic-registry.pdf', { type: 'application/pdf' });
    const academicLetterFile = new File([academicLetterBlob], 'academic-letter.pdf', { type: 'application/pdf' });
    // Create dummy training request data
    const trainingData: CooperativeTrainingRequest = {
      requesterNameAr: 'احمعد', //Mandatory
      requesterNameEn: 'Ahmed Rashidi', //Mandatory
      requesterIdentityId: 1065206870, //Mandatory
      requesterBirthday: '01-11-2000', // MM-DD-YYYY - Mandatory
      requesterPhoneNumber: '0501234567', //Mandatory
      requesterEmail: 'test@swa.com', //Mandatory
      universityQualificationId: 1, //Mandatory
      specializationId: 1, //Mandatory
      requiredTrainingAreaId: 1, // Mandatory
      LocationID: 1, // Mandatory
      universityId: 1, //Mandatory
      // otherUniversity: 'Other University Name', //Optional - to be passed only if university id is 187(Undefined)
      gpatypeId: 1, //Mandatory
      gpa: '3.75', //Mandatory
      areaId: 2, //Mandatory
      genderId: 1, //Mandatory
      startTrainingDate: '05-22-2025', // MM-DD-YYYY - Mandatory
      endTrainingDate: '06-22-2025', // MM-DD-YYYY - Mandatory
      graduationDate: '05-10-2025', // MM-DD-YYYY - Mandatory
      academicRegistryAttachment: academicRegistryFile, //Mandatory
      academicLetterAttachment: academicLetterFile // Mandatory
    };

    // This will submit the dummy form data

    //   this.coopTrainingService.saveCooperativeTraining(trainingData).subscribe(
    //   (response) => console.log('Response:', response),
    //   (error) => console.error('Error submitting the form:', error)
    // );


  }

  loadInitialData() {
    this.showLogo = true;

    const apiCalls = [
      // Load all cities
      this.coopTrainingService.getAllCities().pipe(
        tap((response) => response.forEach((city: any) => {
          this.provinces.push({ value: city.id, label: city.name });
        })),
        catchError((error) => {
          console.error('Error fetching Cities:', error);
          return of(null);
        })
      ),

      // Load all genders
      this.coopTrainingService.getAllGender().pipe(
        tap((response) => response.forEach((gender: any) => {
          this.genderOptions.push({ value: gender.id, labelEn: gender.name, labelAr: gender.name });
        })),
        catchError((error) => {
          console.error('Error fetching Genders:', error);
          return of(null);
        })
      ),

      // Load all universities
      this.coopTrainingService.getAllUniversities().pipe(
        tap((response) => response.forEach((university: any) => {
          this.UniversityNameList.push({ value: university.id, label: university.name });
        })),
        catchError((error) => {
          console.error('Error fetching Universities:', error);
          return of(null);
        })
      ),

      // Load all qualifications
      this.coopTrainingService.getQualifications().pipe(
        tap((response) => response.forEach((qualification: any) => {
          this.UniversityQualificationOptions.push({
            value: qualification.id,
            labelEn: qualification.name,
            labelAr: qualification.name
          });
        })),
        catchError((error) => {
          console.error('Error fetching Qualifications:', error);
          return of(null);
        })
      ),

      // Load all required training list
      this.coopTrainingService.getRequiredTrainingList().pipe(
        tap((response) => response.forEach((sector: any) => {
          this.TrainingFieldList.push({ value: sector.id, label: sector.name });
        })),
        catchError((error) => {
          console.error('Error fetching Training Fields:', error);
          return of(null);
        })
      ),

      // Load all required training list
      this.coopTrainingService.getLocation().pipe(
        tap((response) => response.forEach((sector: any) => {
          this.LocationList.push({ value: sector.id, label: sector.name });
        })),
        catchError((error) => {
          console.error('Error fetching Training Fields:', error);
          return of(null);
        })
      ),

      // Load all specializations
      this.coopTrainingService.getSpecialization().pipe(
        tap((response) => response.forEach((sector: any) => {
          this.UniversityMajorList.push({ value: sector.id, label: sector.name });
        })),
        catchError((error) => {
          console.error('Error fetching Specializations:', error);
          return of(null);
        })
      )
    ];

    // Wait for all API calls to complete
    forkJoin(apiCalls).subscribe({
      next: () => {
        this.showLogo = false;
      },
      error: (error) => {
        console.error('Error in data loading:', error);
        this.showLogo = false;
      }
    });
  }

  loadConstants() {
    // allProvinces
    this.provinces = [
      { value: 'Riyadh', label: this.en == 'en' ? 'Riyadh' : 'الرياض' },
      { value: 'Jeddah', label: this.en == 'en' ? 'Jeddah' : 'جدة' },
      { value: 'Mecca', label: this.en == 'en' ? 'Mecca' : 'مكة المكرمة' },
      { value: 'Medina', label: this.en == 'en' ? 'Medina' : 'المدينة المنورة' },
      { value: 'Dammam', label: this.en == 'en' ? 'Dammam' : 'الدمام' },
      { value: 'Tabuk', label: this.en == 'en' ? 'Tabuk' : 'تبوك' },
      { value: 'Buraidah', label: this.en == 'en' ? 'Buraidah' : 'بريدة' },
      { value: 'Taif', label: this.en == 'en' ? 'Taif' : 'الطائف' },
      { value: 'Khamis Mushait', label: this.en == 'en' ? 'Khamis Mushait' : 'خميس مشيط' },
      { value: 'Hail', label: this.en == 'en' ? 'Hail' : 'حائل' },
      { value: 'Hofuf', label: this.en == 'en' ? 'Hofuf' : 'الهفوف' },
      { value: 'Khobar', label: this.en == 'en' ? 'Khobar' : 'الخبر' },
      { value: 'Hafar Al-Batin', label: this.en == 'en' ? 'Hafar Al-Batin' : 'حفر الباطن' },
      { value: 'Najran', label: this.en == 'en' ? 'Najran' : 'نجران' },
      { value: 'Abha', label: this.en == 'en' ? 'Abha' : 'أبها' },
      { value: 'Jubail', label: this.en == 'en' ? 'Jubail' : 'الجبيل' },
      { value: 'Mubarraz', label: this.en == 'en' ? 'Mubarraz' : 'المبرز' },
      { value: 'Al Sayh', label: this.en == 'en' ? 'Al Sayh' : 'السيح' },
      { value: 'Yanbu', label: this.en == 'en' ? 'Yanbu' : 'ينبع' },
      { value: 'Thuqbah', label: this.en == 'en' ? 'Thuqbah' : 'الثقبة' },
      { value: 'Sakaka', label: this.en == 'en' ? 'Sakaka' : 'سكاكا' },
      { value: 'Arar', label: this.en == 'en' ? 'Arar' : 'عرعر' },
      { value: 'Unaizah', label: this.en == 'en' ? 'Unaizah' : 'عنيزة' },
      { value: 'Jazan', label: this.en == 'en' ? 'Jazan' : 'جيزان' },
      { value: 'Jubail Industrial', label: this.en == 'en' ? 'Jubail Industrial' : 'الجبيل الصناعية' },
      { value: 'Al Huwaya', label: this.en == 'en' ? 'Al Huwaya' : 'الحوية' },
      { value: 'Qurayyat', label: this.en == 'en' ? 'Qurayyat' : 'القريات' },
      { value: 'Dhahran', label: this.en == 'en' ? 'Dhahran' : 'الظهران' },
      { value: 'Tarout', label: this.en == 'en' ? 'Tarout' : 'تاروت' },
      { value: 'Bisha', label: this.en == 'en' ? 'Bisha' : 'بيشة' },
      { value: 'Ar Rass', label: this.en == 'en' ? 'Ar Rass' : 'الرس' },
      { value: 'Mahayil Asir', label: this.en == 'en' ? 'Mahayil Asir' : 'محايل عسير' },
      { value: 'Al Bahah', label: this.en == 'en' ? 'Al Bahah' : 'الباحة' },
      { value: 'Sharurah', label: this.en == 'en' ? 'Sharurah' : 'شرورة' },
      { value: 'Qatif', label: this.en == 'en' ? 'Qatif' : 'القطيف' },
      { value: 'Dawadmi', label: this.en == 'en' ? 'Dawadmi' : 'الدوادمي' },
      { value: 'Saihat', label: this.en == 'en' ? 'Saihat' : 'سيهات' },
      { value: 'Ahad Rafidah', label: this.en == 'en' ? 'Ahad Rafidah' : 'أحد رفيدة' },
      { value: 'Khafji', label: this.en == 'en' ? 'Khafji' : 'الخفجي' },
      { value: 'Tubarjal', label: this.en == 'en' ? 'Tubarjal' : 'طبرجل' },
      { value: 'Wadi Al Dawasir', label: this.en == 'en' ? 'Wadi Al Dawasir' : 'وادي الدواسر' },
      { value: 'Yanbu Industrial', label: this.en == 'en' ? 'Yanbu Industrial' : 'ينبع الصناعية' },
      { value: 'Rabigh', label: this.en == 'en' ? 'Rabigh' : 'رابغ' },
      { value: 'Sabya', label: this.en == 'en' ? 'Sabya' : 'صبيا' },
      { value: 'Majmaah', label: this.en == 'en' ? 'Majmaah' : 'المجمعة' },
      { value: 'Bahrah', label: this.en == 'en' ? 'Bahrah' : 'بحرة' },
      { value: 'Abu Arish', label: this.en == 'en' ? 'Abu Arish' : 'أبو عريش' },
      { value: 'Zulfi', label: this.en == 'en' ? 'Zulfi' : 'الزلفي' },
      { value: 'Rafha', label: this.en == 'en' ? 'Rafha' : 'رفحاء' },
      { value: 'Diriyah', label: this.en == 'en' ? 'Diriyah' : 'الدرعية' },
      { value: 'Taraf', label: this.en == 'en' ? 'Taraf' : 'طريف' },
      { value: 'Ras Tanura', label: this.en == 'en' ? 'Ras Tanura' : 'رأس تنورة' },
      { value: 'Muzahmiyah', label: this.en == 'en' ? 'Muzahmiyah' : 'المزاحمية' },
      { value: 'Badaya', label: this.en == 'en' ? 'Badaya' : 'البدائع' },
      { value: 'Afif', label: this.en == 'en' ? 'Afif' : 'عفيف' },
      { value: 'Umluj', label: this.en == 'en' ? 'Umluj' : 'أملج' },
      { value: 'Safwa', label: this.en == 'en' ? 'Safwa' : 'صفوى' },
      { value: 'Buqayq', label: this.en == 'en' ? 'Buqayq' : 'بقيق' },
      { value: 'Samtah', label: this.en == 'en' ? 'Samtah' : 'صامطة' },
      { value: 'Bukairiyah', label: this.en == 'en' ? 'Bukairiyah' : 'البكيرية' },
      { value: 'Qunfudhah', label: this.en == 'en' ? 'Qunfudhah' : 'القنفذة' },
      { value: 'Duba Al-Jandal', label: this.en == 'en' ? 'Duba Al-Jandal' : 'دومة الجندل' },
      { value: 'Arqah', label: this.en == 'en' ? 'Arqah' : 'عرقة' },
      { value: 'Jumum', label: this.en == 'en' ? 'Jumum' : 'الجموم' },
      { value: 'Al-Ula', label: this.en == 'en' ? 'Al-Ula' : 'العلا' },
      { value: 'Nairyah', label: this.en == 'en' ? 'Nairyah' : 'النعيرية' },
      { value: 'Duba', label: this.en == 'en' ? 'Duba' : 'ضباء' },
      { value: 'Dalm', label: this.en == 'en' ? 'Dalm' : 'الدلم' },
      { value: 'Tayma', label: this.en == 'en' ? 'Tayma' : 'تيماء' },
      { value: 'Turbah', label: this.en == 'en' ? 'Turbah' : 'تربة' },
      { value: 'Balijurashi', label: this.en == 'en' ? 'Balijurashi' : 'بلجرشيي' },
      { value: 'Uyun', label: this.en == 'en' ? 'Uyun' : 'العيون' },
      { value: 'Al Wajh', label: this.en == 'en' ? 'Al Wajh' : 'الوجه' },
      { value: 'Mudhainib', label: this.en == 'en' ? 'Mudhainib' : 'المذنب' },
      { value: 'Bish', label: this.en == 'en' ? 'Bish' : 'بيش' },
      { value: 'Shaqra', label: this.en == 'en' ? 'Shaqra' : 'شقراء' },
      { value: 'Hawtat Bani Tamim', label: this.en == 'en' ? 'Hawtat Bani Tamim' : 'حوطة بني تميم' },
      { value: 'Badr', label: this.en == 'en' ? 'Badr' : 'بدر' },
      { value: 'Layla', label: this.en == 'en' ? 'Layla' : 'ليلى' },
      { value: 'Taraf', label: this.en == 'en' ? 'Taraf' : 'الطرف' },
      { value: 'Ranyah', label: this.en == 'en' ? 'Ranyah' : 'رنية' },
      { value: 'Quwaiyah', label: this.en == 'en' ? 'Quwaiyah' : 'القويعية' },
      { value: 'Khurma', label: this.en == 'en' ? 'Khurma' : 'خرمة' },
      { value: 'Qaysumah', label: this.en == 'en' ? 'Qaysumah' : 'القيصومة' },
      { value: 'Thuwal', label: this.en == 'en' ? 'Thuwal' : 'ثول' },
      { value: 'Awamiyah', label: this.en == 'en' ? 'Awamiyah' : 'العوامية' },
      { value: 'Mikhwah', label: this.en == 'en' ? 'Mikhwah' : 'المخواة' },
      { value: 'Damad', label: this.en == 'en' ? 'Damad' : 'ضمد' },
      { value: 'Ahad Al Masarihah', label: this.en == 'en' ? 'Ahad Al Masarihah' : 'أحد المسارحة' },
      { value: 'Haql', label: this.en == 'en' ? 'Haql' : 'حقل' },
      { value: 'Riyad Al-Khabra', label: this.en == 'en' ? 'Riyad Al-Khabra' : 'رياض الخبراء' },
      { value: 'King Khalid Military City', label: this.en == 'en' ? 'King Khalid Military City' : 'مدينة الملك خالد العسكرية' },
      { value: 'As Sulayyil', label: this.en == 'en' ? 'As Sulayyil' : 'السليل' },
      { value: 'Rumah', label: this.en == 'en' ? 'Rumah' : 'رماح' },
      { value: 'Hanakiyah', label: this.en == 'en' ? 'Hanakiyah' : 'الحناكية' },
      { value: 'Aqoul', label: this.en == 'en' ? 'Aqoul' : 'العاقول' },
      { value: 'Dhahran Al Janub', label: this.en == 'en' ? 'Dhahran Al Janub' : 'ظهران الجنوب' },
      { value: 'Mashalyah', label: this.en == 'en' ? 'Mashalyah' : 'المشعلية' },
      { value: 'Umran', label: this.en == 'en' ? 'Umran' : 'العمران' },
      { value: 'Namas', label: this.en == 'en' ? 'Namas' : 'النماص' },
      { value: 'Qadih', label: this.en == 'en' ? 'Qadih' : 'القديح' },
      { value: 'Qawz', label: this.en == 'en' ? 'Qawz' : 'القوز' },
      { value: 'Al Jish', label: this.en == 'en' ? 'Al Jish' : 'الجش' },
      { value: 'Kilabiyah', label: this.en == 'en' ? 'Kilabiyah' : 'الكلابية' },
      { value: 'Majardah', label: this.en == 'en' ? 'Majardah' : 'المجاردة' },
      { value: 'Munizilah', label: this.en == 'en' ? 'Munizilah' : 'المنيزلة' },
      { value: 'Jarudiyah', label: this.en == 'en' ? 'Jarudiyah' : 'الجرودية' },
      { value: 'Lith', label: this.en == 'en' ? 'Lith' : 'الليث' },
      { value: 'Jarn', label: this.en == 'en' ? 'Jarn' : 'الجرن' },
      { value: 'Mahd Al Dhahab', label: this.en == 'en' ? 'Mahd Al Dhahab' : 'مهد الذهب' },
      { value: 'Alayah', label: this.en == 'en' ? 'Alayah' : 'العلاية' },
      { value: 'Khulais', label: this.en == 'en' ? 'Khulais' : 'خليص' },
      { value: 'Anik', label: this.en == 'en' ? 'Anik' : 'عنك' },
      { value: 'Shaqiq', label: this.en == 'en' ? 'Shaqiq' : 'الشقيق' },
      { value: 'Farasan', label: this.en == 'en' ? 'Farasan' : 'فرسان' },
      { value: 'Aziziyah', label: this.en == 'en' ? 'Aziziyah' : 'العزيزية' },
      { value: 'Shuaiba', label: this.en == 'en' ? 'Shuaiba' : 'الشعيبة' },
      { value: 'Ras Al Khair', label: this.en == 'en' ? 'Ras Al Khair' : 'رأس الخير' }
    ];


    // UniversityNameList
    this.UniversityNameList = [
      { value: 'King Saud University', label: this.en == 'en' ? 'King Saud University' : 'جامعة الملك سعود' },
      { value: 'King Abdulaziz University', label: this.en == 'en' ? 'King Abdulaziz University' : 'جامعة الملك عبدالعزيز' },
      { value: 'King Fahd University of Petroleum and Minerals', label: this.en == 'en' ? 'King Fahd University of Petroleum and Minerals' : 'جامعة الملك فهد للبترول والمعادن' },
      { value: 'King Khalid University', label: this.en == 'en' ? 'King Khalid University' : 'جامعة الملك خالد' },
      { value: 'King Faisal University', label: this.en == 'en' ? 'King Faisal University' : 'جامعة الملك فيصل' },
      { value: 'Imam Muhammad Ibn Saud Islamic University', label: this.en == 'en' ? 'Imam Muhammad Ibn Saud Islamic University' : 'جامعة الإمام محمد بن سعود الإسلامية' },
      { value: 'Imam Abdulrahman Bin Faisal University', label: this.en == 'en' ? 'Imam Abdulrahman Bin Faisal University' : 'جامعة الإمام عبدالرحمن بن فيصل' },
      { value: 'Princess Nourah bint Abdulrahman University', label: this.en == 'en' ? 'Princess Nourah bint Abdulrahman University' : 'جامعة الأميرة نورة بنت عبدالرحمن' },
      { value: 'Qassim University', label: this.en == 'en' ? 'Qassim University' : 'جامعة القصيم' },
      { value: 'Taif University', label: this.en == 'en' ? 'Taif University' : 'جامعة الطائف' },
      { value: 'University of Jeddah', label: this.en == 'en' ? 'University of Jeddah' : 'جامعة جدة' },
      { value: 'Umm Al-Qura University', label: this.en == 'en' ? 'Umm Al-Qura University' : 'جامعة أم القرى' },
      { value: 'Najran University', label: this.en == 'en' ? 'Najran University' : 'جامعة نجران' },
      { value: 'University of Tabuk', label: this.en == 'en' ? 'University of Tabuk' : 'جامعة تبوك' },
      { value: 'Jazan University', label: this.en == 'en' ? 'Jazan University' : 'جامعة جازان' },
      { value: 'Shaqra University', label: this.en == 'en' ? 'Shaqra University' : 'جامعة شقراء' },
      { value: 'University of Hail', label: this.en == 'en' ? 'University of Hail' : 'جامعة حائل' },
      { value: 'Hafr Al-Batin University', label: this.en == 'en' ? 'Hafr Al-Batin University' : 'جامعة حفر الباطن' },
      { value: 'Northern Border University', label: this.en == 'en' ? 'Northern Border University' : 'جامعة الحدود الشمالية' },
      { value: 'Prince Sattam Bin Abdulaziz University', label: this.en == 'en' ? 'Prince Sattam Bin Abdulaziz University' : 'جامعة الأمير سطام بن عبدالعزيز' },
      { value: 'Majmaah University', label: this.en == 'en' ? 'Majmaah University' : 'جامعة المجمعة' },
      { value: 'University of Bisha', label: this.en == 'en' ? 'University of Bisha' : 'جامعة بيشة' },
      { value: 'Saudi Electronic University', label: this.en == 'en' ? 'Saudi Electronic University' : 'الجامعة السعودية الإلكترونية' },
      { value: 'King Abdullah University of Science and Technology', label: this.en == 'en' ? 'King Abdullah University of Science and Technology' : 'جامعة الملك عبدالله للعلوم والتقنية' },
      { value: 'Alfaisal University', label: this.en == 'en' ? 'Alfaisal University' : 'جامعة الفيصل' },
      { value: 'Effat University', label: this.en == 'en' ? 'Effat University' : 'جامعة عفت' },
      { value: 'Dar Al Uloom University', label: this.en == 'en' ? 'Dar Al Uloom University' : 'جامعة دار العلوم' },
      { value: 'Prince Sultan University', label: this.en == 'en' ? 'Prince Sultan University' : 'جامعة الأمير سلطان' },
      { value: 'Prince Mohammad Bin Fahd University', label: this.en == 'en' ? 'Prince Mohammad Bin Fahd University' : 'جامعة الأمير محمد بن فهد' },
      { value: 'Islamic University', label: this.en == 'en' ? 'Islamic University' : 'الجامعة الإسلامية' },
      { value: 'King Saud bin Abdulaziz University for Health Sciences', label: this.en == 'en' ? 'King Saud bin Abdulaziz University for Health Sciences' : 'جامعة الملك سعود بن عبدالعزيز للعلوم الصحية' },
      { value: 'Al-Baha University', label: this.en == 'en' ? 'Al-Baha University' : 'جامعة الباحة' },
      { value: 'Al-Jouf University', label: this.en == 'en' ? 'Al-Jouf University' : 'جامعة الجوف' },
      { value: 'Naif Arab University for Security Sciences', label: this.en == 'en' ? 'Naif Arab University for Security Sciences' : 'جامعة نايف العربية للعلوم الأمنية' },
      { value: 'University of Business and Technology', label: this.en == 'en' ? 'University of Business and Technology' : 'جامعة الأعمال والتكنولوجيا' },
      { value: 'Al-Yamamah University', label: this.en == 'en' ? 'Al-Yamamah University' : 'جامعة اليمامة الأهلية' },
      { value: 'Arab Open University', label: this.en == 'en' ? 'Arab Open University' : 'الجامعة العربية المفتوحة' },

      // Colleges
      { value: 'Yanbu University College', label: this.en == 'en' ? 'Yanbu University College' : 'كلية ينبع الجامعية' },
      { value: 'Yanbu Industrial College', label: this.en == 'en' ? 'Yanbu Industrial College' : 'كلية ينبع الصناعية' },
      { value: 'Jubail University College', label: this.en == 'en' ? 'Jubail University College' : 'كلية الجبيل الجامعية' },
      { value: 'Jubail Industrial College', label: this.en == 'en' ? 'Jubail Industrial College' : 'كلية الجبيل الصناعية' },
      { value: 'Prince Sultan Military College of Health Sciences', label: this.en == 'en' ? 'Prince Sultan Military College of Health Sciences' : 'كلية الأمير سلطان العسكرية للعلوم الصحية' },
      { value: 'Dar Al-Hekma College', label: this.en == 'en' ? 'Dar Al-Hekma College' : 'كلية دار الحكمة الأهلية' },
      { value: 'Prince Fahd Bin Sultan University', label: this.en == 'en' ? 'Prince Fahd Bin Sultan University' : 'كلية الأمير فهد بن سلطان' },
      { value: 'Prince Sultan College for Tourism and Management', label: this.en == 'en' ? 'Prince Sultan College for Tourism and Management' : 'كلية الأمير سلطان للسياحة والإدارة' },
      { value: 'Batterjee Medical College', label: this.en == 'en' ? 'Batterjee Medical College' : 'كلية البترجي الأهلية للعلوم الطبية والتقنية' },
      { value: 'Riyadh College of Dentistry and Pharmacy', label: this.en == 'en' ? 'Riyadh College of Dentistry and Pharmacy' : 'كلية الرياض لطب الأسنان والصيدلة' },
      { value: 'Al-Farabi College', label: this.en == 'en' ? 'Al-Farabi College' : 'كلية الفارابي الأهلية' },
      { value: 'Qassim Private College', label: this.en == 'en' ? 'Qassim Private College' : 'كلية القصيم الأهلية' },
      { value: 'Al-Maarefa College', label: this.en == 'en' ? 'Al-Maarefa College' : 'كلية المعرفة للعلوم والتقنية الأهلية' },
      { value: 'King Fahd Security College', label: this.en == 'en' ? 'King Fahd Security College' : 'كلية الملك فهد الأمنية' },
      { value: 'Buraydah College', label: this.en == 'en' ? 'Buraydah College' : 'كلية بريدة الأهلية' },
      { value: 'Inaya Medical College', label: this.en == 'en' ? 'Inaya Medical College' : 'كلية العناية الأهلية للعلوم الطبية' },
      { value: 'Ibn Sina College', label: this.en == 'en' ? 'Ibn Sina College' : 'كلية ابن سينا الأهلية' },
      { value: 'Ibn Rushd College', label: this.en == 'en' ? 'Ibn Rushd College' : 'كلية ابن رشد للعلوم الإدارية' },

      // Other institutes and academies
      { value: 'Technical and Vocational Training Corporation', label: this.en == 'en' ? 'Technical and Vocational Training Corporation' : 'الكليات التقنية' },
      { value: 'Saudi Commission for Health Specialties', label: this.en == 'en' ? 'Saudi Commission for Health Specialties' : 'الهيئة السعودية للتخصصات الصحية' },
      { value: 'Institute of Public Administration', label: this.en == 'en' ? 'Institute of Public Administration' : 'معهد الإدارة' },

      { value: 'Other', label: this.en == 'en' ? 'Other' : 'أخرى' }
    ];
    // TrainingFieldList
    this.UniversityMajorList = [
      { value: 'Medicine and Surgery', label: this.en == 'en' ? 'Medicine and Surgery' : 'الطب والجراحة' },
      { value: 'General Nursing', label: this.en == 'en' ? 'General Nursing' : 'تمريض عام' },
      { value: 'Medical Laboratory Sciences', label: this.en == 'en' ? 'Medical Laboratory Sciences' : 'علوم المختبرات الطبية' },
      { value: 'Respiratory Therapy', label: this.en == 'en' ? 'Respiratory Therapy' : 'العلاج التنفسي' },
      { value: 'Civil Engineering', label: this.en == 'en' ? 'Civil Engineering' : 'هندسة مدنية' },
      { value: 'Mechanical Engineering', label: this.en == 'en' ? 'Mechanical Engineering' : 'هندسة ميكانيكية' },
      { value: 'Electrical Engineering', label: this.en == 'en' ? 'Electrical Engineering' : 'هندسة كهربائية' },
      { value: 'Industrial Engineering', label: this.en == 'en' ? 'Industrial Engineering' : 'هندسة صناعية' },
      { value: 'Mathematics', label: this.en == 'en' ? 'Mathematics' : 'الرياضيات' },
      { value: 'Industrial Chemistry', label: this.en == 'en' ? 'Industrial Chemistry' : 'الكيمياء الصناعية' },
      { value: 'Biology', label: this.en == 'en' ? 'Biology' : 'الاحياء' },
      { value: 'Physics', label: this.en == 'en' ? 'Physics' : 'الفيزياء' },
      { value: 'Computer Science', label: this.en == 'en' ? 'Computer Science' : 'علوم الحاسب' },
      { value: 'Information Systems', label: this.en == 'en' ? 'Information Systems' : 'نظم المعلومات' },
      { value: 'Cybersecurity', label: this.en == 'en' ? 'Cybersecurity' : 'الامن السيبراني' },
      { value: 'Artificial Intelligence', label: this.en == 'en' ? 'Artificial Intelligence' : 'الذكاء الاصطناعي' },
      { value: 'Interior Design', label: this.en == 'en' ? 'Interior Design' : 'التصميم الداخلي' },
      { value: 'Nutrition and Dietetics', label: this.en == 'en' ? 'Nutrition and Dietetics' : 'التغذية وعلوم التغذية' },
      { value: 'Fashion Design', label: this.en == 'en' ? 'Fashion Design' : 'تصميم الأزياء' },
      { value: 'Business Administration', label: this.en == 'en' ? 'Business Administration' : 'إدارة الاعمال' },
      { value: 'Accounting', label: this.en == 'en' ? 'Accounting' : 'المحاسبة' },
      { value: 'Law', label: this.en == 'en' ? 'Law' : 'القانون' },
      { value: 'Islamic Studies', label: this.en == 'en' ? 'Islamic Studies' : 'الدراسات الإسلامية' },
      { value: 'Languages and Translation', label: this.en == 'en' ? 'Languages and Translation' : 'اللغات والترجمة' },
      { value: 'Geographic Information Systems', label: this.en == 'en' ? 'Geographic Information Systems' : 'علم المعلومات الجغرافية' },
      { value: 'Archaeology and Tourism', label: this.en == 'en' ? 'Archaeology and Tourism' : 'الاثار والسياحة' },
      { value: 'Nursing', label: this.en == 'en' ? 'Nursing' : 'التمريض' },
      { value: 'Recreation Management', label: this.en == 'en' ? 'Recreation Management' : 'إدارة الترفيه' },
      { value: 'Construction Engineering', label: this.en == 'en' ? 'Construction Engineering' : 'هندسة التشييد والبناء' },
      { value: 'Travel and Tourism', label: this.en == 'en' ? 'Travel and Tourism' : 'السفر والسياحة' },
      { value: 'Medicine', label: this.en == 'en' ? 'Medicine' : 'الطب البشري' },
      { value: 'Dentistry', label: this.en == 'en' ? 'Dentistry' : 'طب الاسنان' },
      { value: 'Physical Therapy', label: this.en == 'en' ? 'Physical Therapy' : 'العلاج الطبيعي' },
      { value: 'Tourism and Hotels', label: this.en == 'en' ? 'Tourism and Hotels' : 'سياحة وفنادق' },
      { value: 'Specific Education', label: this.en == 'en' ? 'Specific Education' : 'التربية النوعية' },
      { value: 'Pharmacy', label: this.en == 'en' ? 'Pharmacy' : 'الصيدلة' },
      { value: 'Art and Design', label: this.en == 'en' ? 'Art and Design' : 'الفن والتصميم' },
      { value: 'Political Science and Economics', label: this.en == 'en' ? 'Political Science and Economics' : 'علوم سياسة واقتصاد' },
      { value: 'Arts and Social Sciences', label: this.en == 'en' ? 'Arts and Social Sciences' : 'الاداب والعلوم الاجتماعية' },
      { value: 'Veterinary Medicine', label: this.en == 'en' ? 'Veterinary Medicine' : 'الطب البيطري' },
      { value: 'Agriculture', label: this.en == 'en' ? 'Agriculture' : 'الزراعة' },
      { value: 'Production', label: this.en == 'en' ? 'Production' : 'الإنتاج' },
      { value: 'Islamic Law (Sharia)', label: this.en == 'en' ? 'Islamic Law (Sharia)' : 'الشريعة' },
      { value: 'Education', label: this.en == 'en' ? 'Education' : 'التربية' },
      { value: 'Architecture and Planning', label: this.en == 'en' ? 'Architecture and Planning' : 'العمارة والتخطيط' },
      { value: 'Humanities and Social Sciences', label: this.en == 'en' ? 'Humanities and Social Sciences' : 'العلوم الإنسانية والاجتماعية' },
      { value: 'Natural Sciences', label: this.en == 'en' ? 'Natural Sciences' : 'علوم طبيعية' },
      { value: 'Information Technology', label: this.en == 'en' ? 'Information Technology' : 'تقنية المعلومات' },
      { value: 'Art', label: this.en == 'en' ? 'Art' : 'الفنون' },
      { value: 'Arabic Language', label: this.en == 'en' ? 'Arabic Language' : 'اللغة العربية' },
      { value: 'Religion and Da\'wah', label: this.en == 'en' ? 'Religion and Da\'wah' : 'أصول الدين والدعوة' },
      { value: 'Applied Sciences', label: this.en == 'en' ? 'Applied Sciences' : 'العلوم التطبيقية' },
      { value: 'Media and Communication', label: this.en == 'en' ? 'Media and Communication' : 'الاعلام والاتصال' },
      { value: 'Arts', label: this.en == 'en' ? 'Arts' : 'الآداب' },
      { value: 'Social Work', label: this.en == 'en' ? 'Social Work' : 'الخدمة الاجتماعية' },
      { value: 'Sciences', label: this.en == 'en' ? 'Sciences' : 'العلوم' },
      { value: 'Law and International Relations', label: this.en == 'en' ? 'Law and International Relations' : 'القانون والعلاقات الدولية' },
      { value: 'Security Sciences', label: this.en == 'en' ? 'Security Sciences' : 'العلوم الأمنية' },
      { value: 'Environmental Sciences', label: this.en == 'en' ? 'Environmental Sciences' : 'العلوم البيئية' },
      { value: 'Rights', label: this.en == 'en' ? 'Rights' : 'الحقوق' },
      { value: 'Aerospace Engineering', label: this.en == 'en' ? 'Aerospace Engineering' : 'هندسة الطيران والفضاء' },
      { value: 'Petroleum and Earth Sciences', label: this.en == 'en' ? 'Petroleum and Earth Sciences' : 'هندسة البترول وعلوم الأرض' },
      { value: 'Chemicals and Materials', label: this.en == 'en' ? 'Chemicals and Materials' : 'الكيميائيات والمواد' },
      { value: 'Marine Sciences', label: this.en == 'en' ? 'Marine Sciences' : 'علوم البحار' },
      { value: 'Applied Medical Sciences', label: this.en == 'en' ? 'Applied Medical Sciences' : 'العلوم الطبية التطبيقية' },
      { value: 'Earth Sciences', label: this.en == 'en' ? 'Earth Sciences' : 'علوم الأرض' },
      { value: 'Medical Rehabilitation Sciences', label: this.en == 'en' ? 'Medical Rehabilitation Sciences' : 'علوم التأهيل الطبي' },
      { value: 'Marine Studies', label: this.en == 'en' ? 'Marine Studies' : 'الدراسات البحرية' },
      { value: 'Geographical Sciences', label: this.en == 'en' ? 'Geographical Sciences' : 'علوم الجيوغرافية' },
      { value: 'Family Sciences', label: this.en == 'en' ? 'Family Sciences' : 'علوم الاسرة' },
      { value: 'Community', label: this.en == 'en' ? 'Community' : 'المجتمع' },
      { value: 'Crime Sciences', label: this.en == 'en' ? 'Crime Sciences' : 'علوم الجريمة' },
      { value: 'Criminal Justice', label: this.en == 'en' ? 'Criminal Justice' : 'العدالة الجنائية' },
    ];

    this.TrainingFieldList = [
      { value: 'Artificial Intelligence and Data', label: this.en == 'en' ? 'Artificial Intelligence and Data' : 'الذكاء الاصطناعي والبيانات' },
      { value: 'Information Technology, Digital Transformation and Cybersecurity', label: this.en == 'en' ? 'Information Technology, Digital Transformation and Cybersecurity' : 'تقنية المعلومات والتحول الرقمي والأمن السيبراني' },
      { value: 'Human Capital Management', label: this.en == 'en' ? 'Human Capital Management' : 'إدارة رأس المال البشري' },
      { value: 'Regulations and Legislation', label: this.en == 'en' ? 'Regulations and Legislation' : 'الأنظمة والتشريعات' },
      { value: 'Communication and Marketing', label: this.en == 'en' ? 'Communication and Marketing' : 'التواصل والتسويق' },
      { value: 'Research and Innovation', label: this.en == 'en' ? 'Research and Innovation' : 'الأبحاث والإبتكار' },
      { value: 'Project Management', label: this.en == 'en' ? 'Project Management' : 'إدارة المشاريع' },
      { value: 'Strategy and Planning', label: this.en == 'en' ? 'Strategy and Planning' : 'الإستراتيجية والتخطيط' },
      { value: 'Financial Management', label: this.en == 'en' ? 'Financial Management' : 'الإدارة المالية' },
      { value: 'Supply Chain', label: this.en == 'en' ? 'Supply Chain' : 'سلاسل الإمداد' },
      { value: 'Creative Design', label: this.en == 'en' ? 'Creative Design' : 'التصميم الإبداعي' },
      { value: 'Sustainability and Environment', label: this.en == 'en' ? 'Sustainability and Environment' : 'الإستدامة والبيئة' },
      { value: 'Water Desalination', label: this.en == 'en' ? 'Water Desalination' : 'تحلية المياه' }
    ];
  }



  initializeForm() {
    this.form = this.fb.group({
      requesterIdentityId: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      requesterNameAr: ['', [Validators.required]],
      requesterPhoneNumber: ['', [Validators.required]],
      requesterNameEn: ['', [Validators.required]],
      requesterEmail: ['', [Validators.required, Validators.email]],
      requesterBirthday: ['', [Validators.required]],
      areaId: ['', [Validators.required]],
      genderId: ['', [Validators.required]],

      universityQualificationId: ['', [Validators.required]],
      universityId: ['', [Validators.required]],
      otherUniversity: [null],
      // Changed the initialization to match what appears to be your data structure
      gpa: ['', [Validators.required]],
      gpatypeId: ['', [Validators.required]],
      specializationId: ['', [Validators.required]],

      graduationDate: ['', [Validators.required]],
      requiredTrainingAreaId: ['', [Validators.required]],
      LocationID: ['', [Validators.required]],
      startTrainingDate: ['', [Validators.required]],
      endTrainingDate: ['', [Validators.required]],

      // idAtatchment: ['', [Validators.required]],
      academicRegistryAttachment: ['', [Validators.required]],
      academicLetterAttachment: ['', [Validators.required]],
    });

    // Fix for university validation - corrected field name
    this.form.get('universityId')?.valueChanges.subscribe(value => {
      if (value == 187) {
        this.form.get('otherUniversity')?.setValidators(Validators.required);
      } else {
        this.form.get('otherUniversity')?.clearValidators(); // Fixed field name (case sensitive)
      }
      this.form.get('otherUniversity')?.updateValueAndValidity(); // Fixed field name (case sensitive)
    });

    // Enhanced GPA and gpatypeId relationship
    this.form.get('gpa')?.valueChanges.subscribe(gpaValue => {
      // Only proceed if we have a valid gpaValue
      if (gpaValue) {
        // If your gpaValue is a complex object with dropdown property
        const dropdownValue = typeof gpaValue === 'object' ? gpaValue.dropdown : gpaValue;

        if (dropdownValue) {
          // Find matching grade more efficiently
          const matchingGrade = this.gradeFromApi.find(grade => grade.name === dropdownValue);

          if (matchingGrade) {
            this.form.get('gpatypeId')?.setValue(matchingGrade.id);
          } else {
            console.warn(`No matching grade found for dropdown value: ${dropdownValue}`);
            // Optionally reset gpatypeId if no match found
            // this.form.get('gpatypeId')?.setValue('');
          }
        }
      }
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



  submit() {
    // // Format the GPA value correctly
    // const gpaControl = this.form.get('gpa');
    // if (gpaControl?.value && typeof gpaControl.value === 'object' && 'dropdown' in gpaControl.value) {
    //   gpaControl.setValue(gpaControl.value.dropdown);
    // }

    console.log('Form values:', this.form.value);

    const formValues = this.form.value;
    const formData = new FormData();

    // Helper function to format dates as MM-DD-YYYY
    const formatDate = (dateValue: any): string => {
      if (!dateValue) return '';

      const date = new Date(dateValue);
      if (isNaN(date.getTime())) return '';

      // Format as MM-DD-YYYY
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const year = date.getFullYear();

      return `${month}-${day}-${year}`;
    };

    // Regular string fields
    formData.append('RequesterNameAr', formValues.requesterNameAr || '');
    formData.append('RequesterNameEn', formValues.requesterNameEn || '');
    formData.append('RequesterIdentityId', formValues.requesterIdentityId.toString());
    formData.append('RequesterPhoneNumber', formValues.requesterPhoneNumber.toString());
    formData.append('RequesterBirthday', formatDate(formValues.requesterBirthday));
    formData.append('RequesterEmail', formValues.requesterEmail || '');
    formData.append('UniversityQualificationId', formValues.universityQualificationId.toString());
    formData.append('SpecializationId', formValues.specializationId.toString());
    formData.append('requiredTrainingAreaId', formValues.requiredTrainingAreaId.toString());
    formData.append('LocationID', formValues.LocationID.toString());
    formData.append('UniversityId', formValues.universityId.toString());

    if (formValues.universityId == 187) {
      formData.append('OtherUniversity', formValues.otherUniversity);
    }
    formData.append('GpatypeId', formValues.gpatypeId.toString());
    formData.append('Gpa', formValues.gpa?.value || '');
    formData.append('AreaId', formValues.areaId.toString());
    formData.append('GenderId', formValues.genderId.toString());
    formData.append('StartTrainingDate', formatDate(formValues.startTrainingDate));
    formData.append('EndTrainingDate', formatDate(formValues.endTrainingDate));
    formData.append('GraduationDate', formatDate(formValues.graduationDate));
    formData.append('AcademicRegistryAttachment', formValues.academicRegistryAttachment);
    formData.append('AcademicLetterAttachment', formValues.academicLetterAttachment);


    if (formValues.idAtatchment) {
      formData.append('IdAttachment', formValues.idAtatchment);
    }

    if (this.form.invalid) {
      console.log('Form is invalid');
      console.log(this.form);
      this.markFormGroupTouched(this.form);
      return;
    }


    this.showLogo = true;
    this.coopTrainingService.saveCooperativeTraining(formData).subscribe({
      next: (res: any) => {

        console.log('Success:', res);
        this.sendForm(res.model);
        this.showLogo = false;
      },
      error: (error) => {
        // this.errorAlert(error?.errors);
        this.showLogo = false;
      }
    });
    console.log(formValues.requesterIdentityId)
    // this.nafathService
    //   .startNafathAuthentication(formValues.requesterIdentityId.toString())
    //   .pipe(
    //     take(1), // Take only the first emission and then complete
    //   ).subscribe((status) => {
    //     switch (status) {
    //       case 'COMPLETED':
    //         // Submit the form
    //         this.coopTrainingService.saveCooperativeTraining(formData).subscribe({
    //           next: (res: any) => {

    //             console.log('Success:', res);
    //             this.sendForm(res.model);
    //             this.showLogo = false;
    //           },
    //           error: (error) => {
    //             // this.errorAlert(error?.errors);
    //             this.showLogo = false;
    //           }
    //         });

    //         break;
    //       case 'CANCELLED':
    //         console.log('2 ---');
    //         this.showLogo = false;

    //         break;
    //       case 'EXPIRED':
    //       case 'NOTFOUND':
    //       case 'ERROR':
    //         console.log("kjhgfghjk")
    //         this.showLogo = false;

    //         break;

    //       default:
    //         console.log('4 ---');
    //         this.showLogo = false;

    //         break;
    //     }
    //   });



  }


  // Helper method to mark all controls as touched
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  sendForm(code: any) {
    // Store current language for consistency during the operation
    const isEnglish = this.en === 'en';

    // Reset the form with proper handling of form controls
    this.form.reset();

    // Set success message and details with proper parameter interpolation
    const title = isEnglish ? 'Request received successfully' : 'تم استلام الطلب بنجاح';

    // Use template literals to properly include the code variable
    const message = isEnglish
      ? `Request #${code} has been successfully received, you will be notified of the request result on the email attached to the request within 20 days`
      : `تم استلام الطلب رقم #${code} بنجاح، سيتم إعلامك بنتيجة الطلب على البريد الإلكتروني المرفق في الطلب خلال 20 يوم`;

    const confirmButtonText = isEnglish ? 'OK' : 'حسناً';

    // Show success message
    this.sweetAlertService.successWithRating(title, message);

    // Update UI state
    this.dataAccuracyChecked = false;

    // Optional: Navigate user to a confirmation or home page
    // this.router.navigate(['/confirmation']);
  }

  errorAlert(error: any) {

    try {
      // Handle the specific structure {error: {field: [messages]}}
      if (error) {
        const errorFields = error;

        // Loop through each field in the error object
        for (const field in errorFields) {
          if (Object.prototype.hasOwnProperty.call(errorFields, field)) {
            const fieldErrors = errorFields[field];

            // If field errors is an array, show each message
            if (Array.isArray(fieldErrors)) {
              fieldErrors.forEach(message => {
                this.toastr.error(message, this.en === 'en' ? `${field} Error` : `خطأ في ${field}`);
              });
            }
            // If it's a string, show it directly
            else if (typeof fieldErrors === 'string') {
              this.toastr.error(fieldErrors, this.en === 'en' ? `${field} Error` : `خطأ في ${field}`);
            }
          }
        }
      }
      // Fallback error handling if the structure doesn't match
      else {
        this.toastr.error(
          this.en === 'en' ? 'An unexpected error occurred' : 'حدث خطأ غير متوقع',
          this.en === 'en' ? 'Error' : 'خطأ'
        );
      }
    } catch (e) {
      // Safety net in case anything goes wrong in the error handling itself
      this.toastr.error(
        this.en === 'en' ? 'Failed to process error message' : 'فشل في معالجة رسالة الخطأ',
        this.en === 'en' ? 'Error' : 'خطأ'
      );
    }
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

    const gpa = this.form.get('gpa')?.value;
    const scale = gpa.dropdown;

    if (gpa.value && scale) {
      return gpa.value > scale;
    }
    return false;
  }



}
