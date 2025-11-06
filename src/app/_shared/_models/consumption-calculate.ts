export interface CalculationResult {
  Monthly: Record<number, MonthlyBreakdown>;
  MonthlyBilling: Record<number, MonthlyBilling>;
  AvgBill: number;
  MaxMonth: number;
  MinMonth: number;
  AvgConsumption: number;
  SummerIncreasePercent: number;
  WinterDecreasePercent: number;
}

export interface MonthlyBreakdown {
  residence: number;
  greenLandscape: number;
  swimmingPool: number;
  openSpace: number;
  carWashing: number;
  total: number;
  days: number;
}

export interface MonthlyBilling {
  fixedCharges: number;
  variableWaterCharges: number;
  wastewaterCharges: number;
  totalBeforeVat: number;
  totalAfterVat: number;
  consumption: number;
}

export interface WaterInputModel {
  NumPeople: number;
  LandscapeArea: number;
  NumTrees: number;
  PoolDimensionsM?: number[];
  PoolChangeMonths?: string[];
  OpenSpaceArea: number;
  OpenSpaceWashFreq: number;
  NumCars: number;
  CarWashFreq: number;
  MeterSize: number;
}

export interface WaterPayloadFlat{
    NumPeople: number,
    NumCars: number,
    CarWashFreq: number
}
