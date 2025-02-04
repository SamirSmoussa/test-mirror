import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NumberValueAccessor } from '@angular/forms';
import { RouterModule } from '@angular/router';
import * as XLSX from 'xlsx';

interface Parameter {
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
  selector: 'app-sawqi',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sawqi.component.html',
  styleUrl: './sawqi.component.scss'
})
export class SawqiComponent {

  //Different Parameters
  parameters: Parameter[] = [];
  rowLength=0;//Total Parameter Values
  preAAD=0;// Pre AAD Value (AAD without /n)
  hasRequiredParams!:Boolean;
  constructor() {}
  ngOnInit(): void {}

  LSI_MIN=0;
  LSI_MAX=0.3;
  LSI_WEIGHT=4;


  onFileChange(event: any): void {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      // Get the inputs sheet
      const inputsSheet = workbook.Sheets['inputs'];
      if (!inputsSheet) {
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
    try{
    if (data.length < 4) {  // Need at least 4 rows (headers, max, min, and one value)
      // console.error('Invalid data format');
      throw new Error("Invalid data format");
      // return;
    }
    //Total rows including blank rows, headers and max-min rows
    // console.log(data.length);
    // Clear existing parameters
    this.parameters = [];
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
  const requiredParams = ['ph', 'temp', 'tds', 'cah', 'alkalinity'];
  const lowerCaseHeaders = headers.map(header => header?.toLowerCase());
// Check if all required params exist as substrings in any header
 this.hasRequiredParams = requiredParams.every(param => 
  lowerCaseHeaders.some(header => header.includes(param)) // Substring check
);

if(lowerCaseHeaders.length<6){
  // if(!(hasRequiredParams && lowerCaseHeaders.length==5)){ //Not required
  throw new Error("Insufficient Input Parameters");
    return
}
else if(lowerCaseHeaders.length>22){
  throw new Error("Excess Input Parameters");
  // return
}


// console.log(lowerCaseHeaders);
// console.log(hasRequiredParams);

//LSI Logic
  if (this.hasRequiredParams) {
    lowerCaseHeaders.push('LSI');
    // data[0].push('LSI'); // Add LSI to headers
    // data[1].push(2);     // Max value for LSI
    // data[2].push(0);     // Min value for LSI
    data[0][lowerCaseHeaders.length]='LSI';
    data[1][lowerCaseHeaders.length]=this.LSI_MAX;
    data[2][lowerCaseHeaders.length]=this.LSI_MIN;
    // Find the row where 'wi' is written (check the first column)
    const wiRowIndex = data.findIndex(row => row[0] === 'wi' || row[0] === 'WI' || row[0] === 'Wi' || row[0] === 'wI');
    if (wiRowIndex !== -1) {
      // If the 'wi' row exists, set the wi value for LSI to 4 in that row
      data[wiRowIndex][lowerCaseHeaders.length]=this.LSI_WEIGHT; // Weight of LSI
    } else {
      throw new Error("No weight values in the inputs");//Will never occur
    }    
    
    // for (let rowIndex = 3; rowIndex < data.length; rowIndex++) {
      for (let rowIndex = 3; rowIndex < wiRowIndex; rowIndex++) {
      const row = data[rowIndex];
      const ph = this.getParameterValue(row, lowerCaseHeaders, 'ph');
      const temp = this.getParameterValue(row, lowerCaseHeaders, 'temp');
      const tds = this.getParameterValue(row, lowerCaseHeaders, 'tds');
      const calcium = this.getParameterValue(row, lowerCaseHeaders, 'cah');
      const alkalinity = this.getParameterValue(row, lowerCaseHeaders, 'alkalinity');
      const lsiValue = this.calculateLSI(ph, tds, temp, calcium, alkalinity);
      // row.push(lsiValue);
      data[rowIndex][lowerCaseHeaders.length]=lsiValue;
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
    for (let colIndex = 1; colIndex < lowerCaseHeaders.length+1; colIndex++) {
      const paramName = headers[colIndex - 1];

      
      const maxValue = parseFloat(data[1][colIndex]); //parseFloat - Just to be sure that it's a float value
      const minValue = parseFloat(data[2][colIndex]);
      if(isNaN(maxValue) || isNaN(minValue)){
        throw new Error("Min and Max Values should be a number");
        // return
      }
    
      let success=0; //Total Successfull test
      let preAAD=0; //preAAD (AAD without /n )
      
      // Get all values for this parameter (starting from row 4)
      const values = data.slice(3, wiRowIndex+1).map(row => parseFloat(row[colIndex]));
                        // .filter(val => !isNaN(val));  // Remove any invalid values or blank rows
      let wi = values.length > 0 ? values[values.length - 1] : 0; //wi = weight 
      if(isNaN(wi)){
        throw new Error("Weight should be a number");
        // return
      }

      // console.log(values);

      const slicedData = values.slice(0, -1); //Removes the last row (weight or wi)
      // console.log(slicedData);

      // console.log(slicedData);

      const processedValues = slicedData.map((value, rowIndex) => {
        if(isNaN(value)){
        throw new Error("Value should be a number");
        }
        const isOutsideRange = value > maxValue || value < minValue;
        const result =  isOutsideRange ? 0 : 1;// Set result to 1 if value <= maxValue, else 0
        const vn = result === 1 ? 0 : value > maxValue ? maxValue : minValue ; // Set vn to 0 if result is 1, else value - maxValue or minValue
        if(result ===1 )
          success++
        const subCal = result === 1 ? 0 : (value-vn)/vn ; // (v-vn)/vn
        preAAD+=subCal;
        

        return {
          value: value,
          result: result,
          vn: vn,
          subCal: subCal
        };
      });

      this.rowLength=processedValues.length;//Total Parameter values

      // console.log(processedValues);
      // console.log(this.rowLength)

      this.parameters.push({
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




  calculateAQI(){
    let A=0;
    let sum=0; 
    let sumwi=0;

    let D=0;
    let AAD=0;
    let wr=0;
    let AAD_wr=0;

    this.parameters.map(a => {
      sumwi+= a.wi; //Sum of the weight of all the parameters
    })

    this.parameters.map(a => {
      sum+= ((a.success*a.wi)/this.rowLength)*100; // Sum of all parameters[(no. of successful tests * weight/total tests) * 100]
      let tempAAD= a.preAAD/this.rowLength; //Sum of all parameter values[(v-vn)/vn]/Total tests
      let tempwr= a.wi/sumwi; // weight/Sum of the weight of all the parameters
      AAD_wr+=tempAAD*tempwr; // Multiply parameter wise
    })

    A=sum/sumwi;
    D=AAD_wr*100;

    // console.log(sum);
    // console.log(sumwi);
    // console.log(A);

    // console.log(AAD_wr);
    // console.log(wr);
    // console.log(D);

    console.log("------------")
    console.log(`AQI : ${A-D}`)
    console.log("------------")

    if(A-D >= 95 && A-D <=100)
      console.info("High Quality");
    else if( A-D >=85 && A-D <=94)
      console.info("Very Good");
    else if(A-D >= 75 && A-D<=84)
      console.info("Medium Quality");
    else if(A-D >=65 && A-D<=74)
      console.info("Low Quality");
    else{
      console.info("Poor");
    }
    // this.calculateLSI(8.5, 400, 40, 16, 40);
  }




  calculateLSI(pHa: number, TDS:number, T:number, Ca:number, Alk:number ){
    //Rounds of to 2 decimal digits
    const A= Math.round(((Math.log10(TDS) - 1) / 10)*100)/100;
    const B = Math.round((34.55 - (13.12 * Math.log10(T + 273)))*100)/100;
    const C = Math.round((Math.log10(Ca))*100)/100;
    const D = Math.round((Math.log10(Alk))*100)/100;
    const pHs = Math.round(((9.3 + A + B) - (C + D))*100)/100;
    const lsi = Math.round((pHa - pHs)*100)/100;  

    // console.log(`A ${A}`);
    // console.log(`B ${B}`);   
    // console.log(`C ${C}`);
    // console.log(`D ${D}`);
    // console.log(`pHs ${pHs}`);
    // console.log(lsi);
             
    return lsi;
  }




}