// IWaterIncidentReport.interface.ts

import { IAddressNew } from './IAddress.interface';

/**
 * Classification of incident types with localized names
 */
export interface IncidentType {
  code: string;
  nameAr: string;
  nameEn: string;
  order: number;
  isActive: boolean;
}

/**
 * Possible states of a water incident report
 */
export enum IncidentStatus {
  NEW = 'NEW',
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  REQUIRE_UPDATE = 'REQUIRE_UPDATE',
  RESOLVED = 'RESOLVED',
  REJECTED = 'REJECTED',
}

/**
 * Information about an individual who reported the incident
 */
export interface IReportedByUser {
  id?: number;
  identityNumber: string;
  mobileNumber: string;
}

/**
 * Information about an organization that reported the incident
 */
export interface IReportedByOrg {
  id?: number;
  organizationId: string;
  orgName: string;
}

/**
 * Information about an attached file
 */
export interface IAttachmentNew {
  id?: number;
  fileName: string;
  objectKey: string;
  fileUrl: string;
  contentType: string;
  fileSize: number;
  transactionId?: string; // Added transaction ID field
}

/**
 * Geographical location details
 */
export interface IGeographicalLocation {
  id?: number;

  // Coordinates
  latitude: number;
  longitude: number;

  // Common fields
  iSO3166_2_lvl4?: string;
  country_code?: string;
  postcode?: string;
  locationDescription?: string;

  // English address fields
  cityEn?: string;
  countryEn?: string;
  provinceEn?: string;
  roadEn?: string;
  stateEn?: string;
  suburbEn?: string;
  residentialEn?: string;
  municipalityEn?: string;
  industrialEn?: string;
  neighbourhoodEn?: string;
  fullAddressTextEn?: string;

  // Arabic address fields
  cityAr?: string;
  countryAr?: string;
  provinceAr?: string;
  roadAr?: string;
  stateAr?: string;
  suburbAr?: string;
  residentialAr?: string;
  municipalityAr?: string;
  industrialAr?: string;
  neighbourhoodAr?: string;
  fullAddressTextAr?: string;
}

/**
 * Represents a water incident report
 */
export interface IWaterIncidentReport {
  id: number;
  incidentReferenceNumber: string;
  externalReferenceNumber?: string;
  incidentTypeCode: string;
  createdAt: Date;
  updatedAt: Date;
  reportedByUser?: IReportedByUser;
  reportedByOrg?: IReportedByOrg;
  status: IncidentStatus;
  incidentAddress: IGeographicalLocation;
  images: IAttachmentNew[];
  UserComment: string;
  imageTransactionIds?: string[]; // Added transaction IDs array
}

/**
 * DTO for submitting a new water incident report by a user
 */
export interface SubmitWaterIncidentReportDTO {
  reportedByUser: {
    identityNumber: string;
    mobileNumber: string;
  };

  // Location data (exactly one of these methods is required)
  latitude?: number;
  longitude?: number;
  buildingNumber?: string;
  additionalNumber?: string;
  shortAddress?: string;
  locationDescription?: string; // Not Needed ?

  incidentTypeCode: string;
  UserComment?: string;
  images: File[] | any; // Using any to accommodate form control value
  imageTransactionIds?: string[];
  imageHashes?: string[];
  IncidentReferenceNumber?: string
}

/**
 * Response after successfully submitting a report
 */
export interface SubmitWaterIncidentReportResponse {
  id: number;
  incidentReferenceNumber: string;
  status: IncidentStatus;
  createdAt: Date;
}

/**
 * DTO for filtering incident reports
 */
export interface IncidentFilterDto {
  incidentTypeCode?: string;
  organization?: string;
  location?: string;
  dateFrom?: Date;
  dateTo?: Date;
  status?: IncidentStatus;
}

/**
 * AI Image Analysis Result interface
 */
export interface AIImageAnalysisResult {
  isMatch: boolean;
  confidence: number;
  descriptionEn: string;
  descriptionAr: string;
  transactionId: string; // Transaction ID from AI verification
  imageHash: string; // to validate the image before uploading to storage and saving to database
}
