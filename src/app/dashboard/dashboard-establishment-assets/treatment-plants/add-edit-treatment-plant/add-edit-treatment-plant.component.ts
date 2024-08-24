import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDisplayComponent } from '../../../../_shared/_forms/file-display/file-display.component';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent } from '../../../../_shared/_forms/text-input-modern/text-input-modern.component';
import { TREATMENT_TYPE_OPTIONS, TreatmentPlant } from '../../../../_shared/_models/treatment-plant';
import { User } from '../../../../_shared/_models/user';
import { SaudiCitiesService } from '../../../../_shared/_services/saudi-cities.service';
import { AccountService } from '../../../../_shared/_services/account.service';
import { CompanyAssetsService } from '../../../../_shared/_services/company-assets.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { CompanyAssetStatus } from '../../../../_shared/_models/enums';
import { LeafletMapChooseComponent } from '../../../../_shared/components/leaflet-map-choose/leaflet-map-choose.component';
import { LeafletMapComponent } from '../../../../_shared/components/leaflet-map/leaflet-map.component';

@Component({
  selector: 'app-add-edit-treatment-plant',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    TextInputModernComponent, 
    DropdownInputComponent, 
    FileDropzoneComponent, 
    FileDisplayComponent,
    LeafletMapComponent,
    LeafletMapChooseComponent
  ],
  templateUrl: './add-edit-treatment-plant.component.html',
  styleUrls: ['./add-edit-treatment-plant.component.css']
})
export class AddEditTreatmentPlantComponent implements OnInit {
  en = $localize`:@@en:en`;

  treatmentPlantsData: TreatmentPlant[] | undefined;
  companyId: number = 0;
  form: FormGroup;
  treatmentTypeOptions = TREATMENT_TYPE_OPTIONS;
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
      treatmentPlants: this.fb.array([]),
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
    this.service.getTreatmentPlants(this.companyId).subscribe({
      next: (response: TreatmentPlant[]) => {
        this.treatmentPlantsData = response;
        this.populateForm(this.treatmentPlantsData ?? []);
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

  populateForm(data: TreatmentPlant[]) {
    const treatmentPlantsControl = this.form.get('treatmentPlants') as FormArray;
    treatmentPlantsControl.clear();
    data.forEach((plant) => {
      const isLicensed = plant.wastewaterTreatmentStatus === CompanyAssetStatus.Licensed;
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
        environmentalComplianceApproval: [plant.environmentalComplianceApproval],
        plantLandApprovalLicense: [plant.plantLandApprovalLicense],
        landPlan: [plant.landPlan],
        wastewaterTreatmentStatus: [plant.wastewaterTreatmentStatus],
        companyId: [this.companyId],
        isDeleted: [false],
      });
      if (isLicensed) {
        plantGroup.disable();
        plantGroup.updateValueAndValidity();
      }
      treatmentPlantsControl.push(plantGroup);
    });
    if (treatmentPlantsControl.length === 0) {
      this.addTreatmentPlant();
    }
  }

  onFileChanged() {
    this.form.markAsDirty();
  }

  get treatmentPlants() {
    return this.form.get('treatmentPlants') as FormArray;
  }

  addTreatmentPlant() {
    const plant = this.fb.group({
      id: 0,
      number: ['', Validators.required],
      name: ['', Validators.required],
      location: ['', Validators.required],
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
      wastewaterTreatmentStatus: [CompanyAssetStatus.Unlicensed],
      companyId: this.companyId,
      isDeleted: [false],
    });
    this.treatmentPlants.push(plant);
  }

  removeTreatmentPlant(index: number) {
    const control = this.treatmentPlants.at(index);
    const id = control.value.id;
    if (id === 0) {
      this.treatmentPlants.removeAt(index);
    } else {
      control.get('isDeleted')!.setValue(true);
      control.markAsDirty();
      this.form.markAsDirty();
      this.form.updateValueAndValidity();
    }
  }

  getVisibleIndex(currentIndex: number): number {
    return this.treatmentPlants.controls.filter(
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
    const allTreatmentPlants = this.form.get('treatmentPlants') as FormArray;
    const treatmentPlantsData: TreatmentPlant[] = allTreatmentPlants.controls
      .filter((control) => {
        return !control.disabled;
      })
      .map((control) => {
        return control.value;
      });
    const payload = {
      companyId: this.companyId,
      treatmentPlants: treatmentPlantsData,
    };
    this.manageTreatmentPlants(payload);
  }

  manageTreatmentPlants(payload: any) {
    this.service.manageTreatmentPlants(payload).subscribe({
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
    const option = this.treatmentTypeOptions.find(
      (opt) => opt.stringId.toLowerCase() === technologyType?.toLowerCase()
    );
    return option ? option.value : null;
  }

  // Map functionality

  openMapModal(index: number) {
    this.currentPlantIndex = index;
    const control = this.treatmentPlants.at(index);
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
      const control = this.treatmentPlants.at(this.currentPlantIndex);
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
    this.service.downloadT_PlantFile(companyId, event.fileName).subscribe(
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
