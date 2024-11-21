import { ILocalizedItem } from '../../_models/ILocalizedItem.interface';

export interface ICard {
  title: ILocalizedItem;
  content: ILocalizedItem;
  imageUrl: string;
}
