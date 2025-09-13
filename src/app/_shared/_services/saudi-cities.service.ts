import { Injectable } from '@angular/core';


export interface SaudiCity {
  code: string;
  nameEn: string;
  nameAr: string;
  provinceCode: string;
}

export interface SaudiProvince {
  code: string;
  nameEn: string;
  nameAr: string;
  regionCode: string;
}

export interface SaudiRegion {
  code: string;
  nameEn: string;
  nameAr: string;
}

@Injectable({
  providedIn: 'root',
})
export class SaudiCitiesService {
  private regions: SaudiRegion[] = [
    { code: 'C', nameEn: 'Central Region', nameAr: 'المنطقة الوسطى' },
    { code: 'W', nameEn: 'Western Region', nameAr: 'المنطقة الغربية' },
    { code: 'E', nameEn: 'Eastern Region', nameAr: 'المنطقة الشرقية' },
    { code: 'N', nameEn: 'Northern Region', nameAr: 'المنطقة الشمالية' },
    { code: 'S', nameEn: 'Southern Region', nameAr: 'المنطقة الجنوبية' },
  ];

  private provinces: SaudiProvince[] = [
    { code: 'RD', nameEn: 'Riyadh', nameAr: 'الرياض', regionCode: 'C' },
    { code: 'QS', nameEn: 'Al-Qassim', nameAr: 'القصيم', regionCode: 'C' },
    { code: 'MK', nameEn: 'Makkah', nameAr: 'مكة المكرمة', regionCode: 'W' },
    {
      code: 'MD',
      nameEn: 'Madinah',
      nameAr: 'المدينة المنورة',
      regionCode: 'W',
    },
    {
      code: 'EP',
      nameEn: 'Eastern Province',
      nameAr: 'المنطقة الشرقية',
      regionCode: 'E',
    },
    { code: 'TB', nameEn: 'Tabuk', nameAr: 'تبوك', regionCode: 'N' },
    { code: 'HA', nameEn: "Ha'il", nameAr: 'حائل', regionCode: 'N' },
    {
      code: 'NB',
      nameEn: 'Northern Borders',
      nameAr: 'الحدود الشمالية',
      regionCode: 'N',
    },
    { code: 'JF', nameEn: 'Al-Jawf', nameAr: 'الجوف', regionCode: 'N' },
    { code: 'AS', nameEn: 'Asir', nameAr: 'عسير', regionCode: 'S' },
    { code: 'JZ', nameEn: 'Jazan', nameAr: 'جازان', regionCode: 'S' },
    { code: 'NJ', nameEn: 'Najran', nameAr: 'نجران', regionCode: 'S' },
    { code: 'BH', nameEn: 'Al Bahah', nameAr: 'الباحة', regionCode: 'S' },
  ];

