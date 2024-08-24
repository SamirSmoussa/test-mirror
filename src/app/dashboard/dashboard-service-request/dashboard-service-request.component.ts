import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, PLATFORM_ID } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule, FormArray } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { TextInputModernComponent } from '../../_shared/_forms/text-input-modern/text-input-modern.component';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { ActivatedRoute, Router } from '@angular/router';
import { Action, LicenseServiceEnum } from '../../_shared/_models/enums';
import { LicenseService } from '../../_shared/_services/license.service';
import { CheckLicenseRequestDto, LicenseRequest, LicenseRequestResponseDto } from '../../_shared/_models/license-request';
import { AccountService } from '../../_shared/_services/account.service';
import { User } from '../../_shared/_models/user';
import { Service } from '../../_shared/_models/service';
import { EServicesService } from '../../_shared/_services/eservices.service';
import { StrategicStorageDisplayComponent } from '../dashboard-establishment-assets/strategic-storages/strategic-storage-display/strategic-storage-display.component';
import { StrategicStorageUnit } from '../../_shared/_models/strategic-storage';
import { CompanyAssetsService } from '../../_shared/_services/company-assets.service';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { Contract, ContractStatus, ContractType } from '../../_shared/_models/contract';
import { ProductionPlant } from '../../_shared/_models/production-plant';
import { ProductionPlantDisplayComponent } from '../dashboard-establishment-assets/production-plants/production-plant-display/production-plant-display.component';
import { TreatmentPlant } from '../../_shared/_models/treatment-plant';
import { TreatmentPlantDisplayComponent } from '../dashboard-establishment-assets/treatment-plants/treatment-plant-display/treatment-plant-display.component';

export enum Step {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4
}

@Component({
  selector: 'app-dashboard-service-request',
  standalone: true,
  imports: [
    CommonModule,
    TextInputModernComponent,
    FormsModule,
    ReactiveFormsModule,
    NgxDropzoneModule,
    FileDropzoneComponent,
    StrategicStorageDisplayComponent,
    ProductionPlantDisplayComponent,
    TreatmentPlantDisplayComponent,
    DropdownInputComponent
  ],
  templateUrl: './dashboard-service-request.component.html',
  styleUrl: './dashboard-service-request.component.scss',
})
export class DashboardServiceRequestComponent {
  private readonly platformId = inject(PLATFORM_ID);

  en = $localize`:@@en:en`;
  step = 1;
  user: User | null = null;
  companyId: number | undefined;

  slug: any;
  service: Service = {} as Service;

  serviceRequestForm: FormGroup = new FormGroup({});
  // serviceId!: LicenseServiceEnum;
  serviceId!: number;

  LicenseServiceEnum = LicenseServiceEnum;
  Action = Action;
  Step = Step;

  hide: boolean = true; // temp

