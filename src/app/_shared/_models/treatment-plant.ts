import { Company } from "./company";
import { CompanyAssetStatus } from "./enums";

let en = $localize`:@@en:en`;

// // Enum for TreatmentType
export enum TreatmentType {
    Binary = 0,         // ثنائي
    Tertiary = 1,       // ثلاثي
    Other = 2  
}

export interface TreatmentPlant {
  id: number;
  number: string;
  name: string;
  location: string;
  designCapacity: number;
  commercialOperationDate: Date;
  technologyType: TreatmentType; // todo rename
  lifespan: number;
  latitude: number;
  longitude: number;

  // energyEfficiency: string; // كفاءة الطاقة
  energyEfficiencyApproval: File; // موافقة المركز السعودي لكفاءة الطاقة
  // nationalControlCenter: string; // المركز الوطني للرقابة
  environmentalComplianceApproval: File; // موافقة المركز الوطني للرقابة على الالتزام البيئي
  plantLandApprovalLicense: File; // رخصة الموافقة على موقع المحطة
  landPlan: File; // مخطط الأرض

  wastewaterTreatmentStatus: CompanyAssetStatus;

  // notMapped
  isDeleted: boolean;
}

export interface TreatmentPlantDto {
  id: number;
  number: string;
  name: string;
  location: string;
  designCapacity: number;
  commercialOperationDate: Date;
  technologyType: TreatmentType; // todo rename
  lifespan: number;
  latitude: number;
  longitude: number;

  energyEfficiencyApproval: string; // موافقة المركز السعودي لكفاءة الطاقة
  environmentalComplianceApproval: string; // موافقة المركز الوطني للرقابة على الالتزام البيئي
  plantLandApprovalLicense: string; // رخصة الموافقة على موقع المحطة
  landPlan: string; // مخطط الأرض

  wastewaterTreatmentStatus: CompanyAssetStatus;

  company: Company;
}

export interface TreatmentTypeOption {
  value: TreatmentType;
  stringId: string;
  label: string;
}

export const TREATMENT_TYPE_OPTIONS: TreatmentTypeOption[] = [
  { value: TreatmentType.Binary, stringId: 'Binary', label: en == 'en' ? 'Binary' : 'ثنائي' },
  { value: TreatmentType.Tertiary, stringId: 'Tertiary', label: en == 'en' ? 'Tertiary' : 'ثلاثي' },
  { value: TreatmentType.Other, stringId: 'Other', label: en == 'en' ? 'Other' : 'أخرى' },
];

export function getFriendlyTreatmentType(treatmentType: TreatmentType | undefined): string {
  const option = TREATMENT_TYPE_OPTIONS.find((opt) => opt.value === treatmentType);
  return option ? option.label : 'Unknown';
}
