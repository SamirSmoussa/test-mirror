import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DgaPageContainerComponent } from '../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import * as XLSX from 'xlsx';
import { SawqiChartComponent } from './sawqi-chart/sawqi-chart.component';
import { FileDropzoneComponent } from '../_shared/_forms/file-dropzone/file-dropzone.component';
import { DgaToasterService } from '../_shared/_dga-toaster/services/dga-toaster.service';
import { DgaButtonComponent } from '../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaToggleButtonGroupComponent } from '../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { animate, group, keyframes, state, style, transition, trigger } from '@angular/animations';
import { TextInputModernComponent2 } from '../_shared/_forms/text-input-modern2/text-input-modern.component2';

// Interface defining the structure of a parameter
interface Parameter {
  id: number;
  name: string;
  nameAr: string;
  min: number;
  max: number;
  wi: number;
  unit: string;
  isLSIRequired?: boolean;
}

// Interface for parameter logic handling
interface ParameterLogic {
  name: string;
  max: number;
  min: number;
  values: Values[];
  wi: number;
  success: number;
  preAAD: number;
}

// Interface for value calculations
interface Values {
  value: number;
  result: number;
  vn: number;
  subCal: number;
}

@Component({
  selector: 'app-sawqi-ui',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    FormsModule,
    ReactiveFormsModule,
    SawqiChartComponent,
    FileDropzoneComponent,
    DgaButtonComponent,
    DgaLoaderComponent,
    DgaToggleButtonGroupComponent,
    TextInputModernComponent2
  ],
  templateUrl: './sawqi-ui.component.html',


})
export class SawqiUiComponent implements OnInit {
  // Language and localization properties
  language: string = $localize`:@@en:en`;
  en: string = $localize`:@@en:en`;
  showLogo = false;
  number = Number;

