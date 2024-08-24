import {
  Component,
  ElementRef,
  inject,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent } from '../../../../_shared/_forms/text-input-modern/text-input-modern.component';
import {
  TANK_TYPE_OPTIONS,
  SECTOR_OPTIONS,
  StrategicStorageUnit,
} from '../../../../_shared/_models/strategic-storage';
import * as XLSX from 'xlsx';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';
import { BusyService } from '../../../../_shared/_services/busy.service';
import { timer } from 'rxjs';
import { CompanyAssetsService } from '../../../../_shared/_services/company-assets.service';
import { AccountService } from '../../../../_shared/_services/account.service';
import { User } from '../../../../_shared/_models/user';
import {
  SaudiCitiesService,
} from '../../../../_shared/_services/saudi-cities.service';
import { LeafletMapComponent } from '../../../../_shared/components/leaflet-map/leaflet-map.component';
import { LeafletMapChooseComponent } from '../../../../_shared/components/leaflet-map-choose/leaflet-map-choose.component';
import { CompanyAssetStatus } from '../../../../_shared/_models/enums';

@Component({
  selector: 'app-add-edit-strategic-storage',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TextInputModernComponent,
    DropdownInputComponent,
    LeafletMapComponent,
    LeafletMapChooseComponent,
  ],
  templateUrl: './add-edit-strategic-storage.component.html',
  styleUrls: ['./add-edit-strategic-storage.component.css'],
})
export class AddEditStrategicStorageComponent implements OnInit {
  en = $localize`:@@en:en`;

  storageUnitsBluprint: StrategicStorageUnit[] | undefined;
  companyId: number = 0;
  form: FormGroup;
  tankTypeOptions = TANK_TYPE_OPTIONS;
  sectorOptions = SECTOR_OPTIONS;
  fileName: string | null = null;
  
  user: User | null = null;
  cities: { value: string; label: string }[] = [];
  showMap: boolean = false;
  currentStorageUnitIndex: number | null = null;
  currentMarkerPosition: { lat: number; lng: number } | null = null;

  @ViewChild(LeafletMapComponent) leafletMap!: LeafletMapComponent;

