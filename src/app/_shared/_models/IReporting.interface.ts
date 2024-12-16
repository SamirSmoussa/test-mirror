export interface SubmitReportDTO {
  beneficiaryFirstName: string;
  beneficiaryLastName: string;
  beneficiaryIdentityNumber: string;
  beneficiaryMobileNumber: string;

  longitude?: string;
  latitude?: string;
  locationDescription?: string;

  type?: number;
  leakAmount?: number;

  description: string;
  attachment?: File;
}
export interface IReport {
  id: number;
  beneficiaryFirstName: string;
  beneficiaryLastName: string;
  beneficiaryIdentityNumber: string;
  beneficiaryMobileNumber: string;
  beneficiaryRegion?: string;
  beneficiaryCity?: string;

  relatedAuthorityName?: string;
  relatedAuthorityComplaintNumber?: string;
  title?: string;
  description: string;
  status: ReportStatus;
  canReOpen: boolean;

  comment: string;
}

export enum ReportStatus {
  InProgress,
  Resolved,
  Accepted,
  NotCompletedRejected,
  NotRelatedRejected,
  Closed,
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
