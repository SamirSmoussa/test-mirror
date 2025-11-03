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
  Residence: number;
  GreenLandscape: number;
  SwimmingPool: number;
  OpenSpace: number;
  CarWashing: number;
  Total: number;
  Days: number;
}

export interface MonthlyBilling {
  FixedCharges: number;
  VariableWaterCharges: number;
  WastewaterCharges: number;
  TotalBeforeVat: number;
  TotalAfterVat: number;
  Consumption: number;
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