  private cities: SaudiCity[] = [
    // Riyadh Province (RD)
    { code: 'RUH', nameEn: 'Riyadh', nameAr: 'الرياض', provinceCode: 'RD' },
    { code: 'DWD', nameEn: 'Dawadmi', nameAr: 'الدوادمي', provinceCode: 'RD' },
    { code: 'MJM', nameEn: 'Al Majma\'ah', nameAr: 'المجمعة', provinceCode: 'RD' },
    { code: 'SHQ', nameEn: 'Shaqra', nameAr: 'شقراء', provinceCode: 'RD' },
    { code: 'ZLF', nameEn: 'Zulfi', nameAr: 'الزلفي', provinceCode: 'RD' },
    { code: 'HTB', nameEn: 'Hotat Bani Tamim', nameAr: 'حوطة بني تميم', provinceCode: 'RD' },
    { code: 'DIL', nameEn: 'Ad-Dilam', nameAr: 'الدلم', provinceCode: 'RD' },
    { code: 'HRQ', nameEn: 'Al-Hareeq', nameAr: 'الحريق', provinceCode: 'RD' },
    { code: 'DIR', nameEn: 'Diriyah', nameAr: 'الدرعية', provinceCode: 'RD' },
    { code: 'HRM', nameEn: 'Harmah', nameAr: 'حرمة', provinceCode: 'RD' },
    { code: 'MZH', nameEn: 'Muzahmiyya', nameAr: 'المزاحمية', provinceCode: 'RD' },
    { code: 'HWS', nameEn: 'Hautat Sudair', nameAr: 'حوطة سدير', provinceCode: 'RD' },
    { code: 'DRM', nameEn: 'Dhurma', nameAr: 'ضرما', provinceCode: 'RD' },
    //newly added cities
    { code: 'KHA', nameEn: 'Al Kharj', nameAr: 'الخرج', provinceCode: 'RD' },
    { code: 'WAD', nameEn: 'Wadil-Dawaser', nameAr: 'وادي الدواسر', provinceCode: 'RD' },
    { code: 'QUE', nameEn: 'Al-Queyah', nameAr: 'القويعية', provinceCode: 'RD' },
    { code: 'AFJ', nameEn: 'Al-Aflaj', nameAr: 'الافلاج', provinceCode: 'RD' },
    { code: 'AFF', nameEn: 'Afeef', nameAr: 'عفيف', provinceCode: 'RD' },
    { code: 'SEL', nameEn: 'Al-Selail', nameAr: 'السليل', provinceCode: 'RD' },
    { code: 'RUM', nameEn: 'Rumah', nameAr: 'رماح', provinceCode: 'RD' },
    { code: 'THA', nameEn: 'Thadeg', nameAr: 'ثادق', provinceCode: 'RD' },
    { code: 'HMA', nameEn: 'Huraimelaa', nameAr: 'حريملاء', provinceCode: 'RD' },
    { code: 'GAT', nameEn: 'Al-Gatt', nameAr: 'الغاط', provinceCode: 'RD' },
 
    // Makkah Province (MK)
    { code: 'MKH', nameEn: 'Mecca', nameAr: 'مكة المكرمة', provinceCode: 'MK' },
    { code: 'JED', nameEn: 'Jeddah', nameAr: 'جدة', provinceCode: 'MK' },
    { code: 'TAF', nameEn: 'Taif', nameAr: 'الطائف', provinceCode: 'MK' },
    { code: 'LTH', nameEn: 'Al Lith', nameAr: 'الليث', provinceCode: 'MK' },
    { code: 'QNF', nameEn: 'Al Qunfudhah', nameAr: 'القنفذة', provinceCode: 'MK' },
    { code: 'RBG', nameEn: 'Rabigh', nameAr: 'رابغ', provinceCode: 'MK' },
    { code: 'KEC', nameEn: 'King Abdullah Economic City', nameAr: 'مدينة الملك عبد الله الاقتصادية', provinceCode: 'MK' },
    //newly added cities
    { code: 'JAM', nameEn: 'Al-Jammom', nameAr: 'الجموم', provinceCode: 'MK' },
    { code: 'KLS', nameEn: 'Khulais', nameAr: 'الخليص', provinceCode: 'MK' },
    { code: 'KAM', nameEn: 'Al-Kamel', nameAr: 'الكامل', provinceCode: 'MK' },
    { code: 'KRM', nameEn: 'Al-Khurma', nameAr: 'الخرمة', provinceCode: 'MK' },
    { code: 'RAN', nameEn: 'Ranya', nameAr: 'رنية', provinceCode: 'MK' },
    { code: 'TUR', nameEn: 'Turba', nameAr: 'تربة', provinceCode: 'MK' },
    { code: 'MUW', nameEn: 'Al-Muwayh', nameAr: 'المويه', provinceCode: 'MK' },
    { code: 'MAY', nameEn: 'Al-Maysan', nameAr: 'ميسان', provinceCode: 'MK' },
    { code: 'UDM', nameEn: 'Al-\'Udhaym', nameAr: 'أضم', provinceCode: 'MK' },
    { code: 'ARD', nameEn: 'Al-\'Ardhiyat', nameAr: 'العرضيات', provinceCode: 'MK' },
    { code: 'BHR', nameEn: 'Bahr', nameAr: 'بحرة', provinceCode: 'MK' },

    // Madinah Province (MD)
    { code: 'MED', nameEn: 'Medina', nameAr: 'المدينة المنورة', provinceCode: 'MD' },
    { code: 'YNB', nameEn: 'Yanbu', nameAr: 'ينبع', provinceCode: 'MD' },
    { code: 'BDR', nameEn: 'Badr', nameAr: 'بدر', provinceCode: 'MD' },
    { code: 'ULA', nameEn: 'Al-Ula', nameAr: 'العلا', provinceCode: 'MD' },
    { code: 'MDB', nameEn: 'Mahd adh Dhahab', nameAr: 'مهد الذهب', provinceCode: 'MD' },
    //newly added cities
    { code: 'KBR', nameEn: 'Khaibar', nameAr: 'خيبر', provinceCode: 'MD' },
    { code: 'HAN', nameEn: 'Al-Hannakiyah', nameAr: 'الحناكية', provinceCode: 'MD' },
    { code: 'AYS', nameEn: 'Al-Ais', nameAr: 'العيص', provinceCode: 'MD' },
    { code: 'FRA', nameEn: 'Wadi Al-Fara', nameAr: 'وادي الفرع', provinceCode: 'MD' },

    // Eastern Province (EP)
    { code: 'DMM', nameEn: 'Dammam', nameAr: 'الدمام', provinceCode: 'EP' },
    { code: 'ASA', nameEn: 'Al-Ahsa', nameAr: 'الأحساء', provinceCode: 'EP' },
    { code: 'KHB', nameEn: 'Khobar', nameAr: 'الخبر', provinceCode: 'EP' },
    { code: 'JBL', nameEn: 'Jubail', nameAr: 'الجبيل', provinceCode: 'EP' },
    { code: 'HFB', nameEn: 'Hafr Al-Batin', nameAr: 'حفر الباطن', provinceCode: 'EP' },
    { code: 'QTF', nameEn: 'Qatif', nameAr: 'القطيف', provinceCode: 'EP' },
    { code: 'RST', nameEn: 'Ras Tanura', nameAr: 'رأس تنورة', provinceCode: 'EP' },
    { code: 'KFJ', nameEn: 'Khafji', nameAr: 'الخفجي', provinceCode: 'EP' },
    { code: 'AOD', nameEn: "Alo'daid", nameAr: 'العديد', provinceCode: 'EP' },
    { code: 'ATA', nameEn: 'Abqaiq', nameAr: 'ابقيق', provinceCode: 'EP' },
    { code: 'NAI', nameEn: 'Nairyah', nameAr: 'النعيرية', provinceCode: 'EP' },
    { code: 'QRA', nameEn: 'Qarya Al Olaya', nameAr: 'قرية العليا', provinceCode: 'EP' },
    { code: 'BYD', nameEn: 'Baithah', nameAr: 'البيضاء', provinceCode: 'EP' },

    // Al-Qassim Province (QS)
    { code: 'BRD', nameEn: 'Buraydah', nameAr: 'بريدة', provinceCode: 'QS' },
    { code: 'UNZ', nameEn: 'Unaizah', nameAr: 'عنيزة', provinceCode: 'QS' },
    { code: 'RSS', nameEn: 'Ar Rass', nameAr: 'الرس', provinceCode: 'QS' },
    { code: 'BKR', nameEn: 'Al Bukayriyah', nameAr: 'البكيرية', provinceCode: 'QS' },
    { code: 'MDN', nameEn: 'Al Midhnab', nameAr: 'المذنب', provinceCode: 'QS' },
    { code: 'BDA', nameEn: 'Al Badaya', nameAr: 'البدائع', provinceCode: 'QS' },
    { code: 'ASH', nameEn: 'Al Asyah', nameAr: 'الأسياح', provinceCode: 'QS' },
    { code: 'BNH', nameEn: 'An Nabhaniyah', nameAr: 'النبهانية', provinceCode: 'QS' },
    { code: 'AHS', nameEn: 'Ash Shimasiyah', nameAr: 'الشماسية', provinceCode: 'QS' },
    { code: 'AUY', nameEn: 'Uyun Al Jawa', nameAr: 'عيون الجواء', provinceCode: 'QS' },
    { code: 'RKH', nameEn: 'Riyadh Al Khabra', nameAr: 'رياض الخبراء', provinceCode: 'QS' },
    { code: 'UGF', nameEn: 'Uglat Asugoor', nameAr: 'عقلة الصقور', provinceCode: 'QS' },
    { code: 'DHR', nameEn: 'Dariyah', nameAr: 'ضريه', provinceCode: 'QS' },
    //newly added cities
    { code: 'ABN', nameEn: 'Abanat', nameAr: 'أبانات', provinceCode: 'QS' },   

    // Asir Province (AS)
    { code: 'ABH', nameEn: 'Abha', nameAr: 'أبها', provinceCode: 'AS' },
    { code: 'KMS', nameEn: 'Khamis Mushait', nameAr: 'خميس مشيط', provinceCode: 'AS' },
    { code: 'NMS', nameEn: 'Al-Namas', nameAr: 'النماص', provinceCode: 'AS' },
    { code: 'BHH', nameEn: 'Bisha', nameAr: 'بيشة', provinceCode: 'AS' },
    { code: 'MHY', nameEn: 'Mahayil', nameAr: 'محايل', provinceCode: 'AS' },
    { code: 'TGH', nameEn: 'Tathlith', nameAr: 'تثليث', provinceCode: 'AS' },
    { code: 'TJN', nameEn: 'Tuhayat Janub', nameAr: 'ظهران الجنوب', provinceCode: 'AS' },
    { code: 'SRB', nameEn: 'Sarat Abidah', nameAr: 'سراة عبيدة', provinceCode: 'AS' },
    { code: 'RGJ', nameEn: 'Rijal Almaa', nameAr: 'رجال المع', provinceCode: 'AS' },
    { code: 'BLQ', nameEn: 'Balqarn', nameAr: 'بلقرن', provinceCode: 'AS' },
    { code: 'AHJ', nameEn: 'Ahad Rufaida', nameAr: 'أحد رفيدة', provinceCode: 'AS' },
    { code: 'MJR', nameEn: 'Al-Majardah', nameAr: 'المجاردة', provinceCode: 'AS' },
    { code: 'BRK', nameEn: 'Al-Birk', nameAr: 'البرك', provinceCode: 'AS' },
    { code: 'BRQ', nameEn: 'Bareq', nameAr: 'بارق', provinceCode: 'AS' },
    { code: 'TNM', nameEn: 'Tanuma', nameAr: 'تنومة', provinceCode: 'AS' },
    { code: 'HRJ', nameEn: 'Al-Harajah', nameAr: 'الحرجة', provinceCode: 'AS' },
    { code: 'TRY', nameEn: 'Tareeb', nameAr: 'طريب', provinceCode: 'AS' },
    { code: 'AMW', nameEn: 'Al-Awa', nameAr: 'الامواه', provinceCode: 'AS' },
    //newly added cities
    { code: 'FSH', nameEn: 'Al-Farshah', nameAr: 'الفرشة', provinceCode: 'AS' },

    // Tabuk Province (TB)
    { code: 'TBK', nameEn: 'Tabuk', nameAr: 'تبوك', provinceCode: 'TB' },
    { code: 'WJH', nameEn: 'Al Wajh', nameAr: 'الوجه', provinceCode: 'TB' },
    { code: 'DBA', nameEn: 'Duba', nameAr: 'ضباء', provinceCode: 'TB' },
    { code: 'TYM', nameEn: 'Tayma', nameAr: 'تيماء', provinceCode: 'TB' },
    { code: 'MLH', nameEn: 'Al Muwailih', nameAr: 'أملج', provinceCode: 'TB' },
    { code: 'HQL', nameEn: 'Haql', nameAr: 'حقل', provinceCode: 'TB' },
    { code: 'ABD', nameEn: 'Al Bada', nameAr: 'البدع', provinceCode: 'TB' },

    // Ha'il Province (HA)
    { code: 'HAL', nameEn: "Ha'il", nameAr: 'حائل', provinceCode: 'HA' },
    { code: 'BQA', nameEn: 'Baqa', nameAr: 'بقعاء', provinceCode: 'HA' },
    { code: 'GZL', nameEn: 'Al-Ghazalah', nameAr: 'الغزالة', provinceCode: 'HA' },
    { code: 'SHN', nameEn: 'Ash Shinan', nameAr: 'الشنان', provinceCode: 'HA' },
    { code: 'HAT', nameEn: 'Al Hait', nameAr: 'الحائط', provinceCode: 'HA' },
    { code: 'SLM', nameEn: 'As Sulaymi', nameAr: 'السليمي', provinceCode: 'HA' },
    { code: 'SHM', nameEn: 'Ash Shamli', nameAr: 'الشملي', provinceCode: 'HA' },
    { code: 'MFW', nameEn: 'Moqaq', nameAr: 'موقق', provinceCode: 'HA' },
    { code: 'SMR', nameEn: 'Samra', nameAr: 'سميراء', provinceCode: 'HA' },

    // Northern Borders Province (NB)
    { code: 'ARR', nameEn: 'Arar', nameAr: 'عرعر', provinceCode: 'NB' },
    { code: 'RFH', nameEn: 'Rafha', nameAr: 'رفحاء', provinceCode: 'NB' },
    { code: 'TRF', nameEn: 'Turaif', nameAr: 'طريف', provinceCode: 'NB' },
    { code: 'AWQ', nameEn: 'Al Uwayqilah', nameAr: 'العويقلية', provinceCode: 'NB' },

    // Jazan Province (JZ)
    { code: 'JZN', nameEn: 'Jizan', nameAr: 'جازان', provinceCode: 'JZ' },
    { code: 'SBY', nameEn: 'Sabya', nameAr: 'صبيا', provinceCode: 'JZ' },
    { code: 'BSH', nameEn: 'Baish', nameAr: 'بيش', provinceCode: 'JZ' },
    { code: 'ABU', nameEn: 'Abu Arish', nameAr: 'أبو عريش', provinceCode: 'JZ' },
    { code: 'SMT', nameEn: 'Samta', nameAr: 'صامطة', provinceCode: 'JZ' },
    { code: 'DYR', nameEn: 'Al Dayer', nameAr: 'الدائر', provinceCode: 'JZ' },
    { code: 'MAS', nameEn: 'Al Masarhah', nameAr: 'أحد المسارحة', provinceCode: 'JZ' },
    { code: 'ADR', nameEn: 'Al Aridah', nameAr: 'العارضة', provinceCode: 'JZ' },
    { code: 'AJB', nameEn: 'Al Aydabi', nameAr: 'العيدابي', provinceCode: 'JZ' },
    { code: 'HUR', nameEn: 'Haroub', nameAr: 'هروب', provinceCode: 'JZ' },
    { code: 'FAF', nameEn: 'Faifa', nameAr: 'فيفا', provinceCode: 'JZ' },
    { code: 'TWL', nameEn: 'Al Tuwal', nameAr: 'الطوال', provinceCode: 'JZ' },
    { code: 'RTH', nameEn: 'Al Reeth', nameAr: 'الريث', provinceCode: 'JZ' },
    { code: 'DUM', nameEn: 'Damad', nameAr: 'ضمد', provinceCode: 'JZ' },
    { code: 'FRS', nameEn: 'Farasan Islands', nameAr: 'جزر فرسان', provinceCode: 'JZ' },
    //newly added cities
    { code: 'HRT', nameEn: 'Al-Harth', nameAr: 'الحرث', provinceCode: 'JZ' },
    { code: 'DRB', nameEn: 'Al-Darb', nameAr: 'الدرب', provinceCode: 'JZ' },

    // Najran Province (NJ)
    { code: 'NJN', nameEn: 'Najran', nameAr: 'نجران', provinceCode: 'NJ' },
    { code: 'SRH', nameEn: 'Sharurah', nameAr: 'شرورة', provinceCode: 'NJ' },
    { code: 'HUB', nameEn: 'Hubuna', nameAr: 'حبونا', provinceCode: 'NJ' },
    { code: 'BDR', nameEn: 'Badr Al Janub', nameAr: 'بدر الجنوب', provinceCode: 'NJ' },
    { code: 'YDM', nameEn: 'Yadmah', nameAr: 'يدمة', provinceCode: 'NJ' },
    { code: 'THR', nameEn: 'Thar', nameAr: 'ثار', provinceCode: 'NJ' },
    { code: 'KHS', nameEn: 'Khubash', nameAr: 'خباش', provinceCode: 'NJ' },
    //newly added cities
    { code: 'KHK', nameEn: 'Al-Khirkheer', nameAr: 'الخرخير', provinceCode: 'NJ' },

    // Al Bahah Province (BH)
    { code: 'BAH', nameEn: 'Al Bahah', nameAr: 'الباحة', provinceCode: 'BH' },
    { code: 'BLJ', nameEn: 'Baljurashi', nameAr: 'بلجرشي', provinceCode: 'BH' },
    { code: 'MND', nameEn: 'Al Mandaq', nameAr: 'المندق', provinceCode: 'BH' },
    { code: 'MKH', nameEn: 'Al Makhwah', nameAr: 'المخواة', provinceCode: 'BH' },
    { code: 'QLW', nameEn: 'Qilwah', nameAr: 'قلوة', provinceCode: 'BH' },
    { code: 'AQQ', nameEn: 'Al Aqiq', nameAr: 'العقيق', provinceCode: 'BH' },
    { code: 'FRQ', nameEn: 'Al Qura', nameAr: 'القرى', provinceCode: 'BH' },
    { code: 'BNH', nameEn: 'Bani Hassan', nameAr: 'بني حسن', provinceCode: 'BH' },
    { code: 'GZD', nameEn: 'Ghamid Al-Zinad', nameAr: 'غامد الزناد', provinceCode: 'BH' },
    { code: 'HJR', nameEn: 'Al Hujrah', nameAr: 'الحجرة', provinceCode: 'BH' },

    // Al-Jawf Province (JF)
    { code: 'SKK', nameEn: 'Sakaka', nameAr: 'سكاكا', provinceCode: 'JF' },
    { code: 'QRY', nameEn: 'Qurayyat', nameAr: 'القريات', provinceCode: 'JF' },
    { code: 'DMJ', nameEn: 'Dumat Al-Jandal', nameAr: 'دومة الجندل', provinceCode: 'JF' },
    { code: 'TBJ', nameEn: 'Tabarjal', nameAr: 'طبرجل', provinceCode: 'JF' },
    //newly added cities
    { code: 'SWR', nameEn: 'Al-Suwair', nameAr: 'صوير', provinceCode: 'JF' }
  ];

