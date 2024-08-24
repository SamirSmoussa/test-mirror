import { Company } from './company';
import { Contract, ContractDto } from './contract';
import { LicenseRequestStatusHistoryDto } from './license-request-status-history';

// models/form.model.ts
export interface LicenseRequest {
  // Common Fields
  projectName: string; // اسم المشروع/المرفق
  location: string; // الموقع (مدن السعودية)
  technologyType: string; // نوع التقنية المستخدمة
  designCapacity: number; // القدرة التصميمية (يوم/م³)
  tradeCertificate: File; // صورة من شهادة السجل التجاري
  ownershipStructure: File; // هيكل الملكية وحصص الملاك
  landBuildingPlan: File; // مخطط للأرض والمباني
  landBuildingOwnership: File; // سند حيازة الأراضي والمباني
  investmentAmount: File; // مبلغ الاستثمار للمشروع/المرفق
  energyEfficiencyApproval: File; // موافقة المركز السعودي لكفاءة الطاقة
  environmentalComplianceApproval: File; // موافقة المركز الوطني للرقابة على الالتزام البيئي
  waterTestReport: File; // تقرير بنتائج فحص المياه المنتجة
  applicationData: File; // استيفاء البيانات في نموذج الطلب
  accountingStandard: File; // النظام/المعيار المحاسبي المتبع
  financialStatements: File; // القوائم المالية لآخر ثلاث سنوات
  waterServiceStatement: File; // بيان بأنشطة خدمات المياه الأخرى
  nationalAddress: File; // العنوان الوطني
  anotherWaterTestReport: File; // تقرير بنتائج فحص المياه المنتجة
  securitySurveillanceCamerasComplianceCertificate: File; // شهادة استيفاء متطلبات تركيب أجهزة كاميرات المراقبة الأمنية

  // projectPurpose: string; // أغراض استخدام المشروع/المرفق
  projectPurpose: number; // أغراض استخدام المشروع/المرفق // enum

  // License Specific Fields

  // unit Storage
  storageUnitJson?: string;

  // production plant
  productionPlantJson?: string;

  // treatment plant
  treatmentPlantJson?: string;

  // Water Production License
  waterSource?: number; // مصدر المياه
  stationLifespan?: number; // كمية الإنتاج التصميمية (يوم/م³)
  commercialOperationDate?: Date; // تاريخ التشغيل التجاري // date

  designProductionCapacity?: number; // كمية الإنتاج التصميمية (يوم/م³)

  // Project Information (Common to several models)
  unitNumber?: number; // رقم الوحدة
  projectType?: string; // نوعها
  constructionCompany?: number; // الشركة المنشئة للمشروع
  membraneManufacturerDate?: Date; // الشركة المصنعة لأغشية التناضح العكسي
  operationStartDate?: Date; // تاريخ بداية التشغيل
  unitLifespan?: number; // العمر الافتراضي للوحدة
  maxProductionCapacity?: number; // كمية الإنتاج القصوى (يوم/م³)

  // Treatment Information (Common to several models)
  // treatmentType?: string; // نوع المعالجة (ثنائي، ثلاثي، أخرى)
  treatmentType?: number; // نوع المعالجة (ثنائي، ثلاثي، أخرى) // enum

  // Transmission Line Information (Common to several models)
  lineNumber?: number; // رقم الخط الناقل
  lineName?: string; // اسم الخط الناقل
  connectionPoints?: string; // نقطتي الربط
  lineLength?: number; // طول خط النقل (كم)
  lineLifespan?: number; // العمر الافتراضي لخط النقل

  // Collection Network Information (Common to several models)
  practiceType?: number; // نوع الممارسة
  networkNumber?: number; // رقم شبكة الجميع
  networkName?: string; // اسم شبكة التجميع
  networkLength?: number; // أطول خطوط شبكة التجميع (كم)
  networkLinesLifespan?: number; // العمر الافتراضي لخطوط الشبكة

  // // Storage Information (Common to several models)
  // strategicStorageUnitName?: string; // اسم التخزين الاستراتيجي
  // tankMaterial?: string; // نوع الخزان (خرسانة، حديد، أخرى)

  // Distribution Network Information (Common to several models)
  distributionNetworkNumber?: number; // رقم شبكة التوزيع
  distributionNetworkName?: string; // اسم شبكة التوزيع
  distributionNetworkLength?: number; // أطول خطوط شبكة التوزيع (كم)

  //
  createdDate: Date;
  requestDate: Date;

  licenseServiceId: number;
  licenseServiceName: string;
  licenseServiceNameAr: string;
  actionId: number;

  companyId: number;
  company: Company;
  contracts?: Contract[];
  licenseRequestStatusHistories: LicenseRequestStatusHistoryDto[];
}

