import { Company } from './company';
import { CompanyAssetStatus } from './enums';

let en = $localize`:@@en:en`;

// Enum for TankType
export enum TankType {
  Concrete = 0,
  Steel = 1,
  Other = 2,
}

// Enum for Sector
export enum Sector {
  Central = 0,
  Northern = 1,
  Southern = 2,
  Northwestern = 3,
  Western = 4,
  Eastern = 5,
}

export interface StrategicStorageUnit {
  id: number;
  name: string;
  location: string;
  tankType: TankType;
  designCapacity: number;
  sector: Sector;
  commercialOperationDate: Date;
  lifespan: number;
  manufacturer: string;
  status: CompanyAssetStatus;

  latitude: number;
  longitude: number;

  company: Company;

  // notMapped
  isDeleted: boolean;
}

export interface TankTypeOption {
  value: TankType;
  stringId: string;
  label: string;
}

export interface SectorOption {
  value: Sector;
  stringId: string;
  label: string;
}

export const TANK_TYPE_OPTIONS: TankTypeOption[] = [
  { value: TankType.Concrete, stringId: 'Concrete', label: en == 'en' ? 'Concrete' : 'خرسانة' },
  { value: TankType.Steel, stringId: 'Steel', label: en == 'en' ? 'Steel' : 'حديد' },
  { value: TankType.Other, stringId: 'Other', label: en == 'en' ? 'Other' : 'أخرى' },
];

export const SECTOR_OPTIONS: SectorOption[] = [
  { value: Sector.Central, stringId: 'Central', label: en == 'en' ? 'Central' : 'الأوسط' },
  { value: Sector.Northern, stringId: 'Northern', label: en == 'en' ? 'Northern' : 'الشمالي' },
  { value: Sector.Southern, stringId: 'Southern', label: en == 'en' ? 'Southern' : 'الجنوبي' },
  {
    value: Sector.Northwestern,
    stringId: 'Northwestern',
    label: en == 'en' ? 'Northwestern' : 'الشمالي الغربي',
  },
  { value: Sector.Western, stringId: 'Western', label: en == 'en' ? 'Western' : 'الغربي' },
  { value: Sector.Eastern, stringId: 'Eastern', label: en == 'en' ? 'Eastern' : 'الشرقي' },
];

export function getFriendlyTankType(tankType: TankType | undefined): string {
  const option = TANK_TYPE_OPTIONS.find((opt) => opt.value === tankType);
  return option ? option.label : 'Unknown';
}

export function getFriendlySector(sector: Sector | undefined): string {
  const option = SECTOR_OPTIONS.find((opt) => opt.value === sector);
  return option ? option.label : 'Unknown';
}