  constructor(
    private licenseService: LicenseService,
    public accountService: AccountService,
    private assetsService: CompanyAssetsService,
    private eService: EServicesService,
    private toastr: ToastrService,
    private fb: FormBuilder,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private sweetAlertService: SweetAlertService
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeForm();
      this.loadInitialData();
    }
  }

  loadInitialData() {
    const slug = this.activeRoute.snapshot.paramMap.get('slug');
    this.slug = slug;
    console.log('------>' + slug);
    if (slug && slug !== 'null') {
      this.eService.getEserviceBySlug(slug).subscribe((data: any) => {
        this.service = data;
        this.serviceId = Number(data.id);
        this.getCurrentCompany();
        this.updateValidatorsBasedOnServiceId();
      });
    }
  }

  getCurrentCompany() {
    this.accountService.currentUser$.subscribe((user) => {
      this.user = user;
      // console.log('iiii user', this.user);
      if (user) {
        let isloggedinAsCompany = user.islogedinasCompany && user.chosenCompany;
        if (isloggedinAsCompany) {
          this.companyId = user.chosenCompany.id;

          this.checkLicenseRequest();

          // console.log('iiii companyId', this.companyId);
        } else {
          // this.toastr.warning( //todo ro
          //   this.en === 'en' ? 'Must log in as a company or have the correct roles' : 'الرجاء تسجيل الدخول كمنشأه'
          // );
          this.router.navigate(['/dashboard/services']);
        }
      }
    });
  }

  checkLicenseRequest() {
    const request: CheckLicenseRequestDto = {
      companyId: this.companyId!,
      licenseServiceId: this.serviceId
    };
    
    this.licenseService.checkLicenseEligibility(request).subscribe({
      next: (res: LicenseRequestResponseDto) => {
        const response = res;

        if(response.isEligible){
          // based on service id
          this.loadRequestData();
          return
        } 

        this.sweetAlertService.warning(
          this.en == 'en' ? 'Cannot request this service' : 'لا يمكن طلب الخدمة',
          this.en == 'en' ? response.messageEn : response.messageAr,
          this.en == 'en' ? 'Ok' : 'موافق'
        );

        this.router.navigate(['/dashboard/services', this.service.slug, 'service-detail']);

        console.log('License eligibility check result:', response);
      },
      error: (err) => {
        console.error('Failed to check license eligibility', err);
      },
    });
  }

  data: { type: LicenseServiceEnum; items: any[] } = { type: LicenseServiceEnum.WaterStorage, items: [] };
  totalDesignCapacity: number = 0;
  loadRequestData() {
    console.log('loadRequestData', this.serviceId)

    if(this.serviceId == LicenseServiceEnum.WaterStorage){
      this.loadStorageUnits();
    } 

    if(this.serviceId == LicenseServiceEnum.DesalinatedWater 
      || this.serviceId == LicenseServiceEnum.PurifiedWater){
      this.loadProductionPlants();
    }

    if(this.serviceId == LicenseServiceEnum.WastewaterTreatment){
      this.loadTreatmentPlants();
    } 
  }

  loadStorageUnits() {
    this.assetsService.getStorageUnits(this.companyId!).subscribe({
      next: (response: StrategicStorageUnit[]) => {
        this.data = { type: LicenseServiceEnum.WaterStorage, items: response };

        // console.log('unnnit', this.data)
        if (this.data.items.length === 0) {
          this.sweetAlertService.confirm(
            this.en == 'en' ? 'Warning' : 'تنبيه', 
            this.en == 'en' 
              ? 'Before proceeding, must add at least one storage unit in the Assets section.' 
              : 'قبل المتابعة، يجب إضافة وحدة تخزين واحدة على الأقل في قسم الأصول.', 
            this.en == 'en' ? 'Add' : 'إضافة', 
            this.en == 'en' ? 'Back' : 'العودة' 
          ).then((result) => {
            if (result.isConfirmed) {
              // If "Ok" is clicked
              this.router.navigate(['/dashboard/strategic-storages']);
            } else {
              // If "Cancel" is clicked
              this.router.navigate(['/dashboard/services', this.service.slug, 'service-detail']);
            }
          });
        }
        this.calculateTotalDesignCapacity();

      },
      error: (err) => {
        console.error('Failed to load data', err);
      },
    });
  }

  loadProductionPlants() {
    this.assetsService.getProductionPlants(this.companyId!).subscribe({
      next: (response: ProductionPlant[]) => {
        this.data = { type: LicenseServiceEnum.PurifiedWater || LicenseServiceEnum.DesalinatedWater, items: response };
        // console.log('pllaaant', this.data)

        if (this.data.items.length === 0) {
          this.sweetAlertService.confirm(
            this.en == 'en' ? 'Warning' : 'تنبيه',
            this.en == 'en' 
              ? 'Before proceeding, must add at least one production plant in the Assets section.' 
              : 'قبل المتابعة، يجب إضافة محطة إنتاج واحدة على الأقل في قسم الأصول.',
            this.en == 'en' ? 'Add' : 'إضافة',
            this.en == 'en' ? 'Back' : 'العودة'
          ).then((result) => {
            if (result.isConfirmed) {
              // If "Ok" is clicked
              this.router.navigate(['/dashboard/production-plants']);
            } else {
              // If "Cancel" is clicked
              this.router.navigate(['/dashboard/services', this.service.slug, 'service-detail']);
            }
          });
        }
        this.calculateTotalDesignCapacity();

      },
      error: (err) => {
        console.error('Failed to load data', err);
      },
    });
  }

  loadTreatmentPlants() {
    this.assetsService.getTreatmentPlants(this.companyId!).subscribe({
      next: (response: TreatmentPlant[]) => {
        this.data = { type: LicenseServiceEnum.WastewaterTreatment, items: response };
        // console.log('pllaaant', this.data)

        if (this.data.items.length === 0) {
          this.sweetAlertService.confirm(
            this.en == 'en' ? 'Warning' : 'تنبيه',
            this.en == 'en' 
              ? 'Before proceeding, must add at least one treatment plant in the Assets section.' 
              : 'قبل المتابعة، يجب إضافة محطة معالجة واحدة على الأقل في قسم الأصول.',
            this.en == 'en' ? 'Add' : 'إضافة',
            this.en == 'en' ? 'Back' : 'العودة'
          ).then((result) => {
            if (result.isConfirmed) {
              // If "Ok" is clicked
              this.router.navigate(['/dashboard/treatment-plants']);
            } else {
              // If "Cancel" is clicked
              this.router.navigate(['/dashboard/services', this.service.slug, 'service-detail']);
            }
          });
        }
        this.calculateTotalDesignCapacity();

      },
      error: (err) => {
        console.error('Failed to load data', err);
      },
    });
  }

  // calculateTotalDesignCapacity() {
  //   if (this.data) {
  //     this.totalDesignCapacity = this.data.reduce((total, unit) => {
  //       return total + (unit.designCapacity || 0);
  //     }, 0);
  //   }
  // }

  calculateTotalDesignCapacity() {
    this.totalDesignCapacity = this.data.items.reduce((sum, item) => sum + item.designCapacity, 0);
  }

  // initializeForm() {
  //   this.serviceRequestForm = this.fb.group({
  //     username: ['', [Validators.required]],
  //     phoneNumber: ['', [Validators.required]],
  //     city: ['', [Validators.required]],
  //     // Add more fields as needed
  //   });
  // }

  initializeForm() {
    this.serviceRequestForm = this.fb.group({
      // Common Fields Starts
      // designCapacity: ['', Validators.required], // القدرة التصميمية (يوم/م³) // not input
      // Common Files
      ownershipStructure: [null, Validators.required], // هيكل الملكية وحصص الملاك
      accountingStandard: [null, Validators.required], // النظام/المعيار المحاسبي المتبع
      financialStatements: [null, Validators.required], // القوائم المالية لآخر ثلاث سنوات
      waterServiceStatement: [null,], // بيان بأنشطة خدمات المياه الأخرى

      projectPurpose: ['', Validators.required], // أغراض استخدام المشروع/المرفق
      // Common Fields Ends

      projectName: [''], // اسم المشروع/المرفق
      location: [''], // الموقع (مدن السعودية)
      sector: [''], // القطاع
      technologyType: [''], // نوع التقنية المستخدمة

      // Files Starts
      tradeCertificate: [null], // صورة من شهادة السجل التجاري
      landBuildingPlan: [null], // مخطط للأرض والمباني
      landBuildingOwnership: [null], // سند حيازة الأراضي والمباني
      investmentAmount: [null], // مبلغ الاستثمار للمشروع/المرفق
      energyEfficiencyApproval: [null], // موافقة المركز السعودي لكفاءة الطاقة
      environmentalComplianceApproval: [null], // موافقة المركز الوطني للرقابة على الالتزام البيئي
      waterTestReport: [null], // تقرير بنتائج فحص المياه المنتجة
      applicationData: [null], // استيفاء البيانات في نموذج الطلب
      nationalAddress: [null], // العنوان الوطني
      anotherWaterTestReport: [null], // تقرير بنتائج فحص المياه المنتجة
      securitySurveillanceCamerasComplianceCertificate: [null], // شهادة استيفاء متطلبات تركيب أجهزة كاميرات المراقبة الأمنية
      // Files Ends

      // Water Production License
      waterSource: [null], // مصدر المياه // radio
      designProductionCapacity: [null], // كمية الإنتاج التصميمية (يوم/م³) // text only number
      stationLifespan: [null], // العمر الافتراضي للمحطة // number
      commercialOperationDate: [null], // تاريخ التشغيل التجاري // date

      // Project Information (Common to several models)
      operationStartDate: [null], // تاريخ بداية التشغيل
      unitNumber: [null], // رقم الوحدة
      projectType: [null], // نوعها
      constructionCompany: [null], // الشركة المنشئة للمشروع
      membraneManufacturerDate: [null], // الشركة المصنعة لأغشية التناضح العكسي
      maxProductionCapacity: [null], // كمية الإنتاج القصوى (يوم/م³)

      // Trading Information
      contractType: [null], // نوع العقد // list
      contractCurrentStatus: [null], // الوضع الحالي للعقد // list
      contractDuration: [null], // مدة العقد // number
      city: [null], // المدينة // text
      contractedQuantity: [null], // الكمية المتعاقد عليها // text

      // Treatment Information (Common to several models)
      unitLifespan: [null], // العمر الافتراضي للوحدة
      treatmentType: [null], // نوع المعالجة (ثنائي، ثلاثي، أخرى)

      // Transmission Line Information (Common to several models)
      lineNumber: [null], // رقم الخط الناقل // text only number
      lineName: [null], // اسم الخط الناقل // text
      lineLength: [null], // طول خط النقل (كم) // text only number
      lineLifespan: [null], // العمر الافتراضي لخط النقل // text only number
      connectionPoints: [null], // نقطتي الربط // text

      // Network Information (Common to several models)
      practiceType: [null], // نوع الممارسة // enum
      networkNumber: [null], // رقم شبكة التجميع // text only number
      networkName: [null], // اسم شبكة التجميع // text
      networkLength: [null], // أطول خطوط شبكة التجميع (كم) // text only number
      networkLinesLifespan: [null], // العمر الافتراضي لخطوط الشبكة // text only number

      // // Distribution Network Information (Common to several models)
      // distributionNetworkNumber: [null], // رقم شبكة التوزيع // text
      // distributionNetworkName: [null], // اسم شبكة التوزيع// text
      // distributionNetworkLength: [null], // أطول خطوط شبكة التوزيع (كم) // text only number

      // العقود
      // contracts: this.fb.array([]),
      contracts: this.fb.array([], Validators.minLength(1)),


      confirmation: [false, Validators.requiredTrue],
    });

    // Add a default contract
    this.addContract();
  }

  get contracts() {
    return this.serviceRequestForm.get('contracts') as FormArray;
  }
  
  addContract() {
    const contract = this.fb.group({
      otherParty: ['', Validators.required],
      contractType: [null, Validators.required],
      currentStatus: [null, Validators.required],
      duration: [null, [Validators.required, Validators.min(1)]],
      annualPriceRate: [null, [Validators.required, Validators.min(0)]],
      contractedQuantity: [null, [Validators.required, Validators.min(0)]],
      notes: [''],
      contractFile: [null, Validators.required]
    });
  
    this.contracts.push(contract);
  }

  removeContract(index: number) {
    this.contracts.removeAt(index);
  }

  contractTypeOptions = [
    { value: ContractType.Wholesale, label: this.en == 'en' ? 'Wholesale' : 'بيع بالجملة' },
    { value: ContractType.Retail, label: this.en == 'en' ? 'Retail' : 'بيع بالتجزئة' },
    { value: ContractType.Other, label: this.en == 'en' ? 'Other' : 'أخرى' }
  ];
  
  contractStatusOptions = [
    { value: ContractStatus.UnderExecution, label: this.en == 'en' ? 'Under Execution' : 'قيد التنفيذ' },
    { value: ContractStatus.Negotiation, label: this.en == 'en' ? 'Negotiation' : 'التفاوض' },
    { value: ContractStatus.Other, label: this.en == 'en' ? 'Other' : 'أخرى' }
  ];

  updateValidatorsBasedOnServiceId() { 
    // Service-specific validators
    const serviceSpecificValidators: { [key in LicenseServiceEnum]?: { [key: string]: any[] } } = {
      [LicenseServiceEnum.WaterTrading]: {
        projectName: [Validators.required, Validators.maxLength(100)],
        contractType: [Validators.required],
        contractCurrentStatus: [Validators.required],
        contractDuration: [Validators.required],
        city: [Validators.required, Validators.maxLength(50)],
        contractedQuantity: [Validators.required, Validators.maxLength(50)],
      },
      [LicenseServiceEnum.WaterStorage]: {
        // Files
        landBuildingPlan: [Validators.required],
        landBuildingOwnership: [Validators.required],
        investmentAmount: [Validators.required],
        securitySurveillanceCamerasComplianceCertificate: [Validators.required],
      },
      [LicenseServiceEnum.DesalinatedWater]: {
        // projectName: [Validators.required, Validators.maxLength(100)],
        // location: [Validators.required],
        // technologyType: [Validators.required, Validators.maxLength(100)],
        // commercialOperationDate: [Validators.required],
        // stationLifespan: [Validators.required, Validators.maxLength(100)],
        // waterSource: [Validators.required], //?
        // Files
        // energyEfficiencyApproval: [Validators.required],
        landBuildingPlan: [Validators.required], // مكرر في الآصول
        landBuildingOwnership: [Validators.required], // مكرر في الآصول
        investmentAmount: [Validators.required],
        // environmentalComplianceApproval: [Validators.required],
        waterTestReport: [Validators.required],
        securitySurveillanceCamerasComplianceCertificate: [Validators.required],
      },
      [LicenseServiceEnum.PurifiedWater]: {
        // projectName: [Validators.required, Validators.maxLength(100)],
        // location: [Validators.required],
        // technologyType: [Validators.required, Validators.maxLength(100)],
        // commercialOperationDate: [Validators.required],
        // stationLifespan: [Validators.required, Validators.maxLength(100)],
        // waterSource: [Validators.required], //?
        // Files
        // energyEfficiencyApproval: [Validators.required],
        landBuildingPlan: [Validators.required], // مكرر في الآصول
        landBuildingOwnership: [Validators.required], // مكرر في الآصول
        investmentAmount: [Validators.required],
        // environmentalComplianceApproval: [Validators.required],
        waterTestReport: [Validators.required],
        securitySurveillanceCamerasComplianceCertificate: [Validators.required],
      },
      [LicenseServiceEnum.WaterRetail]: {
        practiceType: [Validators.required],
        connectionPoints: [Validators.required, Validators.maxLength(50)],
        operationStartDate: [Validators.required],
        networkNumber: [Validators.required],
        networkName: [Validators.required, Validators.maxLength(50)],
        networkLength: [Validators.required],
        networkLinesLifespan: [Validators.required],
      },
      [LicenseServiceEnum.SewageWastewater]: {
        practiceType: [Validators.required],
        connectionPoints: [Validators.required, Validators.maxLength(50)],
        operationStartDate: [Validators.required],
        networkNumber: [Validators.required],
        networkName: [Validators.required, Validators.maxLength(50)],
        networkLength: [Validators.required],
        networkLinesLifespan: [Validators.required],
      },
      [LicenseServiceEnum.TreatedWater]: {
        practiceType: [Validators.required],
        connectionPoints: [Validators.required, Validators.maxLength(50)],
        operationStartDate: [Validators.required],
        networkNumber: [Validators.required],
        networkName: [Validators.required, Validators.maxLength(50)],
        networkLength: [Validators.required],
        networkLinesLifespan: [Validators.required],
      },
      [LicenseServiceEnum.WastewaterTreatment]: {
        // Files
        landBuildingPlan: [Validators.required],  // مكرر في الآصول
        landBuildingOwnership: [Validators.required],  // مكرر في الآصول
        investmentAmount: [Validators.required],
        // environmentalComplianceApproval: [Validators.required],
        waterTestReport: [Validators.required],
        securitySurveillanceCamerasComplianceCertificate: [Validators.required],
      },
    };
  
    const specificValidators = serviceSpecificValidators[this.serviceId as LicenseServiceEnum];
    if (specificValidators) {
      Object.keys(specificValidators).forEach((field) => {
        const control = this.serviceRequestForm.get(field);
        if (control) {
          control.setValidators(specificValidators[field]);
          control.updateValueAndValidity();
        }
      });
    }
  
    this.serviceRequestForm.updateValueAndValidity();
  }  
 
  onFileChangeOld(event: any, field: string) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.serviceRequestForm.patchValue({
        [field]: file,
      });
    }
  }

  onFileChange(event: any, field: string) {
    if (event.addedFiles.length > 0) {
      const file = event.addedFiles[0];
      this.serviceRequestForm.patchValue({
        [field]: file,
      });
      this.serviceRequestForm.get(field)?.updateValueAndValidity();
    }
  }

  nextStep() {
    const stepFieldsMap: { [key: number]: string[] } = {
      1: this.getStepFields(Step.ONE), // dynamically get fields for step 1
      2: [], // nothing
      3: this.getStepFields(Step.THREE),
      4: this.getStepFields(Step.FOUR),
    };

    if (!this.validateStep(this.step, stepFieldsMap[this.step])) {
      return; // If validation fails, stop here and do not proceed to the next step
    }

    if (this.step < 4) {
      this.step++;
    }
  }

  previousStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  getStepFields(step: number): string[] {
    if (step === Step.ONE) {
      const commonFields = [
        // 'designCapacity', // todo: remove
        'ownershipStructure',
        'accountingStandard',
        'financialStatements',
        'waterServiceStatement',
        'projectPurpose',
      ];
  
      let specificFields: string[] = [];
  
      switch (this.serviceId) {
        case LicenseServiceEnum.WaterStorage:
          specificFields = [
            // Files
            'landBuildingPlan', // مكرر في وحدات التخزين
            'landBuildingOwnership', // مكرر في وحدات التخزين
            'investmentAmount',
            'securitySurveillanceCamerasComplianceCertificate',
          ];
          break;
        case LicenseServiceEnum.DesalinatedWater:
        case LicenseServiceEnum.PurifiedWater:
          specificFields = [
            // Files
            // 'energyEfficiencyApproval',
            'landBuildingPlan', // مكرر في المحطات
            'landBuildingOwnership', // مكرر في المحطات
            'investmentAmount',
            // 'environmentalComplianceApproval',
            'waterTestReport',
            'securitySurveillanceCamerasComplianceCertificate',
          ];
          break;
        case LicenseServiceEnum.WastewaterTreatment:
          specificFields = [
            // Files
            'landBuildingPlan', // مكرر في المحطات
            'landBuildingOwnership', // مكرر في المحطات
            'investmentAmount',
            // 'environmentalComplianceApproval',
            'waterTestReport',
            'securitySurveillanceCamerasComplianceCertificate',
          ];
          break;
        default:
          specificFields = [];
          break;
      }

      console.log('commonFields.concat(specificFields)', commonFields.concat(specificFields))
      return commonFields.concat(specificFields);
    } else if (step === Step.TWO) {
      // nothing
    } else if (step === Step.THREE) {
      return ['contracts']; 
    } else if (step === Step.FOUR) {
      return ['confirmation'];
    }
    return [];
  }


  validateStep(step: number, fields: string[]): boolean {
    let valid = true;
    fields.forEach((field) => {
      if (field === 'contracts') {
        // Special handling for contracts
        const contractsArray = this.serviceRequestForm.get('contracts') as FormArray;
        if (contractsArray.length === 0) {
          // If the array is empty, mark it as invalid
          valid = false;

          this.sweetAlertService.warning(
            this.en == 'en' ? 'Warning' : 'تنبيه',
            this.en == 'en' ? 'Please provide at least one contract.' : 'يرجى إضافة عقد على الأقل.',
            this.en == 'en' ? 'Ok' : 'موافق'
          );

        } else {
          // Check each contract in the array
          contractsArray.controls.forEach((contract, index) => {
            if (contract.invalid) {
              contract.markAllAsTouched();
              valid = false;
            }
          });
        }
      } else {
        // Existing validation for other fields
        const control = this.serviceRequestForm.get(field);
        if (control?.invalid) {
          control.markAsTouched();
          valid = false;
        }
      }
    });
    return valid;
  }
  validateStep2(step: number, fields: string[]): boolean {
    let valid = true;
    fields.forEach((field) => {
      const control = this.serviceRequestForm.get(field);
      if (control?.invalid) {
        control.markAsTouched();
        valid = false;
      }
    });
    return valid;
  }

  formSubmissionAttempted: boolean = false;
  submit() {
    this.formSubmissionAttempted = true;

    if (this.serviceRequestForm.invalid) {
      this.serviceRequestForm.markAllAsTouched();
      return;
    }

    const formValue = this.serviceRequestForm.value;

    // Handle contracts separately
    const contracts = formValue.contracts?.map((contract: Contract) => {
      return {
        ... contract
      };
    }) || [];

    // Prepare the request model
    const requestModel: LicenseRequest = {
      ...formValue,
      companyId: this.companyId,
      licenseServiceId: this.serviceId,
      licenseServiceName: this.service.activityTitle,
      licenseServiceNameAr: this.service.activityTitleAr,
      actionId: Action.Send,
      contracts: contracts
    };

    // Determine which JSON field to populate based on the service type
    if (this.serviceId === LicenseServiceEnum.WaterStorage) {
      requestModel.storageUnitJson = JSON.stringify(this.data.items);
    } else if ([LicenseServiceEnum.PurifiedWater, LicenseServiceEnum.DesalinatedWater].includes(this.serviceId)) {
      requestModel.productionPlantJson = JSON.stringify(this.data.items);
    } else if ([LicenseServiceEnum.WastewaterTreatment].includes(this.serviceId)) {
      requestModel.treatmentPlantJson = JSON.stringify(this.data.items);
    }

    this.licenseService.addLicenseRequest(requestModel).subscribe({
      next: () => {
        this.sweetAlertService.success(
          this.en === 'en' ? 'Confirmation' : 'تأكيد',
          this.en === 'en' ? 'Request has been created successfully' : 'تم إنشاء الطلب بنجاح',
          this.en === 'en' ? 'Ok' : 'موافق'
        )

        this.serviceRequestForm?.reset();
        this.formSubmissionAttempted = false;
        this.router.navigate(['/dashboard/my-requests']);
      },
      error: (err) => {
        this.formSubmissionAttempted = false;
        this.sweetAlertService.success(
          this.en === 'en' ? 'Alert' : 'تنبيه',
          this.en === 'en' ? 'Error occured!' : 'حدث خطأ!',
          this.en === 'en' ? 'Ok' : 'موافق'
        )
      },
    });
  }

  save() {
    return; // temp

    if (this.serviceRequestForm.invalid) {
      this.serviceRequestForm.markAllAsTouched();
      return;
    }

    const formValue = this.serviceRequestForm.value;

    // Prepare the request model
    const requestModel: LicenseRequest = {
      ...formValue,
      companyId: this.companyId,
      licenseServiceId: this.serviceId,
      actionId: Action.Save,
    };

    this.licenseService.addLicenseRequest(requestModel).subscribe({
      next: () => {
        this.toastr.success(this.en === 'en' ? 'Request created successfully' : 'تم إنشاء الطلب بنجاح');
        this.serviceRequestForm?.reset();
        this.formSubmissionAttempted = false;
      },
      error: (err) => {
        console.error(err);
        this.toastr.error(this.en === 'en' ? 'Error occured' : 'حدث خطأ');
        this.formSubmissionAttempted = false;
      },
    });
  }

  // files: any[] = [];

  // onFilesAdded(event: any) {
  //   for (const file of event.addedFiles) {
  //     const reader = new FileReader();
  //     reader.onload = (e: any) => {
  //       // something
  //       this.files = [];
  //       this.files.push({
  //         name: file.name,
  //         type: file.type,
  //         preview: e.target.result
  //       });

  //     };
  //     reader.readAsDataURL(file);
  //   }
  // }

  private validatorsMap: { [key in LicenseServiceEnum]?: { [field: string]: any[] } } = {
    [LicenseServiceEnum.WaterStorage]: {
      landBuildingPlan: [Validators.required],
      landBuildingOwnership: [Validators.required],
      investmentAmount: [Validators.required],
      securitySurveillanceCamerasComplianceCertificate: [Validators.required],
    },
    [LicenseServiceEnum.DesalinatedWater]: {
      waterSource: [Validators.required],
      // designProductionCapacity: [Validators.required],
    },
    [LicenseServiceEnum.PotableWater]: {
      waterSource: [Validators.required],
      // designProductionCapacity: [Validators.required],
    },
    [LicenseServiceEnum.SewageWastewater]: {
      // lineNumber: [Validators.required],
      // lineName: [Validators.required],
      // connectionPoints: [Validators.required],
      // lineLength: [Validators.required],
      // lineLifespan: [Validators.required],
      // networkNumber: [Validators.required],
      // networkName: [Validators.required],
      // networkLength: [Validators.required],
    },
  };
}
