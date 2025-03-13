import { ILocalizedItem } from "./ILocalizedItem.interface";

export interface IInvestmentitem {
  id: number;
  title: ILocalizedItem;
  breif: ILocalizedItem;
  properties: ILocalizedItem[];
  img: string;
  ksa2023: ILocalizedItem;
  ksaCAGR: ILocalizedItem;
  ksa2033: ILocalizedItem;
  ME2023: ILocalizedItem;
  MECAGR: ILocalizedItem;
  ME2033: ILocalizedItem;
  annualIncome2023: ILocalizedItem;
  annualIncome2033: ILocalizedItem;
  annualIncometext: ILocalizedItem;
  maxLimit2023: ILocalizedItem;
  maxLimit2033: ILocalizedItem;
  maxLimitText: ILocalizedItem;
  capitalInvest: ILocalizedItem;
  currentNetValue: ILocalizedItem;
  imports: ILocalizedItem;
  totalInput: ILocalizedItem;
  oppertunities: ILocalizedItem;
  governmentalIncome: ILocalizedItem;

}