import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, QueryList, ViewChildren } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LicenseRequestDto } from '../../../_shared/_models/license-request';
import { LicenseService } from '../../../_shared/_services/license.service';
import { FileDisplayComponent } from '../../../_shared/_forms/file-display/file-display.component';
import {
  Action,
  ContractCurrentStatus,
  ContractCurrentStatusTitles,
  ContractType,
  ContractTypeTitles,
  LicenseServiceEnum,
  PracticeType,
  PracticeTypeTitles,
  ProjectPurpose,
  ProjectPurposeTitles,
  LicenseRequestStatus,
  WaterSource,
  WaterSourceTitles,
} from '../../../_shared/_models/enums';
import { ToastrService } from 'ngx-toastr';
import { LicenseRequestApproval } from '../../../_shared/_models/license-request-approval';
import { User } from '../../../_shared/_models/user';
import { AccountService } from '../../../_shared/_services/account.service';
import { HasRoleDirective } from '../../../_shared/directives/has-role.directive';
import { Service } from '../../../_shared/_models/service';
import { EServicesService } from '../../../_shared/_services/eservices.service';
import { StrategicStorageDisplayComponent } from '../../dashboard-establishment-assets/strategic-storages/strategic-storage-display/strategic-storage-display.component';
import { StrategicStorageUnit } from '../../../_shared/_models/strategic-storage';
import { SweetAlertService } from '../../../_shared/_services/sweet-alert.service';
import { ContractsDisplayComponent } from './contracts-display/contracts-display.component';
import Swal from 'sweetalert2';
import { TextInputModernComponent } from '../../../_shared/_forms/text-input-modern/text-input-modern.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductionPlantDisplayComponent } from '../../dashboard-establishment-assets/production-plants/production-plant-display/production-plant-display.component';
import { ProductionPlantDto } from '../../../_shared/_models/production-plant';
import { TreatmentPlantDisplayComponent } from '../../dashboard-establishment-assets/treatment-plants/treatment-plant-display/treatment-plant-display.component';
import { TreatmentPlantDto } from '../../../_shared/_models/treatment-plant';

@Component({
  selector: 'app-request-detail',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TextInputModernComponent,
    FileDisplayComponent,
    HasRoleDirective,
    StrategicStorageDisplayComponent,
    ProductionPlantDisplayComponent,
    TreatmentPlantDisplayComponent,
    ContractsDisplayComponent,
  ],
  templateUrl: './request-detail.component.html',
  styleUrl: './request-detail.component.scss',
})
export class RequestDetailComponent implements OnInit {
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';
  en = $localize`:@@en:en`;
  currentDate = new Date();
  requestId!: number;
  request: LicenseRequestDto | undefined;
  currentProgress: number = 0;

  tankMaterialTitle: any;
  projectPurposeTitle: any;
  contractTypeTitle: any;
  contractCurrentStatusTitle: any;
  waterSourceTitle: any;
  practiceTypeTitle: any;

  Action = Action;
  LicenseRequestStatus = LicenseRequestStatus;
  LicenseServiceEnum = LicenseServiceEnum;
  serviceId!: number;

  service: Service = {} as Service;
  user: User | null = null;

  form: FormGroup;

