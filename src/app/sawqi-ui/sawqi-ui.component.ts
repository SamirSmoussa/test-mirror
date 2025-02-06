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
    ReactiveFormsModule,
  ],
  templateUrl: './sawqi-ui.component.html'
})
export class SawqiUiComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  en: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: 'الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'About SWA', ar: 'عن الهيئة' } }
  ];
  pageName: ILocalizedItem = {
    en: 'National Water Strategy',
    ar: 'الاستراتيجية الوطنية للمياه'
  };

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
    { id: 22, name: 'Sodium', unit: 'mg/L' },
  ];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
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


  onSubmit(): void {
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
