import { LocationAddressDto } from "./IAddress.interface";

export interface SubmitReportDTO {
  beneficiaryFirstName: string;
  beneficiaryLastName: string;
  beneficiaryIdentityNumber: string;
  beneficiaryMobileNumber: string;

  longitude: number;
  latitude: number;
  locationDescription?: string;
  violationAddressDetails:LocationAddressDto;
  type: number;
  leakAmount: number;

  description?: string;
  attachmentFile: File;
}
export interface ICitizensViolationReport {
  id: number;
  version:number
  beneficiaryFirstName: string;
  beneficiaryLastName: string;
  beneficiaryIdentityNumber: string;
  beneficiaryMobileNumber: string;

  longitude: number;
  latitude: number;

  locationDescription?: string;
  violationAddressDetails:LocationAddressDto;

  type: number;
  leakAmount: number;

  description?: string;
  status: CitizensViolationStatus;
  canReOpen: boolean;

  comment: string;
}

export enum CitizensViolationStatus {
  New,
  InProgress,
  Rejected,
  NotRelatedRejected,
  Completed,
}
export enum ReportedWaterType {
  Water,
  Sewage,
}
export enum LeakAmount {
  WaterPool,
  WaterFlow,
}

export interface SubmitReportResponse {
  id: number;
  mobileNumber: string;
}
// export interface ReopenComplaintDto {
//   id: number;
//   BeneficiaryId: string;
// }
