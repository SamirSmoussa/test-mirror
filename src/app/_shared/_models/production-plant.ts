import { Company } from "./company";
import { CompanyAssetStatus } from "./enums";

let en = $localize`:@@en:en`;

// // Enum for TechnologyType
export enum TechnologyType {
  ReverseOsmosis = 0, // تناضح عكسي
  Other = 1,
}

export interface ProductionPlant {
  id: number;
  number: string;
  name: string;
  location: string;
  designCapacity: number;
  commercialOperationDate: Date;
  technologyType: TechnologyType; // نوع التقنية المستخدمة
  lifespan: number;
  latitude: number;
  longitude: number;

  // energyEfficiency: string; // كفاءة الطاقة
  energyEfficiencyApproval: File; // موافقة المركز السعودي لكفاءة الطاقة
  // nationalControlCenter: string; // المركز الوطني للرقابة
  environmentalComplianceApproval: File; // موافقة المركز الوطني للرقابة على الالتزام البيئي
  plantLandApprovalLicense: File; // رخصة الموافقة على موقع المحطة
  landPlan: File; // مخطط الأرض

  purifiedWaterStatus: CompanyAssetStatus;
  desalinatedWaterStatus: CompanyAssetStatus;

  // notMapped
  isDeleted: boolean;
}

export interface ProductionPlantDto {
  id: number;
  number: string;
  name: string;
  location: string;
  designCapacity: number;
  commercialOperationDate: Date;
  technologyType: TechnologyType; // نوع التقنية المستخدمة
  lifespan: number;
  latitude: number;
  longitude: number;

  energyEfficiencyApproval: string; // موافقة المركز السعودي لكفاءة الطاقة
  environmentalComplianceApproval: string; // موافقة المركز الوطني للرقابة على الالتزام البيئي
  plantLandApprovalLicense: string; // رخصة الموافقة على موقع المحطة
  landPlan: string; // مخطط الأرض

  purifiedWaterStatus: CompanyAssetStatus;
  desalinatedWaterStatus: CompanyAssetStatus;

  company: Company;
}

export interface TechnologyTypeOption {
  value: TechnologyType ;
  stringId: string;
  label: string;
}

export const TECHNOLOGY_TYPE_OPTIONS: TechnologyTypeOption[] = [
  { value: TechnologyType.ReverseOsmosis, stringId: 'ReverseOsmosis', label: en == 'en' ? 'Reverse Osmosis' : 'التناضح العكسي' },
  { value: TechnologyType.Other, stringId: 'Other', label: en == 'en' ? 'Other' : 'اخری' },
];

export function getFriendlyTechnologyType(technologyType: TechnologyType | undefined): string {
  const option = TECHNOLOGY_TYPE_OPTIONS.find((opt) => opt.value === technologyType);
  return option ? option.label : 'Unknown';
}
