import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DgaToasterService } from '../../../../_shared/_dga-toaster/services/dga-toaster.service';
import { FileDropzoneComponent } from '../../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../../../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { SawqiChartComponent } from '../sawqi-chart/sawqi-chart.component';
import * as XLSX from 'xlsx';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { SweetAlertService } from '../../../../_shared/_services/sweet-alert.service';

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
    TextInputModernComponent2,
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
    { title: { en: 'About SWA', ar: 'عن الهيئة' } },
  ];

  pageName: ILocalizedItem = {
    en: 'Saudi Water Quality Index',
    ar: 'مؤشر جودة المياه السعودي',
  };

  // Start Meta Data
  description: ILocalizedItem = {
    en: 'Fill out the form to analyze the water sample using smart evaluation techniques. Ensure accurate input to receive precise health and safety insights.',
    ar: 'قُم بتعبئة النموذج لتحليل عينة المياه باستخدام تقنيات التقييم الذكي. تأكّد من إدخال البيانات بدقة للحصول على نتائج صحية وآمنة موثوقة.',
  };
  keywords: ILocalizedItem = {
    en: 'Water sample, analysis form, health safety, smart water quality evaluation, water test input',
    ar: 'عينة مياه، نموذج تحليل، السلامة الصحية، تقييم جودة المياه الذكي، إدخال اختبار المياه',
  };

  menuTab = [
    {
      value: 'parameters',
      label: this.en === 'en' ? 'Select parameters' : 'اختيار المعايير',
    },
    {
      value: 'file',
      label: this.en === 'en' ? 'Upload file' : 'ارفاق ملف',
    },
  ];
  selctedType = 'parameters';
  instructions = [
    {
      en: 'Download the official Excel template (.xlsx)',
      ar: 'قم بتنزيل النموذج الرسمي للإكسل (.xlsx)',
    },
    {
      en: 'Fill in the Excel template with your water quality parameters',
      ar: 'قم بتعبئة نموذج الإكسل بمعايير جودة المياه الخاصة بك',
    },
    {
      en: 'Ensure all required columns are completed',
      ar: 'تأكد من إكمال جميع الأعمدة المطلوبة',
    },
    {
      en: 'Upload the completed Excel file (.xlsx)',
      ar: 'قم برفع ملف الإكسل المكتمل (.xlsx)',
    },
  ];

  maxLimit = 18;

  downLoadExcel() {
    const filePath = 'assets/Excel/SAWQI.xlsx'; // Ensure this path is correct

    // Fetch the file to check if it exists before downloading
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('File not found or inaccessible.');
        }
        return response.blob();
      })
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'SAWQI.xlsx'); // Set the downloaded file name
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url); // Cleanup
      })
      .catch((error) => {
        this.toast.error(
          this.language === 'en'
            ? 'Error: File not found'
            : 'خطأ: الملف غير موجود',
          this.language === 'en'
            ? 'The requested file could not be found. Please try again later.'
            : 'تعذر العثور على الملف المطلوب. يرجى المحاولة لاحقًا.',
          9000
        );
      });
  }

  selected(data: any) {
    this.chartData = null;
    // this.analysisForm.reset()
    // this.xlsx.reset()
    // this.initForm()
    this.selctedType = data;
  }

  // LSI-specific configuration
  private readonly LSI_REQUIRED_PARAMS = [
    { id: 1, name: 'pH' }, // pHa
    { id: 19, name: 'TDS' }, // TDS
    { id: 2, name: 'Temperature' }, // T
    { id: 3, name: 'Calcium as Ca' }, // Ca
    { id: 6, name: 'Alkalinity as CaCO₃' }, // Alk
  ];

  LSI_MIN = 0;
  LSI_MAX = 0.3;
  LSI_WEIGHT = 4;

  // Form and data properties
  analysisForm!: FormGroup;
  xlsx!: FormGroup;

  // Complete parameter list including LSI
  parameters: Parameter[] = [
    {
      id: 1,
      name: 'pH',
      nameAr: 'الرقم الهيدروجيني',
      unit: 'pH units',
      min: 8.1,
      max: 8.5,
      isLSIRequired: true,
      wi: 3,
    }, //Min was 8.4 and weight was 4

    {
      id: 2,
      name: 'Temperature',
      nameAr: 'درجة الحرارة',
      unit: '°C',
      min: 0,
      max: 40,
      isLSIRequired: true,
      wi: 3,
    }, // weight was 4

    {
      id: 3,
      name: 'Calcium as Ca',
      nameAr: 'الكالسيوم',
      unit: 'mg/L (ppm)',
      min: 12,
      max: 34,
      isLSIRequired: true,
      wi: 4,
    }, //Min was 0

    {
      id: 4,
      name: 'Ca-Hardness as CaCO₃',
      nameAr: 'عسر الكالسيوم',
      unit: 'mg/L (ppm)',
      min: 30,
      max: 85,
      wi: 4,
    }, //min was 0, max was 85

    // { id: 5, name: 'Magnesium', nameAr: 'المغنيسيوم', unit: 'mg/L (ppm)', min: 0, max: 5, wi: 4 },

    {
      id: 6,
      name: 'Alkalinity as CaCO₃',
      nameAr: 'القلوية',
      unit: 'mg/L (ppm)',
      min: 30,
      max: 85,
      isLSIRequired: true,
      wi: 4,
    }, //max was 85

    {
      id: 7,
      name: 'Total Hardness',
      nameAr: 'العسر الكلي',
      unit: 'mg/L (ppm)',
      min: 65,
      max: 300,
      wi: 4,
    }, //min was 0 , max was 65

    {
      id: 8,
      name: 'Chloride',
      nameAr: 'الكلوريد',
      unit: 'mg/L (ppm)',
      min: 0,
      max: 165,
      wi: 3,
    }, //weight was 5

    {
      id: 9,
      name: 'Sulfate',
      nameAr: 'الكبريتات',
      unit: 'mg/L (ppm)',
      min: 0,
      max: 30,
      wi: 3,
    },

    {
      id: 10,
      name: 'Residual Cl₂',
      nameAr: 'الكلور المتبقي',
      unit: 'mg/L (ppm)',
      min: 0.2,
      max: 0.5,
      wi: 4,
    },

    {
      id: 11,
      name: 'R. Chlorine dioxide',
      nameAr: 'ثاني أكسيد الكلور',
      unit: 'mg/L (ppm)',
      min: 0.2,
      max: 0.5,
      wi: 4,
    }, //min was 0.1, max was 0.4

    {
      id: 12,
      name: 'Bromate',
      nameAr: 'البرومات',
      unit: 'µg/L (ppb)',
      min: 0,
      max: 10,
      wi: 5,
    },

    {
      id: 13,
      name: 'Copper',
      nameAr: 'النحاس',
      unit: 'mg/L (ppm)',
      min: 0,
      max: 2,
      wi: 3,
    },

    {
      id: 14,
      name: 'Boron',
      nameAr: 'البورون',
      unit: 'mg/L (ppm)',
      min: 0,
      max: 2.4,
      wi: 3,
    },

    {
      id: 15,
      name: 'Sodium',
      nameAr: 'الصوديوم',
      unit: 'mg/L (ppm)',
      min: 0,
      max: 105,
      wi: 2,
    }, //max was 105

    {
      id: 16,
      name: 'Iron',
      nameAr: 'الحديد',
      unit: 'mg/L (ppm)',
      min: 0,
      max: 0.3,
      wi: 4,
    },

    {
      id: 17,
      name: 'Turbidity',
      nameAr: 'العكارة',
      unit: 'NTU',
      min: 0,
      max: 5,
      wi: 1,
    },

    // { id: 18, name: 'Conductivity', nameAr: 'الموصلية', unit: 'µS/cm', min: 0, max: 700, wi: 1 },

    {
      id: 19,
      name: 'TDS',
      nameAr: 'المواد الصلبة الذائبة',
      unit: 'mg/L (ppm)',
      min: 100,
      max: 400,
      isLSIRequired: true,
      wi: 4,
    }, //min was 0, max was 400, Anamoly and weight was 5

    {
      id: 20,
      name: 'TOC',
      nameAr: 'الكربون العضوي الكلي',
      unit: 'mg/L (ppm)',
      min: 0,
      max: 1,
      wi: 5,
    },

    {
      id: 21,
      name: 'Gross alpha (α)',
      nameAr: 'ألفا الإجمالي',
      unit: 'Bq/L',
      min: 0,
      max: 0.5,
      wi: 5,
    },

    {
      id: 22,
      name: 'Gross beta (β)',
      nameAr: 'بيتا الإجمالي',
      unit: 'Bq/L',
      min: 0,
      max: 1,
      wi: 5,
    },

    //** LSI doesn't need min, max and weight, since it is not included for the calculation **
    // { id: 23, name: 'LSI', nameAr: 'مؤشر التشبع', unit: '-', min: 0, max: 0.3, wi: 4 }
  ];

  // Component state properties
  isBrowser: boolean = false;
  parametersLogic: ParameterLogic[] = [];
  rowLength = 0;
  preAAD = 0;
  hasRequiredParams!: Boolean;
  chartData: any = null;

  private calciumPrevState = true;
  private hardnessPrevState = true;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private fb: FormBuilder,
    private toast: DgaToasterService,
    private metaService: MetaTagsService,
    private sweetAlertService: SweetAlertService,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.initForm();
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  // LSI-related methods
  canSelectLSI(): boolean {
    const selection = this.analysisForm.get('parameterSelection')?.value;
    return this.LSI_REQUIRED_PARAMS.every((param) => selection[param.id]);
  }

  private hasAllLSIValues(record: any): boolean {
    return this.LSI_REQUIRED_PARAMS.every((param) => {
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

  calculateLSI(
    pHa: number,
    TDS: number,
    T: number,
    Ca: number,
    Alk: number
  ): number {
    const A = Math.round(((Math.log10(TDS) - 1) / 10) * 100) / 100;
    const B = Math.round((34.55 - 13.12 * Math.log10(T + 273)) * 100) / 100;
    const C = Math.round(Math.log10(Ca) * 100) / 100;
    const D = Math.round(Math.log10(Alk) * 100) / 100;
    const pHs = Math.round((9.3 + A + B - (C + D)) * 100) / 100;
    return Math.round((pHa - pHs) * 100) / 100;
  }

  // Form initialization and handling
  private initForm(): void {
    this.xlsx = this.fb.group({
      file: [''],
    });

    const parameterControls = this.parameters.reduce(
      (acc, param) => ({
        ...acc,
        [param.id]: param.id === 11 ? false : true,
      }),
      {}
    );

    const limitControls = this.parameters.reduce(
      (acc, param) => ({
        ...acc,
        [`min_${param.id}`]: [
          param.min,
          [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)],
        ],
        [`max_${param.id}`]: [
          param.max,
          [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)],
        ],
        [`wi_${param.id}`]: [
          param.wi,
          [
            Validators.required,
            Validators.pattern(/^\d+(\.\d{1,2})?$/),
            Validators.min(0),
          ],
        ],
      }),
      {}
    );

    this.analysisForm = this.fb.group({
      parameterSelection: this.fb.group(parameterControls),
      ...limitControls,
      records: this.fb.array([]),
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
    return this.parameters.filter((param) => {
      if (param.id === 23) {
        return selection[param.id] && this.canSelectLSI();
      }
      return selection[param.id];
    });
  }

  // Form event handlers
  onlyNumbersAndDecimal(event: any): void {
    const input = event.target.value;
    event.target.value = input
      .replace(/[^0-9.]/g, '')
      .replace(/(\..*)\./g, '$1');
  }

  /**
   * Sets up synchronization between Calcium and Ca-Hardness parameters
   * for a specific record FormGroup
   * @param recordGroup The FormGroup representing a record
   * @param index The index of the record in the FormArray
   */
  private setupCalciumHardnessSync(
    recordGroup: FormGroup,
    index: number
  ): void {
    // Get the parameterSelection control
    const parameterSelection = this.analysisForm.get(
      'parameterSelection'
    ) as FormGroup;

    // Get calcium and ca-hardness controls from the record
    const calciumControl = recordGroup.get('3'); // Calcium as Ca
    const caHardnessControl = recordGroup.get('4'); // Ca-Hardness as CaCO₃

    if (calciumControl && caHardnessControl) {
      // Subscribe to changes in Calcium value
      calciumControl.valueChanges.subscribe((calciumValue) => {
        // Skip if the value is empty or not a number
        if (calciumValue === '' || isNaN(parseFloat(calciumValue))) return;

        // Ensure Ca-Hardness parameter is selected
        if (!parameterSelection.get('4')?.value) {
          parameterSelection.get('4')?.setValue(true);
          this.onParameterChange();
          return; // The function will be called again after form rebuild
        }

        // Calculate Ca-Hardness value (2.5 times Calcium value)
        const hardnessValue = parseFloat(calciumValue) * 2.5;

        // Set Ca-Hardness value without triggering its valueChanges event
        caHardnessControl.setValue(hardnessValue.toFixed(2), {
          emitEvent: false,
        });
      });

      // Subscribe to changes in Ca-Hardness value
      caHardnessControl.valueChanges.subscribe((hardnessValue) => {
        // Skip if the value is empty or not a number
        if (hardnessValue === '' || isNaN(parseFloat(hardnessValue))) return;

        // Ensure Calcium parameter is selected
        if (!parameterSelection.get('3')?.value) {
          parameterSelection.get('3')?.setValue(true);
          this.onParameterChange();
          return; // The function will be called again after form rebuild
        }

        // Calculate Calcium value (Ca-Hardness divided by 2.5)
        const calciumValue = parseFloat(hardnessValue) / 2.5;

        // Set Calcium value without triggering its valueChanges event
        calciumControl.setValue(calciumValue.toFixed(2), { emitEvent: false });
      });
    }
  }

  addRecord(): void {
    const recordGroup = this.selectedParameters.reduce((acc, param) => {
      if (param.id === 23) {
        return {
          ...acc,
          [param.id]: [{ value: 0, disabled: true }],
        };
      }
      return {
        ...acc,
        [param.id]: [
          '',
          [
            Validators.required,
            Validators.min(0.1),
            Validators.pattern(/^\d+(\.\d{1,2})?$/),
          ],
        ],
      };
    }, {});

    const formGroup = this.fb.group(recordGroup);

    if (this.canSelectLSI()) {
      this.LSI_REQUIRED_PARAMS.forEach((param) => {
        formGroup.get(param.id.toString())?.valueChanges.subscribe(() => {
          if (this.hasAllLSIValues(formGroup)) {
            const lsiValue = this.getLSIValue(formGroup.value);
            formGroup.patchValue({ 23: lsiValue }, { emitEvent: false });
          }
        });
      });
    }

    this.records.push(formGroup);

    // Set up calcium-hardness sync for this record
    const recordIndex = this.records.length - 1;
    this.setupCalciumHardnessSync(formGroup, recordIndex);
  }

  removeRecord(index: number): void {
    if (this.records.length > 1) {
      this.records.removeAt(index);
    }
  }

  /**
   * This method is called whenever a parameter selection changes
   * It handles the synchronization between Calcium and Ca-Hardness
   */
  private lastChangedParam: number | null = null;

  onParameterCheckboxChange(paramId: number): void {
    this.lastChangedParam = paramId;
    this.onParameterChange();
  }

  onParameterChange(): void {
    this.chartData = null;

    const selection = this.analysisForm.get('parameterSelection')?.value;
    const parameterSelection = this.analysisForm.get('parameterSelection');

    // Store current record values before rebuilding
    const currentRecords = this.records.controls;
    const currentValues = currentRecords.map((record) => {
      const values: { [key: string]: any } = {};
      this.parameters.forEach((param) => {
        const control = record.get(param.id.toString());
        if (control) {
          values[param.id.toString()] = control.value;
        }
      });
      return values;
    });

    // Handle LSI selection logic
    if (this.canSelectLSI() && !selection[23]) {
      parameterSelection?.patchValue({ ...selection, 23: true });
    } else if (!this.canSelectLSI() && selection[23]) {
      parameterSelection?.patchValue({ ...selection, 23: false });
    }

    // TWO-WAY CALCIUM AND CA-HARDNESS SYNC WITH UNSELECTION SUPPORT

    // Get current states
    const calciumIsSelected = selection[3];
    const hardnessIsSelected = selection[4];

    // Check if Calcium changed from previous state
    if (calciumIsSelected !== this.calciumPrevState) {
      // Calcium changed - update Ca-Hardness to match
      parameterSelection?.patchValue({
        ...selection,
        4: calciumIsSelected,
      });
    }
    // Check if Ca-Hardness changed from previous state
    else if (hardnessIsSelected !== this.hardnessPrevState) {
      // Ca-Hardness changed - update Calcium to match
      parameterSelection?.patchValue({
        ...selection,
        3: hardnessIsSelected,
      });
    }

    // Update previous states for next time
    this.calciumPrevState = !!parameterSelection?.value[3];
    this.hardnessPrevState = !!parameterSelection?.value[4];

    const residualCl2Selected = selection[10]; // ID for Residual Cl₂
    const chlorineDioxideSelected = selection[11]; // ID for R. Chlorine dioxide

    // If both are selected, disable the most recently selected one
    if (residualCl2Selected && chlorineDioxideSelected) {
      // Determine which parameter was most recently changed and deselect it
      if (this.lastChangedParam === 11) {
        parameterSelection?.patchValue({ ...selection, 11: false });
      } else {
        parameterSelection?.patchValue({ ...selection, 10: false });
      }

      // Show a toast notification to explain why one was deselected
      this.toast.info(
        this.en === 'en' ? 'Parameter Conflict' : 'تعارض المعايير',
        this.en === 'en'
          ? 'At least one parameter must be included: either Residual Cl₂ or R. Chlorine Dioxide.'
          : 'يجب تضمين معيار واحد على الأقل: إما الكلور المتبقي (Cl₂) أو ثاني أكسيد الكلور (R. Chlorine Dioxide)',
        6000
      );
    }

    // Clear and rebuild the records FormArray
    this.records.clear();

    // Get the updated selection after our changes
    const updatedSelection = parameterSelection?.value;

    // Add back the same number of records
    currentValues.forEach((storedValues) => {
      // Create a new record
      this.addRecord();
      const newRecord = this.records.at(this.records.length - 1);

      // Restore previous values for parameters that still exist
      Object.keys(storedValues).forEach((paramId) => {
        const control = newRecord.get(paramId);
        if (
          control &&
          storedValues[paramId] !== undefined &&
          storedValues[paramId] !== ''
        ) {
          // Only restore value if the parameter is still selected
          const paramIdNum = parseInt(paramId);
          if (paramIdNum === 23 || updatedSelection[paramIdNum]) {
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

  /**
   * Function to auto-calculate calcium or ca-hardness in Excel data
   * This is called from the processData method
   */
  private syncCalciumHardnessInExcelData(data: any[][]): void {
    // Check if headers exist
    if (!data || data.length < 4) return; // Need at least header, max, min, and one data row

    // Find column indices for calcium and ca-hardness parameters
    let calciumIdx = -1;
    let hardnessIdx = -1;

    // Get column headers
    const headers = data[0];

    // Find indices by comparing with parameter names
    for (let i = 1; i < headers.length; i++) {
      const header = headers[i]?.toString().toLowerCase() || '';

      if (header.includes('calcium as ca')) {
        calciumIdx = i;
      } else if (header.includes('ca-hardness as caco')) {
        hardnessIdx = i;
      }
    }

    // If either parameter is not found, we can't sync
    if (calciumIdx === -1 || hardnessIdx === -1) return;

    // Process each data row (skip header, max, min rows)
    for (let rowIdx = 3; rowIdx < data.length - 1; rowIdx++) {
      // Skip last row (weights)
      const row = data[rowIdx];

      if (!row) continue;

      // Check if calcium has a value but ca-hardness doesn't
      if (
        row[calciumIdx] &&
        !isNaN(parseFloat(row[calciumIdx])) &&
        (!row[hardnessIdx] || isNaN(parseFloat(row[hardnessIdx])))
      ) {
        // Calculate ca-hardness from calcium
        const calciumValue = parseFloat(row[calciumIdx]);
        row[hardnessIdx] = (calciumValue * 2.5).toFixed(2);
      }
      // Check if ca-hardness has a value but calcium doesn't
      else if (
        row[hardnessIdx] &&
        !isNaN(parseFloat(row[hardnessIdx])) &&
        (!row[calciumIdx] || isNaN(parseFloat(row[calciumIdx])))
      ) {
        // Calculate calcium from ca-hardness
        const hardnessValue = parseFloat(row[hardnessIdx]);
        row[calciumIdx] = (hardnessValue / 2.5).toFixed(2);
      }
    }
  }

  // Function to validate and convert Excel data to array format
  private validateAndConvertExcelData(jsonData: any[][]): void {
    // Validate the Excel structure (should have 3 columns: Parameter, Unit, Value)
    const headerRow = jsonData[0];
    if (!headerRow || headerRow.length < 3) {
      this.toast.error(
        this.en === 'en' ? 'Error' : 'خطأ',
        this.en === 'en'
          ? 'Invalid Excel format. Expected columns: Parameter, Unit, Value.'
          : 'تنسيق Excel غير صالح. الأعمدة المتوقعة: المعلمة ، الوحدة ، القيمة.',
        9000
      );
      // throw new Error("Invalid Excel format. Expected columns: Parameter, Unit, Value.");
    }

    // Check header names (case insensitive)
    const parameterColIdx = headerRow.findIndex(
      (h) => h && h.toString().toLowerCase() === 'parameter'
    );
    const unitColIdx = headerRow.findIndex(
      (h) => h && h.toString().toLowerCase() === 'unit'
    );
    const valueColIdx = headerRow.findIndex(
      (h) => h && h.toString().toLowerCase() === 'value'
    );

    if (parameterColIdx === -1 || unitColIdx === -1 || valueColIdx === -1) {
      this.toast.error(
        this.en === 'en' ? 'Error' : 'خطأ',
        this.en === 'en'
          ? 'Missing required columns. Expected: Parameter, Unit, Value.'
          : 'أعمدة مطلوبة مفقودة. المتوقع: المعلمة ، الوحدة ، القيمة.',
        9000
      );
      throw new Error(
        'Missing required columns. Expected: Parameter, Unit, Value.'
      );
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
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? `Non-numeric value found for parameter "${paramName}" at row ${
                index + 2
              }.`
            : `تم العثور على قيمة غير رقمية للمعلمة "${paramName}" في الصف ${
                index + 2
              }.`,
          9000
        );
        throw new Error(
          `Non-numeric value found for parameter "${paramName}".`
        );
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
        this.en === 'en' ? 'Error' : 'خطأ',
        this.en === 'en'
          ? 'It looks like no values have been entered. Please review the file and try again.'
          : 'يبدو أنه لم يتم إدخال أي قيم. يرجى مراجعة الملف والمحاولة مرة أخرى.',
        9000
      );
      throw new Error(
        'It looks like no values have been entered. Please review the file and try again.'
      );
    }

    // return resultData;
    this.processData(resultData, jsonData);
  }

  private autoFillFormFromExcel(excelData: any[][]): void {
    try {
      // Reset form first
      // this.resetForm();

      // Skip header row (row 0) and process parameter rows
      for (let i = 1; i < excelData.length; i++) {
        const row = excelData[i];

        // If row is null or empty, skip
        if (!row || !row[0] || row[0] === null) continue;

        const paramName = row[0].toString().trim();
        const paramValue = row[2]; // Value is in the third column

        // Skip if no value is provided
        if (
          paramValue === null ||
          paramValue === undefined ||
          paramValue === ''
        )
          continue;

        // Find the parameter in our parameter list
        const param = this.parameters.find(
          (p) =>
            p.name.toLowerCase() === paramName.toLowerCase() ||
            p.nameAr.toLowerCase() === paramName.toLowerCase()
        );

        if (param) {
          // Update parameter selection to checked/true
          const parameterSelection = this.analysisForm.get(
            'parameterSelection'
          ) as FormGroup;
          parameterSelection.get(param.id.toString())?.setValue(true);

          // If it's R. Chlorine dioxide, make sure to uncheck Residual Cl₂ as they can't both be selected
          if (param.id === 11) {
            parameterSelection.get('10')?.setValue(false);
          } else if (param.id === 10) {
            parameterSelection.get('11')?.setValue(false);
          }
        }
      }

      // Apply parameter selection changes
      this.onParameterChange();

      // Now fill in the values for the first record
      const record = this.records.at(0);

      for (let i = 1; i < excelData.length; i++) {
        const row = excelData[i];

        // Skip empty rows
        if (!row || !row[0] || row[0] === null) continue;

        const paramName = row[0].toString().trim();
        const paramValue = row[2]; // Value is in the third column

        // Skip if no value is provided
        if (
          paramValue === null ||
          paramValue === undefined ||
          paramValue === ''
        )
          continue;

        // Find parameter
        const param = this.parameters.find(
          (p) =>
            p.name.toLowerCase() === paramName.toLowerCase() ||
            p.nameAr.toLowerCase() === paramName.toLowerCase()
        );

        if (param && record) {
          const control = record.get(param.id.toString());
          if (control) {
            // Convert to 2 decimal places if it's a number
            const formattedValue =
              typeof paramValue === 'number'
                ? paramValue.toFixed(2)
                : paramValue;
            control.setValue(formattedValue);
            control.markAsDirty();
          }
        }
      }

      // Update LSI calculation if needed
      if (this.canSelectLSI() && this.hasAllLSIValues(record)) {
        const lsiValue = this.getLSIValue(record.value);
        record.patchValue({ 23: lsiValue }, { emitEvent: false });
      }

      // Show success message
    } catch (error) {
      this.toast.error(
        this.language === 'en' ? 'Error' : 'خطأ',
        this.language === 'en'
          ? 'Failed to auto-fill form with Excel data'
          : 'فشل في ملء النموذج تلقائيًا ببيانات Excel',
        9000
      );
    }
  }

  // File handling and data processing
  onFileChange(event: any): void {
    this.resetForm();
    const file = event;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const inputsSheet = workbook.Sheets['Inputs'];
      if (!inputsSheet) {
        let title = this.en === 'en' ? 'Error' : 'خطأ';
        let message =
          this.en === 'en'
            ? 'Inputs sheet not found'
            : 'ارفع ملف يتوافق مع الشروط';
        this.toast.error(title, message, 9000);
        return;
      }
      const jsonData = XLSX.utils.sheet_to_json(inputsSheet, {
        header: 1,
        defval: null,
      }) as any[][];
      this.validateAndConvertExcelData(jsonData);
      // this.processData(jsonData);
    };
    reader.readAsArrayBuffer(file);
  }
  onRemoveFile() {
    this.resetForm();
  }

  private getParameterValue(
    row: any[],
    lowerCaseHeaders: string[],
    param: string
  ): number {
    const index = lowerCaseHeaders.findIndex((h) =>
      h.includes(param.toLowerCase())
    ); //Not stable
    return index !== -1 ? parseFloat(row[index + 1]) : NaN;
  }

  private processData(data: any[][], jsonData?: any[][]): void {
    try {
      let lsivalue = 0;
      this.parametersLogic = [];
      //Removing Sl.No
      let headers = data[0].slice(1);

      //Finding the First blank cell horizontally and omitting it
      const firstBlankIndex = headers.findIndex(
        (header) => !header || header.trim() === ''
      );

      if (firstBlankIndex !== -1) {
        headers = headers.slice(0, firstBlankIndex);
      }

      //Finding the First blank cell vertically and omitting it
      const firstBlankRowIndex = data.findIndex((row) =>
        row.every((cell) => !cell || cell.toString().trim() === '')
      );
      if (firstBlankRowIndex !== -1) {
        data = data.slice(0, firstBlankRowIndex);
      }

      const requiredParams = [
        'ph',
        'temperature',
        'tds',
        'calcium',
        'alkalinity',
      ];
      //Ignoring 'none' cells
      const lowerCaseHeaders = headers
        .map((header) => header?.toLowerCase())
        .filter((header) => header !== 'none' && header != null);

      //LSI Eligible check //Moved below after addition of calcium as ca or cah
      // this.hasRequiredParams = requiredParams.every(param =>
      //   lowerCaseHeaders.some(header => header.includes(param))//Not stable
      // );

      if (data.length < 2) {
        this.toast.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? 'The files either contain insufficient data or are completely empty.'
            : 'الملفات إما تحتوي على بيانات غير كافية أو فارغة تمامًا.',
          9000
        );
        throw new Error(
          'The files either contain insufficient data or are completely empty.'
        );
      }

      if (data.length === 2) {
        const secondRowHasOnlyZerosOrNull = data[1]
          .slice(1)
          .every(
            (value) =>
              !value ||
              value === 0 ||
              value === '0' ||
              value.toString().trim() === ''
          );

        if (secondRowHasOnlyZerosOrNull) {
          this.toast.error(
            this.en === 'en' ? 'Error' : 'خطأ',
            this.en === 'en'
              ? 'The files either contain insufficient data or are completely empty.'
              : 'الملفات إما تحتوي على بيانات غير كافية أو فارغة تمامًا.',
            9000
          );
          throw new Error(
            'The files either contain insufficient data or are completely empty.'
          );
        }
      }

      const residualCl2Index = lowerCaseHeaders.findIndex(
        (h) => h.includes('residual cl₂') || h.includes('residual cl₂')
      );
      const chlorineDioxideIndex = lowerCaseHeaders.findIndex((h) =>
        h.includes('r. chlorine dioxide')
      );

      if (residualCl2Index !== -1 && chlorineDioxideIndex !== -1) {
        this.toast.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? 'Only one of the two parameters, either Residual Cl₂ or R. Chlorine Dioxide, can be filled or selected.'
            : 'يمكن تعبئة أو اختيار أحد المعلمين فقط، إما الكلور المتبقي (Cl₂) أو ثاني أكسيد الكلور (R. Chlorine Dioxide)',
          9000
        );
        throw new Error(
          'Only one of the two parameters, either Residual Cl₂ or R. Chlorine Dioxide, can be filled or selected.'
        );
        //   // Both parameters exist, so remove R. Chlorine dioxide
        //   const actualIndex = chlorineDioxideIndex + 1; // Add 1 because lowerCaseHeaders doesn't include the first column (S.No)

        //   // Remove the column from lowerCaseHeaders
        //   lowerCaseHeaders.splice(chlorineDioxideIndex, 1);
        //   // Remove the column from all rows in data
        //   for (let i = 0; i < data.length; i++) {
        //   data[i].splice(actualIndex, 1);
        // }
      } else if (residualCl2Index == -1 && chlorineDioxideIndex == -1) {
        this.toast.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? "At least one parameter between 'Residual Cl₂' and 'R. Chlorine Dioxide' must be included."
            : "يجب تضمين معلمة واحدة على الأقل بين 'الكلور المتبقي' و 'ثاني أكسيد الكلور'",
          9000
        );
        throw new Error(
          "At least one parameter between 'Residual Cl₂' and 'R. Chlorine Dioxide' must be included."
        );
      }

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
      data = reorganizedData;

      // Check if calcium or calcium-hardness is present in the headers and handle their relationship
      const calciumIndex = lowerCaseHeaders.findIndex((h) =>
        h.includes('calcium as ca')
      );
      const hardnessIndex = lowerCaseHeaders.findIndex((h) =>
        h.includes('ca-hardness as caco')
      );

      if (calciumIndex !== -1 && hardnessIndex !== -1) {
        // Verify the relationship for each data row
        for (let rowIndex = 3; rowIndex < data.length - 1; rowIndex++) {
          const calciumValue = Number(data[rowIndex][calciumIndex + 1]);
          const hardnessValue = Number(data[rowIndex][hardnessIndex + 1]);

          // If both values are present, check if the ratio is approximately 1:2.5
          if (!isNaN(calciumValue) && !isNaN(hardnessValue)) {
            const expectedHardness = calciumValue * 2.5;

            if (Math.abs(expectedHardness - hardnessValue) > 0.01) {
              this.toast.error(
                this.en === 'en' ? 'Error' : 'خطأ',
                this.en === 'en'
                  ? 'Inconsistent Calcium and Ca-Hardness values. Ca-Hardness should be about 2.5 times the Calcium.'
                  : 'قيم الكالسيوم وصلابة الكالسيوم غير متسقة؛ يجب أن تكون صلابة الكالسيوم حوالي 2.5 ضعف الكالسيوم',
                9000
              );
              throw new Error(
                `Inconsistent values for Calcium and Ca-Hardness`
              );
            }
          }
        }
      }

      // Only calcium is present, add calcium-hardness
      else if (calciumIndex !== -1 && hardnessIndex === -1) {
        // Add Ca-Hardness column
        lowerCaseHeaders.push('ca-hardness as caco₃');
        const newColumnIndex = lowerCaseHeaders.length;
        data[0][newColumnIndex] = 'Ca-Hardness as CaCO₃';
        // Set min, max, and weight values for Ca-Hardness
        const caHardnessParam = this.parameters.find((p) => p.id === 4);
        if (caHardnessParam) {
          data[1][newColumnIndex] = caHardnessParam.max; // Max
          data[2][newColumnIndex] = caHardnessParam.min; // Min
          data[data.length - 1][newColumnIndex] = caHardnessParam.wi; // Weight
        }
        // Calculate Ca-Hardness values for each row
        for (let rowIndex = 3; rowIndex < data.length - 1; rowIndex++) {
          const calciumValue = Number(data[rowIndex][calciumIndex + 1]);
          if (!isNaN(calciumValue)) {
            data[rowIndex][newColumnIndex] = Number(
              (calciumValue * 2.5).toFixed(2)
            );
          }
        }
      }

      // Only calcium-hardness is present, add calcium
      else if (calciumIndex === -1 && hardnessIndex !== -1) {
        // Add Calcium column
        lowerCaseHeaders.push('calcium as ca');
        const newColumnIndex = lowerCaseHeaders.length;
        data[0][newColumnIndex] = 'Calcium as Ca';
        // Set min, max, and weight values for Calcium
        const calciumParam = this.parameters.find((p) => p.id === 3);
        if (calciumParam) {
          data[1][newColumnIndex] = calciumParam.max; // Max
          data[2][newColumnIndex] = calciumParam.min; // Min
          data[data.length - 1][newColumnIndex] = calciumParam.wi; // Weight
        }

        // Calculate Calcium values for each row
        for (let rowIndex = 3; rowIndex < data.length - 1; rowIndex++) {
          const hardnessValue = Number(data[rowIndex][hardnessIndex + 1]);
          if (!isNaN(hardnessValue)) {
            data[rowIndex][newColumnIndex] = Number(
              (hardnessValue / 2.5).toFixed(2)
            );
          }
        }
      } else if (calciumIndex == -1 && hardnessIndex == -1) {
        this.toast.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? 'At least one of the two parameters must be included: Calcium as Ca or Ca-Hardness as CaCO₃'
            : 'يجب تضمين أحد العنصرين على الأقل: Calcium as Ca أو Ca-Hardness as CaCO₃',
          9000
        );
        throw new Error(
          `At least one of the two parameters must be included: Calcium as Ca or Ca-Hardness as CaCO₃`
        );
      }

      this.hasRequiredParams = requiredParams.every(
        (param) => lowerCaseHeaders.some((header) => header.includes(param)) //Not stable
      );

      if (lowerCaseHeaders.length < 18) {
        this.toast.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? 'Insufficient Input Parameters, Atleast 18 parameters should be Entered/Selected'
            : 'عدد المُدخلات غير كافٍ، يجب إدخال أو اختيار 18 معطى على الأقل',
          9000
        );
      } else if (lowerCaseHeaders.length > 19) {
        this.toast.error(
          this.en === 'en' ? 'Error' : 'خطأ',
          this.en === 'en'
            ? 'Excess Input parameter. Maximum 19 parameters can be entered.'
            : 'معلمة إدخال زائدة. يمكن إدخال 19 معلمة كحد أقصى.',
          9000
        );
        return;
      }

      //LSI Logic
      if (this.hasRequiredParams) {
        //** Reason of not using the below lines is due to the change of requirement:
        // lowerCaseHeaders.push('lsi');
        // data[0][lowerCaseHeaders.length] = 'LSI';
        // data[1][lowerCaseHeaders.length] = this.LSI_MAX;
        // data[2][lowerCaseHeaders.length] = this.LSI_MIN;
        // data[data.length - 1][lowerCaseHeaders.length] = this.LSI_WEIGHT;

        // Calculate LSI for each data row
        // Since we have only 1 row of data mandate, only 1 row will be calculated
        for (let rowIndex = 3; rowIndex < data.length - 1; rowIndex++) {
          const row = data[rowIndex];
          const ph = this.getParameterValue(row, lowerCaseHeaders, 'ph');
          const temp = this.getParameterValue(
            row,
            lowerCaseHeaders,
            'temperature'
          );
          const tds = this.getParameterValue(row, lowerCaseHeaders, 'tds');
          const calcium = this.getParameterValue(
            row,
            lowerCaseHeaders,
            'calcium'
          );
          const alkalinity = this.getParameterValue(
            row,
            lowerCaseHeaders,
            'alkalinity'
          );
          lsivalue = this.calculateLSI(ph, tds, temp, calcium, alkalinity);
          if (isNaN(lsivalue)) {
            throw new Error(`LSI Value leads to infinity`);
            return;
          }
          //LSI Value is not added to the main data array
          // data[rowIndex][lowerCaseHeaders.length] = lsiValue;
        }
      }

      //Setting up min, max, weight as per the header Name
      for (
        let colIndex = 1;
        colIndex < lowerCaseHeaders.length + 1;
        colIndex++
      ) {
        const headerName = lowerCaseHeaders[colIndex - 1];
        const matchingParam = this.parameters.find((param) => {
          return (
            headerName.toLowerCase().trim() === param.name.toLowerCase().trim()
          );
        });

        if (!matchingParam) {
          this.toast.error(
            this.en === 'en' ? 'Error' : 'خطأ',
            this.en === 'en'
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
            this.en === 'en' ? 'Error' : 'خطأ',
            this.en === 'en'
              ? 'Min and Max values must be numbers. Please enter valid numeric values.'
              : 'يجب أن تكون القيم الدنيا والعليا أرقامًا. يرجى إدخال قيم رقمية صحيحة.',
            9000
          );
        }

        //Pre Calculation
        let success = 0;
        let preAAD = 0;

        //values including weight
        const values = data
          .slice(3, data.length)
          .map((row) => parseFloat(row[colIndex]));
        // let wi = values.length > 0 ? values[values.length - 1] : 0;
        let wi = matchingParam.wi;
        data[data.length - 1][colIndex] = matchingParam.wi;

        if (isNaN(wi)) {
          this.toast.error(
            this.en === 'en' ? 'Error' : 'خطأ',
            this.en === 'en'
              ? 'Weight must be a number. Please enter a valid numeric value.'
              : 'يجب أن يكون الوزن رقمًا. يرجى إدخال قيمة رقمية صحيحة.',
            9000
          );
        }

        //Just Values
        const slicedData = values.slice(0, -1);

        const processedValues = slicedData.map((value, rowIndex) => {
          if (isNaN(value)) {
            this.toast.error(
              this.en === 'en' ? 'Error' : 'خطأ',
              this.en === 'en'
                ? 'Entered values must be a number'
                : 'يجب أن تكون القيم المدخلة رقماً',
              9000
            );
          }
          //Raise error if certain parameters exceed the max value
          if (
            paramName.toLowerCase().includes('bromate') ||
            paramName.toLowerCase().includes('gross alpha') ||
            paramName.toLowerCase().includes('gross beta') ||
            paramName.toLowerCase().includes('toc')
          ) {
            if (!isNaN(value) && value > maxValue) {
              if (paramName.toLowerCase() == 'bromate') {
                this.toast.error(
                  this.en === 'en' ? 'Warning' : 'تحذير',
                  this.en === 'en'
                    ? `${paramName} value (${value}) exceeds the allowed maximum of ${maxValue}.`
                    : `قيمة ${paramName} (${value}) تتجاوز الحد الأقصى المسموح به (${maxValue}).`,
                  9000
                );
              }
              if (paramName.toLowerCase() === 'toc') {
                const title = this.en === 'en' ? 'Warning' : 'تحذير';
                const message =
                  this.en === 'en'
                    ? `${paramName} value (${value}) exceeds the allowed maximum of ${maxValue}. Please conduct tests for organic compounds in accordance with the approved specifications for non-bottled drinking water.`
                    : `قيمة ${paramName} (${value}) تتجاوز الحد الأقصى المسموح به (${maxValue})، يرجى إجراء التحاليل الخاصة بالمواد العضوية والمعتمدة في مواصفات مياه الشرب غير المعبأة.`;

                this.toast.error(title, message, 9000);
              }
              if (paramName.toLowerCase() === 'gross beta (β)') {
                const title = this.en === 'en' ? 'Warning' : 'تحذير';
                const message =
                  this.en === 'en'
                    ? `${paramName} value (${value}) exceeds the allowed maximum of ${maxValue}. Please conduct tests for radioactive isotopes in accordance with the approved specifications for non-bottled drinking water.`
                    : `قيمة ${paramName} (${value}) تتجاوز الحد الأقصى المسموح به (${maxValue})، الرجاء إجراء التحاليل الخاصة بالنظائر المشعة والمعتمدة في مواصفات مياه الشرب غير المعبأة.`;

                this.toast.error(title, message, 9000);
              }
              if (paramName.toLowerCase() === 'gross alpha (α)') {
                const title = this.en === 'en' ? 'Warning' : 'تحذير';
                const message =
                  this.en === 'en'
                    ? `${paramName} value (${value}) exceeds the allowed maximum of ${maxValue}. Please conduct tests for radioactive isotopes in accordance with the approved specifications for non-bottled drinking water.`
                    : `قيمة ${paramName} (${value}) تتجاوز الحد الأقصى المسموح به (${maxValue})، الرجاء إجراء التحاليل الخاصة بالنظائر المشعة والمعتمدة في مواصفات مياه الشرب غير المعبأة.`;

                this.toast.error(title, message, 9000);
              }
              throw new Error(
                `${paramName} value (${value}) exceeds maximum allowable limit (${maxValue}`
              );
            }
          }

          const isOutsideRange = value > maxValue || value < minValue;
          const result = isOutsideRange ? 0 : 1;
          const vn = result === 1 ? 0 : value > maxValue ? maxValue : minValue;
          if (result === 1) success++;
          const subCal = result === 1 ? 0 : Math.abs((value - vn) / vn);
          preAAD += subCal;

          return {
            value: value,
            result: result,
            vn: vn,
            subCal: subCal,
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
          preAAD: preAAD,
        });
      }

      this.calculateAQI(lsivalue);
    } catch (error) {
      this.parametersLogic = [];
      this.rowLength = 0;
      this.preAAD = 0;
      // this.toast.error(
      //   this.en === "en" ? "Error" : "خطأ",
      //   (error as Error).message,
      //   9000
      // );
    }
    if (jsonData !== undefined) {
      this.autoFillFormFromExcel(jsonData);
      this.selctedType = 'parameters';

      if (this.isBrowser) {
        setTimeout(() => {
          const specificDiv = document.getElementById('values');
          if (specificDiv) {
            specificDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100); // slight delay to ensure DOM update
      }
    }
  }

  // AQI Calculation
  A = 0;
  D = 0;
  LSI_Value = 0;
  ratingShown = false;

  calculateAQI(lsivalue: number) {
    this.showLogo = true;
    let A = 0;
    let sum = 0;
    let sumwi = 0;
    let D = 0;
    let AAD_wr = 0;

    // Calculate total weight
    this.parametersLogic.map((a) => {
      sumwi += a.wi;
    });

    // Calculate parameters
    this.parametersLogic.map((a) => {
      sum += ((a.success * a.wi) / this.rowLength) * 100;
      const tempAAD = a.preAAD / this.rowLength;
      const tempwr = a.wi / sumwi;
      AAD_wr += tempAAD * tempwr;
    });

    A = sum / sumwi;
    D = AAD_wr * 100;
    if (this.isBrowser) {
      setTimeout(() => {
        this.A = A;
        this.D = D;
        this.chartData = A - D;
        this.LSI_Value = lsivalue;

        if (this.chartData == Infinity || this.chartData == -Infinity) {
          this.toast.error(
            this.en === 'en' ? 'Error' : 'خطأ',
            this.en === 'en'
              ? 'The entered values result in a negative or infinite outcome. Please enter data that meets the required standards.'
              : 'القيم المدخلة تعطي نتيجة سالبة أو لا متناهية، الرجاء إدخال بيانات تتوافق مع المعايير.',
            9000
          );
        }

        // عرض التقييم فقط إذا بقي المستخدم على نفس الصفحة حتى لحظة العرض
        if (!this.ratingShown) {
          const targetRoute =
            '/services/request-service/request-saudi-water-quality-index/sawqi';
          const onTargetRouteNow = this.router.url === targetRoute;

          if (onTargetRouteNow) {
            setTimeout(() => {
              // إعادة التحقق قبل العرض + منع التكرار
              if (this.router.url === targetRoute && !this.ratingShown) {
                this.ratingShown = true; // نحددها عند العرض الفعلي فقط
                this.sweetAlertService.successWithRating(
                  this.en == 'en' ? 'Rate the Service' : 'قيّم الخدمة',
                  this.en == 'en'
                    ? 'We appreciate your feedback on this service.'
                    : 'نقدّر تقييمك لهذه الخدمة.'
                );
              }
            }, 30000);
          }
        }

        this.showLogo = false;
      }, 500);
    }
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
      if (
        !this.selectedParameters.every((param) => {
          if (param.id === 23) return true; // Skip LSI validation as it's auto-calculated
          const control = record.get(param.id.toString());
          return control && control.value !== '' && !control.invalid;
        })
      ) {
        return false;
      }
    }

    // Validate parameter limits
    const selectedParamNames = this.selectedParameters.map(
      (param) => param.name
    );
    for (const paramName of selectedParamNames) {
      const paramId = this.getParamIdByName(paramName);
      if (paramId === 23) continue; // Skip LSI validation

      const minControl = this.analysisForm.get(`min_${paramId}`);
      const maxControl = this.analysisForm.get(`max_${paramId}`);
      const wiControl = this.analysisForm.get(`wi_${paramId}`);

      if (
        !minControl ||
        !maxControl ||
        !wiControl ||
        minControl.value === '' ||
        maxControl.value === '' ||
        wiControl.value === '' ||
        minControl.invalid ||
        maxControl.invalid ||
        wiControl.invalid
      ) {
        return false;
      }
    }

    return true;
  }

  onSubmit(): void {
    this.chartData = null;
    if (!this.isFormValid()) return;

    const selectedParamNames = this.selectedParameters.map(
      (param) => param.name
    );

    const formData = [
      ['S.No', ...selectedParamNames.filter((param) => param !== 'LSI')],
      ...this.records.controls.map((record, index) => [
        index + 1,
        ...selectedParamNames.map((param) => {
          if (param === 'LSI') {
            return this.getLSIValue(record.value);
          }
          return record.get(this.getParamIdByName(param).toString())?.value;
        }),
      ]),
    ];

    this.processData(formData);
  }

  private getParamIdByName(paramName: string): number {
    const param = this.parameters.find((p) => p.name === paramName);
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
    this.calciumPrevState = true;
    this.hardnessPrevState = true;

    // Reset loading state
    this.showLogo = false;

    // Show a success message
  }
}
