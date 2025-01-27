import { trigger, state, style, transition, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CheckboxInputComponent } from '../../_shared/_forms/checkbox-input/checkbox-input.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaPageContainerComponent } from '../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DgaToggleButtonGroupComponent } from '../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component';
import { Meta, Title } from '@angular/platform-browser';
import { Subscription, take } from 'rxjs';
import { UrlService } from '../../../services/url.service';
import { ILocalizedItem } from '../../_shared/_models/ILocalizedItem.interface';
import { VisitPresidentRequest } from '../../_shared/_models/visit-president-request';
import { CompaniesService } from '../../_shared/_services/companies.service';
import { NafathService } from '../../_shared/_services/nafath.service';
import { SaudiCitiesService } from '../../_shared/_services/saudi-cities.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { VisitPresidentService } from '../../_shared/_services/visit-president.service';
import { IPreviousRoutes, ILink } from '../../_shared/components/page-container/IPreviousRoutes.interface';
import { TarasulDocumentStatusService } from '../../_shared/_services/tarasul-document-status.service';
import { TarasulDocumentRequest } from '../../_shared/_models/tarasul-document-request.interface';
import { MetaTagsService } from '../../_shared/_services/meta-tags.service';
import { DgaLoaderComponent } from '../../_shared/dga-components/dga-loader/dga-loader.component';


interface WaterQualityParameter {
  name: string;
  nameAr: string;
  unit: string;
  min: number;
  max: number;
}
@Component({
  selector: 'app-dga-transaction-inquery-form',
  standalone: true,
  imports: [CommonModule, DgaLoaderComponent, RouterModule, DgaPageContainerComponent, DgaToggleButtonGroupComponent, TextInputModernComponent2, DropdownInputComponent, FileDropzoneComponent, CheckboxInputComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './dga-water-quality-form.component.html',
  styleUrl: './dga-water-quality-form.component.scss',
  animations: [
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('.5s ease-in', style({ opacity: 1 }))]),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})

export class DgaWaterQualityFormComponent {

  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;
  hasMetRelevantParty?: boolean = false;
  presentOfRelevantParty?: boolean = false;
  agreementChecked: boolean = false;
  dataAccuracyChecked: boolean = false;
  previousProvinceCode?: any;
  onOthers: boolean = false;
  title: string =
    this.en === 'en'
      ? 'Water Quality Index Calculator'
      : 'حاسبة مؤشر جودة المياه';
  showLogo = false;

  headerContent: ILocalizedItem = {
    en: 'A comprehensive tool that enables users to calculate and assess water quality through standardized measurements and parameters, providing accurate evaluation of water quality levels for informed decision-making.',
    ar: 'أداة شاملة تمكن المستخدمين من حساب وتقييم جودة المياه من خلال قياسات ومعايير موحدة، مما يوفر تقييماً دقيقاً لمستويات جودة المياه لاتخاذ القرارات المناسبة.'
  };

  description: ILocalizedItem = {
    en: 'The Water Quality Index Calculator is a specialized tool designed to evaluate and monitor water quality parameters according to standardized measurements. This service enables users to assess various water quality indicators, helping them understand water quality levels and make informed decisions based on comprehensive water quality analysis in line with local and international standards.',
    ar: 'حاسبة مؤشر جودة المياه هي أداة متخصصة مصممة لتقييم ومراقبة معايير جودة المياه وفقاً للقياسات المعتمدة. تمكن هذه الخدمة المستخدمين من تقييم مؤشرات جودة المياه المختلفة، مما يساعدهم على فهم مستويات جودة المياه واتخاذ القرارات المناسبة بناءً على تحليل شامل لجودة المياه وفقاً للمعايير المحلية والدولية.'
  };

  keywords: ILocalizedItem = {
    en: 'Water quality assessment, quality parameters measurement, water standards evaluation, water quality monitoring, water quality indicators, water quality analysis',
    ar: 'تقييم جودة المياه، قياس معايير الجودة، تقييم معايير المياه، مراقبة جودة المياه، مؤشرات جودة المياه، تحليل جودة المياه'
  };


  isBodyOverlapped: boolean = true;
  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: 'الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
    {
      title: {
        en: 'Water Quality Index Calculator',
        ar: 'حاسبة مؤشر جودة المياه'
      },
      link: { path: '/water-quality-calculator' }
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Water Quality Index Calculator Form',
    ar: 'نموذج حاسبة مؤشر جودة المياه الإلكتروني'
  };
  form!: FormGroup;

