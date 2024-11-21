import { ILocalizedItem } from "./ILocalizedItem.interface";

export interface ICardWithList {
  title: ILocalizedItem;
  list: ILocalizedItem[];
  img: string;
}
export interface ICardWithContent {
  title: ILocalizedItem;
  content: ILocalizedItem;
  img: string;
}
