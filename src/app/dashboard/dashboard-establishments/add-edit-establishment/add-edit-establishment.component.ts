import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  inject,
  OnInit,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../../environments/environment';
import {
  CompanyWithUserDto,
  UpdateCompanyDto,
  CreateCompanyDto,
  CompanyStatus,
  getFriendlyStatus,
  CompanyStatusHistoryDto,
  STATUS_OPTIONS,
} from '../../../_shared/_models/company';
import { CompaniesService } from '../../../_shared/_services/companies.service';
import { TextInputModernComponent } from '../../../_shared/_forms/text-input-modern/text-input-modern.component';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { FileDisplayComponent } from '../../../_shared/_forms/file-display/file-display.component';
import { FileDropzoneComponent } from '../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TruncatePipe } from '../../../_shared/directives/truncate.pipe';
import { HasRoleDirective } from '../../../_shared/directives/has-role.directive';
import { EstablishmentStatusHistoryComponent } from '../establishment-status-history/establishment-status-history.component';
import Swal from 'sweetalert2';
import { SweetAlertService } from '../../../_shared/_services/sweet-alert.service';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { DropdownOptionsService } from '../../../_shared/_services/dropdown-options.service';

@Component({
  selector: 'app-add-edit-establishment',
  standalone: true,
  imports: [
    TextInputModernComponent,
    TextInputModernComponent2,
    NgxDropzoneModule,
    FileDropzoneComponent,
    ReactiveFormsModule,
    CommonModule,
    TruncatePipe,
    FileDisplayComponent,
    HasRoleDirective,
    EstablishmentStatusHistoryComponent,
    TextInputModernComponent2,
    DropdownInputComponent,
  ],
  templateUrl: './add-edit-establishment.component.html',
  styleUrl: './add-edit-establishment.component.scss',
})
export class AddEditEstablishmentComponent implements OnInit {
  en = $localize`:@@en:en`;

  companyId: number | undefined;
  company: CompanyWithUserDto | undefined;
  companyForm: FormGroup;
  isEditMode: boolean = false;
  isViewMode: boolean = false;
  username: string | null = null;
  // memberType: { value: string; label: string }[] = [
  //   {
  //     value: 'chairman',
  //     label: this.en == 'en' ? 'Chairman of the Board' : 'رئيس مجلس إدارة'
  //   },
  //   {
  //     value: 'executive_director',
  //     label: this.en == 'en' ? 'Executive Director' : 'مدير تنفيذي'
  //   },
  // ];

  memberTypes: { value: string; label: string }[] = [];
  establishmentTypes: { value: string; label: string }[] = [];
  // viewMemberType = getLabelForValue();

  isGovernment = false;

  CompanyStatus = CompanyStatus;

