import { ILocalizedItem } from '../../_models/ILocalizedItem.interface';

export interface IPreviousRoutes {
  title: ILocalizedItem;
  link?: ILink;
}

export interface ILink {
  path: string;
  fragment?: string;
}
