export interface IAddress {
  ISO3166_2_lvl4?: string; // Example: "SA-01"
  city?: string; // Example: "الرياض"
  country?: string; // Example: "السعودية"
  country_code?: string; // Example: "sa"
  postcode?: string; // Example: "12844"
  province?: string; // Example: "محافظة الرياض"
  road?: string; // Example: "الملك فيصل بن عبدالعزيز"
  state?: string; // Example: "منطقة الرياض"
  suburb?: string; // Example: "الفوطة"
  neighbourhood?: string; // Example: "الفوطة"
  municipality?: string; // Example: "الفوطة"
}
export interface ILocation {
  latitude: number;
  longitude: number;
  address: IAddress;
  locationDisplayName: string;
}
