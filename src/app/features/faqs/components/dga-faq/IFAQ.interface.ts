import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';

export interface IFAQ {
  category: string;
  question: ILocalizedItem;
  answer: ILocalizedItem;
}