  getFriendlyStatus = getFriendlyStatus;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private companiesService: CompaniesService,
    private sanitizer: DomSanitizer,
    private sweetAlertService: SweetAlertService,
    public dropdownOptionsService: DropdownOptionsService
  ) {
    const path = this.route.snapshot.routeConfig?.path;
    this.isEditMode = path?.includes('edit') ?? true;
    this.isViewMode = path?.includes('view') ?? false;
    this.username = this.route.snapshot.paramMap.get('username');

    this.companyForm = this.fb.group({
      establishmentType: [''],
      companyName: ['', [Validators.required, Validators.maxLength(200)]],
      companyNameEnglish: [''],
      memberType: ['', [Validators.required]],
      legalForm: ['', [Validators.required, Validators.maxLength(100)]],
      legalFormEnglish: ['', [Validators.required, Validators.maxLength(100)]],
      capital: [''],
      headOfficeAddress: ['', [Validators.required]],
      nationalAddress: ['', [Validators.required, Validators.maxLength(200)]],
      commercialRegisterNumber: [''],
      commercialRegisterEntryDate: ['', [Validators.required]],

      // Files
      commercialRegisterCertificate: [null, this.isEditMode ? [] : [Validators.required]],
      authorityIssuedPermit: [null],
      ownershipStructureAndShares: [null, this.isEditMode ? [] : [Validators.required]],
      delegationLetter: [null, this.isEditMode ? [] : [Validators.required]],

      // Contact Information
      fullName: ['', [Validators.required, Validators.maxLength(200)]],
      mobileNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          Validators.pattern('^05[0-9]{8}$'),
        ],
      ],
      phoneNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          Validators.pattern('^01[0-9]{8}$'),
        ],
      ],
      email: ['', [Validators.required, Validators.email]],

      // Pledge
      confirmation: [false, [Validators.requiredTrue]],
    });

    // Add valueChanges subscription for establishmentType
    this.companyForm.get('establishmentType')?.valueChanges.subscribe((value) => {
      this.updateIsGovernment(value);
    });
  }

  updateIsGovernment(value: string) {
    this.isGovernment = value === 'Government';
    this.updateFieldValidations();
  }

  updateFieldValidations() {
    const fieldsToUpdate = ['capital'];

    fieldsToUpdate.forEach((fieldName) => {
      const control = this.companyForm.get(fieldName);
      if (control) {
        if (this.isGovernment) {
          control.clearValidators();
        } else {
          control.setValidators([Validators.required]);
        }
        control.updateValueAndValidity();
      }
    });
  }

  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    this.establishmentTypes = this.dropdownOptionsService.getEstablishmentTypes();
    this.memberTypes = this.dropdownOptionsService.getMemberTypes();

    // Initialize field validations based on initial isGovernment value
    this.updateFieldValidations();

    if (isPlatformBrowser(this.platformId) && (this.isEditMode || this.isViewMode)) {
      this.companyId = +this.route.snapshot.paramMap.get('companyId')!;
      this.loadCompanyData();
    }
  }

  // getLabelForValue(value: string): string {
  //   return this.memberTypeService.getLabelByValue(value) || 'Unknown';
  // }

  loadCompanyData() {
    if (this.companyId) {
      this.companiesService.getCompanyById(this.companyId).subscribe({
        next: (company: CompanyWithUserDto) => {
          // 10 Assign company data to the component
          this.company = company;
          // console.log('company:', company.company);

          // 2- Make membertype name friendly
          if (this.isViewMode) {
            // Get lable by value
            let memberTypeLabel = this.dropdownOptionsService.getMemberTypeLabel(
              company.company.memberType
            );

            // if no value found then show the old text input value added by the user.
            if (memberTypeLabel == null) {
              memberTypeLabel = company.company.memberType;
            }
            // Assign value to ui value
            this.company.company.memberType = memberTypeLabel;
          }

          // 3- Assign status to friendly status
          this.company.company.frindlyStatusName = getFriendlyStatus(company.company.status);

          // 4- Assign EstablishmentType
          // this.establishmentTypes = this.dropdownOptionsService.getEstablishmentTypes();

          let establishmentTypeLabel = this.dropdownOptionsService.getEstablishmentTypeLabel(
            company.company.establishmentType
          );
          if (establishmentTypeLabel != null) {
            this.company.company.establishmentType = establishmentTypeLabel;
          }

          // 4- Update Form
          this.updateForm(company);
        },
        error: (error) => {
          // console.log('Failed to load company data', error.status);
          // if failed 403 forbidden, redirect to establishments page
          if (error.status === 403 || error.status === 404) {
            this.router.navigate(['/dashboard/establishments']);
          }
        },
      });
    }

    if (this.isViewMode) {
      this.companyForm.disable();
    }
  }

  updateForm(company: CompanyWithUserDto) {
    this.companyForm.patchValue({
      establishmentType: company.company.establishmentType,
      companyName: company.company.companyName,
      companyNameEnglish: company.company.companyNameEnglish,
      memberType: company.company.memberType,
      legalForm: company.company.legalForm,
      legalFormEnglish: company.company.legalFormEnglish,
      capital: company.company.capital,
      headOfficeAddress: company.company.headOfficeAddress,
      nationalAddress: company.company.nationalAddress,
      commercialRegisterNumber: company.company.commercialRegisterNumber,
      commercialRegisterEntryDate: company.company.commercialRegisterEntryDate,
      commercialRegisterCertificate: null,
      authorityIssuedPermit: null,
      ownershipStructureAndShares: null,
      delegationLetter: null,
      fullName: company.company.fullName,
      mobileNumber: company.company.mobileNumber,
      phoneNumber: company.company.phoneNumber,
      email: company.company.email,
    });

    if (!company.company.commercialRegisterCertificate) {
      this.companyForm.get('commercialRegisterCertificate')?.setValidators([Validators.required]);
    } else {
      this.companyForm.get('commercialRegisterCertificate')?.clearValidators();
    }
    this.companyForm.get('commercialRegisterCertificate')?.updateValueAndValidity();

    if (!company.company.ownershipStructureAndShares) {
      this.companyForm.get('ownershipStructureAndShares')?.setValidators([Validators.required]);
    } else {
      this.companyForm.get('ownershipStructureAndShares')?.clearValidators();
    }
    this.companyForm.get('ownershipStructureAndShares')?.updateValueAndValidity();

    // if (!company.company.authorityIssuedPermit) {
    //   this.companyForm.get('authorityIssuedPermit')?.setValidators([Validators.required]);
    // } else {
    //   this.companyForm.get('authorityIssuedPermit')?.clearValidators();
    // }
    // this.companyForm.get('authorityIssuedPermit')?.updateValueAndValidity();

    if (!company.company.ownershipStructureAndShares) {
      this.companyForm.get('delegationLetter')?.setValidators([Validators.required]);
    } else {
      this.companyForm.get('delegationLetter')?.clearValidators();
    }
    this.companyForm.get('delegationLetter')?.updateValueAndValidity();

    // this.cdr.detectChanges();
  }

  submit() {
    // Prevent form submission if in view mode
    if (this.isViewMode) {
      this.toastr.info('This is a view-only mode. Editing is not allowed.');
      return;
    }

    const currentUrl = this.router.url;
    const formValue = this.companyForm.value;

    if (this.isEditMode && this.companyId) {
      const updateCompanyDto: UpdateCompanyDto = {
        ...formValue,
        id: this.companyId,
        status: formValue.status,
      };
      this.companiesService.updateCompany(this.companyId, updateCompanyDto).subscribe({
        next: () => {
          this.toastr.success('Company updated successfully');
          this.loadCompanyData();

          this.navigateAndShowAlert(currentUrl, 'update');
        },
      });
    } else {
      const createCompanyDto: CreateCompanyDto = {
        ...formValue,
      };
      this.companiesService.addCompany(createCompanyDto).subscribe({
        next: () => {
          this.toastr.success('Company added successfully');

          this.navigateAndShowAlert(currentUrl, 'add');
        },
      });
    }
  }

  private navigateAndShowAlert(currentUrl: string, action: 'update' | 'add') {
    if (currentUrl.includes('/establishment/add') || currentUrl.includes('/establishment/edit')) {
      this.router.navigate(['/auth/account-type/detail']).then(() => {
        this.sweetAlertService.success(
          this.en == 'en' ? 'Success!' : 'تم بنجاح!',
          this.en == 'en'
            ? `Company ${action === 'update' ? 'updated' : 'added'} successfully.`
            : `تم ${action === 'update' ? 'تحديث' : 'إضافة'} المنشأة بنجاح.`,
          this.en == 'en' ? 'OK' : 'حسناً'
        );
      });
    } else {
      this.router.navigate(['/dashboard/establishments']);
    }
  }

  onFileChange(event: any, field: string) {
    if (event.addedFiles.length > 0) {
      const file = event.addedFiles[0];
      this.companyForm.patchValue({ [field]: file });
      this.companyForm.get(field)?.updateValueAndValidity();
    }
  }

  baseUrl = environment.apiUrl;

  getFileUrl(fileName: string): string {
    return `${this.baseUrl}companies/${this.companyId}/files/${fileName}`;
  }

  // viewFile(companyId: number, filename: string) {
  //   this.companiesService.downloadFile(companyId, filename).subscribe(
  //     (blob) => {
  //       const contentType = this.getContentType(filename);
  //       const url = window.URL.createObjectURL(blob);
  //       window.open(
  //         url,
  //         contentType.startsWith('image') || contentType === 'application/pdf' ? '_blank' : ''
  //       );
  //     },
  //     (error) => {
  //       this.toastr.error('Failed to view file');
  //     }
  //   );
  // }

  downloadFile(companyId: number, filename: string) {
    this.companiesService.downloadFile(companyId, filename).subscribe(
      (blob) => {
        this.downloadBlob(blob, filename);
      }
      // (error) => {
      //   this.toastr.error('Failed to download file');
      // }
    );
  }

  // private downloadBlob(blob: Blob, filename: string) {
  //   const url = window.URL.createObjectURL(blob);
  //   const a = document.createElement('a');
  //   a.href = url;
  //   a.download = filename;
  //   document.body.appendChild(a);
  //   a.click();
  //   document.body.removeChild(a);
  //   window.URL.revokeObjectURL(url);
  // }

  // private getContentType(filename: string): string {
  //   const extension = filename.split('.').pop();
  //   const mimeTypes: { [key: string]: string } = {
  //     txt: 'text/plain',
  //     pdf: 'application/pdf',
  //     doc: 'application/vnd.ms-word',
  //     docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  //     xls: 'application/vnd.ms-excel',
  //     xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  //     png: 'image/png',
  //     jpg: 'image/jpeg',
  //     jpeg: 'image/jpeg',
  //     gif: 'image/gif',
  //     csv: 'text/csv',
  //   };
  //   return extension
  //     ? mimeTypes[extension] || 'application/octet-stream'
  //     : 'application/octet-stream';
  // }

  popupUrl: SafeResourceUrl | null = null;
  showPopup = false;

  openInPopup(companyId: number, filename: string) {
    this.companiesService.downloadFile(companyId, filename).subscribe(
      (blob) => {
        const url = window.URL.createObjectURL(blob);
        this.popupUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
        this.showPopup = true;
      },
      (error) => {
        this.toastr.error('Failed to open file');
      }
    );
  }

  closePopup() {
    this.showPopup = false;
    this.popupUrl = null;
  }

  check() {
    // console.log(this.companyForm.value);
    // this.companyForm.markAllAsTouched();
    // const invalidControls = this.getInvalidControls();
    // console.log('Invalid controls:', invalidControls);
    // if (invalidControls.length > 0) {
    //   this.toastr.error(
    //     `Please correct the following fields: ${invalidControls.join(', ')}`,
    //     'Form Validation Error'
    //   );
    // } else {
    //   this.toastr.success('Form is valid!', 'Validation Success');
    // }
  }

  getInvalidControls() {
    const invalid = [];
    const controls = this.companyForm.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }
    return invalid;
  }

  handleFileAction(event: { action: 'view' | 'download'; fileName: string }, companyId: number) {
    this.companiesService.downloadFile(companyId, event.fileName).subscribe(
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

  deleteFile(field: string) {
    const confirmation = confirm('Are you sure you want to delete this file?');
    if (confirmation && this.companyId && this.company) {
      this.companiesService.deleteFile(this.companyId, field).subscribe({
        next: () => {
          this.toastr.info('File deleted successfully');
          this.loadCompanyData();
        },
      });
    }
  }

  private downloadBlob(blob: Blob, fileName: string) {
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(link.href);
  }

  // You'll need to add this to get access to the FileDisplayComponents
  @ViewChildren(FileDisplayComponent) fileDisplayComponents!: QueryList<FileDisplayComponent>;
}
