import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DgaPageContainerComponent } from '../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';

interface Parameter {
  id: number;
  name: string;
  unit: string;
}

@Component({
  selector: 'app-sawqi-ui',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './sawqi-ui.component.html'
})
export class SawqiUiComponent implements OnInit {
  // Page Container Properties
  language: string = $localize`:@@en:en`;
  en: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
      // link: { path: '/home', fragment: 'aboutSWASection' },
    },
  ];
  pageName: ILocalizedItem = {
    en: 'National Water Strategy',
    ar: 'الاستراتيجية الوطنية للمياه',
  };

  // Form Properties
  analysisForm!: FormGroup;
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
    { id: 22, name: 'Sodium', unit: 'mg/L' }
  ];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    const parameterControls = this.parameters.reduce((acc, param) => ({
      ...acc,
      [param.id]: [false]
    }), {});

    this.analysisForm = this.fb.group({
      parameterSelection: this.fb.group(parameterControls),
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

  addRecord(): void {
    const recordGroup = this.selectedParameters.reduce((acc, param) => ({
      ...acc,
      [param.id]: ['', Validators.required]
    }), {});

    this.records.push(this.fb.group(recordGroup));
  }

  removeRecord(index: number): void {
    this.records.removeAt(index);
  }

  onParameterChange(): void {
    const currentRecords = this.records.length;
    this.records.clear();

    Array(currentRecords).fill(null).forEach(() => {
      this.addRecord();
    });
  }

  isFieldInvalid(recordIndex: number, fieldName: string): boolean {
    const record = this.records.at(recordIndex);
    const field = record?.get(fieldName);
    return Boolean(field?.invalid && (field?.dirty || field?.touched));
  }

  onSubmit(): void {
    if (this.analysisForm.valid && this.selectedParametersCount >= 6) {
      const records = this.records.value;

      // Transform data to group values by parameter
      const formattedData = this.selectedParameters.reduce((acc: any, param) => {
        const values = records.map((record: any) => record[param.id]);

        acc[param.name] = {
          unit: param.unit,
          values: values
        };

        return acc;
      }, {});

      console.log('Form Data:', formattedData);
    }
  }
}