  parameters: WaterQualityParameter[] =
    [

      { name: 'pH', nameAr: 'درجة الحموضة', unit: '', min: 8.4, max: 8.5 },
      { name: 'Temperature', nameAr: 'درجة الحرارة', unit: '°C', min: 0.0, max: 40 },
      { name: 'Calcium as Ca', nameAr: 'الكالسيوم', unit: 'mg/L (ppm)', min: 0.0, max: 34 },
      { name: 'Ca-Hardness as CaCO₃', nameAr: 'عسر الكالسيوم', unit: 'mg/L (ppm)', min: 0.0, max: 85 },
      { name: 'Magnesium', nameAr: 'المغنيسيوم', unit: 'mg/L (ppm)', min: 0.0, max: 5 },
      { name: 'Alkalinity as CaCO₃', nameAr: 'القلوية', unit: 'mg/L (ppm)', min: 0.0, max: 85 },
      { name: 'Total Hardness', nameAr: 'العسر الكلي', unit: 'mg/L (ppm)', min: 0.0, max: 65 },
      { name: 'Chloride', nameAr: 'الكلوريد', unit: 'mg/L (ppm)', min: 0.0, max: 165 },
      { name: 'Sulfate', nameAr: 'الكبريتات', unit: 'mg/L (ppm)', min: 0.0, max: 30 },
      { name: 'Residual CL₂', nameAr: 'الكلور المتبقي', unit: 'mg/L (ppm)', min: 0.2, max: 0.5 },
      { name: 'R. Chlorine dioxide', nameAr: 'ثاني أكسيد الكلور المتبقي', unit: 'mg/L (ppm)', min: 0.1, max: 0.4 },
      { name: 'Bromate', nameAr: 'البرومات', unit: 'µg/L (ppb)', min: 0.0, max: 10 },
      { name: 'Copper', nameAr: 'النحاس', unit: 'mg/L (ppm)', min: 0.0, max: 2 },
      { name: 'Boron', nameAr: 'البورون', unit: 'mg/L (ppm)', min: 0.0, max: 2.4 },
      { name: 'Sodium', nameAr: 'الصوديوم', unit: 'mg/L (ppm)', min: 0.0, max: 105 },
      { name: 'Iron', nameAr: 'الحديد', unit: 'mg/L (ppm)', min: 0.0, max: 0.3 },
      { name: 'Turbidity', nameAr: 'العكارة', unit: 'NTU', min: 0.0, max: 5.0 },
      { name: 'Conductivity', nameAr: 'الموصلية', unit: 'µS/cm', min: 0.0, max: 700 },
      { name: 'TDS', nameAr: 'المواد الصلبة الذائبة', unit: 'mg/L (ppm)', min: 0.0, max: 400 },
      { name: 'TOC', nameAr: 'الكربون العضوي الكلي', unit: 'mg/L (ppm)', min: 0.0, max: 0.9 },
      { name: 'Gross alpha (α)', nameAr: 'ألفا الإجمالي', unit: 'Bq/L', min: 0.0, max: 0.5 },
      { name: 'Gross beta (β)', nameAr: 'بيتا الإجمالي', unit: 'Bq/L', min: 0.0, max: 0.9 },
      { name: 'LSI', nameAr: 'مؤشر LSI', unit: '-', min: 0.0, max: 0.3 }

    ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,

    private fb: FormBuilder,
    private saudiCitiesService: SaudiCitiesService,
    private sweetAlertService: SweetAlertService,
    private companyService: CompaniesService,
    private visitPresidentService: VisitPresidentService,
    private nafathService: NafathService,
    private metaService: MetaTagsService,
    private titleService: Title,
    private urlService: UrlService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private tarasulDocumentStatus: TarasulDocumentStatusService
  ) {
    this.initializeForm();

  }

