import { UserModel } from './user-model';
let en = $localize`:@@en:en`;

// Enum for CompanyStatus
export enum CompanyStatus {
  Pending = 0,
  Active = 1,
  SentForEdit = 2,
  Disabled = 3,
}

export interface Company {
  id: number;
  companyName: string;
  companyNameEnglish: string;
  memberType: string;
  legalForm: string;
  legalFormEnglish: string;
  capital: string;
  headOfficeAddress: string;
  nationalAddress: string;
  commercialRegisterNumber: string;
  // commercialRegisterEntryNumber: string
  commercialRegisterEntryDate: string;

  // Files
  commercialRegisterCertificate: any;
  authorityIssuedPermit: any;
  ownershipStructureAndShares: any;
  delegationLetter: any;

  // Contact Person
  fullName: string;
  mobileNumber: string;
  phoneNumber: string;
  email: string;

  // Company Status
  status: CompanyStatus;

  frindlyStatusName: string;

  statusHistory: CompanyStatusHistoryDto[];
}

// _models/company-models.ts

export interface CompanyDto {
  id: number;
  establishmentType: string;
  companyName: string;
  companyNameEnglish: string;
  memberType: string;
  legalForm: string;
  legalFormEnglish: string;
  capital: string;
  headOfficeAddress: string;
  nationalAddress: string;
  commercialRegisterNumber: string;
  // commercialRegisterEntryNumber: string;
  commercialRegisterEntryDate: string;

  // Files
  commercialRegisterCertificate?: string;
  authorityIssuedPermit?: string;
  ownershipStructureAndShares?: string;
  delegationLetter?: string;

  // Contact Person
  fullName: string;
  mobileNumber: string;
  phoneNumber: string;
  email: string;

  // Company Status
  status: CompanyStatus;

  frindlyStatusName: string;
}

export interface CreateCompanyDto {
  establishmentType: string;
  companyName: string;
  companyNameEnglish: string;
  memberType: string;
  legalForm: string;
  legalFormEnglish: string;
  capital: string;
  headOfficeAddress: string;
  nationalAddress: string;
  commercialRegisterNumber: string;
  // commercialRegisterEntryNumber: string;
  commercialRegisterEntryDate: string;

  // Files
  commercialRegisterCertificate?: File;
  authorityIssuedPermit?: File;
  ownershipStructureAndShares?: File;
  delegationLetter?: File;

  // Contact Person
  fullName: string;
  mobileNumber: string;
  phoneNumber: string;
  email: string;

  // Company Status
  status: CompanyStatus;

  //   frindlyStatusName: string;
}

export interface UpdateCompanyDto {
  establishmentType: string;
  companyName: string;
  companyNameEnglish: string;
  memberType: string;
  legalForm: string;
  legalFormEnglish: string;
  capital: string;
  headOfficeAddress: string;
  nationalAddress: string;
  commercialRegisterEntryDate: string;

  // Files
  commercialRegisterCertificate?: File;
  authorityIssuedPermit?: File;
  ownershipStructureAndShares?: File;
  delegationLetter?: File;

  // Contact Person
  fullName: string;
  mobileNumber: string;
  phoneNumber: string;
  email: string;

  // Company Status
  status: CompanyStatus;

  //   frindlyStatusName: string;
}

export interface CompanyWithUserDto {
  company: CompanyDto;
  user: UserModel;
}

export interface StatusOption {
  value: CompanyStatus;
  label: string;
}

export const STATUS_OPTIONS_Action: StatusOption[] = [
  { value: CompanyStatus.Pending, label: en == 'en' ? 'Pending' : 'قيد الانتظار' },
  { value: CompanyStatus.Active, label: en == 'en' ? 'Activate' : 'تفعيل' },
  { value: CompanyStatus.SentForEdit, label: en == 'en' ? 'Send for Edit' : 'إرسال للتعديل' },
  { value: CompanyStatus.Disabled, label: en == 'en' ? 'Disable' : 'تعطيل' },
];

export const STATUS_OPTIONS: StatusOption[] = [
  { value: CompanyStatus.Pending, label: en == 'en' ? 'Pending' : 'قيد الانتظار' },
  { value: CompanyStatus.Active, label: en == 'en' ? 'Active' : 'نشط' },
  { value: CompanyStatus.SentForEdit, label: en == 'en' ? 'Sent for Edit' : 'مُرسل للتعديل' },
  { value: CompanyStatus.Disabled, label: en == 'en' ? 'Disabled' : 'معطّل' },
];

export function getFriendlyStatus(status: CompanyStatus | undefined): string {
  const option = STATUS_OPTIONS.find((opt) => opt.value === status);
  return option ? option.label : 'Unknown';
}

export interface CompanyStatusHistoryDto {
  id: number;
  oldStatus: CompanyStatus;
  newStatus: CompanyStatus;
  comment: string;
  changedAt: Date;
  changedByUserName: string;
  changedByUserFullName: string;
}
