import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CheckboxInputComponent } from '../../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { SaudiCitiesService } from '../../../_shared/_services/saudi-cities.service';
import { SaudiCityApiService } from '../../../_shared/_services/saudi-city-api.service';
import { SweetAlertService } from '../../../_shared/_services/sweet-alert.service';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { LicenseService } from '../license.service';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../core/services/url.service';
import { TextInputModernTempComponent } from '../../../_shared/_forms/text-input-modern-temp/text-input-modern-temp.component';
import {
  Pattern,
  PATTERN_KEYS,
} from '../../../_shared/_helpers/pattern-validator';
import { NafathService } from '../../../_shared/_services/nafath.service';
import { take } from 'rxjs';
import { LeafletMapChooseComponent } from '../../../_shared/components/leaflet-map-choose/leaflet-map-choose.component';
import { LeafletMapComponent } from '../../../_shared/components/leaflet-map/leaflet-map.component';

@Component({
  selector: 'app-non-potable-water-license-request',
  templateUrl: './non-potable-water-license-request.component.html',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
    FileDropzoneComponent,
    FormsModule,
    ReactiveFormsModule,
    DgaButtonComponent,
    DropdownInputComponent,
    DgaLoaderComponent,
    TextInputModernTempComponent,
    LeafletMapComponent,
    LeafletMapChooseComponent,
    CheckboxInputComponent,
  ],
  animations: [
    trigger('fadeInOut', [
      state(
        'void',
        style({
          opacity: 0,
          transform: 'translateY(20px)',
        })
      ),
      transition(':enter', [
        animate(
          '300ms ease-out',
          style({
            opacity: 1,
            transform: 'translateY(0)',
          })
        ),
      ]),
      transition(':leave', [
        animate(
          '200ms ease-in',
          style({
            opacity: 0,
            transform: 'translateY(10px)',
          })
        ),
      ]),
    ]),
  ],
})
export class NonPotableWaterLicenseRequestComponent implements OnInit {
  // check login
  logged: boolean = false;

  nafathFlag: boolean = false;
  mainFormFlag: boolean = false;

  en = $localize`:@@en:en`;
  patternKeys = PATTERN_KEYS;
  form: FormGroup;
  nafathForm: FormGroup;

