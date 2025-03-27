import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';

export interface IOperations {
  title: ILocalizedItem;
  logos: string[];
  extraLogo?: string;

}