export interface LicenseRequestDto {
  // Common Fields
  id: number;
  projectName: string; // اسم المشروع/المرفق
  location: string; // الموقع (مدن السعودية)
  technologyType: string; // نوع التقنية المستخدمة
  designCapacity: number; // القدرة التصميمية (يوم/م³)
  tradeCertificate: string; // صورة من شهادة السجل التجاري
  ownershipStructure: string; // هيكل الملكية وحصص الملاك
  landBuildingPlan: string; // مخطط للأرض والمباني
  landBuildingOwnership: string; // سند حيازة الأراضي والمباني
  investmentAmount: string; // مبلغ الاستثمار للمشروع/المرفق
  energyEfficiencyApproval: string; // موافقة المركز السعودي لكفاءة الطاقة
  environmentalComplianceApproval: string; // موافقة المركز الوطني للرقابة على الالتزام البيئي
  waterTestReport: string; // تقرير بنتائج فحص المياه المنتجة
  applicationData: string; // استيفاء البيانات في نموذج الطلب
  accountingStandard: string; // النظام/المعيار المحاسبي المتبع
  financialStatements: string; // القوائم المالية لآخر ثلاث سنوات
  waterServiceStatement: string; // بيان بأنشطة خدمات المياه الأخرى
  nationalAddress: string; // العنوان الوطني
  // projectPurpose: string; // أغراض استخدام المشروع/المرفق
  projectPurpose: number; // أغراض استخدام المشروع/المرفق // enum
  anotherWaterTestReport: string; // تقرير بنتائج فحص المياه المنتجة
  securitySurveillanceCamerasComplianceCertificate: string; // شهادة استيفاء متطلبات تركيب أجهزة كاميرات المراقبة الأمنية

  // License Specific Fields

  // Trading Information
  contractType?: number; // نوع العقد
  contractCurrentStatus?: number; // الوضع الحالي للعقد
  contractDuration?: number; // مدة العقد
  city?: string; // المدينة
  contractedQuantity?: string; // الكمية المتعاقد عليها

  // unit Storage
  storageUnitJson?: string;

  // production plant
  productionPlantJson?: string;

  // treatment plant
  treatmentPlantJson?: string;

  // Water Production License
  waterSource?: number; // مصدر المياه
  stationLifespan?: number; // كمية الإنتاج التصميمية (يوم/م³)
  commercialOperationDate?: Date; // تاريخ التشغيل التجاري // date
  designProductionCapacity?: number; // كمية الإنتاج التصميمية (يوم/م³)

  // Project Information (Common to several models)
  unitNumber?: number; // رقم الوحدة
  projectType?: string; // نوعها
  constructionCompany?: number; // الشركة المنشئة للمشروع
  membraneManufacturerDate?: Date; // الشركة المصنعة لأغشية التناضح العكسي
  operationStartDate?: Date; // تاريخ بداية التشغيل
  unitLifespan?: number; // العمر الافتراضي للوحدة
  maxProductionCapacity?: number; // كمية الإنتاج القصوى (يوم/م³)

  // Treatment Information (Common to several models)
  treatmentType?: string; // نوع المعالجة (ثنائي، ثلاثي، أخرى)
  // treatmentType?: number; // نوع المعالجة (ثنائي، ثلاثي، أخرى) // enum

  // Transmission Line Information (Common to several models)
  lineNumber?: number; // رقم الخط الناقل
  lineName?: string; // اسم الخط الناقل
  connectionPoints?: string; // نقطتي الربط
  lineLength?: number; // طول خط النقل (كم)
  lineLifespan?: number; // العمر الافتراضي لخط النقل

  // Collection Network Information (Common to several models)
  practiceType?: number; // نوع الممارسة
  networkNumber?: number; // رقم شبكة الجميع
  networkName?: string; // اسم شبكة التجميع
  networkLength?: number; // أطول خطوط شبكة التجميع (كم)
  networkLinesLifespan?: number; // العمر الافتراضي لخطوط الشبكة

  // // Storage Information (Common to several models)
  // strategicStorageUnitName?: string; // اسم التخزين الاستراتيجي
  // tankMaterial?: string; // نوع الخزان (خرسانة، حديد، أخرى)

  // Distribution Network Information (Common to several models)
  distributionNetworkNumber?: number; // رقم شبكة التوزيع
  distributionNetworkName?: string; // اسم شبكة التوزيع
  distributionNetworkLength?: number; // أطول خطوط شبكة التوزيع (كم)

  //
  createdDate: Date;
  requestDate: Date;

  licenseServiceId: number;
  licenseServiceName: string;
  licenseServiceNameAr: string;
  statusId: number;
  actionId: number;

  companyId: number;
  company: Company;
  contracts?: ContractDto[]; // Add this line
  licenseRequestStatusHistories: LicenseRequestStatusHistoryDto[];
}

export interface CheckLicenseRequestDto {
  companyId: number;
  licenseServiceId: number;
}

export interface LicenseRequestResponseDto {
  isEligible: boolean;
  messageEn: string;
  messageAr: string;
  hasActiveRequest: boolean;
  hasActiveLicense: boolean;
}