  // Navigation properties
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: 'الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'About SWA', ar: 'عن الهيئة' } }
  ];

  pageName: ILocalizedItem = {
    en: 'Saudi Water Quality Index',
    ar: 'مؤشر جودة المياه السعودي',
  };


  menuTab = [
    {
      value: 'parameters',
      label:
        this.en === 'en'
          ? 'Select parameters'
          : 'اختيار المعايير',
    },
    {
      value: 'file',
      label:
        this.en === 'en'
          ? 'Upload file'
          : 'ارفاق ملف',
    },
  ];
  selctedType = 'parameters';
  instructions = [
    { en: 'Download the official Excel template (.xlsx)', ar: 'قم بتنزيل النموذج الرسمي للإكسل (.xlsx)' },
    { en: 'Fill in the Excel template with your water quality parameters', ar: 'قم بتعبئة نموذج الإكسل بمعايير جودة المياه الخاصة بك' },
    { en: 'Ensure all required columns are completed', ar: 'تأكد من إكمال جميع الأعمدة المطلوبة' },
    { en: 'Upload the completed Excel file (.xlsx)', ar: 'قم برفع ملف الإكسل المكتمل (.xlsx)' }
  ];
  downLoadExcel() {
    const filePath = 'assets/Excel/SAWQI.xlsx'; // Ensure this path is correct

    // Fetch the file to check if it exists before downloading
    fetch(filePath)
      .then(response => {
        if (!response.ok) {
          throw new Error('File not found or inaccessible.');
        }
        return response.blob();
      })
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'SAWQI.xlsx'); // Set the downloaded file name
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url); // Cleanup
      })
      .catch(error => {
        console.error('Download failed:', error);
        this.toast.error(
          this.language === 'en' ? 'Error: File not found' : 'خطأ: الملف غير موجود',
          this.language === 'en'
            ? 'The requested file could not be found. Please try again later.'
            : 'تعذر العثور على الملف المطلوب. يرجى المحاولة لاحقًا.',
          9000
        );
      });
  }


  selected(data: any) {
    this.chartData = null
    this.analysisForm.reset()
    this.xlsx.reset()
    this.initForm()
    this.selctedType = data

  }

  // LSI-specific configuration
  private readonly LSI_REQUIRED_PARAMS = [
    { id: 1, name: 'pH' },           // pHa
    { id: 19, name: 'TDS' },         // TDS
    { id: 2, name: 'Temperature' },   // T
    { id: 3, name: 'Calcium as Ca' }, // Ca
    { id: 6, name: 'Alkalinity as CaCO₃' } // Alk
  ];


  LSI_MIN = 0;
  LSI_MAX = 0.3;
  LSI_WEIGHT = 4;

  // Form and data properties
  analysisForm!: FormGroup;
  xlsx!: FormGroup;

  // Complete parameter list including LSI
  parameters: Parameter[] = [
    { id: 1, name: 'pH', nameAr: 'الرقم الهيدروجيني', unit: 'pH units', min: 8.4, max: 8.5, isLSIRequired: true, wi: 4 },

    { id: 2, name: 'Temperature', nameAr: 'درجة الحرارة', unit: '°C', min: 0, max: 40, isLSIRequired: true, wi: 4 },

    { id: 3, name: 'Calcium as Ca', nameAr: 'الكالسيوم', unit: 'mg/L (ppm)', min: 0, max: 34, isLSIRequired: true, wi: 4 },

    { id: 4, name: 'Ca-Hardness as CaCO₃', nameAr: 'عسر الكالسيوم', unit: 'mg/L (ppm)', min: 0, max: 85, wi: 4 },

    { id: 5, name: 'Magnesium', nameAr: 'المغنيسيوم', unit: 'mg/L (ppm)', min: 0, max: 5, wi: 4 },

    { id: 6, name: 'Alkalinity as CaCO₃', nameAr: 'القلوية', unit: 'mg/L (ppm)', min: 0, max: 85, isLSIRequired: true, wi: 4 },

    { id: 7, name: 'Total Hardness', nameAr: 'العسر الكلي', unit: 'mg/L (ppm)', min: 0, max: 65, wi: 4 },

    { id: 8, name: 'Chloride', nameAr: 'الكلوريد', unit: 'mg/L (ppm)', min: 0, max: 165, wi: 5 },

    { id: 9, name: 'Sulfate', nameAr: 'الكبريتات', unit: 'mg/L (ppm)', min: 0, max: 30, wi: 3 },

    { id: 10, name: 'Residual Cl₂', nameAr: 'الكلور المتبقي', unit: 'mg/L (ppm)', min: 0.2, max: 0.5, wi: 5 },

    { id: 11, name: 'R. Chlorine dioxide', nameAr: 'ثاني أكسيد الكلور', unit: 'mg/L (ppm)', min: 0.1, max: 0.4, wi: 5 },

    { id: 12, name: 'Bromate', nameAr: 'البرومات', unit: 'µg/L (ppb)', min: 0, max: 10, wi: 5 },

    { id: 13, name: 'Copper', nameAr: 'النحاس', unit: 'mg/L (ppm)', min: 0, max: 2, wi: 3 },

    { id: 14, name: 'Boron', nameAr: 'البورون', unit: 'mg/L (ppm)', min: 0, max: 2.4, wi: 5 },

    { id: 15, name: 'Sodium', nameAr: 'الصوديوم', unit: 'mg/L (ppm)', min: 0, max: 105, wi: 5 },

    { id: 16, name: 'Iron', nameAr: 'الحديد', unit: 'mg/L (ppm)', min: 0, max: 0.3, wi: 3 },

    { id: 17, name: 'Turbidity', nameAr: 'العكارة', unit: 'NTU', min: 0, max: 5.0, wi: 1 },

    { id: 18, name: 'Conductivity', nameAr: 'الموصلية', unit: 'µS/cm', min: 0, max: 700, wi: 1 },

    { id: 19, name: 'TDS', nameAr: 'المواد الصلبة الذائبة', unit: 'mg/L (ppm)', min: 0, max: 400, isLSIRequired: true, wi: 5 },

    { id: 20, name: 'TOC', nameAr: 'الكربون العضوي الكلي', unit: 'mg/L (ppm)', min: 0, max: 1, wi: 5 },

    { id: 21, name: 'Gross alpha (α)', nameAr: 'ألفا الإجمالي', unit: 'Bq/L', min: 0, max: 0.5, wi: 1 },

    { id: 22, name: 'Gross beta (β)', nameAr: 'بيتا الإجمالي', unit: 'Bq/L', min: 0, max: 1, wi: 1 },

    { id: 23, name: 'LSI', nameAr: 'مؤشر التشبع', unit: '-', min: 0, max: 0.3, wi: 4 }
  ];

  // Component state properties
  isBrowser: boolean = false;
  parametersLogic: ParameterLogic[] = [];
  rowLength = 0;
  preAAD = 0;
  hasRequiredParams!: Boolean;
  chartData: any = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private toast: DgaToasterService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.initForm();
  }

  // LSI-related methods
  canSelectLSI(): boolean {
    const selection = this.analysisForm.get('parameterSelection')?.value;
    return this.LSI_REQUIRED_PARAMS.every(param => selection[param.id]);
  }

  private hasAllLSIValues(record: any): boolean {
    return this.LSI_REQUIRED_PARAMS.every(param => {
      const value = record.get(param.id.toString())?.value;
      return value !== null && value !== undefined && value !== '';
    });
  }

  getLSIValue(record: any): number {
    if (!this.canSelectLSI()) return 0;

    const ph = +record[this.LSI_REQUIRED_PARAMS[0].id];
    const tds = +record[this.LSI_REQUIRED_PARAMS[1].id];
    const temp = +record[this.LSI_REQUIRED_PARAMS[2].id];
    const calcium = +record[this.LSI_REQUIRED_PARAMS[3].id];
    const alkalinity = +record[this.LSI_REQUIRED_PARAMS[4].id];

    return this.calculateLSI(ph, tds, temp, calcium, alkalinity);
  }

  calculateLSI(pHa: number, TDS: number, T: number, Ca: number, Alk: number): number {
    const A = Math.round(((Math.log10(TDS) - 1) / 10) * 100) / 100;
    const B = Math.round((34.55 - (13.12 * Math.log10(T + 273))) * 100) / 100;
    const C = Math.round((Math.log10(Ca)) * 100) / 100;
    const D = Math.round((Math.log10(Alk)) * 100) / 100;
    const pHs = Math.round(((9.3 + A + B) - (C + D)) * 100) / 100;
    return Math.round((pHa - pHs) * 100) / 100;
  }

  // Form initialization and handling
  private initForm(): void {
    this.xlsx = this.fb.group({
      file: ['']
    });

    const parameterControls = this.parameters.reduce((acc, param) => ({
      ...acc,
      [param.id]: [false]
    }), {});

    const limitControls = this.parameters.reduce((acc, param) => ({
      ...acc,
      [`min_${param.id}`]: [param.min, [
        Validators.required,
        Validators.pattern(/^\d+(\.\d{1,2})?$/)
      ]],
      [`max_${param.id}`]: [param.max, [
        Validators.required,
        Validators.pattern(/^\d+(\.\d{1,2})?$/)
      ]],
      [`wi_${param.id}`]: [param.wi, [
        Validators.required,
        Validators.pattern(/^\d+(\.\d{1,2})?$/),
        Validators.min(0)
      ]]
    }), {});

    this.analysisForm = this.fb.group({
      parameterSelection: this.fb.group(parameterControls),
      ...limitControls,
      records: this.fb.array([])
    });

    this.addRecord();
  }

  // Form getters
  get records(): FormArray {
    return this.analysisForm.get('records') as FormArray;
  }

  get selectedParametersCount(): number {
    const selection = this.analysisForm.get('parameterSelection')?.value;
    return Object.values(selection).filter(Boolean).length;
  }

  get selectedParameters(): Parameter[] {
    const selection = this.analysisForm.get('parameterSelection')?.value;
    return this.parameters.filter(param => {
      if (param.id === 23) {
        return selection[param.id] && this.canSelectLSI();
      }
      return selection[param.id];
    });
  }

  // Form event handlers
  onlyNumbersAndDecimal(event: any): void {
    const input = event.target.value;
    event.target.value = input.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
  }

  addRecord(): void {
    const recordGroup = this.selectedParameters.reduce((acc, param) => {
      if (param.id === 23) {
        return {
          ...acc,
          [param.id]: [{ value: 0, disabled: true }]
        };
      }
      return {
        ...acc,
        [param.id]: ['', [
          Validators.required,
          Validators.min(0.1),
          Validators.pattern(/^\d+(\.\d{1,2})?$/)
        ]]
      };
    }, {});

    const formGroup = this.fb.group(recordGroup);

    if (this.canSelectLSI()) {
      this.LSI_REQUIRED_PARAMS.forEach(param => {
        formGroup.get(param.id.toString())?.valueChanges.subscribe(() => {
          if (this.hasAllLSIValues(formGroup)) {
            const lsiValue = this.getLSIValue(formGroup.value);
            formGroup.patchValue({ 23: lsiValue }, { emitEvent: false });
          }
        });
      });
    }

    this.records.push(formGroup);
  }

  removeRecord(index: number): void {
    if (this.records.length > 1) {
      this.records.removeAt(index);
    }
  }

  onParameterChange(): void {
    this.chartData = null;

    const selection = this.analysisForm.get('parameterSelection')?.value;
    const currentRecords = this.records.controls;
    const currentValues = currentRecords.map(record => {
      // Store all current parameter values
      const values: { [key: string]: any } = {};
      this.parameters.forEach(param => {
        const control = record.get(param.id.toString());
        if (control) {
          values[param.id.toString()] = control.value;
        }
      });
      return values;
    });

    // Handle LSI selection logic
    if (this.canSelectLSI() && !selection[23]) {
      const parameterSelection = this.analysisForm.get('parameterSelection');
      parameterSelection?.patchValue({ ...selection, 23: true });
    } else if (!this.canSelectLSI() && selection[23]) {
      const parameterSelection = this.analysisForm.get('parameterSelection');
      parameterSelection?.patchValue({ ...selection, 23: false });
    }

    // Clear and rebuild the records FormArray
    this.records.clear();

    // Add back the same number of records
    currentValues.forEach(storedValues => {
      // Create a new record
      this.addRecord();
      const newRecord = this.records.at(this.records.length - 1);

      // Restore previous values for parameters that still exist
      Object.keys(storedValues).forEach(paramId => {
        const control = newRecord.get(paramId);
        if (control && storedValues[paramId] !== undefined && storedValues[paramId] !== '') {
          // Only restore value if the parameter is still selected
          const paramIdNum = parseInt(paramId);
          if (paramIdNum === 23 || selection[paramIdNum]) {
            control.setValue(storedValues[paramId]);
          }
        }
      });
    });

    // If no records were preserved, add a default one
    if (this.records.length === 0) {
      this.addRecord();
    }
  }

  // Function to validate and convert Excel data to array format
  private validateAndConvertExcelData(jsonData: any[][]): void {
    // Validate the Excel structure (should have 3 columns: Parameter, Unit, Value)
    const headerRow = jsonData[0];
    if (!headerRow || headerRow.length < 3) {
      this.toast.error(
        this.en === "en" ? "Error" : "خطأ",
        this.en === "en"
          ? "Invalid Excel format. Expected columns: Parameter, Unit, Value."
          : "تنسيق Excel غير صالح. الأعمدة المتوقعة: المعلمة ، الوحدة ، القيمة.",
        9000
      );
      throw new Error("Invalid Excel format. Expected columns: Parameter, Unit, Value.");
    }

    // Check header names (case insensitive)
    const parameterColIdx = headerRow.findIndex(h =>
      h && (h.toString().toLowerCase() === 'parameter'));
    const unitColIdx = headerRow.findIndex(h =>
      h && h.toString().toLowerCase() === 'unit');
    const valueColIdx = headerRow.findIndex(h =>
      h && h.toString().toLowerCase() === 'value');

    if (parameterColIdx === -1 || unitColIdx === -1 || valueColIdx === -1) {
      this.toast.error(
        this.en === "en" ? "Error" : "خطأ",
        this.en === "en"
          ? "Missing required columns. Expected: Parameter, Unit, Value."
          : "أعمدة مطلوبة مفقودة. المتوقع: المعلمة ، الوحدة ، القيمة.",
        9000
      );
      throw new Error("Missing required columns. Expected: Parameter, Unit, Value.");
    }

    // Initialize result array with header row ['S.No', ...]
    const resultData: any[][] = [['S.No']];
    const valueRow: any[] = [1]; // Start with row number 1

    // Process each row and extract parameter-value pairs
    jsonData.slice(1).forEach((row, index) => {
      const paramName = row[parameterColIdx];
      const value = row[valueColIdx];

      // Skip rows with empty parameters or values
      if (!paramName || value === null || value === undefined || value === '') {
        return;
      }

      // Validate value is numeric
      const numValue = parseFloat(value);
      if (isNaN(numValue)) {
        this.toast.error(
          this.en === "en" ? "Error" : "خطأ",
          this.en === "en"
            ? `Non-numeric value found for parameter "${paramName}" at row ${index + 2}.`
            : `تم العثور على قيمة غير رقمية للمعلمة "${paramName}" في الصف ${index + 2}.`,
          9000
        );
        throw new Error(`Non-numeric value found for parameter "${paramName}".`);
      }

      // Add parameter to header row
      resultData[0].push(paramName);

      // Add value to value row
      valueRow.push(numValue);
    });

    // Add value row to result if it has any values besides the row number
    if (valueRow.length > 1) {
      resultData.push(valueRow);
    } else {
      this.toast.error(
        this.en === "en" ? "Error" : "خطأ",
        this.en === "en"
          ? "It looks like no values have been entered. Please review the file and try again."
          : "يبدو أنه لم يتم إدخال أي قيم. يرجى مراجعة الملف والمحاولة مرة أخرى.",
        9000
      );
      throw new Error("It looks like no values have been entered. Please review the file and try again.");
    }

    // return resultData;
    this.processData(resultData);
  }
  // File handling and data processing
  onFileChange(event: any): void {
    // console.log(event);
    const file = event;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const inputsSheet = workbook.Sheets['Inputs'];
      if (!inputsSheet) {
        let title = this.en === "en" ? "Error" : "خطأ";
        let message = this.en === "en" ? "Inputs sheet not found" : "ارفع ملف يتوافق مع الشروط";
        this.toast.error(title, message, 9000);
        return;
      }
      const jsonData = XLSX.utils.sheet_to_json(inputsSheet, {
        header: 1,
        defval: null
      }) as any[][];
      this.validateAndConvertExcelData(jsonData);
      // this.processData(jsonData);
    };
    reader.readAsArrayBuffer(file);
  }

  private getParameterValue(row: any[], lowerCaseHeaders: string[], param: string): number {
    const index = lowerCaseHeaders.findIndex(h => h.includes(param.toLowerCase()));
    return index !== -1 ? parseFloat(row[index + 1]) : NaN;
  }

  private processData(data: any[][]): void {
    // console.log(data);
    try {

      this.parametersLogic = [];
      //Removing Sl.No
      let headers = data[0].slice(1);

      //Finding the First blank cell horizontally and omitting it
      const firstBlankIndex = headers.findIndex(header =>
        !header || header.trim() === '');

      if (firstBlankIndex !== -1) {
        headers = headers.slice(0, firstBlankIndex);
      }

      //Finding the First blank cell vertically and omitting it
      const firstBlankRowIndex = data.findIndex(row =>
        row.every(cell => !cell || cell.toString().trim() === ''));
      if (firstBlankRowIndex !== -1) {
        data = data.slice(0, firstBlankRowIndex);
      }

      const requiredParams = ['ph', 'temperature', 'tds', 'calcium', 'alkalinity'];
      //Ignoring 'none' cells
      const lowerCaseHeaders = headers.map(header => header?.toLowerCase())
        .filter(header => header !== 'none' && header != null);

      //LSI Eligible check
      this.hasRequiredParams = requiredParams.every(param =>
        lowerCaseHeaders.some(header => header.includes(param))
      );

      if (data.length < 2) {
        this.toast.error(
          this.en === "en" ? "Error" : "خطأ",
          this.en === "en"
            ? "The files either contain insufficient data or are completely empty."
            : "الملفات إما تحتوي على بيانات غير كافية أو فارغة تمامًا.",
          9000
        );
        throw new Error("The files either contain insufficient data or are completely empty.");
      }

      if (data.length === 2) {
        const secondRowHasOnlyZerosOrNull = data[1].slice(1).every(value =>
          !value || value === 0 || value === '0' || value.toString().trim() === ''
        );

        if (secondRowHasOnlyZerosOrNull) {
          this.toast.error(
            this.en === "en" ? "Error" : "خطأ",
            this.en === "en"
              ? "The files either contain insufficient data or are completely empty."
              : "الملفات إما تحتوي على بيانات غير كافية أو فارغة تمامًا.",
            9000
          );
          throw new Error("The files either contain insufficient data or are completely empty.");
        }
      }


      // if (lowerCaseHeaders.length < 6) {
      //   this.toast.error(
      //     this.en === "en" ? "Error" : "خطأ",
      //     this.en === "en"
      //       ? "Insufficient Input Parameters, Minimum 6 Parameters needs to be selected"
      //       : "معلمات الإدخال غير كافية، يجب تحديد حد أدنى 6 معلمات.",
      //     9000
      //   )
      //   throw new Error("Insufficient Input Parameters, Minimum 6 Parameters needs to be selected");
      // }
      // else if (lowerCaseHeaders.length > 22) {
      //   this.toast.error(
      //     this.en === "en" ? "Error" : "خطأ",
      //     this.en === "en"
      //       ? "Excess Input parameter. Maximum 22 parameters can be entered."
      //       : "مدخلات زائدة عن الحد. يمكن إدخال حد أقصى 22 معلمة.",
      //     9000
      //   )
      //   throw new Error("Excess Input parameter. Maximum 22 parameters can be entered.");
      // }

      //Adding min, max, weight to the data
      const reorganizedData = [];
      reorganizedData.push(data[0]);
      const maxRow = new Array(data[0].length).fill(null);
      const minRow = new Array(data[0].length).fill(null);
      const wiRow = new Array(data[0].length).fill(null);
      maxRow[0] = 'Stand.max';
      minRow[0] = 'min';
      wiRow[0] = 'wi';
      reorganizedData.push(maxRow);
      reorganizedData.push(minRow);
      for (let i = 1; i < data.length; i++) {
        reorganizedData.push(data[i]);
      }
      reorganizedData.push(wiRow);
      // console.log(reorganizedData);
      data = reorganizedData;

      //LSI Logic
      if (this.hasRequiredParams) {
        //  console.log(lowerCaseHeaders);
        lowerCaseHeaders.push('lsi');
        data[0][lowerCaseHeaders.length] = 'LSI';
        data[1][lowerCaseHeaders.length] = this.LSI_MAX;
        data[2][lowerCaseHeaders.length] = this.LSI_MIN;
        data[data.length - 1][lowerCaseHeaders.length] = this.LSI_WEIGHT;

        // console.log(data);
        // Calculate LSI for each data row
        for (let rowIndex = 3; rowIndex < data.length - 1; rowIndex++) {
          const row = data[rowIndex];
          const ph = this.getParameterValue(row, lowerCaseHeaders, 'ph');
          const temp = this.getParameterValue(row, lowerCaseHeaders, 'temperature');
          const tds = this.getParameterValue(row, lowerCaseHeaders, 'tds');
          const calcium = this.getParameterValue(row, lowerCaseHeaders, 'calcium');
          const alkalinity = this.getParameterValue(row, lowerCaseHeaders, 'alkalinity');
          const lsiValue = this.calculateLSI(ph, tds, temp, calcium, alkalinity);
          if (isNaN(lsiValue)) {
            throw new Error(`LSI Value leads to infinity in row number ${rowIndex + 1}`);
            return
          }
          data[rowIndex][lowerCaseHeaders.length] = lsiValue;
        }
      }

      if (lowerCaseHeaders.length < 6) {
        this.toast.error(
          this.en === "en" ? "Error" : "خطأ",
          this.en === "en"
            ? "Insufficient Input Parameters, Minimum 6 Parameters needs to be selected"
            : "معلمات الإدخال غير كافية، يجب تحديد حد أدنى 6 معلمات.",
          9000
        )
        throw new Error("Insufficient Input Parameters, Minimum 6 Parameters needs to be selected");
      }
      else if (lowerCaseHeaders.length > 22) {
        this.toast.error(
          this.en === "en" ? "Error" : "خطأ",
          this.en === "en"
            ? "Excess Input parameter. Maximum 22 parameters can be entered."
            : "مدخلات زائدة عن الحد. يمكن إدخال حد أقصى 22 معلمة.",
          9000
        )
        throw new Error("Excess Input parameter. Maximum 22 parameters can be entered.");
      }

      //Setting up min, max, weight as per the header Name
      for (let colIndex = 1; colIndex < lowerCaseHeaders.length + 1; colIndex++) {
        const headerName = lowerCaseHeaders[colIndex - 1];
        const matchingParam = this.parameters.find(param => {
          return headerName.toLowerCase().includes(param.name.toLowerCase())
        }
        );

        if (!matchingParam) {
          this.toast.error(
            this.en === "en" ? "Error" : "خطأ",
            this.en === "en"
              ? `Parameter not found for header: ${headerName}`
              : `لم يتم العثور على المعيار للعنوان: ${headerName}`,
            9000
          );
          throw new Error(`Parameter not found for header: ${headerName}`);
        }

        const paramName = matchingParam.name;
        const maxValue = matchingParam.max;
        const minValue = matchingParam.min;
        data[1][colIndex] = maxValue;
        data[2][colIndex] = minValue;

        if (isNaN(maxValue) || isNaN(minValue)) {
          this.toast.error(
            this.en === "en"
              ? "Error"
              : "خطأ",
            this.en === "en"
              ? "Min and Max values must be numbers. Please enter valid numeric values."
              : "يجب أن تكون القيم الدنيا والعليا أرقامًا. يرجى إدخال قيم رقمية صحيحة.",
            9000
          );

          throw new Error("Min and Max Values should be a number");
        }

        //Pre Calculation
        let success = 0;
        let preAAD = 0;

        //values including weight
        const values = data.slice(3, data.length).map(row => parseFloat(row[colIndex]));
        // let wi = values.length > 0 ? values[values.length - 1] : 0;
        let wi = matchingParam.wi;
        // console.log(wi);
        data[data.length - 1][colIndex] = matchingParam.wi;

        if (isNaN(wi)) {
          this.toast.error(
            this.en === "en"
              ? "Error"
              : "خطأ",
            this.en === "en"
              ? "Weight must be a number. Please enter a valid numeric value."
              : "يجب أن يكون الوزن رقمًا. يرجى إدخال قيمة رقمية صحيحة.",
            9000
          );


          throw new Error("Weight should be a number");
        }

        //Just Values
        const slicedData = values.slice(0, -1);

        const processedValues = slicedData.map((value, rowIndex) => {
          if (isNaN(value)) {
            this.toast.error(
              this.en === "en"
                ? "Error"
                : "خطأ",
              this.en === "en"
                ? "Entered values must be a number"
                : "يجب أن تكون القيم المدخلة رقماً",
              9000
            );
            throw new Error("Entered values must be a number");
          }
          const isOutsideRange = value > maxValue || value < minValue;
          const result = isOutsideRange ? 0 : 1;
          const vn = result === 1 ? 0 : value > maxValue ? maxValue : minValue;
          if (result === 1) success++;
          const subCal = result === 1 ? 0 : (value - vn) / vn;
          preAAD += subCal;

          return {
            value: value,
            result: result,
            vn: vn,
            subCal: subCal
          };
        });

        this.rowLength = processedValues.length;

        this.parametersLogic.push({
          name: paramName,
          max: maxValue,
          min: minValue,
          values: processedValues,
          wi: wi,
          success: success,
          preAAD: preAAD
        });
      }
      // console.log(data);

      this.calculateAQI();
    } catch (error) {
      console.error('Error processing data:', error);
      this.parametersLogic = [];
      this.rowLength = 0;
      this.preAAD = 0;
      this.toast.error(
        this.en === "en" ? "Error" : "خطأ",
        (error as Error).message,
        9000
      );
    }
  }

  // AQI Calculation
  A = 0;
  D = 0;
  calculateAQI() {
    this.showLogo = true;
    let A = 0;
    let sum = 0;
    let sumwi = 0;
    let D = 0;
    let AAD_wr = 0;

    // Calculate total weight
    this.parametersLogic.map(a => {
      sumwi += a.wi;
    });

    // Calculate parameters
    this.parametersLogic.map(a => {
      sum += ((a.success * a.wi) / this.rowLength) * 100;
      let tempAAD = a.preAAD / this.rowLength;
      let tempwr = a.wi / sumwi;
      AAD_wr += tempAAD * tempwr;
    });
    console.log("sum = " + sum)
    console.log("sumwi = " + sumwi)


    A = sum / sumwi;
    D = AAD_wr * 100;

    console.log("A : " + A + " D : " + D)
    console.log("aqi = " + (A - D))

    if (this.isBrowser) {
      setTimeout(() => {
        this.A = A;
        this.D = D;
        this.chartData = A - D;
        if (this.chartData == Infinity || this.chartData == -Infinity) {
          this.toast.error(
            this.en === "en" ? "Error" : "خطأ",
            this.en === "en"
              ? "The entered values result in a negative or infinite outcome. Please enter data that meets the required standards."
              : "القيم المدخلة تعطي نتيجة سالبة أو لا متناهية، الرجاء إدخال بيانات تتوافق مع المعايير.",
            9000
          );
        }

        this.showLogo = false;
      }, 500);
    }

    console.log(`AQI : ${A - D}`);
  }

  // Form validation and submission
  isFormValid(): boolean {
    if (this.selectedParametersCount < 6) {
      return false;
    }

    const records = this.records.controls;
    if (records.length === 0) {
      return false;
    }

    // Validate parameter values
    for (const record of records) {
      if (!this.selectedParameters.every(param => {
        if (param.id === 23) return true; // Skip LSI validation as it's auto-calculated
        const control = record.get(param.id.toString());
        return control && control.value !== '' && !control.invalid;
      })) {
        return false;
      }
    }

    // Validate parameter limits
    const selectedParamNames = this.selectedParameters.map(param => param.name);
    for (const paramName of selectedParamNames) {
      const paramId = this.getParamIdByName(paramName);
      if (paramId === 23) continue; // Skip LSI validation

      const minControl = this.analysisForm.get(`min_${paramId}`);
      const maxControl = this.analysisForm.get(`max_${paramId}`);
      const wiControl = this.analysisForm.get(`wi_${paramId}`);

      if (!minControl || !maxControl || !wiControl ||
        minControl.value === '' || maxControl.value === '' || wiControl.value === '' ||
        minControl.invalid || maxControl.invalid || wiControl.invalid) {
        return false;
      }
    }

    return true;
  }

  onSubmit(): void {
    this.chartData = null;
    if (!this.isFormValid()) return;

    const selectedParamNames = this.selectedParameters.map(param => param.name);

    const formData = [
      ['S.No', ...selectedParamNames.filter(param => param !== 'LSI')],
      // ['Stand.max', ...selectedParamNames.map(param => {
      //   if (param === 'LSI') return this.LSI_MAX;
      //   return this.analysisForm.get(`max_${this.getParamIdByName(param)}`)?.value;
      // })],
      // ['min', ...selectedParamNames.map(param => {
      //   if (param === 'LSI') return this.LSI_MIN;
      //   return this.analysisForm.get(`min_${this.getParamIdByName(param)}`)?.value;
      // })],
      ...this.records.controls.map((record, index) => [
        index + 1,
        ...selectedParamNames.map(param => {
          if (param === 'LSI') {
            return this.getLSIValue(record.value);
          }
          return record.get(this.getParamIdByName(param).toString())?.value;
        })
      ]),
      // ['Wi', ...selectedParamNames.map(param => {
      //   if (param === 'LSI') return this.LSI_WEIGHT;
      //   return this.analysisForm.get(`wi_${this.getParamIdByName(param)}`)?.value;
      // })]
    ];

    // console.log(formData)
    this.processData(formData);
  }

  private getParamIdByName(paramName: string): number {
    const param = this.parameters.find(p => p.name === paramName);
    return param ? param.id : -1;
  }

  // Results handling
  showResultModal: boolean = false;
  calculatedScore: number = 0;
  calculatedGrade: string = '';

  showResults(score: number) {
    this.calculatedScore = score;
    this.calculatedGrade = this.calculateGrade(score);
    this.showResultModal = true;
  }

  calculateGrade(score: number): string {
    if (score >= 90) return 'Grade A';
    if (score >= 80) return 'Grade B';
    if (score >= 70) return 'Grade C';
    return 'Grade D';
  }


  resetForm() {
    // Reset main form
    this.analysisForm.reset();

    // Clear calculation results
    this.chartData = null;
    this.parametersLogic = [];


    // Reset result modal state
    this.showResultModal = false;


    // Re-initialize the form with default values
    this.initForm();

    // Reset loading state
    this.showLogo = false;

    // Show a success message
    this.toast.success(
      this.en === 'en' ? 'Form Reset' : 'إعادة تعيين النموذج',
      this.en === 'en'
        ? 'The form has been reset successfully.'
        : 'تم إعادة تعيين النموذج بنجاح.',
      3000
    );
  }



}