  showLoadingLogo = false;
  useTestData = false; // test
  isSubmitting = false;

  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];
  regions: { value: string; label: string }[] = [];
  dataAccuracyChecked: boolean = false;

  dataAccuracyLabel: ILocalizedItem = {
    en: `I hereby acknowledge that I have reviewed and fully understood all requirements and regulations issued by the Saudi Water Authority for non-potable water production. I undertake to comply with and implement them, and to abide by any future amendments or updates thereto. Furthermore, I commit to producing non-potable water that meets the specified quality standards and to responding to all requests submitted via digital platform identified by the Authority. I accept full legal responsibility for any breach or violation of the aforementioned obligations.`,
    ar: 'أقر بأنني اطّلعت على كافة الاشتراطات والضوابط الصادرة عن الهيئة السعودية للمياه لإنتاج المياه غير الصالحة للشرب، وقد فهمت مضمونها والتزمت بتطبيقها والعمل بموجبها، كما ألتزم بأي تحديث يصدر بخصوصها، وأتعهد بإنتاج مياه غير صالحة للشرب تلبي معايير الجودة المحددة والاستجابة للطلبات الواردة عن طريق المنصة الرقمية التي تحددها الهيئة، وأتحمل المسؤولية النظامية في حال المخالفة والإخلال بأي من ذلك',
  };

  activityTypes: { value: string; label: string }[] = [
    { value: 'commercial', label: 'تجاري' },
    { value: 'private', label: 'خاص' },
  ];

  activityTypesEn: { value: string; label: string }[] = [
    { value: 'commercial', label: 'Commercial' },
    { value: 'private', label: 'Private' },
  ];

  waterSources: { value: string; label: string }[] = [
    { value: 'sea', label: 'البحر' },  
    { value: 'wells', label: 'آبار' },
    { value: 'dam', label: 'سدود' },
  ];

  waterSourcesEn: { value: string; label: string }[] = [
    { value: 'sea', label: 'Sea' },
    { value: 'wells', label: 'Wells' },
    { value: 'dam', label: 'Dams' },
  ];

  pageName: ILocalizedItem = {
    en: 'Non-Potable Water Production License Request',
    ar: 'طلب رخصة إنتاج المياه غير صالحة للشرب',
  };

  headerContent: ILocalizedItem = {
    en: 'This service allows applicants to request a license for producing non-potable water.',
    ar: 'تتيح هذه الخدمة لمقدمي الطلب طلب ترخيص لإنتاج المياه غير الصالحة للشرب.',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  requesterType: string = '';

  // Map related properties
  showMap: boolean = false;
  currentPlantIndex: number | null = null;
  currentMarkerPosition: { lat: number; lng: number } | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private nafathService: NafathService,
    private saudiCityApiService: SaudiCityApiService,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private router: Router,
    private licenseService: LicenseService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) {
    this.form = this.initForm();
    this.nafathForm = this.initNafathForm();
  }

  ngOnInit() {
    this.logged = sessionStorage.getItem('logged') === 'true';
    if (this.logged) {
      this.nafathFlag = false;
      this.mainFormFlag = true;
    } else {
      this.nafathFlag = true;
      this.mainFormFlag = false;
    }
    
    this.showLoadingLogo = false;
    this.setMetaTags();
    this.loadRegions();

    // Add initial production plant
    if (!this.useTestData) {
      this.addPlant();
    } else {
      // Pre-populate with test data for convenience
      this.initTestData();
    }
  }

  // Method to handle toggle button
  selectEntityType(type: string) {
    this.requesterType = type;
    this.form.get('requesterType')?.setValue(type);
    this.form.get('requesterType')?.markAsTouched();

    this.updateFileValidation(type);
    this.updateNationalIdOrUnifiedNumberPattern(type);
  }

  initForm() {
    return this.fb.group({
      id: [0],
      requesterType: [null, Validators.required],
      activityType: [null, Validators.required],

      requesterName: [
        null,
        [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      nationalIdOrUnifiedNumber: [null, Validators.required],
      region: [null, Validators.required],
      city: [null, Validators.required],

      contactName: [
        null,
        [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      contactNationalId: [
        null,
        Validators.pattern(Pattern.NATIONAL_ID_START_PATTERN),
      ],
      contactEmail: [null, [Validators.required, Validators.pattern(Pattern.CONTACT_EMAIL)]],
      contactPhoneNumber: [null, Validators.required],

      plants: this.fb.array([]),

      nationalIdFile: [null],
      commercialRegisterFile: [null],
      ownershipDocument: [null, Validators.required],
      fillingStationDesign: [null, Validators.required],
      feasibilityStudy: [null, Validators.required],
      localContentCertificate: [null],
      // municipalLicense: [null, Validators.required],
      // transitLicense: [null, Validators.required],
      municipalLicense: [null],
      transitLicense: [null],
      waterSourceLicense: [null],
    });
  }

  initNafathForm() {
    return this.fb.group({
      nationalId: [
        null,
        [Validators.required, Validators.pattern(Pattern.NATIONAL_ID_START_PATTERN)],
      ],
    });
  }

  initTestData() {
    // Set main form values
    this.form.patchValue({
      id: 0,
      requesterType: 'establishment',
      activityType: 'commercial',

      requesterName: 'Industrial Water Solutions LLC',
      nationalIdOrUnifiedNumber: '7001234567',
      region: null,
      city: null,

      contactName: 'Ahmed Mohammed',
      contactNationalId: '1097405276',
      contactPhoneNumber: '0565423373',
      contactEmail: 'ahmed.mohammed@example.com',
    });

    // Add test production plant
    this.addTestPlant({
      name: 'Main Production Plant',
      latitude: '24.7136',
      longitude: '46.6753',
      landArea: 5000,
      plantArea: 2000,
      dailyCapacity: '100',
      waterSource: 'wells',
    });

    console.log('Test data initialized for non-potable water license');
  }

  // Helper method to add a test production plant
  addTestPlant(plantData: Plant) {
    const plant = this.fb.group({
      name: [
        plantData.name,
        [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      latitude: [
        plantData.latitude,
        [Validators.required, Validators.pattern(Pattern.LATITUDE_PATTERN)],
      ],
      longitude: [
        plantData.longitude,
        [Validators.required, Validators.pattern(Pattern.LONGITUDE_PATTERN)],
      ],
      landArea: [plantData.landArea, [Validators.required, Validators.min(1)]],
      plantArea: [
        plantData.plantArea,
        [Validators.required, Validators.min(1)],
      ],
      dailyCapacity: [
        plantData.dailyCapacity,
        [Validators.required]
      ],
      waterSource: [
        plantData.waterSource,
        [Validators.required]
      ],
    });

    this.plants.push(plant);
  }

  loadRegions() {
    const allRegions = this.saudiCitiesService.getProvinces();
    this.regions = allRegions.map((region) => ({
      value: region.code,
      label: this.en === 'en' ? region.nameEn : region.nameAr,
    }));
  }

  loadCities(selectedRegion: any) {
    const regionCode = selectedRegion.value;

    // Get cities for the selected region
    const allCities = this.saudiCitiesService.getCitiesByProvince(regionCode);
    this.cities = allCities.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));

    // Enable the city dropdown and reset its value
    const cityControl = this.form.get('city');
    if (cityControl) {
      cityControl.enable();
      cityControl.setValue(null);
    }
  }

  get plants() {
    return this.form.get('plants') as FormArray;
  }

  addPlant() {
    const plant = this.fb.group({
      name: [
        null,
        [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      latitude: [
        null,
        [Validators.required, Validators.pattern(Pattern.LATITUDE_PATTERN)],
      ],
      longitude: [
        null,
        [Validators.required, Validators.pattern(Pattern.LONGITUDE_PATTERN)],
      ],
      landArea: [null, [Validators.required, Validators.min(1)]],
      plantArea: [null, [Validators.required, Validators.min(1)]],
      dailyCapacity: [null,
        [Validators.required]
      ],
      waterSource: [
        null,
        [Validators.required]
      ],
    });

    this.plants.push(plant);
  }

  removePlant(index: number) {
    if (this.plants.length > 1) {
      this.plants.removeAt(index);
    }
  }

  onSubmit() {
    if (this.form.valid) {
      this.showLoadingLogo = true;
      this.isSubmitting = true;
      // this.startAuth();
      this.postRequest();
    } else {
      // Mark all form controls as touched to show validation errors
      this.markFormGroupTouched(this.form);

      console.log('Form validation failed:', this.form);

      this.sweetAlertService.warning(
        this.en === 'en' ? 'Warning' : 'تنبيه',
        this.en === 'en'
          ? 'Please fill in all required fields correctly'
          : 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح',
        this.en === 'en' ? 'OK' : 'موافق'
      );
    }
  }

  startAuth() {
    const formValue = this.nafathForm.value;
    const contactNationalId = formValue.nationalId;
    this.showLoadingLogo = true;

    this.nafathService
      .startNafathAuthentication(contactNationalId)
      .pipe(take(1))
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            console.log('Nafath verification completed');
            this.showLoadingLogo = false;
            // this.onAuthenticationSuccess();
            this.nafathFlag = false;
            this.mainFormFlag = true;
            sessionStorage.setItem('logged', 'true');
            break;
          case 'CANCELLED':
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            this.nafathService.showAuthenticationError(status);
            break;
          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            this.nafathService.showAuthenticationError(status);
            break;
          default:
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            break;
        }
      });
  }

  onAuthenticationSuccess() {
    console.log('Authentication successful');
    this.postRequest();
  }

  postRequest() {
    this.showLoadingLogo = true;
    const formValue = this.form.value;

    console.log('Form submitted:', this.form.value);

    // Handle production plants data
    const plants =
      formValue.plants?.map((plant: Plant) => {
        return {
          ...plant,
        };
      }) || [];

    // Prepare the request model
    const requestModel: CreateNonPotableWaterLicenseRequest = {
      ...formValue,
      plantsJson: JSON.stringify(plants),
    };

    console.log('Request model data', requestModel);

    this.licenseService
      .createNonPotableWaterLicenseRequest(requestModel)
      .subscribe({
        next: (response: any) => {
          this.isSubmitting = false;
          this.showLoadingLogo = false;

          console.log('Response', response);

          this.sweetAlertService.successWithRating(
            this.en === 'en'
              ? 'Request Submitted Successfully'
              : 'تم تقديم الطلب بنجاح',
            this.en === 'en'
              ? 'Your non-potable water production license request has been received, request number is: ' +
                  response
              : 'تم استلام طلب ترخيص إنتاج المياه غير الصالحة للشرب، رقم الطلب هو: ' +
                  response
          );

          this.router.navigate(['/services/request-non-potable-water-license']);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.showLoadingLogo = false;

          // Since the interceptor converts HttpErrorResponse to Error, check the message
          const isRequestExists =
            (err.message && err.message.includes('400')) ||
            (err.message && err.message.toLowerCase().includes('exists'));

          // if (err.status === 400) {
          if (isRequestExists) {
            this.sweetAlertService.warning(
              this.en == 'en'
                ? 'Cannot request this service'
                : 'لا يمكن بدء الخدمة',
              this.en == 'en' ? 'A request already exists' : 'يوجد طلب بالفعل',
              this.en == 'en' ? 'Ok' : 'موافق'
            );
          } else {
            this.sweetAlertService.error(
              this.en === 'en' ? 'Alert' : 'تنبيه',
              this.en === 'en' ? 'Error occurred!' : 'حدث خطأ!',
              this.en === 'en' ? 'Ok' : 'موافق'
            );
          }
        },
      });
  }

  // Map functionality
  openMapModal(index: number) {
    this.currentPlantIndex = index;
    const plantFormGroup = this.plants.at(index) as FormGroup;

    const lat = Number(plantFormGroup.get('latitude')?.value);
    const lng = Number(plantFormGroup.get('longitude')?.value);

    if (lat && lng && !isNaN(lat) && !isNaN(lng)) {
      this.currentMarkerPosition = { lat, lng };
    } else {
      // Default to Riyadh coordinates if no valid coordinates exist
      this.currentMarkerPosition = { lat: 24.7136, lng: 46.6753 };
    }

    this.showMap = true;
  }

  onMapClose() {
    this.showMap = false;
    this.currentPlantIndex = null;
    this.currentMarkerPosition = null;
  }

  onMarkerPositionChange(position: { lat: number; lng: number }) {
    this.currentMarkerPosition = position;
  }

  onLocationChoose() {
    if (this.currentPlantIndex !== null && this.currentMarkerPosition) {
      const plantFormGroup = this.plants.at(
        this.currentPlantIndex
      ) as FormGroup;

      plantFormGroup.patchValue({
        latitude: this.formatCoordinate(this.currentMarkerPosition.lat),
        longitude: this.formatCoordinate(this.currentMarkerPosition.lng),
      });

      this.form.markAsDirty();
    }
    this.onMapClose();
  }

  private formatCoordinate(coord: number): string {
    return coord.toFixed(8);
  }

  resetForm() {
    this.form = this.initForm();
    this.addPlant();
    this.form.get('requesterType')?.setValue(null);
  }

  updateFileValidation(requesterType: string) {
    const nationalIdFileControl = this.form.get('nationalIdFile');
    const commercialRegisterFileControl = this.form.get(
      'commercialRegisterFile'
    );

    nationalIdFileControl?.clearValidators();
    commercialRegisterFileControl?.clearValidators();

    if (requesterType === 'person') {
      nationalIdFileControl?.setValidators(Validators.required);
      commercialRegisterFileControl?.setValidators(null);
    } else if (requesterType === 'establishment') {
      nationalIdFileControl?.setValidators(null);
      commercialRegisterFileControl?.setValidators(Validators.required);
    }

    nationalIdFileControl?.updateValueAndValidity();
    commercialRegisterFileControl?.updateValueAndValidity();
  }

  updateNationalIdOrUnifiedNumberPattern(requesterType: string) {
    const nationalIdControl = this.form.get('nationalIdOrUnifiedNumber');
    if (nationalIdControl) {
      if (requesterType === 'person') {
        nationalIdControl.setValidators([
          Validators.required,
          Validators.pattern(Pattern.NATIONAL_ID_START_PATTERN),
        ]);
      } else if (requesterType === 'establishment') {
        nationalIdControl.setValidators([
          Validators.required,
          Validators.pattern(Pattern.UNIFIED_NUMBER_START_PATTERN),
        ]);
      }
      nationalIdControl.updateValueAndValidity();
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        for (let i = 0; i < control.length; i++) {
          const arrayControl = control.at(i);
          if (arrayControl instanceof FormGroup) {
            this.markFormGroupTouched(arrayControl);
          } else {
            arrayControl.markAsTouched();
          }
        }
      }
    });
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Non-Potable Water Production License Request'
        : 'الهيئة السعودية للمياه | طلب رخصة إنتاج المياه غير صالحة للشرب';
    const description =
      this.en === 'en'
        ? 'Non-Potable Water Production License Request'
        : 'الهيئة السعودية للمياه | طلب رخصة إنتاج المياه غير صالحة للشرب';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, License, Request, Non-Potable Water, Production'
          : 'الهيئة السعودية للمياه, SWA, طلب, ترخيص, مياه غير صالحة للشرب, إنتاج',
    });

    this.metaService.updateTag({ name: 'description', content: description });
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

export interface CreateNonPotableWaterLicenseRequest {
  id?: number;

  // requesterType: string;
  activityType: string;

  // contact info
  contactName: string;
  contactNationalId: string;
  contactPhoneNumber: string;
  contactEmail: string;

  // establishment info
  requesterName: string;
  nationalIdOrUnifiedNumber: string;
  region: string;
  city: string;

  // files
  nationalIdFile?: File;
  commercialRegisterFile?: File;

  ownershipDocument?: File; // صك الملكية / عقد الإيجار
  municipalLicense?: File; // رخصة البلدية
  transitLicense?: File; // رخصة المرور
  waterSourceLicense?: File; // رخصة المصدر المائي
  fillingStationDesign?: File; // مخطط (تصميم) لمحطة التعبئة من مكتب هندسي معتمد من البلدية
  feasibilityStudy?: File; //  دراسة الجدوى
  localContentCertificate?: File; // شهادة المحتوى المحلي
  
  // Json
  plantsJson?: string;
}

interface Plant {
  name: string;
  latitude: string;
  longitude: string;
  landArea: number;
  plantArea: number;
  dailyCapacity: string;
  waterSource: string;
}