  constructor(
    private licenseService: LicenseService,
    public accountService: AccountService,
    private eService: EServicesService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private sweetAlertService: SweetAlertService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      licenseStartDate: [null, Validators.required],
    });
  }

  ngOnInit(): void {
    this.accountService.currentUser$.subscribe((user) => {
      this.user = user;
    });

    this.route.params.subscribe((params) => {
      this.requestId = +params['request_id'];
      if (this.isBrowser) {
        this.loadRequestData();
      }
    });
  }

  loadRequestData() {
    if (this.requestId) {
      this.licenseService.getLicenseRequstById(this.requestId).subscribe({
        next: (request: LicenseRequestDto) => {
          this.request = request;
          this.serviceId = Number(request.licenseServiceId);
          console.log('iiii request', this.request);

          this.parseData();

          this.calculateTotalDesignCapacity();
          this.loadServicData();
          this.setTitles();
          this.updateProgressPercentage();
        },
        error: (err) => {
          this.router.navigate(['/dashboard/home']);
        },
      });
    }
  }

  // parsedData: StrategicStorageUnit[] | ProductionPlantDto[] | null = null;
  parsedData: StrategicStorageUnit[] | ProductionPlantDto[] | TreatmentPlantDto[] | null | undefined = null;
  parseData() {
    if (!this.request) return;

    let jsonData: string | null = null;

    if (this.serviceId === LicenseServiceEnum.WaterStorage) {
      jsonData = this.request.storageUnitJson ?? null;
    } else if (
      this.serviceId === LicenseServiceEnum.DesalinatedWater ||
      this.serviceId === LicenseServiceEnum.PurifiedWater
    ) {
      jsonData = this.request.productionPlantJson ?? null;
    } else if (
      this.serviceId === LicenseServiceEnum.WastewaterTreatment
    ) {
      jsonData = this.request.treatmentPlantJson ?? null;
    }

    if (jsonData) {
      try {
        this.parsedData = JSON.parse(jsonData);
      } catch (error) {
        console.error('Error parsing JSON data:', error);
        this.parsedData = null;
      }
    } else {
      this.parsedData = null;
    }
  }

  totalDesignCapacity: number = 0;
  calculateTotalDesignCapacity() {
    if (!this.parsedData) {
      this.totalDesignCapacity = 0;
      return;
    }

    this.totalDesignCapacity = this.parsedData.reduce((total, item) => {
      return total + (item.designCapacity || 0);
    }, 0);
  }

  get storageUnitsData(): StrategicStorageUnit[] | undefined {
    return this.serviceId === LicenseServiceEnum.WaterStorage
      ? (this.parsedData as StrategicStorageUnit[])
      : undefined;
  }

  get productionPlantsData(): ProductionPlantDto[] | undefined {
    return this.serviceId === LicenseServiceEnum.DesalinatedWater ||
      this.serviceId === LicenseServiceEnum.PurifiedWater
      ? (this.parsedData as ProductionPlantDto[])
      : undefined;
  }

  get treatmentPlantsData(): TreatmentPlantDto[] | undefined {
    return this.serviceId === LicenseServiceEnum.WastewaterTreatment
      ? (this.parsedData as TreatmentPlantDto[])
      : undefined;
  }

  // calculateTotalDesignCapacity() {
  //   if (this.request && this.request.storageUnitJson) {
  //     try {
  //       const storageUnits = JSON.parse(this.request.storageUnitJson);
  //       this.totalDesignCapacity = storageUnits.reduce((total: number, unit: any) => {
  //         return total + (unit.designCapacity || 0);
  //       }, 0);
  //     } catch (error) {
  //       this.totalDesignCapacity = 0;
  //     }
  //   } else {
  //     this.totalDesignCapacity = 0;
  //   }
  // }

  loadServicData() {
    this.eService.getEserviceById(this.serviceId).subscribe((data: any) => {
      this.service = data;
      this.serviceId = Number(data.id);
    });
  }

  setTitles() {
    const language = this.en === 'en' ? 'en' : 'ar';

    if (this.request?.projectPurpose != null) {
      this.projectPurposeTitle =
        ProjectPurposeTitles[this.request.projectPurpose as ProjectPurpose][language];
    }

    if (this.request?.contractType != null) {
      this.contractTypeTitle =
        ContractTypeTitles[this.request.contractType as ContractType][language];
    }

    if (this.request?.contractCurrentStatus != null) {
      this.contractCurrentStatusTitle =
        ContractCurrentStatusTitles[this.request.contractCurrentStatus as ContractCurrentStatus][
          language
        ];
    }

    if (this.request?.waterSource != null) {
      this.waterSourceTitle = WaterSourceTitles[this.request.waterSource as WaterSource][language];
    }

    if (this.request?.practiceType != null) {
      this.practiceTypeTitle =
        PracticeTypeTitles[this.request.practiceType as PracticeType][language];
    }
  }

  async approval(actionId: number) {
    const isLastApproval =
      this.request?.statusId === LicenseRequestStatus.UndersecretaryForRegulatoryAffairs;
    if (isLastApproval && actionId == Action.Approve && !this.form.valid) {
      await this.sweetAlertService.warning(
        this.en == 'en' ? 'Warning' : 'تنبيه',
        this.en == 'en' ? 'Must provide the date to proceed' : 'الرجاء تحديد التاريخ',
        this.en == 'en' ? 'Ok' : 'موافق'
      );
      return;
    }

    const result = await this.confirmWithInput(
      this.en === 'en' ? 'Confirm Action' : 'تأكيد الإجراء',
      this.en == 'en' ? 'Are you sure about this action?' : 'هل أنت متأكد من هذا الإجراء؟',
      this.en === 'en' ? 'Confirm' : 'تأكيد',
      this.en === 'en' ? 'Cancel' : 'إلغاء',
      actionId
    );

    if (!result.isConfirmed) {
      return;
    }

    const formValue = this.form?.value;
    const requestApprovalModel: LicenseRequestApproval = {
      licenseRequestId: this.requestId,
      statusId: this.request?.statusId!,
      actionId: actionId,
      comment: result.value.comment == '' ? null : result.value.comment,
      licenseStartDate: formValue.licenseStartDate,
    };

    // console.log('requestApprovalModel', requestApprovalModel)

    // return;

    this.licenseService.createRequestApproval(requestApprovalModel).subscribe({
      next: () => {
        this.loadRequestData();
        this.toastr.success(
          this.en === 'en' ? 'Request updated successfully' : 'تم تحديث الطلب بنجاح'
        );
      },
      error: (err) => {
        console.error(err);
        this.toastr.error(this.en === 'en' ? 'Error occured' : 'حدث خطأ');
      },
    });
  }

  async confirmWithInput(
    title: string,
    text: string,
    confirmButtonText: string,
    cancelButtonText: string,
    actionId: number
  ) {
    const maxLength = 250;
    const isRTL = this.en !== 'en';

    return Swal.fire({
      title: title,
      text: text,
      html: `<p>${text}</p>
        <div class="relative">
          <input id="swal-input1" class="swal2-input ${isRTL ? 'rtl' : ''}" placeholder="${
        this.en === 'en' ? 'Notes...' : 'ملاحظات...'
      }" maxlength="${maxLength}">
          <div id="char-count" class="text-sm text-gray-500 mt-1 ${
            isRTL ? 'text-left me-5' : 'text-right ms-5'
          }">0 / ${maxLength}</div>
        </div>`,
      focusConfirm: false,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: confirmButtonText,
      cancelButtonText: cancelButtonText,
      confirmButtonColor: '#28C76F',
      didOpen: () => {
        const input = document.getElementById('swal-input1') as HTMLInputElement;
        const charCount = document.getElementById('char-count');

        input.addEventListener('input', function () {
          if (this.value.length > maxLength) {
            this.value = this.value.slice(0, maxLength);
          }
          charCount!.textContent = `${this.value.length} / ${maxLength}`;
        });
      },
      preConfirm: () => {
        const comment = (document.getElementById('swal-input1') as HTMLInputElement).value;

        if (!comment && actionId == Action.Reject) {
          Swal.showValidationMessage(
            this.en === 'en' ? 'Please enter a reason' : 'الرجاء إدخال السبب'
          );
          return false;
        }

        return { comment: comment };
      },
    });
  }

  getProgressPercentage(statusId: number): number {
    switch (statusId) {
      case 1:
        return 0;
      case 2:
        return 25;
      case 3:
        return 50;
      case 4:
        return 75;
      case 5: // closed
        return 100;
      default:
        return 0;
    }
  }

  updateProgressPercentage() {
    this.currentProgress = this.getProgressPercentage(this.request!.statusId);
  }

  // Files

  handleFileAction(event: { action: 'view' | 'download'; fileName: string }, companyId: number) {
    this.licenseService.downloadFile(companyId, event.fileName).subscribe(
      (blob) => {
        const url = window.URL.createObjectURL(blob);
        if (event.action === 'view') {
          const fileDisplayComponent = this.fileDisplayComponents.find(
            (c) => c.fileName === event.fileName
          );
          if (fileDisplayComponent) {
            fileDisplayComponent.openInPopup(url);
          }
        } else if (event.action === 'download') {
          this.downloadBlob(blob, event.fileName);
        }
      },
      (error) => {
        this.toastr.error('Failed to process file');
      }
    );
  }

  private downloadBlob(blob: Blob, fileName: string) {
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(link.href);
  }

  @ViewChildren(FileDisplayComponent) fileDisplayComponents!: QueryList<FileDisplayComponent>;
}
