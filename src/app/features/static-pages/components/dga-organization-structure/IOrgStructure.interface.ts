import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';

export interface IOrgStructure {
  leftItem: IStructureItem;
  rightItem: IStructureItem;
}

export interface IStructureItem {
  title: ILocalizedItem;
  hasBackground?: boolean;
  isBorderDashed?: boolean;
}

export interface IStructureKey {
  title: ILocalizedItem;
  addedClass: string;
}
