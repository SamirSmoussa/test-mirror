// export enum LicenseServiceEnum {
//   StrategicWaterStorage = 1,
//   DesalinatedWaterDrinkingWells,
//   DesalinatedWaterProduction,
//   TransportableWater,
//   SewageCollection,
//   WaterDistribution,
//   TreatedSewageWater,
//   TreatedWaterDistribution
// }

// export enum LicenseServiceEnum2 {
//   WaterTrading = 1,
//   ProductionOfDesalinatedWater,
//   DistributePotableWater,
//   ProductionOfPurifiedWater,
//   StrategicWaterStorage,
//   DistributionOfDesalinatedAndPurifiedWater,
//   CollectingAndTransmittingOfSewageWastewater,
//   SewageTreatmentStation, 
//   TransportAndDistributionOfTreatedWater
// }

export enum LicenseServiceEnum {
  WaterTrading = 1, // المتاجرة بالمياه
  DesalinatedWater, // إنتاج المياه المحلاة // done
  PotableWater, // توزيع المياه الصالحة للشرب
  PurifiedWater, // إنتاج المياه المنقاة // done
  WaterStorage, // تخزين المياه الإستراتيجي // done
  WaterRetail, // توزيع المياه المحلاة والمنقاة
  SewageWastewater, // تجميع ونقل مياه الصرف الصحي
  WastewaterTreatment, // محطة معالجة مياه الصرف الصحي // done
  TreatedWater // نقل وتوزيع المياه المعالجة
}

export enum LicenseRequestStatus {
  New,
  /// الشؤون الفنية
  TechnicalAffairs,
  /// التعريفة والمقابل المالي
  TariffsAndFinancialCompensation,
  /// شؤون المستفيدين
  BeneficiariesAffairs,
  /// وكيل الوزارة للشؤون التنظيمية
  UndersecretaryForRegulatoryAffairs,
  Closed, // todo ro rename to closed
  Rejected,
  Draft
  
}

export enum CompanyAssetStatus {
  Unlicensed = 0,
  Licensed = 1,
  Expired = 2
}

export enum Action {
  Save,
  Send,
  Approve,
  Reject
}

export enum TankMaterial {
  Concrete = 1,
  Iron,
  Other
}

export enum ProjectPurpose {
  Self = 1,
  SelfAndSaleToOthers,
  SaleToOthers
}

export enum ContractType {
  DesalinatedWaterProduction = 1,
  SewageTreatment,
  WaterTransport,
  StrategicStorage
}

export enum ContractCurrentStatus {
  Operational = 1,
  UnderConstruction,
  UnderFinancialClosure
}

export enum WaterSource {
  Dam = 1,
  Well,
  Other
}

export enum PracticeType {
  Tanks = 1,
  Network
}

// Titles

export const TankMaterialTitles: { [key in TankMaterial]: { en: string; ar: string } } = {
  [TankMaterial.Concrete]: {
    en: 'Concrete',
    ar: 'خرسانة'
  },
  [TankMaterial.Iron]: {
    en: 'Iron',
    ar: 'حديد'
  },
  [TankMaterial.Other]: {
    en: 'Other',
    ar: 'أخرى'
  }
};

export const ProjectPurposeTitles: { [key in ProjectPurpose]: { en: string; ar: string } } = {
  [ProjectPurpose.Self]: {
    en: 'Self',
    ar: 'ذاتي'
  },
  [ProjectPurpose.SelfAndSaleToOthers]: {
    en: 'Self/Sale to Others',
    ar: 'ذاتي/البیع للغیر'
  },
  [ProjectPurpose.SaleToOthers]: {
    en: 'Sale to Others',
    ar: 'البیع للغیر'
  }
};

export const ContractTypeTitles: { [key in ContractType]: { en: string; ar: string } } = {
  [ContractType.DesalinatedWaterProduction]: {
    en: 'Desalinated Water Production',
    ar: 'إنتاج محلاة'
  },
  [ContractType.SewageTreatment]: {
    en: 'Sewage Treatment',
    ar: 'معالجة صرف صحي'
  },
  [ContractType.WaterTransport]: {
    en: 'Water Transport',
    ar: 'نقل المياه'
  },
  [ContractType.StrategicStorage]: {
    en: 'Strategic Storage',
    ar: 'الخزن الاستراتيجي'
  }
};

export const ContractCurrentStatusTitles: { [key in ContractCurrentStatus]: { en: string; ar: string } } = {
  [ContractCurrentStatus.Operational]: {
    en: 'Operational',
    ar: 'تشغيل'
  },
  [ContractCurrentStatus.UnderConstruction]: {
    en: 'Under Construction',
    ar: 'تحت الانشاء'
  },
  [ContractCurrentStatus.UnderFinancialClosure]: {
    en: 'Under Financial Closure',
    ar: 'تحت الاغلاق المالي'
  }
};

export const WaterSourceTitles: { [key in WaterSource]: { en: string; ar: string } } = {
  [WaterSource.Dam]: {
    en: 'Dam',
    ar: 'سد'
  },
  [WaterSource.Well]: {
    en: 'Well',
    ar: 'بئر'
  },
  [WaterSource.Other]: {
    en: 'Other',
    ar: 'اخرى'
  }
};

export const PracticeTypeTitles: { [key in PracticeType]: { en: string; ar: string } } = {
  [PracticeType.Tanks]: {
    en: 'Tanks',
    ar: 'صهاريج'
  },
  [PracticeType.Network]: {
    en: 'Network',
    ar: 'شبكة'
  }
};
