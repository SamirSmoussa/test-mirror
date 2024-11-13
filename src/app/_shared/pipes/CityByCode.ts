import { Pipe, PipeTransform } from '@angular/core';
export interface SaudiCity {
    code: string;
    nameEn: string;
    nameAr: string;
    provinceCode: string;
}
@Pipe({
    name: 'cityByCode',
    standalone: false,
})
export class CityByCodePipe implements PipeTransform {
    allCities: SaudiCity[] = [
        { code: 'RUH', nameEn: 'Riyadh', nameAr: 'الرياض', provinceCode: 'RD' },
        { code: 'DIL', nameEn: 'Ad-Dilam', nameAr: 'الدلم', provinceCode: 'RD' },
        { code: 'MJM', nameEn: "Al Majma'ah", nameAr: 'المجمعة', provinceCode: 'RD' },
        { code: 'HRQ', nameEn: 'Al-Hareeq', nameAr: 'الحريق', provinceCode: 'RD' },
        { code: 'DWD', nameEn: 'Dawadmi', nameAr: 'الدوادمي', provinceCode: 'RD' },
        { code: 'DRM', nameEn: 'Dhurma', nameAr: 'ضرما', provinceCode: 'RD' },
        { code: 'DIR', nameEn: 'Diriyah', nameAr: 'الدرعية', provinceCode: 'RD' },
        { code: 'HRM', nameEn: 'Harmah', nameAr: 'حرمة', provinceCode: 'RD' },
        { code: 'HTB', nameEn: 'Hotat Bani Tamim', nameAr: 'حوطة بني تميم', provinceCode: 'RD' },
        { code: 'HWS', nameEn: 'Hautat Sudair', nameAr: 'حوطة سدير', provinceCode: 'RD' },
        { code: 'MZH', nameEn: 'Muzahmiyya', nameAr: 'المزاحمية', provinceCode: 'RD' },
        { code: 'SHQ', nameEn: 'Shaqra', nameAr: 'شقراء', provinceCode: 'RD' },
        { code: 'ZLF', nameEn: 'Zulfi', nameAr: 'الزلفي', provinceCode: 'RD' },
        { code: 'MKH', nameEn: 'Mecca', nameAr: 'مكة المكرمة', provinceCode: 'MK' },
        { code: 'JED', nameEn: 'Jeddah', nameAr: 'جدة', provinceCode: 'MK' },
        { code: 'TAF', nameEn: 'Taif', nameAr: 'الطائف', provinceCode: 'MK' },
        { code: 'LTH', nameEn: 'Al Lith', nameAr: 'الليث', provinceCode: 'MK' },
        { code: 'QNF', nameEn: 'Al Qunfudhah', nameAr: 'القنفذة', provinceCode: 'MK' },
        { code: 'RBG', nameEn: 'Rabigh', nameAr: 'رابغ', provinceCode: 'MK' },
        { code: 'KEC', nameEn: 'King Abdullah Economic City', nameAr: 'مدينة الملك عبد الله الاقتصادية', provinceCode: 'MK' },
        { code: 'MED', nameEn: 'Medina', nameAr: 'المدينة المنورة', provinceCode: 'MD' },
        { code: 'YNB', nameEn: 'Yanbu', nameAr: 'ينبع', provinceCode: 'MD' },
        { code: 'BDR', nameEn: 'Badr', nameAr: 'بدر', provinceCode: 'MD' },
        { code: 'ULA', nameEn: "Al-'Ula", nameAr: 'العلا', provinceCode: 'MD' },
        { code: 'BRD', nameEn: 'Buraydah', nameAr: 'بريدة', provinceCode: 'QS' },
        { code: 'UNZ', nameEn: 'Unaizah', nameAr: 'عنيزة', provinceCode: 'QS' },
        { code: 'RSS', nameEn: 'Ar Rass', nameAr: 'الرس', provinceCode: 'QS' },
        { code: 'BKR', nameEn: 'Al Bukayriyah', nameAr: 'البكيرية', provinceCode: 'QS' },
        { code: 'DMM', nameEn: 'Dammam', nameAr: 'الدمام', provinceCode: 'EP' },
        { code: 'DHR', nameEn: 'Dhahran', nameAr: 'الظهران', provinceCode: 'EP' },
        { code: 'KHB', nameEn: 'Khobar', nameAr: 'الخبر', provinceCode: 'EP' },
        { code: 'HFB', nameEn: 'Hafr Al-Batin', nameAr: 'حفر الباطن', provinceCode: 'EP' },
        { code: 'JBL', nameEn: 'Jubail', nameAr: 'الجبيل', provinceCode: 'EP' },
        { code: 'QTF', nameEn: 'Qatif', nameAr: 'القطيف', provinceCode: 'EP' },
        { code: 'RST', nameEn: 'Ras Tanura', nameAr: 'رأس تنورة', provinceCode: 'EP' },
        { code: 'KFJ', nameEn: 'Khafji', nameAr: 'الخفجي', provinceCode: 'EP' },
        { code: 'ABH', nameEn: 'Abha', nameAr: 'أبها', provinceCode: 'AS' },
        { code: 'KMS', nameEn: 'Khamis Mushait', nameAr: 'خميس مشيط', provinceCode: 'AS' },
        { code: 'NMS', nameEn: 'Al-Namas', nameAr: 'النماص', provinceCode: 'AS' },
        { code: 'TBK', nameEn: 'Tabuk', nameAr: 'تبوك', provinceCode: 'TB' },
        { code: 'WJH', nameEn: 'Al Wajh', nameAr: 'الوجه', provinceCode: 'TB' },
        { code: 'DBA', nameEn: 'Duba', nameAr: 'ضباء', provinceCode: 'TB' },
        { code: 'TYM', nameEn: 'Tayma', nameAr: 'تيماء', provinceCode: 'TB' },
        { code: 'HAL', nameEn: "Ha'il", nameAr: 'حائل', provinceCode: 'HA' },
        { code: 'ARR', nameEn: 'Arar', nameAr: 'عرعر', provinceCode: 'NB' },
        { code: 'RFH', nameEn: 'Rafha', nameAr: 'رفحاء', provinceCode: 'NB' },
        { code: 'TRF', nameEn: 'Turaif', nameAr: 'طريف', provinceCode: 'NB' },
        { code: 'JZN', nameEn: 'Jizan', nameAr: 'جازان', provinceCode: 'JZ' },
        { code: 'SBY', nameEn: 'Sabya', nameAr: 'صبيا', provinceCode: 'JZ' },
        { code: 'NJN', nameEn: 'Najran', nameAr: 'نجران', provinceCode: 'NJ' },
        { code: 'SRH', nameEn: 'Sharurah', nameAr: 'شرورة', provinceCode: 'NJ' },
        { code: 'BAH', nameEn: 'Al Bahah', nameAr: 'الباحة', provinceCode: 'BH' },
        { code: 'BLJ', nameEn: 'Baljurashi', nameAr: 'بلجرشي', provinceCode: 'BH' },
        { code: 'SKK', nameEn: 'Sakaka', nameAr: 'سكاكا', provinceCode: 'JF' },
        { code: 'QRY', nameEn: 'Qurayyat', nameAr: 'القريات', provinceCode: 'JF' },
        { code: 'DMJ', nameEn: 'Dumat Al-Jandal', nameAr: 'دومة الجندل', provinceCode: 'JF' },
    ];
    ;

    transform(code: any, language: any): any {
        const city = this.allCities.find((c) => c.code === code);
        if (city) {
            return language == 'en' ? city?.nameEn : city?.nameAr;
        }
        return null;
    }
}