  ngOnInit(): void {
    this.form.get('complainRelatedAuthorityName')?.valueChanges.subscribe(() => {
      this.cdr.detectChanges();  // Trigger change detection
    });

    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

  navigateTo(link: ILink) {
    this.router.navigate([link.path], { fragment: link.fragment });
  }

  onFileChange(event: any, field: string) {
    if (event.addedFiles.length > 0) {
      const file = event.addedFiles[0];
      this.form.patchValue({
        [field]: file,
      });
      this.form.get(field)?.updateValueAndValidity();
    }
  }

  getControlName(paramName: string): string {
    return paramName.toLowerCase().replace(/[.\s()-]+/g, '');
  }

  private initializeForm() {
    const group: { [key: string]: any } = {};  // Add type annotation

    this.parameters.forEach(param => {
      const controlName = this.getControlName(param.name);
      group[controlName] = new FormControl('', [Validators.required, Validators.min(param.min), Validators.max(param.max)]);
    });

    this.form = this.fb.group(group);
  }





  onNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('beneficiaryMobileNumber')?.setValue(input.value);
  }
  onIdNumberInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.form.get('beneficiaryIdentityNumber')?.setValue(input.value);
  }


  getErrorMessage(controlName: string): string {
    const control = this.form.get(controlName);

    // Check for 'min' error (value should be >= min)
    if (control?.hasError('min')) {
      const minValue = control.errors?.['min'].min; // Accessing the 'min' value directly
      console.log(minValue);
      return this.en === 'en'
        ? `Value should be greater than or equal to the minimum value (${minValue})`
        : `يجب أن تكون القيمة أكبر من أو تساوي الحد الأدنى (${minValue})`;
    }

    // Check for 'max' error (value should be <= max)
    if (control?.hasError('max')) {
      const maxValue = control.errors?.['max'].max;
      return this.en === 'en'
        ? `Value should be less than or equal to the maximum value (${maxValue})`
        : `يجب أن تكون القيمة أقل من أو تساوي الحد الأقصى (${maxValue})`;
    }

    return ''; // Return empty string if no error
  }

  isFieldValid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getParameterPlaceholder(param: WaterQualityParameter): string {
    if (param.min !== null && param.max !== null) {
      return this.en === 'en'
        ? `${param.min} - ${param.max} ${param.unit}`
        : `${param.min} - ${param.max} ${param.unit}`;
    }
    return this.en === 'en' ? `Enter value ${param.unit}` : `أدخل القيمة ${param.unit}`;
  }

  onSubmit() { }

  resetForm() {
    this.form.reset();
  }

  onInputChange(event: Event, controlName: string): void {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Replace anything that is not a number or a decimal point
    value = value.replace(/[^0-9.]/g, '');

    // Check if there's already more than one decimal point
    const decimalCount = (value.match(/\./g) || []).length;
    if (decimalCount > 1) {
      // Remove the last decimal point if there are multiple
      value = value.slice(0, value.lastIndexOf('.')) + value.slice(value.lastIndexOf('.') + 1);
    }

    // Set the processed value back to the input field
    input.value = value;

    // Check if the value is numeric (with decimal)
    if (this.isNumericOnly(value)) {
      console.log('Valid Numeric Input:', value);
      this.updateFormValue(value, controlName);
    } else {
      // Handle invalid input (optional)
      console.log('Invalid Input');
    }
  }

  // Utility function to check if the input is numeric
  isNumericOnly(value: string): boolean {
    // Allows only numeric values or a single decimal point
    return /^(\d+(\.\d*)?|\.\d+)$/.test(value);
  }

  // Update form value based on control name
  updateFormValue(value: string, controlName: string): void {
    const control = this.form.get(controlName);
    if (control) {
      control.setValue(value);
    }
  }



  calculateLSI(): number {
    if (this.tdsChangeSubscription) {
      this.tdsChangeSubscription.unsubscribe();
    }

    this.tdsChangeSubscription = this.form.get('tds')?.valueChanges.subscribe((tds: number) => {
      const pHa = 7.5 + (0.01 * tds);
      this.form.get('pHa')?.setValue(pHa);
    });

    const pHa = this.form.get('pHa')?.value;


    const lsi = pHa - this.pHs;

    this.form.get('LSI')?.setValue(lsi)
    return lsi;
  }

  private tdsChangeSubscription: Subscription | any = null;
  private ca2PlusChangeSubscription: Subscription | any = null;
  private alkalinityChangeSubscription: Subscription | any = null;

  private calculatepHa(): void {
    // Ensure to unsubscribe on component destroy to avoid memory leaks
    if (this.tdsChangeSubscription) {
      this.tdsChangeSubscription.unsubscribe();
    }

    this.tdsChangeSubscription = this.form.get('tds')?.valueChanges.subscribe((tds: number) => {
      const pHa = 7.5 + (0.01 * tds);
      this.form.get('pHa')?.setValue(pHa);
      console.log(pHa)

    });
  }

  pHs: any = null
  private calculatepHs(): void {
    // Ensure to unsubscribe when component is destroyed to avoid memory leaks
    if (this.ca2PlusChangeSubscription) {
      this.ca2PlusChangeSubscription.unsubscribe();
    }
    if (this.alkalinityChangeSubscription) {
      this.alkalinityChangeSubscription.unsubscribe();
    }

    // Getting values directly from form controls
    const ca2Plus = this.form.get('Calcium as Ca')?.value;
    const alkalinity = this.form.get('Alkalinity as CaCO₃')?.value;

    // Validate that values are present before performing calculation
    if (ca2Plus !== null && alkalinity !== null) {
      const b = 34.55 - 13.12 * Math.log(ca2Plus + 273);
      const c = Math.log(ca2Plus);
      const d = Math.log(alkalinity);

      // Perform the calculation and set it to the form control (or use it as needed)
      this.pHs = (9.3 + b) - (c + d);
    } else {
      console.error('Both ca2Plus and Alkalinity values are required for calculation');
    }

    // Subscriptions to listen for changes (outside the calculation method)
    this.ca2PlusChangeSubscription = this.form.get('ca2Plus')?.valueChanges.subscribe(() => {
      this.calculatepHs(); // Recalculate when ca2Plus changes
    });

    this.alkalinityChangeSubscription = this.form.get('Alkalinity as CaCO₃')?.valueChanges.subscribe(() => {
      this.calculatepHs(); // Recalculate when alkalinity changes
    });

    this.calculateLSI()
  }

}