  constructor(
    private fb: FormBuilder,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private busyService: BusyService,
    private service: CompanyAssetsService,
    public accountService: AccountService
  ) {
    this.form = this.fb.group({
      storageUnits: this.fb.array([]),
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
    this.service.getStorageUnits(this.companyId).subscribe({
      next: (response: StrategicStorageUnit[]) => {
        const data = response;
        this.storageUnitsBluprint = data;
        this.populateForm(data ?? []);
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

  populateForm(data: StrategicStorageUnit[]) {
    const storageUnitsControl = this.form.get('storageUnits') as FormArray;
    storageUnitsControl.clear();

    data.forEach((unit) => {
      const isLicensed = unit.status === 1;
      const storageUnitGroup = this.fb.group({
        id: [unit.id],
        name: [unit.name, [Validators.required, this.uniqueNameValidator.bind(this)]],
        location: [unit.location, Validators.required],
        tankType: [unit.tankType, Validators.required],
        designCapacity: [unit.designCapacity, [Validators.required, Validators.min(0)]],
        sector: [unit.sector, Validators.required],
        commercialOperationDate: [unit.commercialOperationDate, Validators.required],
        lifespan: [unit.lifespan, [Validators.required, Validators.min(0)]],
        manufacturer: [unit.manufacturer, Validators.required],
        latitude: [unit.latitude, Validators.required],
        longitude: [unit.longitude, Validators.required],
        status: [unit.status],
        companyId: [this.companyId],
        isDeleted: [false],
      });

      if (isLicensed) {
        storageUnitGroup.disable();
        storageUnitGroup.updateValueAndValidity();
      }

      storageUnitsControl.push(storageUnitGroup);
    });

    if (storageUnitsControl.length === 0) {
      this.addStorageUnit();
    }
  }

  get storageUnits() {
    return this.form.get('storageUnits') as FormArray;
  }

  addStorageUnit() {
    const storageUnit = this.fb.group({
      id: [0],
      name: ['', [Validators.required, this.uniqueNameValidator.bind(this)]],
      location: ['', Validators.required],
      tankType: [null, Validators.required],
      designCapacity: [null, [Validators.required, Validators.min(0)]],
      sector: [null, Validators.required],
      commercialOperationDate: [null, Validators.required],
      lifespan: [null, [Validators.required, Validators.min(0)]],
      manufacturer: ['', Validators.required],
      latitude: [null, Validators.required],
      longitude: [null, Validators.required],
      status: [0],
      companyId: this.companyId,
      isDeleted: [false],
    });
    this.storageUnits.push(storageUnit);
  }

  removeStorageUnit(index: number) {
    const control = this.storageUnits.at(index);
    const id = control.value.id;

    if (id === 0) {
      this.storageUnits.removeAt(index);
    } else {
      control.get('isDeleted')!.setValue(true);
      control.markAsDirty();
      this.form.markAsDirty(); // Mark the form as dirty
      this.form.updateValueAndValidity(); // Update the validity of the form
    }
  }

  getVisibleIndex(currentIndex: number): number {
    return this.storageUnits.controls.filter(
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
    const allStorageUnits = this.form.get('storageUnits') as FormArray;
    const storageUnitsData: StrategicStorageUnit[] = allStorageUnits.controls
      .filter((control) => {
        return !control.disabled;
      })
      .map((control) => {
        return control.value;
      });

    const payload = {
      companyId: this.companyId,
      storageUnits: storageUnitsData,
    };

    this.manageStorageUnits(payload);
  }

  manageStorageUnits(payload: any) {
    this.service.manageStorageUnits(payload).subscribe({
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
      complete: () => {},
    });
  }

  @ViewChild('fileInput') fileInput!: ElementRef;

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.fileName = file.name;
      const reader = new FileReader();

      reader.onload = (e: any) => {
        const data = this.parseExcelFile(e.target.result);

        const importData = () => {
          this.busyService.showLoadingLogo();

          timer(1500).subscribe(() => {
            this.populateFormFromExcel(data);

            this.busyService.hideLoadingLogo();

            this.sweetAlertService.success(
              this.en == 'en' ? 'Success' : 'تمت العملية بنجاح',
              this.en == 'en'
                ? 'Data has been imported successfully.'
                : 'تم استيراد البيانات بنجاح.',
              this.en == 'en' ? 'OK' : 'موافق'
            );
          });
        };

        if (this.isFormEmpty()) {
          importData();
        } else {
          this.sweetAlertService
            .confirm(
              this.en == 'en' ? 'Confirm Import' : 'تأكيد استيراد البيانات',
              this.en == 'en'
                ? 'Importing will overwrite existing (unlicensed) data. Do you want to continue?'
                : 'سيؤدي الاستيراد إلى استبدال البيانات الموجودة (غير المرخصة). هل ترغب في المتابعة؟',
              this.en == 'en' ? 'Yes, import' : 'نعم، استورد البيانات',
              this.en == 'en' ? 'Cancel' : 'إلغاء الاستيراد'
            )
            .then((result) => {
              if (result.isConfirmed) {
                importData();
              } else {
                this.fileName = null;
              }
            });
        }

        this.fileInput.nativeElement.value = '';
      };

      reader.readAsBinaryString(file);
    } else {
      this.fileName = null;
    }
  }

  private parseExcelFile(fileContent: string): any[] {
    const workbook = XLSX.read(fileContent, { type: 'binary' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    return XLSX.utils.sheet_to_json(worksheet, { raw: false });
  }

  private isFormEmpty(): boolean {
    return (
      this.storageUnits.length === 0 ||
      this.storageUnits.controls.every((control) =>
        Object.values(control.value).every(
          (value) => value === null || value === '' || value === undefined
        )
      )
    );
  }

  populateFormFromExcel(data: any[]) {

    // re-populate units
    // to avoid invalid units
    // because unlicenesed will be removed anyway
    this.populateForm(this.storageUnitsBluprint ?? []);

    this.storageUnits.controls = this.storageUnits.controls.filter((control, index) => {
      const value = control.value;
      if (value.status === CompanyAssetStatus.Licensed) {
        return true;
      } else if (value.id === 0) {
        return false;
      } else {
        control.get('isDeleted')!.setValue(true);
        return true;
      }
    });

    data.forEach((row: any) => {
      const formGroup = this.fb.group({
        name: [row['Name'] || '', [Validators.required, this.uniqueNameValidator.bind(this)]],
        location: [this.saudiCitiesService.getCityCodeByName(row['Location']), Validators.required],
        tankType: [this.getTankTypeValue(row['Tank Type']), Validators.required],
        designCapacity: [row['Design Capacity'] || null, [Validators.required, Validators.min(0)]],
        sector: [this.getSectorValue(row['Sector']), Validators.required],
        commercialOperationDate: [row['Commercial Operation Date'] || null, Validators.required],
        lifespan: [row['Lifespan (Years)'] || null, [Validators.required, Validators.min(0)]],
        manufacturer: [row['Manufacturer'] || '', Validators.required],
        latitude: [row['Latitude'] || null],
        longitude: [row['Longitude'] || null],
        companyId: this.companyId,
        status: 0,
        isDeleted: [false],
      });
      this.storageUnits.push(formGroup);
    });

    if (this.storageUnits.length === 0) {
      this.addStorageUnit();
    }

    this.checkForDuplicateNames();
    this.form.markAsDirty();
    // this.form.updateValueAndValidity();
  }

  uniqueNameValidator(control: AbstractControl): ValidationErrors | null {
    const name = control.value;
    const storageUnits = this.form.get('storageUnits') as FormArray;
    const isDuplicate = storageUnits.controls.some((unitControl, index) => 
      unitControl.get('name')?.value === name && 
      unitControl !== control.parent &&
      !unitControl.get('isDeleted')?.value // Check if the unit is not marked for deletion
    );
    return isDuplicate ? { duplicateName: true } : null;
  }
  
  checkForDuplicateNames() {
    const storageUnits = this.form.get('storageUnits') as FormArray;
    storageUnits.controls.forEach(control => {
      if (!control.get('isDeleted')?.value) { // Only check non-deleted units
        control.get('name')?.updateValueAndValidity();
      }
    });
  }

  onNameChange() {
    this.checkForDuplicateNames();
  }

  getTankTypeValue(tankType: string): number | null {
    const option = this.tankTypeOptions.find(
      (opt) => opt.stringId.toLowerCase() === tankType?.toLowerCase()
    );
    return option ? option.value : null;
  }

  getSectorValue(sector: string): number | null {
    const option = this.sectorOptions.find(
      (opt) => opt.stringId.toLowerCase() === sector?.toLowerCase()
    );
    return option ? option.value : null;
  }

  downloadExcelTemplate() {
    const templateData = [
      {
        Name: 'Storage Unit 1',
        Location: 'Riyadh',
        'Tank Type': 'Concrete',
        'Design Capacity': 10000,
        Sector: 'Central',
        'Commercial Operation Date': '2023-01-15',
        'Lifespan (Years)': 50,
        Manufacturer: 'Company A',
        Latitude: 24.7136,
        Longitude: 46.6753,
      },
      {
        Name: 'Storage Unit 2',
        Location: 'Jeddah',
        'Tank Type': 'Steel',
        'Design Capacity': 8000,
        Sector: 'Western',
        'Commercial Operation Date': '2022-11-30',
        'Lifespan (Years)': 45,
        Manufacturer: 'Company B',
        Latitude: 21.4858,
        Longitude: 39.1925,
      },
      {
        Name: 'Storage Unit 3',
        Location: 'Dammam',
        'Tank Type': 'Other',
        'Design Capacity': 12000,
        Sector: 'Eastern',
        'Commercial Operation Date': '2024-07-21',
        'Lifespan (Years)': 55,
        Manufacturer: 'Company C',
        Latitude: 26.3173,
        Longitude: 50.224,
      },
      {
        Name: 'Storage Unit 4',
        Location: 'Riyadh',
        'Tank Type': 'Concrete',
        'Design Capacity': 11000,
        Sector: 'Central',
        'Commercial Operation Date': '2023-01-15',
        'Lifespan (Years)': 50,
        Manufacturer: 'Company D',
        Latitude: 24.7136,
        Longitude: 46.6753,
      },
      {
        Name: 'Storage Unit 5',
        Location: 'Jeddah',
        'Tank Type': 'Steel',
        'Design Capacity': 7000,
        Sector: 'Western',
        'Commercial Operation Date': '2022-11-30',
        'Lifespan (Years)': 45,
        Manufacturer: 'Company E',
        Latitude: 21.4858,
        Longitude: 39.1925,
      },
      {
        Name: 'Storage Unit 6',
        Location: 'Dammam',
        'Tank Type': 'Other',
        'Design Capacity': 17000,
        Sector: 'Eastern',
        'Commercial Operation Date': '2024-07-21',
        'Lifespan (Years)': 55,
        Manufacturer: 'Company F',
        Latitude: 26.3173,
        Longitude: 50.224,
      },
      {
        Name: 'Storage Unit 7',
        Location: 'Riyadh',
        'Tank Type': 'Concrete',
        'Design Capacity': 11000,
        Sector: 'Central',
        'Commercial Operation Date': '2023-01-15',
        'Lifespan (Years)': 50,
        Manufacturer: 'Company G',
        Latitude: 24.7136,
        Longitude: 46.6753,
      },
    ];

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(templateData);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');

    const wscols = [
      { wch: 15 }, // Name
      { wch: 15 }, // Location
      { wch: 10 }, // Tank Type
      { wch: 15 }, // Design Capacity
      { wch: 10 }, // Sector
      { wch: 20 }, // Commercial Operation Date
      { wch: 15 }, // Lifespan (Years)
      { wch: 20 }, // Manufacturer
      { wch: 10 }, // Latitude
      { wch: 10 }, // Longitude
    ];
    ws['!cols'] = wscols;

    const headerStyle = {
      font: { bold: true },
      alignment: { horizontal: 'center', vertical: 'center' },
      fill: { fgColor: { rgb: 'FFFF00' } },
    };

    const range = XLSX.utils.decode_range(ws['!ref']!);
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const address = XLSX.utils.encode_col(C) + '1';
      if (!ws[address]) continue;
      ws[address].s = headerStyle;
    }

    XLSX.writeFile(wb, 'Strategic_Storage_Template.xlsx');
  }

  openMapModal(index: number) {
    this.currentStorageUnitIndex = index;
    const control = this.storageUnits.at(index);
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
    this.currentStorageUnitIndex = null;
    this.currentMarkerPosition = null;
  }

  onMarkerPositionChange(position: { lat: number; lng: number }) {
    this.currentMarkerPosition = position;
  }

  onLocationChoose() {
    if (this.currentStorageUnitIndex !== null && this.currentMarkerPosition) {
      const control = this.storageUnits.at(this.currentStorageUnitIndex);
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

  checkForm() {
    console.log(this.form);
    // console.log(this.form.valid);
    // console.log(this.form.di);
  }
}
