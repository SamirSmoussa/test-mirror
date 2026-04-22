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
export interface ICardWithImageOnly {
  img: string;
  urlEn: string;
  urlAr: string;
}
export interface ICardWithTextContentOnly {
  title: ILocalizedItem;
  content: ILocalizedItem;
  icon: string;
  iconBgColor: string;
}
