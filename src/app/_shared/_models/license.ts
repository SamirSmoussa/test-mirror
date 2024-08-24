import { Company, CompanyDto } from "./company";
import { LicenseRequest, LicenseRequestDto } from "./license-request";

export interface License {
    id: number;
    companyName?: string;
    companyNameEnglish?: string;
    commercialRegisterNumber?: string;
    commercialRegisterEntryDate: Date; 
    licenseDuration?: string;
    licenseNumber?: string;
    licenseNumberEnglish?: string;
    licenseStartDate: Date; 
    issueNumber?: number;
    issueDate: Date;
    expiryDate: Date; 
    createdBy: string;
    companyId: number;
    company?: Company;
    licenseRequestId: number;
    licenseRequest: LicenseRequest;
}

export interface LicenseDto {
    id: number;
    companyName?: string;
    companyNameEnglish?: string;
    commercialRegisterNumber?: string;
    commercialRegisterEntryDate: Date; 
    licenseDuration?: string;
    licenseNumber?: string;
    licenseNumberEnglish?: string;
    licenseStartDate: Date; 
    issueNumber?: number;
    issueDate: Date;
    expiryDate: Date;
    createdBy: string;
    companyId: number;
    company?: CompanyDto;
    licenseRequestId: number;
    licenseRequest: RequestDto;
}

export interface RequestDto {
    licenseServiceId: number;
    licenseServiceName: string;
    licenseServiceNameAr: string;
}