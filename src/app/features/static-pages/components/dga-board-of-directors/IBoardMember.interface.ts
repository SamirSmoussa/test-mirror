import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';

export interface IBoardMember {
  name: ILocalizedItem;
  title: ILocalizedItem;
  role: ILocalizedItem;
  image: string;
  biography: ILocalizedItem;
}
