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

export interface IAddressNew {
  iSO3166_2_lvl4?: string; // maxLength: 10
  country_code?: string; // maxLength: 2
  postcode?: string; // required, maxLength: 10, regex: /^[A-Za-z0-9\s-]{3,10}$/
  city?: string; // maxLength: 100
  country?: string; // maxLength: 100
  province?: string; // maxLength: 100
  road?: string; // maxLength: 200
  state?: string; // maxLength: 100
  suburb?: string; // maxLength: 100
  residential?: string; // maxLength: 100
  municipality?: string; // maxLength: 100
  industrial?: string; // maxLength: 100
  neighbourhood?: string; // maxLength: 100
  fullAddressText?: string; // maxLength: 400
}

export interface ILocationAddress {
  latitude: number; // required, range: -90 to 90
  longitude: number; // required, range: -180 to 180
  addressEn: IAddressNew;
  addressAr: IAddressNew;
}

export interface LocationAddressDto {
  iSO3166_2_lvl4?: string;  // maxLength: 10
  cityEn?: string;          // maxLength: 100
  cityAr?: string;          // maxLength: 100
  countryEn?: string;       // maxLength: 100
  countryAr?: string;       // maxLength: 100
  country_code?: string;    // maxLength: 2
  postcode?: string;         //  maxLength: 10, regex: /^[A-Za-z0-9\s-]{3,10}$/
  provinceEn?: string;      // maxLength: 100
  provinceAr?: string;      // maxLength: 100
  roadEn?: string;          // maxLength: 200
  roadAr?: string;          // maxLength: 200
  stateEn?: string;         // maxLength: 100
  stateAr?: string;         // maxLength: 100
  suburbEn?: string;        // maxLength: 100
  suburbAr?: string;        // maxLength: 100
  residentialEn?: string;   // maxLength: 100
  residentialAr?: string;   // maxLength: 100
  municipalityEn?: string;  // maxLength: 100
  municipalityAr?: string;  // maxLength: 100
  industrialEn?: string;    // maxLength: 100
  industrialAr?: string;    // maxLength: 100
  neighbourhoodEn?: string; // maxLength: 100
  neighbourhoodAr?: string; // maxLength: 100
  latitude: number;         // required, range: -90 to 90
  longitude: number;        // required, range: -180 to 180
  locationDescription?: string; // maxLength: 200
  fullAddressTextEn?: string;  // maxLength: 400
  fullAddressTextAr?: string;  // maxLength: 400
 }