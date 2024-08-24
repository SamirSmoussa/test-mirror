import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { User } from '../../../../_shared/_models/user';
import { AccountService } from '../../../../_shared/_services/account.service';
import { CompanyAssetsService } from '../../../../_shared/_services/company-assets.service';
import { SaudiCitiesService } from '../../../../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { ProductionPlant, TECHNOLOGY_TYPE_OPTIONS } from '../../../../_shared/_models/production-plant';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent } from '../../../../_shared/_forms/text-input-modern/text-input-modern.component';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { FileDisplayComponent } from '../../../../_shared/_forms/file-display/file-display.component';
import { CompanyAssetStatus } from '../../../../_shared/_models/enums';
import { LeafletMapChooseComponent } from '../../../../_shared/components/leaflet-map-choose/leaflet-map-choose.component';
import { LeafletMapComponent } from '../../../../_shared/components/leaflet-map/leaflet-map.component';

@Component({
  selector: 'app-add-edit-production-plant',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    TextInputModernComponent, 
    DropdownInputComponent, 
    FileDropzoneComponent, 
    FileDisplayComponent,
    LeafletMapComponent,
    LeafletMapChooseComponent,
  ],
  templateUrl: './add-edit-production-plant.component.html',
  styleUrls: ['./add-edit-production-plant.component.css'],
})

export class AddEditProductionPlantComponent implements OnInit {
  en = $localize`:@@en:en`;

  productionPlantsData: ProductionPlant[] | undefined;
  companyId: number = 0;
  form: FormGroup;
  technologyTypeOptions = TECHNOLOGY_TYPE_OPTIONS;
  fileName: string | null = null;

  user: User | null = null;
  cities: { value: string; label: string }[] = [];
  showMap: boolean = false;
  currentPlantIndex: number | null = null;
  currentMarkerPosition: { lat: number; lng: number } | null = null;

  @ViewChild(LeafletMapComponent) leafletMap!: LeafletMapComponent;

  constructor(
    private fb: FormBuilder,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private service: CompanyAssetsService,
    public accountService: AccountService
  ) {
    this.form = this.fb.group({
      productionPlants: this.fb.array([]),
    });
  }

  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.accountService.currentUser$.subscribe((user) => {
        this.user = user;
        if (user) {
          let isloggedinAsCompany = user.islogedinasCompany && user.chosenCompany;
          if (isloggedinAsCompany) {
            this.companyId = user.chosenCompany.id;
            this.loadData();
          }
        }
      });

