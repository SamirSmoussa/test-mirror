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

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private saudiCityApiService: SaudiCityApiService,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
  ) {
    this.form = this.fb.group({
      licenseActivityId: [null],
      requesterName: [null],
      unifiedNumber: [null],
      transportAuthorityPermitNumber: [null],
      region: [null],
      city: [null],

      // Vehicle details
      // vehicleLicenseNumber: [null],
      plateNumber: [null],
      chassisNumber: [null],
      serialNumber: [null],
      ownerName: [null],
      tankerCapacity: [null],

      // Contact Information
      phoneNumber: [null],
      email: [null],
      
      // Tanker operation
      authorizedDriver: [null],
      authorizationReason: [null],
      
      // Files
      nationalIdFile: [null],
      commercialRegisterFile: [null],
      transportAuthorityPermitFile: [null],
      vehicleLicenseFile: [null],
      tankerImageWithPlateNumber: [null],
      tankerQualificationCertificate: [null],

      plants: this.fb.array([]), // المورد ( الشيب أو المحطة )
    });
  }

  ngOnInit() {
    this.showLogo = false;
    this.loadLocations();
    // Add initial plant/supplier
    this.addPlant();
  }

  loadLocations() {
    // Load provinces from the API
    this.saudiCityApiService.getProvincesForDropdown().subscribe(
      provinces => {
        this.provinces = provinces;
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
    const contract = this.fb.group({
      id: [0],
      name: [null, Validators.required],
      latitude: [null, Validators.required],
      longitude: [null, Validators.required],
      isDeleted: [false],
    });

    this.plants.push(contract);
  }

  removePlant(index: number) {
    this.plants.removeAt(index);
  }

  onSubmit() {
    if (this.form.valid) {
      // Handle form submission
      console.log('Form submitted:', this.form.value);
      // this.sweetAlertService.success(
      //   this.en === 'en' 
      //     ? 'Success' 
      //     : 'تم بنجاح',
      //   this.en === 'en' 
      //     ? 'Your license request has been submitted successfully' 
      //     : 'تم تقديم طلب الترخيص بنجاح'
      // );
    } else {
      // Mark all form controls as touched to show validation errors
      this.markFormGroupTouched(this.form);
      
      // this.sweetAlertService.error(
      //   this.en === 'en' 
      //     ? 'Error' 
      //     : 'خطأ',
      //   this.en === 'en' 
      //     ? 'Please fill in all required fields correctly' 
      //     : 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح'
      // );
    }
  }
  
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach(ctrl => {
          if (ctrl instanceof FormGroup) {
            this.markFormGroupTouched(ctrl);
          } else {
            ctrl.markAsTouched();
          }
        });
      }
    });
  }
}