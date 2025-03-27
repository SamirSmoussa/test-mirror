import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';

export interface ICommunicationChannel {
  title: ILocalizedItem;
  icon: string;
  content?: ILocalizedItem;
  link?: {
    title: ILocalizedItem;
    url: string;
  };
  action?: 'call' | 'email' | 'twitter' | 'map';
}
interface ILink {
  title: ILocalizedItem;
  url?: string;
}
