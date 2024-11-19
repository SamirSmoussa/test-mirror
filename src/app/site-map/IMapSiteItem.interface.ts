import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';

export interface IMapSiteItem {
  title: ILocalizedItem;
  data: {
    content: ILocalizedItem;
    link?: string;
  }[];
}