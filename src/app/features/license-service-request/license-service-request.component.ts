import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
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
    // CheckboxInputComponent,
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

  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];

  pageName: ILocalizedItem = {
    en: 'Non-Networked Water Services License Request (Tanker)',
    ar: 'طلب ترخيص خدمات المياه الاشبكية ( صهريج)',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  // licenseTypes: { value: string; label: string }[] = [
  //   { value: 'potable-water', label: 'مياه صالحة للشرب' },
  //   { value: 'non-potable-water', label: 'مياه غير صالحة للشرب' },
  //   { value: 'treated-water', label: 'مياه معالجة' },
  //   { value: 'wastewater', label: 'تجميع مياه الصرف' }
  // ];

  licenseTypes: { value: string; label: ILocalizedItem }[] = [
    { 
      value: 'potable-water', 
      label: { 
        en: 'Potable Water', 
        ar: 'مياه صالحة للشرب' 
      } 
    },
    { 
      value: 'non-potable-water', 
      label: { 
        en: 'Non-Potable Water', 
        ar: 'مياه غير صالحة للشرب' 
      } 
    },
    { 
      value: 'treated-water', 
      label: { 
        en: 'Treated Water', 
        ar: 'مياه معالجة' 
      } 
    },
    { 
      value: 'wastewater', 
      label: { 
        en: 'Wastewater Collection', 
        ar: 'تجميع مياه الصرف' 
      } 
    }
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private saudiCityApiService: SaudiCityApiService,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private licenseService: LicenseService,
  ) {
    this.form = this.initForm();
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
      
      // Files
      nationalIdFile: [null, Validators.required],
      commercialRegisterFile: [null, Validators.required],
      transportAuthorityPermitFile: [null, Validators.required],
      vehicleLicenseFile: [null, Validators.required],
      tankerImageWithPlateNumber: [null, Validators.required],
      tankerQualificationCertificate: [null, Validators.required],
    });
  }

  ngOnInit() {
    this.showLogo = false;
    this.loadLocations();
    // Add initial plant/supplier and vehicle
    this.addPlant();
    this.addVehicle();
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

  get plants() {
    return this.form.get('plants') as FormArray;
  }

  addPlant() {
    const plant = this.fb.group({
      id: [0],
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

// Define interfaces
interface Plant {
  // id: number;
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