  getRegions(): SaudiRegion[] {
    return this.regions;
  }

  getProvinces(): SaudiProvince[] {
    return this.provinces;
  }

  getProvincesByRegion(regionCode: string): SaudiProvince[] {
    return this.provinces.filter(
      (province) => province.regionCode === regionCode
    );
  }

  getProvinceByCode(provinceCode: string): SaudiProvince | undefined {
    return this.provinces.find((province) => province.code === provinceCode);
  }

  getCitiesByProvince(provinceCode: string): SaudiCity[] {
    return this.cities.filter((city) => city.provinceCode === provinceCode);
  }

  getAllCities(): SaudiCity[] {
    return this.cities;
  }

  getCityByCode(cityCode: string): SaudiCity | undefined {
    return this.cities.find((city) => city.code === cityCode);
  }

  getCityOptions(language: 'en' | 'ar'): { value: string; label: string }[] {
    return this.cities.map((city) => ({
      value: city.code,
      label: language === 'en' ? city.nameEn : city.nameAr,
    }));
  }

  getCityCodeByName(name: string): string | null {
    const city = this.cities.find(
      (c) => c.nameEn.toLowerCase() === name.toLowerCase() || c.nameAr === name
    );
    return city ? city.code : null;
  }

  getRegionOptions(language: 'en' | 'ar'): { value: string; label: string }[] {
    return this.regions.map((region) => ({
      value: region.code,
      label: language === 'en' ? region.nameEn : region.nameAr,
    }));
  }

  getProvinceOptions(
    language: 'en' | 'ar'
  ): { value: string; label: string }[] {
    return this.provinces.map((province) => ({
      value: province.code,
      label: language === 'en' ? province.nameEn : province.nameAr,
    }));
  }
}
