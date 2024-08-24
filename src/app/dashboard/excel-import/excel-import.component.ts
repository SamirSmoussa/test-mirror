import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent } from '../../_shared/_forms/text-input-modern/text-input-modern.component';
import { TANK_TYPE_OPTIONS, SECTOR_OPTIONS } from '../../_shared/_models/strategic-storage';
import * as XLSX from 'xlsx';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { BusyService } from '../../_shared/_services/busy.service';
import { timer } from 'rxjs';

@Component({
  selector: 'app-excel-import',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TextInputModernComponent, DropdownInputComponent],
  templateUrl: './excel-import.component.html',
  styleUrl: './excel-import.component.scss',
})
export class ExcelImportComponent implements OnInit {
  en = $localize`:@@en:en`;
  form: FormGroup;
  tankTypeOptions = TANK_TYPE_OPTIONS;
  sectorOptions = SECTOR_OPTIONS;
  fileName: string | null = null;

  constructor(private fb: FormBuilder, private sweetAlertService: SweetAlertService, private busyService: BusyService) {
    this.form = this.fb.group({
      storageUnits: this.fb.array([]),
    });
  }

  ngOnInit() {
    this.addStorageUnit();
  }

  get storageUnits() {
    return this.form.get('storageUnits') as FormArray;
  }

  addStorageUnit() {
    const storageUnit = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required],
      tankType: [null, Validators.required],
      designCapacity: [null, [Validators.required, Validators.min(0)]],
      sector: [null, Validators.required],
      commercialOperationDate: [null, Validators.required],
      lifespanYears: [null, [Validators.required, Validators.min(0)]],
      manufacturer: ['', Validators.required],
    });
    this.storageUnits.push(storageUnit);
  }

  removeStorageUnit(index: number) {
    this.storageUnits.removeAt(index);
  }

  onSubmit() {
    if (this.form.valid) {
      this.sweetAlertService.confirm(this.en == 'en' ? 'Confirm Saving' : 'تأكيد حفظ البيانات', this.en == 'en' ? 'Are you sure you want to save this data?' : 'هل أنت متأكد من رغبتك في حفظ هذه البيانات؟', this.en == 'en' ? 'Yes, save' : 'نعم، احفظ البيانات', this.en == 'en' ? 'Cancel' : 'إلغاء العملية').then((result) => {
        if (result.isConfirmed) {
          // Handle form submission here
          console.log(this.form.value);

          // Show success message
          this.sweetAlertService.success(this.en == 'en' ? 'Success' : 'تمت العملية بنجاح', this.en == 'en' ? 'Your data has been saved successfully.' : 'تم حفظ البيانات الخاصة بك بنجاح.', this.en == 'en' ? 'OK' : 'موافق');
        }
      });
    } else {
      this.form.markAllAsTouched();
      this.sweetAlertService.error(this.en == 'en' ? 'Error' : 'خطأ في البيانات', this.en == 'en' ? 'Please fill in all required fields correctly.' : 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح.', this.en == 'en' ? 'OK' : 'فهمت');
    }
  }

  // ----- EXCEL IMPORT FUNCTIONALITY ----- //

  @ViewChild('fileInput') fileInput!: ElementRef;

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.fileName = file.name;
      const reader = new FileReader();

      reader.onload = (e: any) => {
        const data = this.parseExcelFile(e.target.result);

        const importData = () => {
          // Show loading
          this.busyService.showLoadingLogo();

          // Delay for 1 second
          timer(1500).subscribe(() => {
            this.populateFormFromExcel(data);

            // Hide loading
            this.busyService.hideLoadingLogo();

            // Show success message
            this.sweetAlertService.success(this.en == 'en' ? 'Success' : 'تمت العملية بنجاح', this.en == 'en' ? 'Data has been imported successfully.' : 'تم استيراد البيانات بنجاح.', this.en == 'en' ? 'OK' : 'موافق');
          });
        };

        if (this.isFormEmpty()) {
          // If form is empty, import without confirmation
          importData();
        } else {
          // If form is not empty, show confirmation dialog
          this.sweetAlertService.confirm(this.en == 'en' ? 'Confirm Import' : 'تأكيد استيراد البيانات', this.en == 'en' ? 'Importing will overwrite existing data. Do you want to continue?' : 'سيؤدي الاستيراد إلى استبدال البيانات الموجودة. هل ترغب في المتابعة؟', this.en == 'en' ? 'Yes, import' : 'نعم، استورد البيانات', this.en == 'en' ? 'Cancel' : 'إلغاء الاستيراد').then((result) => {
            if (result.isConfirmed) {
              importData();
            } else {
              this.fileName = null;
            }
          });
        }

        // Reset the file input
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
    return this.storageUnits.length === 0 || this.storageUnits.controls.every((control) => Object.values(control.value).every((value) => value === null || value === '' || value === undefined));
  }

  populateFormFromExcel(data: any[]) {
    this.storageUnits.clear();
    data.forEach((row: any) => {
      const formGroup = this.fb.group({
        name: [row['Name'] || '', Validators.required],
        location: [row['Location'] || '', Validators.required],
        tankType: [this.getTankTypeValue(row['Tank Type']), Validators.required],
        designCapacity: [row['Design Capacity'] || null, [Validators.required, Validators.min(0)]],
        sector: [this.getSectorValue(row['Sector']), Validators.required],
        commercialOperationDate: [row['Commercial Operation Date'] || null, Validators.required],
        lifespanYears: [row['Lifespan (Years)'] || null, [Validators.required, Validators.min(0)]],
        manufacturer: [row['Manufacturer'] || '', Validators.required],
      });
      this.storageUnits.push(formGroup);
    });

    // If no data was imported, add an empty storage unit
    if (this.storageUnits.length === 0) {
      this.addStorageUnit();
    }

    // Mark the form as dirty to trigger change detection
    this.form.markAsDirty();
  }

  getTankTypeValue(tankType: string): number | null {
    const option = this.tankTypeOptions.find((opt) => opt.stringId.toLowerCase() === tankType?.toLowerCase());
    return option ? option.value : null;
  }

  getSectorValue(sector: string): number | null {
    const option = this.sectorOptions.find((opt) => opt.stringId.toLowerCase() === sector?.toLowerCase());
    return option ? option.value : null;
  }
}
