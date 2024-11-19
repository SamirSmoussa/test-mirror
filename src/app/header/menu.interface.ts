// menu.interface.ts
export interface MenuItem {
  en: string;
  ar: string;
  items?: MenuItem[];
  title?: {
    en: string;
    ar: string;
  };
}
