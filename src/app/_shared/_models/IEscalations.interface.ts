export interface CreateComplaintDTO {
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
  attachment?: File;
}
export interface IComplaint {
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
  status: ComplaintStatus;
  canReOpen: boolean;

  comment: string;
}

export enum ComplaintStatus {
  New,
  UnderReview,
  Accepted,
  Rejected,
  Processed,
  Completed
}
export interface CreateComplaintResponse {
  id: number;
  mobileNumber: string;
}
export interface ReopenComplaintDto {
  id: number;
  BeneficiaryId: string;
}
