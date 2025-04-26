import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaButtonComponent } from '../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { SaudiCitiesService } from '../../_shared/_services/saudi-cities.service';
import { SaudiCityApiService } from '../../_shared/_services/saudi-city-api.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { LicenseService } from './license.service';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../core/services/url.service';

@Component({
  selector: 'app-license-service-request',
  templateUrl: './license-service-request.component.html',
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
    DgaLoaderComponent
  ],
  animations: [
    trigger('fadeInOut', [
      state('void', style({ 
        opacity: 0,
        transform: 'translateY(20px)'
      })),
      transition(':enter', [
        animate('300ms ease-out', style({ 
          opacity: 1,
          transform: 'translateY(0)'
        }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ 
          opacity: 0,
          transform: 'translateY(10px)'
        }))
      ])
    ])
  ]
})
export class LicenseServiceRequestComponent implements OnInit {
  en = $localize`:@@en:en`;
  form: FormGroup;
  
  showLogo = true;
  useTestData = false;

  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];
  regions: { value: string; label: string }[] = [];


  licenseTypes: { value: string; label: string }[] = [
    { value: 'potable-water', label: 'مياه صالحة للشرب' },
    { value: 'non-potable-water', label: 'مياه غير صالحة للشرب' },
    { value: 'treated-water', label: 'مياه معالجة' },
    { value: 'wastewater', label: 'تجميع مياه الصرف' }
  ];

  licenseTypesEn: { value: string; label: string }[] = [
    { value: 'potable-water', label: 'Potable Water' },
    { value: 'non-potable-water', label: 'Non-Potable Water' },
    { value: 'treated-water', label: 'Treated Water' },
    { value: 'wastewater', label: 'Wastewater Collection' }
  ];

  pageName: ILocalizedItem = {
    en: 'Non-Networked Water Services License Request (Tanker)',
    ar: 'طلب ترخيص خدمات المياه الاشبكية ( صهريج)',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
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

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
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
    this.showLogo = false;
    this.setMetaTags();
    this.loadRegions();

    // Add initial plant/supplier and vehicle
    if (!this.useTestData) {
      this.addPlant();
      this.addVehicle();
    } else {
    // Pre-populate with test data for convenience
    this.initTestData();    }
  }

  initForm() {
    return this.fb.group({
      id: [0],
      licenseActivityId: [null, Validators.required],
      requesterName: [null, Validators.required],
      unifiedNumber: [null, Validators.required],
      transportAuthorityPermitNumber: [null, Validators.required],
      region: [null, Validators.required],
      city: [null, Validators.required],
      tankerCapacity: [null, Validators.required],
      plants: this.fb.array([]), // المورد ( الشيب أو المحطة )
      vehicles: this.fb.array([]), // Vehicle details
      // Files - Note: We set these to empty strings initially to avoid validator errors with trim()
      nationalIdFile: [null, Validators.required],
      commercialRegisterFile: [null, Validators.required],
      transportAuthorityPermitFile: [null, Validators.required],
      vehicleLicenseFile: [null, Validators.required],
      tankerImageWithPlateNumber: [null, Validators.required],
      tankerQualificationCertificate: [null, Validators.required],
    });
  }

  initTestData() {
    // Set main form values
    this.form.patchValue({
      id: 0,
      licenseActivityId: 'potable-water',
      requesterName: 'Test Company LLC',
      unifiedNumber: '1234567890',
      transportAuthorityPermitNumber: '98765432',
      region: 'RD', // Riyadh
      city: 'RUH', // Riyadh city
      tankerCapacity: 5000,
    });

    // Add test plants
    this.addTestPlant({
      name: 'Main Supply Plant',
      latitude: '24.7136',
      longitude: '46.6753'
    });

    this.addTestPlant({
      name: 'Secondary Plant',
      latitude: '24.6917',
      longitude: '46.7169'
    });

    // Add test vehicles
    this.addTestVehicle({
      plateNumber: 'ABC-1234',
      chassisNumber: 'CH98765432101',
      serialNumber: 'SN12345678',
      ownerName: 'Mohammed Ahmed',
      phoneNumber: '0501234567',
      email: 'driver1@example.com',
      authorizedDriver: 'Ahmed Mohammed',
      authorizationReason: 'Primary Driver'
    });

    this.addTestVehicle({
      plateNumber: 'XYZ-9876',
      chassisNumber: 'CH12345678901',
      serialNumber: 'SN98765432',
      ownerName: 'Ali Salem',
      phoneNumber: '0509876543',
      email: 'driver2@example.com',
      authorizedDriver: 'Salem Ali',
      authorizationReason: 'Backup Driver'
    });

    // For file fields, we leave them as empty strings
    console.log('Test data initialized');
  }

  // Helper method to add a test plant
  addTestPlant(plantData: Plant) {
    const plant = this.fb.group({
      name: [plantData.name, Validators.required],
      latitude: [plantData.latitude, Validators.required],
      longitude: [plantData.longitude, Validators.required],
    });

    this.plants.push(plant);
  }

  // Helper method to add a test vehicle
  addTestVehicle(vehicleData: Vehicle) {
    const vehicle = this.fb.group({
      plateNumber: [vehicleData.plateNumber, Validators.required],
      chassisNumber: [vehicleData.chassisNumber, Validators.required],
      serialNumber: [vehicleData.serialNumber, Validators.required],
      ownerName: [vehicleData.ownerName, Validators.required],
      phoneNumber: [vehicleData.phoneNumber, Validators.required],
      email: [vehicleData.email, [Validators.required, Validators.email]],
      authorizedDriver: [vehicleData.authorizedDriver, Validators.required],
      authorizationReason: [vehicleData.authorizationReason, Validators.required],
    });

    this.vehicles.push(vehicle);
  }

  loadLocations() {
    // Load provinces from the API
    this.saudiCityApiService.getProvincesForDropdown().subscribe(
      provinces => {
        this.provinces = provinces;
        console.log('loading provinces:', provinces);

      },
      error => {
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
      cities => {
        this.cities = cities;
        console.log('loading cities:', cities);
      },
      error => {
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

  get plants() {
    return this.form.get('plants') as FormArray;
  }

  addPlant() {
    const plant = this.fb.group({
      name: [null, Validators.required],
      latitude: [null, Validators.required],
      longitude: [null, Validators.required],
    });

    this.plants.push(plant);
  }

  removePlant(index: number) {
    if (this.plants.length > 1) {
      this.plants.removeAt(index);
    }
  }

  get vehicles() {
    return this.form.get('vehicles') as FormArray;
  }

  addVehicle() {
    const vehicle = this.fb.group({
      plateNumber: [null, Validators.required],
      chassisNumber: [null, Validators.required],
      serialNumber: [null, Validators.required],
      ownerName: [null, Validators.required],
      phoneNumber: [null, Validators.required],
      email: [null, [Validators.required, Validators.email]],
      authorizedDriver: [null, Validators.required],
      authorizationReason: [null, Validators.required],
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

      const formValue = this.form.value;

      // Handle form submission
      console.log('Form submitted:', this.form.value);

      // Handle plants and vehicles data
      const plants = formValue.plants?.map((plant: Plant) => {
        return {
          ...plant,
        };
      }) || [];
      
      const vehicles = formValue.vehicles?.map((vehicle: Vehicle) => {
        return {
          ...vehicle,
        };
      }) || [];

      // Prepare the request model
      const requestModel: CreateLicenseRequest = {
        ...formValue,
        licenseActivityNameAr: null,
        licenseActivityNameEn: null,
        plantsJson: JSON.stringify(plants),
        vehiclesJson: JSON.stringify(vehicles)
      };

      console.log('model data', requestModel);

      this.licenseService.createExternalLicenseRequest(requestModel).subscribe({
        next: () => {
          // this.router.navigate(['/dashboard/license-requests']);

          this.sweetAlertService.success(
            this.en === 'en' 
              ? 'Success' 
              : 'تم بنجاح',
            this.en === 'en' 
              ? 'Your license request has been submitted successfully' 
              : 'تم تقديم طلب الترخيص بنجاح',
            this.en === 'en' ? 'Close' : 'اغلاق'
          );
            
        },
        error: (err) => {
            if (err.status === 400) {
                this.sweetAlertService.warning(
                    this.en == 'en' ? 'Cannot request this service' : 'لا يمكن طلب الخدمة',
                    this.en == 'en' ? 'A request already exists' : 'يوجد طلب بالفعل',
                    this.en == 'en' ? 'Ok' : 'موافق'
                );
                // this.router.navigate(['/dashboard/license-requests']);
            } else {
                this.sweetAlertService.error(
                    this.en === 'en' ? 'Alert' : 'تنبيه',
                    this.en === 'en' ? 'Error occurred!' : 'حدث خطأ!',
                    this.en === 'en' ? 'Ok' : 'موافق'
                );
            }
        }
      });

    } else {
      // Mark all form controls as touched to show validation errors
      this.markFormGroupTouched(this.form);
      
      this.sweetAlertService.warning(
        this.en === 'en' 
          ? 'Error' 
          : 'خطأ',
        this.en === 'en' 
          ? 'Please fill in all required fields correctly' 
          : 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح',
        this.en === 'en' ? 'OK' : 'موافق'
      );
    }
  }
  
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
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
        : 'الهيئة السعودية للمياه | طلب ترخيص خدمات المياه الاشبكية ( صهريج)';
    const description =
      this.en === 'en'
        ? 'Non-Networked Water Services License Request (Tanker)'
        : 'الهيئة السعودية للمياه | طلب ترخيص خدمات المياه الاشبكية ( صهريج)';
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

export interface CreateLicenseRequest {
  id?: number;
  licenseActivityId: string;
  licenseActivityNameAr: string;
  licenseActivityNameEn: string;
  requesterName: string;
  unifiedNumber: string;
  transportAuthorityPermitNumber: string;
  region: string;
  city: string;
  tankerCapacity: number;
  // Files will be handled separately
  nationalIdFile?: File;
  commercialRegisterFile?: File;
  transportAuthorityPermitFile?: File;
  vehicleLicenseFile?: File;
  tankerImageWithPlateNumber?: File;
  tankerQualificationCertificate?: File;
  // Json
  plantsJson?: string;
  vehiclesJson?: string;
}

interface Plant {
  name: string;
  latitude: string;
  longitude: string;
}

interface Vehicle {
  plateNumber: string;
  chassisNumber: string;
  serialNumber: string;
  ownerName: string;
  phoneNumber: string;
  email: string;
  authorizedDriver: string;
  authorizationReason: string;
}