      this.loadCities();
    }
  }

  loadCities() {
    const allCities = this.saudiCitiesService.getAllCities();
    this.cities = allCities.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));
  }

  loadData() {
    this.service.getProductionPlants(this.companyId).subscribe({
      next: (response: ProductionPlant[]) => {
        this.productionPlantsData = response;
        this.populateForm(this.productionPlantsData ?? []);
      },
      error: (err) => {
        console.error('Failed to load data', err);
        this.sweetAlertService.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en' ? 'Failed to load data.' : 'فشل في تحميل البيانات.',
          this.en === 'en' ? 'OK' : 'موافق'
        );
      },
    });
  }

  populateForm(data: ProductionPlant[]) {
    const productionPlantsControl = this.form.get('productionPlants') as FormArray;
    productionPlantsControl.clear();

    data.forEach((plant) => {
      const isLicensed = plant.purifiedWaterStatus === CompanyAssetStatus.Licensed
        || plant.desalinatedWaterStatus === CompanyAssetStatus.Licensed;
      const plantGroup = this.fb.group({
        id: [plant.id],
        number: [plant.number, Validators.required],
        name: [plant.name, Validators.required],
        location: [plant.location, Validators.required],
        technologyType: [plant.technologyType, Validators.required],
        designCapacity: [plant.designCapacity, [Validators.required, Validators.min(0)]],
        commercialOperationDate: [plant.commercialOperationDate, Validators.required],
        lifespan: [plant.lifespan, [Validators.required, Validators.min(0)]],
        latitude: [plant.latitude, Validators.required],
        longitude: [plant.longitude, Validators.required],
        energyEfficiencyApproval: [plant.energyEfficiencyApproval],
        environmentalComplianceApproval: [plant.environmentalComplianceApproval,],
        plantLandApprovalLicense: [plant.plantLandApprovalLicense,],
        landPlan: [plant.landPlan,],
        purifiedWaterStatus: [plant.purifiedWaterStatus],
        desalinatedWaterStatus: [plant.desalinatedWaterStatus],
        companyId: [this.companyId],
        isDeleted: [false],
      });

      if (isLicensed) {
        plantGroup.disable();
        plantGroup.updateValueAndValidity();
      }

      productionPlantsControl.push(plantGroup);
    });

    if (productionPlantsControl.length === 0) {
      this.addProductionPlant();
    }
  }

  onFileChanged() {
    this.form.markAsDirty();
  }

  get productionPlants() {
    return this.form.get('productionPlants') as FormArray;
  }

  addProductionPlant() {
    const plant = this.fb.group({
      id: 0,
      number: ['', Validators.required],
      name: ['', Validators.required],
      location: [null, Validators.required],
      technologyType: [null, Validators.required],
      designCapacity: [null, [Validators.required, Validators.min(0)]],
      commercialOperationDate: [null, Validators.required],
      lifespan: [null, [Validators.required, Validators.min(0)]],
      latitude: [null, Validators.required],
      longitude: [null, Validators.required],
      energyEfficiencyApproval: [null, Validators.required],
      environmentalComplianceApproval: [null, Validators.required],
      plantLandApprovalLicense: [null, Validators.required],
      landPlan: [null, Validators.required],
      purifiedWaterStatus: [CompanyAssetStatus.Unlicensed],
      desalinatedWaterStatus: [CompanyAssetStatus.Unlicensed],
      companyId: this.companyId,
      isDeleted: [false],
    });
    this.productionPlants.push(plant);
  }

  removeProductionPlant(index: number) {
    const control = this.productionPlants.at(index);
    const id = control.value.id;

    if (id === 0) {
      this.productionPlants.removeAt(index);
    } else {
      control.get('isDeleted')!.setValue(true);
      control.markAsDirty();
      this.form.markAsDirty();
      this.form.updateValueAndValidity();
    }
  }

  getVisibleIndex(currentIndex: number): number {
    return this.productionPlants.controls.filter(
      (control, index) => !control.get('isDeleted')?.value && index < currentIndex
    ).length;
  }

  onSubmit() {
    if (this.form.valid) {
      this.sweetAlertService
        .confirm(
          this.en == 'en' ? 'Confirm Saving' : 'تأكيد حفظ البيانات',
          this.en == 'en'
            ? 'Are you sure you want to save this data?'
            : 'هل أنت متأكد من رغبتك في حفظ هذه البيانات؟',
          this.en == 'en' ? 'Yes, save' : 'نعم، احفظ البيانات',
          this.en == 'en' ? 'Cancel' : 'إلغاء العملية'
        )
        .then((result) => {
          if (result.isConfirmed) {
            console.log(this.form.value);
            this.setPayloadAndSubmit();
          }
        });
    } else {
      this.form.markAllAsTouched();
      this.sweetAlertService.error(
        this.en == 'en' ? 'Error' : 'خطأ في البيانات',
        this.en == 'en'
          ? 'Please fill in all required fields correctly.'
          : 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح.',
        this.en == 'en' ? 'OK' : 'فهمت'
      );
    }
  }

  setPayloadAndSubmit() {
    const allProductionPlants = this.form.get('productionPlants') as FormArray;
    const productionPlantsData: ProductionPlant[] = allProductionPlants.controls
      .filter((control) => {
        return !control.disabled;
      })
      .map((control) => {
        return control.value;
      });

    const payload = {
      companyId: this.companyId,
      productionPlants: productionPlantsData,
    };

    this.manageProductionPlants(payload);
  }

  manageProductionPlants(payload: any) {
    this.service.manageProductionPlants(payload).subscribe({
      next: (response) => {
        this.sweetAlertService.success(
          this.en === 'en' ? 'Success' : 'تمت العملية بنجاح',
          this.en === 'en'
            ? 'Your data has been saved successfully.'
            : 'تم حفظ البيانات الخاصة بك بنجاح.',
          this.en === 'en' ? 'OK' : 'موافق'
        );

        this.loadData();
      },
      error: (error) => {
        this.sweetAlertService.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en' ? 'Failed to save data.' : 'فشل في حفظ البيانات.',
          this.en === 'en' ? 'OK' : 'موافق'
        );
        console.error(error);
      },
    });
  }

  getTechnologyTypeValue(technologyType: string): number | null {
    const option = this.technologyTypeOptions.find(
      (opt) => opt.stringId.toLowerCase() === technologyType?.toLowerCase()
    );
    return option ? option.value : null;
  }

  // Map functionality

  openMapModal(index: number) {
    this.currentPlantIndex = index;
    const control = this.productionPlants.at(index);
    const lat = control.get('latitude')?.value;
    const lng = control.get('longitude')?.value;

    if (lat && lng) {
      this.currentMarkerPosition = { lat, lng };
    } else {
      this.currentMarkerPosition = null;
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
      const control = this.productionPlants.at(this.currentPlantIndex);
      control.patchValue({
        latitude: this.formatCoordinate(this.currentMarkerPosition.lat),
        longitude: this.formatCoordinate(this.currentMarkerPosition.lng),
      });
      this.form.markAsDirty();
    }
    this.onMapClose();
  }

  private formatCoordinate(coord: number): number {
    return Number(coord.toFixed(8));
  }

  getStatusName(status: CompanyAssetStatus): string {
    switch (status) {
      case CompanyAssetStatus.Unlicensed:
        return this.en === 'en' ? 'Unlicensed' : 'غير مرخص';
      case CompanyAssetStatus.Licensed:
        return this.en === 'en' ? 'Licensed' : 'مرخص';
      case CompanyAssetStatus.Expired:
        return this.en === 'en' ? 'Expired' : 'منتهي الصلاحية';
      default:
        return this.en === 'en' ? 'Unknown' : 'غير معروف';
    }
  }


  // Files

  handleFileAction(event: { action: 'view' | 'download'; fileName: string }, companyId: number) {
    this.service.downloadP_PlantFile(companyId, event.fileName).subscribe(
      (blob) => {
        const url = window.URL.createObjectURL(blob);
        if (event.action === 'view') {
          const fileDisplayComponent = this.fileDisplayComponents.find(
            (c) => c.fileName === event.fileName
          );
          if (fileDisplayComponent) {
            fileDisplayComponent.openInPopup(url);
          }
        } else if (event.action === 'download') {
          this.downloadBlob(blob, event.fileName);
        }
      },
      (error) => {
        // this.toastr.error('Failed to process file');
      }
    );
  }

  private downloadBlob(blob: Blob, fileName: string) {
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(link.href);
  }


  @ViewChildren(FileDisplayComponent) fileDisplayComponents!: QueryList<FileDisplayComponent>;

}