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

interface Parameter {
  id: number;
  name: string;
  unit: string;
}

interface ParameterLogic {
  name: string;
  max: number;
  min: number;
  values: Values[];
  wi: number;
  success: number;
  preAAD: number;
}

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
    DgaLoaderComponent
  ],
  templateUrl: './sawqi-ui.component.html'
})
export class SawqiUiComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  en: string = $localize`:@@en:en`;
  showLogo = false;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: 'الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'About SWA', ar: 'عن الهيئة' } }
  ];
  pageName: ILocalizedItem = {
    en: 'Water Quality Analysis',
    ar: 'موشر جودة المياه '
  };

  analysisForm!: FormGroup;
  xlsx!: FormGroup;
  parameters: Parameter[] = [
    { id: 1, name: 'pH', unit: 'pH units' },
    { id: 2, name: 'Temperature', unit: '°C' },
    { id: 3, name: 'Calcium as Ca', unit: 'mg/L' },
    { id: 4, name: 'Ca-Hardness as CaCO₃', unit: 'mg/L' },
    { id: 5, name: 'Magnesium', unit: 'mg/L' },
    { id: 6, name: 'Alkalinity as CaCO₃', unit: 'mg/L' },
    { id: 7, name: 'Total Hardness', unit: 'mg/L' },
    { id: 8, name: 'Chloride', unit: 'mg/L' },
    { id: 9, name: 'Sulfate', unit: 'mg/L' },
    { id: 10, name: 'Residual Cl', unit: 'mg/L' },
    { id: 11, name: 'Chlorine dioxide', unit: 'mg/L' },
    { id: 12, name: 'Bromate', unit: 'mg/L' },
    { id: 13, name: 'Copper', unit: 'mg/L' },
    { id: 14, name: 'Sodium', unit: 'mg/L' },
    { id: 15, name: 'Boron', unit: 'mg/L' },
    { id: 16, name: 'Iron', unit: 'mg/L' },
    { id: 17, name: 'Turbidity', unit: 'NTU' },
    { id: 18, name: 'Conductivity', unit: 'µS/cm' },
    { id: 19, name: 'TDS', unit: 'mg/L' },
    { id: 20, name: 'TOC', unit: 'mg/L' },
    { id: 21, name: 'Gross alpha', unit: 'Bq/L' },
    { id: 22, name: 'Sodium', unit: 'mg/L' },
  ];

  isBrowser: boolean = false;
  constructor(@Inject(PLATFORM_ID) private platformId: Object, private fb: FormBuilder, private toast: DgaToasterService) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.initForm();
  }





  //Logic Part
  //Different Parameters
  parametersLogic: ParameterLogic[] = [];
  rowLength = 0;//Total Parameter Values
  preAAD = 0;// Pre AAD Value (AAD without /n)
  hasRequiredParams!: Boolean;

  LSI_MIN = 0;
  LSI_MAX = 0.3;
  LSI_WEIGHT = 4;


  onFileChange(event: any): void {
    console.log(this.xlsx.value)
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      // Get the inputs sheet
      const inputsSheet = workbook.Sheets['inputs'];
      if (!inputsSheet) {
        let title = this.en === "en" ? "Error" : "خطأ";
        let message = this.en === "en" ? "Inputs sheet not found" : "ارفع ملف يتوافق مع الشروط";
        this.toast.error(title, message);
        console.error('Inputs sheet not found!');
        return;
      }
      // Convert to array of arrays
      const jsonData = XLSX.utils.sheet_to_json(inputsSheet, {
        header: 1,
        defval: null
      }) as any[][];
      // Process the data
      this.processData(jsonData);
    };
    reader.readAsArrayBuffer(file);
  }



  //Function used get the neighbouring cell value of a parameter
  private getParameterValue(row: any[], lowerCaseHeaders: string[], param: string): number {
    const index = lowerCaseHeaders.findIndex(h => h.includes(param));
    return index !== -1 ? parseFloat(row[index + 1]) : NaN; // +1 to skip S.No
  }




  //Process Data
  private processData(data: any[][]): void {
    try {
      if (data.length < 4) {  // Need at least 4 rows (headers, max, min, and one value)
        // console.error('Invalid data format');
        throw new Error("Invalid data format");
        // return;
      }
      //Total rows including blank rows, headers and max-min rows
      // console.log(data.length);
      // Clear existing parameters
      this.parametersLogic = [];
      // Get headers (skip first column which is S.No)
      let headers = data[0].slice(1); // S.No column is excluded




      // Find the index of the first blank/null/undefined cell
      const firstBlankIndex = headers.findIndex(header =>
        !header || header.trim() === '');

      // If blank cell found, truncate the array
      if (firstBlankIndex !== -1) {
        headers = headers.slice(0, firstBlankIndex);
      }




      // console.log(headers);
      // Check if required parameters are present (case insensitive)
      const requiredParams = ['ph', 'temperature', 'tds', 'calcium', 'alkalinity'];
      const lowerCaseHeaders = headers.map(header => header?.toLowerCase());
      // Check if all required params exist as substrings in any header
      this.hasRequiredParams = requiredParams.every(param =>
        lowerCaseHeaders.some(header => header.includes(param)) // Substring check
      );

      if (lowerCaseHeaders.length < 6) {
        // if(!(hasRequiredParams && lowerCaseHeaders.length==5)){ //Not required
        throw new Error("Insufficient Input Parameters");
        return
      }
      else if (lowerCaseHeaders.length > 22) {
        throw new Error("Excess Input Parameters");
        // return
      }


      // console.log(lowerCaseHeaders);
      // console.log(hasRequiredParams);

      //LSI Logic
      if (this.hasRequiredParams) {
        console.log("LSI is Calculated");
        lowerCaseHeaders.push('LSI');
        // data[0].push('LSI'); // Add LSI to headers
        // data[1].push(2);     // Max value for LSI
        // data[2].push(0);     // Min value for LSI
        data[0][lowerCaseHeaders.length] = 'LSI';
        data[1][lowerCaseHeaders.length] = this.LSI_MAX;
        data[2][lowerCaseHeaders.length] = this.LSI_MIN;
        // Find the row where 'wi' is written (check the first column)
        const wiRowIndex = data.findIndex(row => row[0] === 'wi' || row[0] === 'WI' || row[0] === 'Wi' || row[0] === 'wI');
        if (wiRowIndex !== -1) {
          // If the 'wi' row exists, set the wi value for LSI to 4 in that row
          data[wiRowIndex][lowerCaseHeaders.length] = this.LSI_WEIGHT; // Weight of LSI
        } else {
          throw new Error("No weight values in the inputs");//Will never occur
        }

        // for (let rowIndex = 3; rowIndex < data.length; rowIndex++) {
        for (let rowIndex = 3; rowIndex < wiRowIndex; rowIndex++) {
          const row = data[rowIndex];
          const ph = this.getParameterValue(row, lowerCaseHeaders, 'ph');
          const temp = this.getParameterValue(row, lowerCaseHeaders, 'temperature');
          const tds = this.getParameterValue(row, lowerCaseHeaders, 'tds');
          const calcium = this.getParameterValue(row, lowerCaseHeaders, 'calcium');
          const alkalinity = this.getParameterValue(row, lowerCaseHeaders, 'alkalinity');
          const lsiValue = this.calculateLSI(ph, tds, temp, calcium, alkalinity);
          // row.push(lsiValue);
          data[rowIndex][lowerCaseHeaders.length] = lsiValue;
        }
        // console.log(data);
      }

      console.log(data);

      //AQI Calculation starts
      const wiRowIndex = data.findIndex(row => row[0] === 'wi' || row[0] === 'WI' || row[0] === 'Wi' || row[0] === 'wI');
      if (wiRowIndex == -1) {
        throw new Error("No weight values in the inputs");
      }

      // Process each parameter
      for (let colIndex = 1; colIndex < lowerCaseHeaders.length + 1; colIndex++) {
        const paramName = headers[colIndex - 1];


        const maxValue = parseFloat(data[1][colIndex]); //parseFloat - Just to be sure that it's a float value
        const minValue = parseFloat(data[2][colIndex]);
        if (isNaN(maxValue) || isNaN(minValue)) {
          throw new Error("Min and Max Values should be a number");
          // return
        }

        let success = 0; //Total Successfull test
        let preAAD = 0; //preAAD (AAD without /n )

        // Get all values for this parameter (starting from row 4)
        const values = data.slice(3, wiRowIndex + 1).map(row => parseFloat(row[colIndex]));
        // .filter(val => !isNaN(val));  // Remove any invalid values or blank rows
        let wi = values.length > 0 ? values[values.length - 1] : 0; //wi = weight
        if (isNaN(wi)) {
          throw new Error("Weight should be a number");
          // return
        }

        // console.log(values);

        const slicedData = values.slice(0, -1); //Removes the last row (weight or wi)
        // console.log(slicedData);

        // console.log(slicedData);

        const processedValues = slicedData.map((value, rowIndex) => {
          if (isNaN(value)) {
            throw new Error("Value should be a number");
          }
          const isOutsideRange = value > maxValue || value < minValue;
          const result = isOutsideRange ? 0 : 1;// Set result to 1 if value <= maxValue, else 0
          const vn = result === 1 ? 0 : value > maxValue ? maxValue : minValue; // Set vn to 0 if result is 1, else value - maxValue or minValue
          if (result === 1)
            success++
          const subCal = result === 1 ? 0 : (value - vn) / vn; // (v-vn)/vn
          preAAD += subCal;


          return {
            value: value,
            result: result,
            vn: vn,
            subCal: subCal
          };
        });

        this.rowLength = processedValues.length;//Total Parameter values

        // console.log(processedValues);
        // console.log(this.rowLength)

        this.parametersLogic.push({
          name: paramName,
          max: maxValue,
          min: minValue,
          values: processedValues,
          wi: wi,
          success: success,
          preAAD: preAAD
        });

        // console.log(this.parameters);
        //Execute the below function when the evaluation of last parameter is completed
        // if(colIndex == (data[0].length)-1 ){
        //   this.calculateAQI();
        // }
      }
      this.calculateAQI();
    } catch (error) {
      console.error('Error processing data:', error);
      // Clear any partial results
      this.parameters = [];
      this.rowLength = 0;
      this.preAAD = 0;
      // throw error; // Re-throw to stop execution
    }
  }





  chartData: any = null
  calculateAQI() {
    this.showLogo = true
    let A = 0;
    let sum = 0;
    let sumwi = 0;

    let D = 0;
    let AAD = 0;
    let wr = 0;
    let AAD_wr = 0;

    this.parametersLogic.map(a => {
      sumwi += a.wi; //Sum of the weight of all the parameters
    })

    this.parametersLogic.map(a => {
      sum += ((a.success * a.wi) / this.rowLength) * 100; // Sum of all parameters[(no. of successful tests * weight/total tests) * 100]
      let tempAAD = a.preAAD / this.rowLength; //Sum of all parameter values[(v-vn)/vn]/Total tests
      let tempwr = a.wi / sumwi; // weight/Sum of the weight of all the parameters
      AAD_wr += tempAAD * tempwr; // Multiply parameter wise
    })

    A = sum / sumwi;
    D = AAD_wr * 100;

    // console.log(sum);
    // console.log(sumwi);
    // console.log(A);

    // console.log(AAD_wr);
    // console.log(wr);
    // console.log(D);

    console.log("------------")
    console.log(`AQI : ${A - D}`)

    if (this.isBrowser) {
      setTimeout(() => {
        this.chartData = A - D
        this.showLogo = false
      }, 500)
    }
    console.log("------------")

    if (A - D >= 95 && A - D <= 100)
      console.info("High Quality");
    else if (A - D >= 85 && A - D <= 94)
      console.info("Very Good");
    else if (A - D >= 75 && A - D <= 84)
      console.info("Medium Quality");
    else if (A - D >= 65 && A - D <= 74)
      console.info("Low Quality");
    else {
      console.info("Poor");
    }
    // this.calculateLSI(8.5, 400, 40, 16, 40);
  }




  calculateLSI(pHa: number, TDS: number, T: number, Ca: number, Alk: number) {
    //Rounds of to 2 decimal digits
    const A = Math.round(((Math.log10(TDS) - 1) / 10) * 100) / 100;
    const B = Math.round((34.55 - (13.12 * Math.log10(T + 273))) * 100) / 100;
    const C = Math.round((Math.log10(Ca)) * 100) / 100;
    const D = Math.round((Math.log10(Alk)) * 100) / 100;
    const pHs = Math.round(((9.3 + A + B) - (C + D)) * 100) / 100;
    const lsi = Math.round((pHa - pHs) * 100) / 100;

    // console.log(`A ${A}`);
    // console.log(`B ${B}`);
    // console.log(`C ${C}`);
    // console.log(`D ${D}`);
    // console.log(`pHs ${pHs}`);
    // console.log(lsi);

    return lsi;
  }
  //Logic Part End





  private initForm(): void {

    this.xlsx = this.fb.group({
      file: ['']
    })
    // Parameter selection controls
    const parameterControls = this.parameters.reduce((acc, param) => ({
      ...acc,
      [param.id]: [false]
    }), {});

    // Parameter limit controls (min, max, wi)
    const limitControls = this.parameters.reduce((acc, param) => ({
      ...acc,
      [`min_${param.id}`]: ['', [
        Validators.required,
        Validators.pattern(/^\d+(\.\d{1,2})?$/)
      ]],
      [`max_${param.id}`]: ['', [
        Validators.required,
        Validators.pattern(/^\d+(\.\d{1,2})?$/)
      ]],
      [`wi_${param.id}`]: ['', [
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

  get records(): FormArray {
    return this.analysisForm.get('records') as FormArray;
  }

  get selectedParametersCount(): number {
    const selection = this.analysisForm.get('parameterSelection')?.value;
    return Object.values(selection).filter(Boolean).length;
  }

  get selectedParameters(): Parameter[] {
    const selection = this.analysisForm.get('parameterSelection')?.value;
    return this.parameters.filter(param => selection[param.id]);
  }

  onlyNumbersAndDecimal(event: any): void {
    const input = event.target.value;
    // Regex to allow only numbers and one decimal point
    event.target.value = input.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
  }

  addRecord(): void {
    const recordGroup = this.selectedParameters.reduce((acc, param) => ({
      ...acc,
      [param.id]: ['', [
        Validators.required,
        Validators.pattern(/^\d+(\.\d{1,2})?$/)
      ]]
    }), {});

    this.records.push(this.fb.group(recordGroup));
  }

  removeRecord(index: number): void {
    if (this.records.length > 1) {
      this.records.removeAt(index);
    }
  }

  onParameterChange(): void {
    const currentRecords = this.records.length;
    this.records.clear();

    Array(currentRecords).fill(null).forEach(() => {
      this.addRecord();
    });
  }


  calculateGrade(score: number): string {
    if (score >= 90) return 'Grade A';
    if (score >= 80) return 'Grade B';
    if (score >= 70) return 'Grade C';
    return 'Grade D';
  }


  isFormValid(): boolean {
    // Check if parameters count is less than 6
    if (this.selectedParametersCount < 6) {
      return false;
    }

    // Check records
    const records = this.records.controls;
    if (records.length === 0) {
      return false;
    }

    // Check if all required parameter values are filled
    for (const record of records) {
      if (!this.selectedParameters.every(param => {
        const control = record.get(param.id.toString());
        return control && control.value !== '' && !control.invalid;
      })) {
        return false;
      }
    }

    // Check min, max, and wi values for selected parameters
    const selectedParamNames = this.selectedParameters.map(param => param.name);
    for (const paramName of selectedParamNames) {
      const paramId = this.getParamIdByName(paramName);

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
    console.log(this.analysisForm.value);
    const selectedParamNames = this.selectedParameters.map(param => param.name);

    const formData = [
      // First row: Parameter names
      ['S.No', ...selectedParamNames],

      // Second row: Maximum standards
      ['Stand.max', ...selectedParamNames.map(param =>
        this.analysisForm.get(`max_${this.getParamIdByName(param)}`)?.value
      )],

      // Third row: Minimum standards
      ['min', ...selectedParamNames.map(param =>
        this.analysisForm.get(`min_${this.getParamIdByName(param)}`)?.value
      )],

      // Record rows
      ...this.records.controls.map((record, index) => [
        index + 1,
        ...selectedParamNames.map(param =>
          record.get(this.getParamIdByName(param).toString())?.value
        )
      ]),

      // Weights row
      ['Wi', ...selectedParamNames.map(param =>
        this.analysisForm.get(`wi_${this.getParamIdByName(param)}`)?.value
      )]
    ];


    console.log('Form Data:', formData);

    this.processData(formData);// Calculates

    const calculatedScore = this.calculateScore(formData);
    this.showResults(calculatedScore);
  }

  // Helper method to get parameter ID by name
  private getParamIdByName(paramName: string): number {
    const param = this.parameters.find(p => p.name === paramName);
    return param ? param.id : -1;
  }

  calculateScore(formData: any): number {
    // Implement your specific scoring algorithm here
    // This is a placeholder example
    return 70;
  }

  showResultModal: boolean = false;
  calculatedScore: number = 0;
  calculatedGrade: string = '';
  showResults(score: number) {
    this.calculatedScore = score;
    this.calculatedGrade = this.calculateGrade(score);
    this.showResultModal = true;
  }
}
