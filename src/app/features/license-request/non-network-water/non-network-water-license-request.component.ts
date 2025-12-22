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
  selector: 'app-non-network-water-license-request',
  templateUrl: './non-network-water-license-request.component.html',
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
    TextInputModernTempComponent, // temp input // has validation error fixes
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
export class NonNetworkWaterLicenseRequestComponent implements OnInit {
  en = $localize`:@@en:en`;
  patternKeys = PATTERN_KEYS;
  form: FormGroup;

  showLoadingLogo = false;
  useTestData = false; // test
  isSubmitting = false;

  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];
  regions: { value: string; label: string }[] = [];
  dataAccuracyChecked: boolean = false;
  dataAccuracyLabel: ILocalizedItem = {
    en: `I hereby acknowledge that I have reviewed and fully understood all requirements and regulations issued by the Saudi Water Authority. I undertake to comply with and implement them, and to abide by any future amendments or updates thereto. Furthermore, I commit to responding to all requests submitted via digital platform identified by the Authority in connection with the provision of non-networked services, whether rendered to individuals or corporate entities. I accept full legal responsibility for any breach or violation of the aforementioned obligations.`,
    ar: 'أقر بأنني اطّلعت على كافة الاشتراطات والضوابط الصادرة عن الهيئة السعودية للمياه، وقد فهمت مضمونها والتزمت بتطبيقها والعمل بموجبها، كما ألتزم بأي تحديث يصدر بخصوصها، وأتعهد بالاستجابة للطلبات الواردة عن طريق المنصة الرقمية التي تحددها الهيئة في حال ممارسة النشاط للخدمات اللاشبكية، سواءً كانت للأفراد أو الشركات، وأتحمل المسؤولية النظامية في حال المخالفة والإخلال بأي من ذلك',
  };

  licenseTypes: { value: string; label: string }[] = [
    { value: 'potable-water', label: 'مياه صالحة للشرب' },
    { value: 'non-potable-water', label: 'مياه غير صالحة للشرب' },
    { value: 'treated-water', label: 'مياه معالجة' },
    { value: 'wastewater', label: 'تجميع مياه الصرف' },
  ];

  licenseTypesEn: { value: string; label: string }[] = [
    { value: 'potable-water', label: 'Potable Water' },
    { value: 'non-potable-water', label: 'Non-Potable Water' },
    { value: 'treated-water', label: 'Treated Water' },
    { value: 'wastewater', label: 'Wastewater Collection' },
  ];

  tankerCapacityVolumes: { value: number; label: string }[] = [];

  pageName: ILocalizedItem = {
    en: 'Non-Networked Water Services License Request (Tanker)',
    ar: 'طلب ترخيص خدمات المياه اللاشبكية (صهريج)',
  };

  headerContent: ILocalizedItem = {
    en: 'This service allows applicants to request a license for non-networked water services using tankers, including potable water, non-potable water, treated water, and wastewater collection.',
    ar: 'تتيح هذه الخدمة لمقدمي الطلب طلب ترخيص لخدمات المياه اللاشبكية باستخدام الصهاريج، بما في ذلك المياه الصالحة للشرب، والمياه غير الصالحة للشرب، والمياه المعالجة، وتجميع مياه الصرف.',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  // licenseTypes: { value: string; label: ILocalizedItem }[] = [
  //   {
  //     value: 'potable-water',
  //     label: {
  //       en: 'Potable Water',
  //       ar: 'مياه صالحة للشرب'
  //     }
  //   },
  //   {
  //     value: 'non-potable-water',
  //     label: {
  //       en: 'Non-Potable Water',
  //       ar: 'مياه غير صالحة للشرب'
  //     }
  //   },
  //   {
  //     value: 'treated-water',
  //     label: {
  //       en: 'Treated Water',
  //       ar: 'مياه معالجة'
  //     }
  //   },
  //   {
  //     value: 'wastewater',
  //     label: {
  //       en: 'Wastewater Collection',
  //       ar: 'تجميع مياه الصرف'
  //     }
  //   }
  // ];

  requesterType: string = '';

  // // Map related properties
  // showMap: boolean = false;
  // currentPlantIndex: number | null = null;
  // currentMarkerPosition: { lat: number; lng: number } | null = null;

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
  }

  ngOnInit() {
    this.showLoadingLogo = false;
    this.setMetaTags();
    this.loadRegions();
    this.loadTankerCapacity();

    // Add initial plant/supplier and vehicle
    if (!this.useTestData) {
      // this.addPlant();
      this.addVehicle();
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
      licenseActivityId: [null, Validators.required],
      requesterType: [null, Validators.required],

      requesterName: [
        null,
        [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      nationalIdOrUnifiedNumber: [null, Validators.required],
      transportAuthorityPermitNumber: [
        null,
        [
          // Validators.required,
          Validators.pattern(Pattern.TRANSPORT_AUTHORITY_PERMIT_PATTERN),
        ],
      ],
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

      // plants: this.fb.array([]), // المورد ( الشيب أو المحطة )
      vehicles: this.fb.array([]), // Vehicle details

      nationalIdFile: [null],
      commercialRegisterFile: [null],
      transportAuthorityPermitFile: [null],
      vehicleLicenseFile: [null, Validators.required],
      tankerImageWithPlateNumber: [null, Validators.required],
      // tankerQualificationCertificate: [null, Validators.required],
    });
  }

  initTestData() {
    // Set main form values
    this.form.patchValue({
      id: 0,
      requesterType: 'person',
      licenseActivityId: 'potable-water',

      requesterName: 'Test Company LLC',
      nationalIdOrUnifiedNumber: '7001234567',
      transportAuthorityPermitNumber: 'ABC-123456', // يطابق نمط TRANSPORT_AUTHORITY_PERMIT_PATTERN
      region: null,
      city: null,

      contactName: 'Roaa Saud',
      contactNationalId: '1097405276',
      contactPhoneNumber: '0565423373',
      contactEmail: 'ro-saud@hotmail.com',
    });

    // // Add test plants
    // this.addTestPlant({
    //   name: 'Main Supply Plant',
    //   latitude: '24.7136', // يطابق نمط LATITUDE_PATTERN
    //   longitude: '46.6753', // يطابق نمط LONGITUDE_PATTERN
    // });

    // this.addTestPlant({
    //   name: 'Secondary Plant',
    //   latitude: '24.6917', // يطابق نمط LATITUDE_PATTERN
    //   longitude: '46.7169', // يطابق نمط LONGITUDE_PATTERN
    // });

    // Add test vehicles
    this.addTestVehicle({
      plateNumber: 'ب ت س-1234', // يطابق نمط SAUDI_PLATE_NUMBER_NEW
      // chassisNumber: 'ABC123456789012', // يطابق نمط CHASSIS_NUMBER_PATTERN (8-17 حرف/رقم)
      serialNumber: 'SN12345678', // يطابق نمط SERIAL_NUMBER_PATTERN
      manufacturingDate: '2003',
      // accessPointNumber: 'ABC12345678',
      ownerName: 'Mohammed Ahmed',
      authorizedDriver: 'Ahmed Mohammed',
      authorizationReason: 'Primary Driver',
      tankerCapacity: 32,
    });

    this.addTestVehicle({
      plateNumber: '9876 ب ت س', // يطابق نمط SAUDI_PLATE_NUMBER_NEW
      // chassisNumber: 'XYZ9876543210', // يطابق نمط CHASSIS_NUMBER_PATTERN (8-17 حرف/رقم)
      serialNumber: 'SN-98765432', // يطابق نمط SERIAL_NUMBER_PATTERN
      manufacturingDate: '2004',
      // accessPointNumber: 'ABC12344321',
      ownerName: 'Ali Salem',
      authorizedDriver: 'Salem Ali',
      authorizationReason: 'Backup Driver',
      tankerCapacity: 31,
    });

    // For file fields, we leave them as null
    console.log('Test data initialized');
  }

  // // Helper method to add a test plant
  // addTestPlant(plantData: Plant) {
  //   const plant = this.fb.group({
  //     name: [
  //       plantData.name,
  //       [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
  //     ],
  //     latitude: [
  //       plantData.latitude,
  //       [Validators.required, Validators.pattern(Pattern.LATITUDE_PATTERN)],
  //     ],
  //     longitude: [
  //       plantData.longitude,
  //       [Validators.required, Validators.pattern(Pattern.LONGITUDE_PATTERN)],
  //     ],
  //   });

  //   this.plants.push(plant);
  // }

  // Helper method to add a test vehicle
  addTestVehicle(vehicleData: Vehicle) {
    const vehicle = this.fb.group({
      plateNumber: [
        vehicleData.plateNumber,
        [Validators.required, Validators.pattern(Pattern.SAUDI_PLATE_NUMBER_NEW)],
      ],
      manufacturingDate: [
        vehicleData.manufacturingDate,
        [Validators.required, Validators.pattern(Pattern.MANUFACTURING_YEAR)],
      ],
      // chassisNumber: [
      //   vehicleData.chassisNumber,
      //   [
      //     Validators.required,
      //     Validators.pattern(Pattern.CHASSIS_NUMBER_PATTERN),
      //   ],
      // ],
      serialNumber: [
        vehicleData.serialNumber,
        [
          Validators.required,
          Validators.pattern(Pattern.SERIAL_NUMBER_PATTERN),
        ],
      ],
      // accessPointNumber: [
      //   vehicleData.accessPointNumber,
      //   [
      //     Validators.required,
      //     Validators.pattern(Pattern.ACCESS_POINT_NUMBER_PATTERN),
      //   ],
      // ],
      ownerName: [
        vehicleData.ownerName,
        [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      authorizedDriver: [
        vehicleData.authorizedDriver,
        [Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      authorizationReason: [
        vehicleData.authorizationReason,
        [Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      tankerCapacity: [vehicleData.tankerCapacity, Validators.required],
    });

    this.vehicles.push(vehicle);
  }

  loadTankerCapacity() {
    this.tankerCapacityVolumes = Array.from({ length: 34 }, (_, i) => ({
      value: i,
      label: i.toString()
    }));
  }

  loadLocations() {
    // Load provinces from the API
    this.saudiCityApiService.getProvincesForDropdown().subscribe(
      (provinces) => {
        this.provinces = provinces;
        console.log('loading provinces:', provinces);
      },
      (error) => {
        console.error('Error loading provinces:', error);
        // Fallback to the old service if API fails
        const allProvinces = this.saudiCitiesService.getProvinces();
        this.provinces = allProvinces.map((province) => ({
          value: province.code,
          label: this.en === 'en' ? province.nameEn : province.nameAr,
        }));
      }
    );

    // Load all cities from the API
    this.saudiCityApiService.getCitiesForDropdown().subscribe(
      (cities) => {
        this.cities = cities;
        console.log('loading cities:', cities);
      },
      (error) => {
        console.error('Error loading cities:', error);
        // Fallback to the old service if API fails
        const allCities = this.saudiCitiesService.getAllCities();
        this.cities = allCities.map((city) => ({
          value: city.code,
          label: this.en === 'en' ? city.nameEn : city.nameAr,
        }));
      }
    );
  }

  loadRegions() {
    const allRegions = this.saudiCitiesService.getProvinces();
    this.regions = allRegions.map((region) => ({
      value: region.code,
      label: this.en === 'en' ? region.nameEn : region.nameAr,
    }));
  }

  loadCities(selectedRegion: any) {
    // Don't set region to null, that's the issue!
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

  // get plants() {
  //   return this.form.get('plants') as FormArray;
  // }

  // addPlant() {
  //   const plant = this.fb.group({
  //     name: [
  //       null,
  //       [Validators.required, Validators.pattern(Pattern.TEXT_PATTERN)],
  //     ],
  //     latitude: [
  //       null,
  //       [Validators.required, Validators.pattern(Pattern.LATITUDE_PATTERN)],
  //     ],
  //     longitude: [
  //       null,
  //       [Validators.required, Validators.pattern(Pattern.LONGITUDE_PATTERN)],
  //     ],
  //   });

  //   this.plants.push(plant);
  // }

  // removePlant(index: number) {
  //   if (this.plants.length > 1) {
  //     this.plants.removeAt(index);
  //   }
  // }

  get vehicles() {
    return this.form.get('vehicles') as FormArray;
  }

  addVehicle() {
    const vehicle = this.fb.group({
      plateNumber: [
        null,
        [ Validators.pattern(Pattern.SAUDI_PLATE_NUMBER_NEW)],
      ],
      manufacturingDate: [
        null,
        [ Validators.pattern(Pattern.MANUFACTURING_YEAR)],
      ],
      // chassisNumber: [
      //   null,
      //   [
      //     Validators.required,
      //     Validators.pattern(Pattern.CHASSIS_NUMBER_PATTERN),
      //   ],
      // ],
      serialNumber: [
        null,
        [
          
          Validators.pattern(Pattern.SERIAL_NUMBER_PATTERN),
        ],
      ],
      // accessPointNumber: [
      //   null,
      //   [
      //     Validators.required,
      //     Validators.pattern(Pattern.ACCESS_POINT_NUMBER_PATTERN),
      //   ],
      // ],
      ownerName: [
        null,
        [ Validators.pattern(Pattern.TEXT_PATTERN)],
      ],
      authorizedDriver: [null, [Validators.pattern(Pattern.TEXT_PATTERN)]],
      authorizationReason: [null, [Validators.pattern(Pattern.TEXT_PATTERN)]],
      tankerCapacity: [null],
    });

    this.vehicles.push(vehicle);
  }

  removeVehicle(index: number) {
    if (this.vehicles.length > 1) {
      this.vehicles.removeAt(index);
    }
  }

  onSubmit() {
    if (this.form.valid) {
      this.showLoadingLogo = true;
      this.isSubmitting = true;
      this.startAuth();
    } else {
      // Mark all form controls as touched to show validation errors
      this.markFormGroupTouched(this.form);

      console.log('Form else:', this.form);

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
    const formValue = this.form.value;
    const contactNationalId = formValue.contactNationalId;

    this.nafathService
      .startNafathAuthentication(contactNationalId)
      .pipe(take(1))
      .subscribe((status) => {
        switch (status) {
          case 'COMPLETED':
            console.log('Nafath verification completed ---');
            console.log('1 ---');
            this.showLoadingLogo = false;
            this.onAuthenticationSuccess();

            break;
          case 'CANCELLED':
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            console.log('2 ---');
            this.nafathService.showAuthenticationError(status);

            break;
          case 'EXPIRED':
          case 'NOTFOUND':
          case 'ERROR':
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            this.nafathService.showAuthenticationError(status);
            console.log('3 ---');
            break;

          default:
            this.showLoadingLogo = false;
            this.isSubmitting = false;
            console.log('4 ---');
            break;
        }
      });
  }

  onAuthenticationSuccess() {
    // Handle successful authentication
    console.log('Authentication successful');
    this.postRequest();
  }

  postRequest() {
    // this.isSubmitting = true;
    this.showLoadingLogo = true;
    const formValue = this.form.value;

    // Handle form submission
    console.log('Form submitted:', this.form.value);

    // Handle plants and vehicles data
    // const plants =
    //   formValue.plants?.map((plant: Plant) => {
    //     return {
    //       ...plant,
    //     };
    //   }) || [];

    const vehicles =
      formValue.vehicles?.map((vehicle: Vehicle) => {
        return {
          ...vehicle,
        };
      }) || [];

    // Find the selected license type to get the name in both languages
    const selectedLicenseId = formValue.licenseActivityId;
    const licenseTypeAr =
      this.licenseTypes.find((type) => type.value === selectedLicenseId)
        ?.label || null;
    const licenseTypeEn =
      this.licenseTypesEn.find((type) => type.value === selectedLicenseId)
        ?.label || null;

    // Prepare the request model
    const requestModel: CreateNonNetworkWaterLicenseRequest = {
      ...formValue,
      licenseActivityNameAr: licenseTypeAr,
      licenseActivityNameEn: licenseTypeEn,
      // plantsJson: JSON.stringify(plants),
      vehiclesJson: JSON.stringify(vehicles),
    };

    console.log('model data', requestModel);

    this.licenseService
      .createNonNetworkWaterLicenseRequest(requestModel)
      .subscribe({
        next: (response: any) => {
          this.isSubmitting = false;
          this.showLoadingLogo = false;

          console.log('response', response);

          this.sweetAlertService.successWithRating(
            this.en === 'en'
              ? 'Request Submitted Successfully'
              : 'تم تقديم الطلب بنجاح',
            this.en === 'en'
              ? 'Your license request of non-networked water services for ' +
                  licenseTypeEn +
                  ' has been received, request number is: ' +
                  response
              : 'تم استلام طلب ترخيص خدمات المياه اللاشبكية لنوع ' +
                  licenseTypeAr +
                  '، رقم الطلب هو: ' +
                  response
          );

          // this.resetForm();
          this.router.navigate([
            '/services/request-non-networked-water-license',
          ]);
        },
        // error: (err) => {
        //   this.isSubmitting = false;
        //   this.showLoadingLogo = false;

        //   // Since the interceptor converts HttpErrorResponse to Error, check the message
        //   const isRequestExists =
        //     (err.message && err.message.includes('400')) ||
        //     (err.message && err.message.toLowerCase().includes('exists'));

        //   // if (err.status === 400) {
        //   if (isRequestExists) {
        //     this.sweetAlertService.warning(
        //       this.en == 'en'
        //         ? 'Cannot request this service'
        //         : 'لا يمكن بدء الخدمة',
        //       this.en == 'en' ? 'A request already exists' : 'يوجد طلب بالفعل',
        //       this.en == 'en' ? 'Ok' : 'موافق'
        //     );
        //   } else {
        //     this.sweetAlertService.error(
        //       this.en === 'en' ? 'Alert' : 'تنبيه',
        //       this.en === 'en' ? 'Error occurred!' : 'حدث خطأ!',
        //       this.en === 'en' ? 'Ok' : 'موافق'
        //     );
        //   }
        // },
        error: (err) => {
          this.isSubmitting = false;
          this.showLoadingLogo = false;

          console.group('API ERROR 🔴');
          console.log('Full Error:', err);
          console.log('Message:', err.message);
          console.log('Stack:', err.stack);
          console.groupEnd();

          const isRequestExists =
            (err.message && err.message.includes('400')) ||
            (err.message && err.message.toLowerCase().includes('exists'));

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

  onSubmitTestAlert() {
    const formValue = this.form.value;
    const selectedLicenseId = formValue.licenseActivityId;
    const licenseTypeAr =
      this.licenseTypes.find((type) => type.value === selectedLicenseId)
        ?.label || null;
    const licenseTypeEn =
      this.licenseTypesEn.find((type) => type.value === selectedLicenseId)
        ?.label || null;

    this.sweetAlertService.successWithRating(
      this.en === 'en'
        ? 'Request Submitted Successfully'
        : 'تم تقديم الطلب بنجاح',
      this.en === 'en'
        ? 'Your license request of non-networked water services for ' +
        licenseTypeEn +
        ' has been received, request number is: ' +
        0
        : 'تم استلام طلب ترخيص خدمات المياه اللاشبكية لنوع ' +
        licenseTypeAr +
        '، رقم الطلب هو: ' +
        0
    );
  }

  // map starts

  // // Open map modal for a specific plant
  // openMapModal(index: number) {
  //   this.currentPlantIndex = index;
  //   const plantFormGroup = this.plants.at(index) as FormGroup;

  //   const lat = Number(plantFormGroup.get('latitude')?.value);
  //   const lng = Number(plantFormGroup.get('longitude')?.value);

  //   if (lat && lng && !isNaN(lat) && !isNaN(lng)) {
  //     this.currentMarkerPosition = { lat, lng };
  //   } else {
  //     // Default to Riyadh coordinates if no valid coordinates exist
  //     this.currentMarkerPosition = { lat: 24.7136, lng: 46.6753 };
  //   }

  //   this.showMap = true;
  // }

  // // Handle map modal close
  // onMapClose() {
  //   this.showMap = false;
  //   this.currentPlantIndex = null;
  //   this.currentMarkerPosition = null;
  // }

  // // Handle marker position change from the map component
  // onMarkerPositionChange(position: { lat: number; lng: number }) {
  //   this.currentMarkerPosition = position;
  // }

  // // Handle location selection confirmation
  // onLocationChoose() {
  //   if (this.currentPlantIndex !== null && this.currentMarkerPosition) {
  //     const plantFormGroup = this.plants.at(
  //       this.currentPlantIndex
  //     ) as FormGroup;

  //     plantFormGroup.patchValue({
  //       latitude: this.formatCoordinate(this.currentMarkerPosition.lat),
  //       longitude: this.formatCoordinate(this.currentMarkerPosition.lng),
  //     });

  //     // Mark form as dirty to enable submit button
  //     this.form.markAsDirty();
  //   }
  //   this.onMapClose();
  // }

  // // Helper method to format coordinate to 8 decimal places
  // private formatCoordinate(coord: number): string {
  //   return coord.toFixed(8);
  // }

  // map ends

  resetForm() {
    this.form = this.initForm();
    // this.addPlant();
    this.addVehicle();
    this.form.get('requesterType')?.setValue(null);
  }

  // Method to update file validation based on requesterType
  updateFileValidation(requesterType: string) {
    const nationalIdFileControl = this.form.get('nationalIdFile');
    const commercialRegisterFileControl = this.form.get(
      'commercialRegisterFile'
    );

    // Reset validators first
    nationalIdFileControl?.clearValidators();
    commercialRegisterFileControl?.clearValidators();

    if (requesterType === 'person') {
      // Person: National ID is required, Commercial Register is not
      nationalIdFileControl?.setValidators(Validators.required);
      commercialRegisterFileControl?.setValidators(null);
    } else if (requesterType === 'establishment') {
      // Establishment: Commercial Register is required, National ID is not
      nationalIdFileControl?.setValidators(null);
      commercialRegisterFileControl?.setValidators(Validators.required);
    }

    // Update validation status
    nationalIdFileControl?.updateValueAndValidity();
    commercialRegisterFileControl?.updateValueAndValidity();
  }

  updateNationalIdOrUnifiedNumberPattern(requesterType: string) {
    // Update the nationalIdOrUnifiedNumber field validation based on requester type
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
        ? 'SWA | Non-Networked Water Services License Request (Tanker)'
        : 'الهيئة السعودية للمياه | طلب ترخيص خدمات المياه الاشبكية (صهريج)';
    const description =
      this.en === 'en'
        ? 'Non-Networked Water Services License Request (Tanker)'
        : 'الهيئة السعودية للمياه | طلب ترخيص خدمات المياه الاشبكية (صهريج)';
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
          ? 'Saudi Water Authority, SWA, License ,Request'
          : 'الهيئة السعودية للمياه, SWA, طلب ,ترخيص',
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

export interface CreateNonNetworkWaterLicenseRequest {
  id?: number;
  // requesterType: string;

  // activity info
  licenseActivityId: string;
  licenseActivityNameAr: string;
  licenseActivityNameEn: string;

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

  // info
  transportAuthorityPermitNumber: string;
  tankerCapacity?: number;

  // files
  nationalIdFile?: File;
  commercialRegisterFile?: File;
  transportAuthorityPermitFile?: File;
  vehicleLicenseFile?: File;
  tankerImageWithPlateNumber?: File;
  // tankerQualificationCertificate?: File;

  // Json
  // plantsJson?: string;
  vehiclesJson?: string;
}

// interface Plant {
//   name: string;
//   latitude: string;
//   longitude: string;
// }

interface Vehicle {
  plateNumber: string;
  manufacturingDate: string,
  // chassisNumber: string;
  serialNumber: string;
  // accessPointNumber: string;
  ownerName: string;
  authorizedDriver: string;
  authorizationReason: string;
  tankerCapacity: number;
}
