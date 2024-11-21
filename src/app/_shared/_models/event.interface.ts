export enum Gender {
  Female,
  Male,
}

export enum FieldOfInterest {
  SustainabilityAndMaterials = 0,
  RenewableAndCleanEnergy = 1,
  ProcessInnovation = 2,
  CircularEconomy = 3,
}

export enum AcademicQualification {
  PhD = 0,
  MS = 1,
  Bachelor = 2,
  Engineer = 3,
}

export enum previousParticipated {
  Yes,
  No,
}
export interface WaterResearchDTO {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  gender?: Gender;
  experience?: string;
  jobTitle?: string;
  nationality?: string;
  organization?: string;
  previousParticipated?: boolean;
  qualification?: AcademicQualification;
  interestFields?: number[];
  attachmentFile?: File;
}

export class ResearchResult {
  id?: number;
  fullName?: string;
  phoneNumber?: string;
}
