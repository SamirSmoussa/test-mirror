import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl, FormArray } from '@angular/forms';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { ConsumptionCalculator } from '../services/consumption-calculate.service';
import { CalculationResult, MonthlyBilling, MonthlyBreakdown, WaterInputModel } from '../../../_shared/_models/consumption-calculate';
import { CheckboxInputConsumptionComponent } from '../../../_shared/_forms/checkbox-input-consumption/checkbox-input-consumption.component';
import { ChartConsumptionComponent } from '../chart-consumption/chart-consumption.component';
import { AverageRegionChartComponent } from '../average-region-chart/average-region-chart.component';

@Component({
  selector: 'app-consumption-calculate-villa',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, DropdownInputComponent, TextInputModernComponent2, CheckboxInputConsumptionComponent, DgaButtonComponent, ChartConsumptionComponent, AverageRegionChartComponent],
  templateUrl: './consumption-calculate-villa.component.html',
  styleUrl: './consumption-calculate-villa.component.scss'
})
export class ConsumptionCalculateVillaComponent {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  tableData: Array<{
    Month: string;
    Residence: number;
    CarWashing: number;
    Days: number;
    GreenLandscape: number;
    OpenSpace: number;
    SwimmingPool: number;
    Total: number;
  }> = [];
  summary = {
    avgBill: 0,
    totalConsumption: 0,
    avgConsumption: 0,
    totalFixedCharges: 0,
    totalVariableCharges: 0,
    totalWastewaterCharges: 0,
    summerIncreasePercent: 0,
    winterDecreasePercent: 0,
  };

  form: FormGroup;
  submitting = false;
  result?: CalculationResult;

  regionOptions: Array<{ value: string; label: string }> = [];
  cityOptions: Array<{ value: string; label: string }> = [];

  // Separate variables for Area (Region) and City selection
  selectedRegion: string | null = null;
  selectedCity: string | null = null;

  private saRegionsBase: Array<{ code: string; value: string; labelAr: string; labelEn: string }> = [
    { code: 'RD', value: 'riyadh', labelAr: 'الرياض', labelEn: 'Riyadh' },
    { code: 'QS', value: 'qassim', labelAr: 'القصيم', labelEn: 'Qassim' },
    { code: 'MK', value: 'makkah', labelAr: 'مكة المكرمة', labelEn: 'Makkah' },
    {
      code: 'MD',
      value: 'madinah',
      labelAr: 'المدينة المنورة',
      labelEn: 'Madinah',
    },
    {
      code: 'EP',
      value: 'eastern',
      labelAr: 'المنطقة الشرقية',
      labelEn: 'Eastern Province',
    },
    { code: 'TB', value: 'tabuk', labelAr: 'تبوك', labelEn: 'Tabuk' },
    { code: 'HA', value: 'hail', labelAr: 'حائل', labelEn: "Ha'il" },
    {
      code: 'NB',
      value: 'northern-borders',
      labelAr: 'الحدود الشمالية',
      labelEn: 'Northern Borders',
    },
    { code: 'JF', value: 'al-jawf', labelAr: 'الجوف', labelEn: 'Al-Jawf' },
    { code: 'AS', value: 'asir', labelAr: 'عسير', labelEn: 'Asir' },
    { code: 'JZ', value: 'jazan', labelAr: 'جازان', labelEn: 'Jazan' },
    { code: 'NJ', value: 'najran', labelAr: 'نجران', labelEn: 'Najran' },
    { code: 'BH', value: 'al-bahah', labelAr: 'الباحة', labelEn: 'Al Bahah' },
  ];

  private saCitiesBase: Array<{ code: string; value: string; labelAr: string; labelEn: string; region?: string; provinceCode?: string }> = [
    // Riyadh Province (RD)
    { code: 'RUH', value: 'riyadh', labelAr: 'الرياض', labelEn: 'Riyadh' },
    { code: 'DWD', value: 'dawadmi', labelAr: 'الدوادمي', labelEn: 'Dawadmi' },
    { code: 'MJM', value: 'al-majmaah', labelAr: 'المجمعة', labelEn: 'Al Majma\'ah' },
    { code: 'SHQ', value: 'shaqra', labelAr: 'شقراء', labelEn: 'Shaqra' },
    { code: 'ZLF', value: 'zulfi', labelAr: 'الزلفي', labelEn: 'Zulfi' },
    { code: 'HTB', value: 'hotat-bani-tamim', labelAr: 'حوطة بني تميم', labelEn: 'Hotat Bani Tamim' },
    { code: 'DIL', value: 'ad-dilam', labelAr: 'الدلم', labelEn: 'Ad-Dilam' },
    { code: 'HRQ', value: 'al-hareeq', labelAr: 'الحريق', labelEn: 'Al-Hareeq' },
    { code: 'DIR', value: 'diriyah', labelAr: 'الدرعية', labelEn: 'Diriyah' },
    { code: 'HRM', value: 'harmah', labelAr: 'حرمة', labelEn: 'Harmah' },
    { code: 'MZH', value: 'muzahmiyya', labelAr: 'المزاحمية', labelEn: 'Muzahmiyya' },
    { code: 'HWS', value: 'hautat-sudair', labelAr: 'حوطة سدير', labelEn: 'Hautat Sudair' },
    { code: 'DRM', value: 'dhurma', labelAr: 'ضرما', labelEn: 'Dhurma' },
    //newly added cities
    { code: 'KHA', value: 'al-kharj', labelAr: 'الخرج', labelEn: 'Al Kharj' },
    { code: 'WAD', value: 'wadil-dawaser', labelAr: 'وادي الدواسر', labelEn: 'Wadil-Dawaser' },
    { code: 'QUE', value: 'al-queyah', labelAr: 'القويعية', labelEn: 'Al-Queyah' },
    { code: 'AFJ', value: 'al-aflaj', labelAr: 'الافلاج', labelEn: 'Al-Aflaj' },
    { code: 'AFF', value: 'afeef', labelAr: 'عفيف', labelEn: 'Afeef' },
    { code: 'SEL', value: 'al-selail', labelAr: 'السليل', labelEn: 'Al-Selail' },
    { code: 'RUM', value: 'rumah', labelAr: 'رماح', labelEn: 'Rumah' },
    { code: 'THA', value: 'thadeg', labelAr: 'ثادق', labelEn: 'Thadeg' },
    { code: 'HMA', value: 'huraimelaa', labelAr: 'حريملاء', labelEn: 'Huraimelaa' },
    { code: 'GAT', value: 'al-gatt', labelAr: 'الغاط', labelEn: 'Al-Gatt' },

    // Makkah Province (MK)
    { code: 'MKH', value: 'mecca', labelAr: 'مكة المكرمة', labelEn: 'Mecca' },
    { code: 'JED', value: 'jeddah', labelAr: 'جدة', labelEn: 'Jeddah' },
    { code: 'TAF', value: 'taif', labelAr: 'الطائف', labelEn: 'Taif' },
    { code: 'LTH', value: 'al-lith', labelAr: 'الليث', labelEn: 'Al Lith' },
    { code: 'QNF', value: 'al-qunfudhah', labelAr: 'القنفذة', labelEn: 'Al Qunfudhah' },
    { code: 'RBG', value: 'rabigh', labelAr: 'رابغ', labelEn: 'Rabigh' },
    { code: 'KEC', value: 'king-abdullah-economic-city', labelAr: 'مدينة الملك عبد الله الاقتصادية', labelEn: 'King Abdullah Economic City' },
    //newly added cities
    { code: 'JAM', value: 'al-jammom', labelAr: 'الجموم', labelEn: 'Al-Jammom' },
    { code: 'KLS', value: 'khulais', labelAr: 'الخليص', labelEn: 'Khulais' },
    { code: 'KAM', value: 'al-kamel', labelAr: 'الكامل', labelEn: 'Al-Kamel' },
    { code: 'KRM', value: 'al-khurma', labelAr: 'الخرمة', labelEn: 'Al-Khurma' },
    { code: 'RAN', value: 'ranya', labelAr: 'رنية', labelEn: 'Ranya' },
    { code: 'TUR', value: 'turba', labelAr: 'تربة', labelEn: 'Turba' },
    { code: 'MUW', value: 'al-muwayh', labelAr: 'المويه', labelEn: 'Al-Muwayh' },
    { code: 'MAY', value: 'al-maysan', labelAr: 'ميسان', labelEn: 'Al-Maysan' },
    { code: 'UDM', value: 'al-udhaym', labelAr: 'أضم', labelEn: 'Al-\'Udhaym' },
    { code: 'ARD', value: 'al-ardhiyat', labelAr: 'العرضيات', labelEn: 'Al-\'Ardhiyat' },
    { code: 'BHR', value: 'bahr', labelAr: 'بحرة', labelEn: 'Bahr' },

    // Madinah Province (MD)
    { code: 'MED', value: 'medina', labelAr: 'المدينة المنورة', labelEn: 'Medina' },
    { code: 'YNB', value: 'yanbu', labelAr: 'ينبع', labelEn: 'Yanbu' },
    { code: 'BDR', value: 'badr', labelAr: 'بدر', labelEn: 'Badr' },
    { code: 'ULA', value: 'al-ula', labelAr: 'العلا', labelEn: 'Al-Ula' },
    { code: 'MDB', value: 'mahd-adh-dahab', labelAr: 'مهد الذهب', labelEn: 'Mahd adh Dhahab' },
    //newly added cities
    { code: 'KBR', value: 'khaibar', labelAr: 'خيبر', labelEn: 'Khaibar' },
    { code: 'HAN', value: 'al-hannakiyah', labelAr: 'الحناكية', labelEn: 'Al-Hannakiyah' },
    { code: 'AYS', value: 'al-ais', labelAr: 'العيص', labelEn: 'Al-Ais' },
    { code: 'FRA', value: 'wadi-al-fara', labelAr: 'وادي الفرع', labelEn: 'Wadi Al-Fara' },

    // Eastern Province (EP)
    { code: 'DMM', value: 'dammam', labelAr: 'الدمام', labelEn: 'Dammam' },
    { code: 'ASA', value: 'al-ahsa', labelAr: 'الأحساء', labelEn: 'Al-Ahsa' },
    { code: 'KHB', value: 'khobar', labelAr: 'الخبر', labelEn: 'Khobar' },
    { code: 'JBL', value: 'jubail', labelAr: 'الجبيل', labelEn: 'Jubail' },
    { code: 'HFB', value: 'hafr-al-batin', labelAr: 'حفر الباطن', labelEn: 'Hafr Al-Batin' },
    { code: 'QTF', value: 'qatif', labelAr: 'القطيف', labelEn: 'Qatif' },
    { code: 'RST', value: 'ras-tanura', labelAr: 'رأس تنورة', labelEn: 'Ras Tanura' },
    { code: 'KFJ', value: 'khafji', labelAr: 'الخفجي', labelEn: 'Khafji' },
    { code: 'AOD', value: 'al-olayad', labelAr: 'العديد', labelEn: 'Al-Olayad' },
    { code: 'ATA', value: 'abqaiq', labelAr: 'ابقيق', labelEn: 'Abqaiq' },
    { code: 'NAI', value: 'nairyah', labelAr: 'النعيرية', labelEn: 'Nairyah' },
    { code: 'QRA', value: 'qarya-al-olaya', labelAr: 'قرية العليا', labelEn: 'Qarya Al Olaya' },
    { code: 'BYD', value: 'baithah', labelAr: 'البيضاء', labelEn: 'Baithah' },

    // Al-Qassim Province (QS)
    { code: 'BRD', value: 'buraydah', labelAr: 'بريدة', labelEn: 'Buraydah' },
    { code: 'UNZ', value: 'unaizah', labelAr: 'عنيزة', labelEn: 'Unaizah' },
    { code: 'RSS', value: 'ar-rass', labelAr: 'الرس', labelEn: 'Ar Rass' },
    { code: 'BKR', value: 'al-bukayriyah', labelAr: 'البكيرية', labelEn: 'Al Bukayriyah' },
    { code: 'MDN', value: 'al-midhnab', labelAr: 'المذنب', labelEn: 'Al Midhnab' },
    { code: 'BDA', value: 'al-badaya', labelAr: 'البدائع', labelEn: 'Al Badaya' },
    { code: 'ASH', value: 'al-asyah', labelAr: 'الأسياح', labelEn: 'Al Asyah' },
    { code: 'BNH', value: 'an-nabhaniyah', labelAr: 'النبهانية', labelEn: 'An Nabhaniyah' },
    { code: 'AHS', value: 'ash-shimasiyah', labelAr: 'الشماسية', labelEn: 'Ash Shimasiyah' },
    { code: 'AUY', value: 'uyun-al-jawa', labelAr: 'عيون الجواء', labelEn: 'Uyun Al Jawa' },
    { code: 'RKH', value: 'riyadh-al-khabra', labelAr: 'رياض الخبراء', labelEn: 'Riyadh Al Khabra' },
    { code: 'UGF', value: 'uglat-asugoor', labelAr: 'عقلة الصقور', labelEn: 'Uglat Asugoor' },
    { code: 'DHR', value: 'dariyah', labelAr: 'ضريه', labelEn: 'Dariyah' },
    //newly added cities
    { code: 'ABN', value: 'abnat', labelAr: 'أبانات', labelEn: 'Abanat' },

    // Asir Province (AS)
    { code: 'ABH', value: 'abha', labelAr: 'أبها', labelEn: 'Abha' },
    { code: 'KMS', value: 'khamis-mushait', labelAr: 'خميس مشيط', labelEn: 'Khamis Mushait' },
    { code: 'NMS', value: 'al-namas', labelAr: 'النماص', labelEn: 'Al-Namas' },
    { code: 'BHH', value: 'bisha', labelAr: 'بيشة', labelEn: 'Bisha' },
    { code: 'MHY', value: 'mahayil', labelAr: 'محايل', labelEn: 'Mahayil' },
    { code: 'TGH', value: 'tathlith', labelAr: 'تثليث', labelEn: 'Tathlith' },
    { code: 'TJN', value: 'tuhayat-janub', labelAr: 'ظهران الجنوب', labelEn: 'Tuhayat Janub' },
    { code: 'SRB', value: 'sarat-abidah', labelAr: 'سراة عبيدة', labelEn: 'Sarat Abidah' },
    { code: 'RGJ', value: 'rijal-almaa', labelAr: 'رجال المع', labelEn: 'Rijal Almaa' },
    { code: 'BLQ', value: 'balqarn', labelAr: 'بلقرن', labelEn: 'Balqarn' },
    { code: 'AHJ', value: 'ahad-rufaida', labelAr: 'أحد رفيدة', labelEn: 'Ahad Rufaida' },
    { code: 'MJR', value: 'al-majardah', labelAr: 'المجاردة', labelEn: 'Al-Majardah' },
    { code: 'BRK', value: 'al-birk', labelAr: 'البرك', labelEn: 'Al-Birk' },
    { code: 'BRQ', value: 'bareq', labelAr: 'بارق', labelEn: 'Bareq' },
    { code: 'TNM', value: 'tanuma', labelAr: 'تنومة', labelEn: 'Tanuma' },
    { code: 'HRJ', value: 'al-harajah', labelAr: 'الحرجة', labelEn: 'Al-Harajah' },
    { code: 'TRY', value: 'tareeb', labelAr: 'طريب', labelEn: 'Tareeb' },
    { code: 'AMW', value: 'al-awa', labelAr: 'الامواه', labelEn: 'Al-Awa' },
    //newly added cities
    { code: 'FSH', value: 'al-farshah', labelAr: 'الفرشة', labelEn: 'Al-Farshah' },

    // Tabuk Province (TB)
    { code: 'TBK', value: 'tabuk', labelAr: 'تبوك', labelEn: 'Tabuk' },
    { code: 'WJH', value: 'al-wajh', labelAr: 'الوجه', labelEn: 'Al Wajh' },
    { code: 'DBA', value: 'duba', labelAr: 'ضباء', labelEn: 'Duba' },
    { code: 'TYM', value: 'tayma', labelAr: 'تيماء', labelEn: 'Tayma' },
    { code: 'MLH', value: 'al-muwailih', labelAr: 'أملج', labelEn: 'Al Muwailih' },
    { code: 'HQL', value: 'haql', labelAr: 'حقل', labelEn: 'Haql' },
    { code: 'ABD', value: 'al-bada', labelAr: 'البدع', labelEn: 'Al Bada' },

    // Ha'il Province (HA)
    { code: 'HAL', value: 'ha-il', labelAr: 'حائل', labelEn: "Ha'il" },
    { code: 'BQA', value: 'baqa', labelAr: 'بقعاء', labelEn: 'Baqa' },
    { code: 'GZL', value: 'al-ghazalah', labelAr: 'الغزالة', labelEn: 'Al-Ghazalah' },
    { code: 'SHN', value: 'ash-shinan', labelAr: 'الشنان', labelEn: 'Ash Shinan' },
    { code: 'HAT', value: 'al-hait', labelAr: 'الحائط', labelEn: 'Al Hait' },
    { code: 'SLM', value: 'as-sulaymi', labelAr: 'السليمي', labelEn: 'As Sulaymi' },
    { code: 'SHM', value: 'ash-shamli', labelAr: 'الشملي', labelEn: 'Ash Shamli' },
    { code: 'MFW', value: 'moqaq', labelEn: 'Moqaq', labelAr: 'موقق', provinceCode: 'HA' },
    { code: 'SMR', value: 'samra', labelEn: 'Samra', labelAr: 'سميراء', provinceCode: 'HA' },

    // Northern Borders Province (NB)
    { code: 'ARR', value: 'arar', labelEn: 'Arar', labelAr: 'عرعر', provinceCode: 'NB' },
    { code: 'RFH', value: 'rafha', labelEn: 'Rafha', labelAr: 'رفحاء', provinceCode: 'NB' },
    { code: 'TRF', value: 'turaif', labelEn: 'Turaif', labelAr: 'طريف', provinceCode: 'NB' },
    { code: 'AWQ', value: 'al-uwayqilah', labelEn: 'Al Uwayqilah', labelAr: 'العويقلية', provinceCode: 'NB' },
    // Jazan Province (JZ)
    { code: 'JZN', value: 'jizan', labelAr: 'جازان', labelEn: 'Jizan' },
    { code: 'SBY', value: 'sabya', labelAr: 'صبيا', labelEn: 'Sabya' },
    { code: 'BSH', value: 'baish', labelAr: 'بيش', labelEn: 'Baish' },
    { code: 'ABU', value: 'abu-arish', labelAr: 'أبو عريش', labelEn: 'Abu Arish' },
    { code: 'SMT', value: 'samta', labelAr: 'صامطة', labelEn: 'Samta' },
    { code: 'DYR', value: 'al-dayer', labelAr: 'الدائر', labelEn: 'Al Dayer' },
    { code: 'MAS', value: 'al-masarhah', labelAr: 'أحد المسارحة', labelEn: 'Al Masarhah' },
    { code: 'ADR', value: 'al-aridah', labelAr: 'العارضة', labelEn: 'Al Aridah' },
    { code: 'AJB', value: 'al-aydabi', labelAr: 'العيدابي', labelEn: 'Al Aydabi' },
    { code: 'HUR', value: 'haroub', labelAr: 'هروب', labelEn: 'Haroub' },
    { code: 'FAF', value: 'faifa', labelAr: 'فيفا', labelEn: 'Faifa' },
    { code: 'TWL', value: 'al-tuwal', labelAr: 'الطوال', labelEn: 'Al Tuwal' },
    { code: 'RTH', value: 'al-reeth', labelAr: 'الريث', labelEn: 'Al Reeth' },
    { code: 'DUM', value: 'damad', labelAr: 'ضمد', labelEn: 'Damad' },
    { code: 'FRS', value: 'farasan-islands', labelAr: 'جزر فرسان', labelEn: 'Farasan Islands' },
    //newly added cities
    { code: 'HRT', value: 'al-harth', labelAr: 'الحرث', labelEn: 'Al-Harth' },
    { code: 'DRB', value: 'al-darb', labelAr: 'الدرب', labelEn: 'Al-Darb' },

    // Najran Province (NJ)
    { code: 'NJN', value: 'najran', labelEn: 'Najran', labelAr: 'نجران', provinceCode: 'NJ' },
    { code: 'SRH', value: 'sharurah', labelEn: 'Sharurah', labelAr: 'شرورة', provinceCode: 'NJ' },
    { code: 'HUB', value: 'hubuna', labelEn: 'Hubuna', labelAr: 'حبونا', provinceCode: 'NJ' },
    { code: 'BDR', value: 'badr-al-janub', labelEn: 'Badr Al Janub', labelAr: 'بدر الجنوب', provinceCode: 'NJ' },
    { code: 'YDM', value: 'yadmah', labelEn: 'Yadmah', labelAr: 'يدمة', provinceCode: 'NJ' },
    { code: 'THR', value: 'thar', labelEn: 'Thar', labelAr: 'ثار', provinceCode: 'NJ' },
    { code: 'KHS', value: 'khubash', labelEn: 'Khubash', labelAr: 'خباش', provinceCode: 'NJ' },
    //newly added cities
    { code: 'KHK', value: 'al-khirkheer', labelEn: 'Al-Khirkheer', labelAr: 'الخرخير', provinceCode: 'NJ' },
    // Al Bahah Province (BH)
    { code: 'BAH', value: 'al-bahah', labelEn: 'Al Bahah', labelAr: 'الباحة', provinceCode: 'BH' },
    { code: 'BLJ', value: 'baljurashi', labelEn: 'Baljurashi', labelAr: 'بلجرشي', provinceCode: 'BH' },
    { code: 'MND', value: 'al-mandaq', labelEn: 'Al Mandaq', labelAr: 'المندق', provinceCode: 'BH' },
    { code: 'MKH', value: 'al-makhwah', labelEn: 'Al Makhwah', labelAr: 'المخواة', provinceCode: 'BH' },
    { code: 'QLW', value: 'qilwah', labelEn: 'Qilwah', labelAr: 'قلوة', provinceCode: 'BH' },
    { code: 'AQQ', value: 'al-aqiq', labelEn: 'Al Aqiq', labelAr: 'العقيق', provinceCode: 'BH' },
    { code: 'FRQ', value: 'al-qura', labelEn: 'Al Qura', labelAr: 'القرى', provinceCode: 'BH' },
    { code: 'BNH', value: 'bani-hassan', labelEn: 'Bani Hassan', labelAr: 'بني حسن', provinceCode: 'BH' },
    { code: 'GZD', value: 'ghamid-al-zinad', labelEn: 'Ghamid Al-Zinad', labelAr: 'غامد الزناد', provinceCode: 'BH' },
    { code: 'HJR', value: 'al-hujrah', labelEn: 'Al Hujrah', labelAr: 'الحجرة', provinceCode: 'BH' },

    // Al-Jawf Province (JF)
    { code: 'SKK', value: 'sakaka', labelEn: 'Sakaka', labelAr: 'سكاكا', provinceCode: 'JF' },
    { code: 'QRY', value: 'qurayyat', labelEn: 'Qurayyat', labelAr: 'القريات', provinceCode: 'JF' },
    { code: 'DMJ', value: 'dumat-al-jandal', labelEn: 'Dumat Al-Jandal', labelAr: 'دومة الجندل', provinceCode: 'JF' },
    { code: 'TBJ', value: 'tabarjal', labelEn: 'Tabarjal', labelAr: 'طبرجل', provinceCode: 'JF' },
    //newly added cities
    { code: 'SWR', value: 'al-suwair', labelEn: 'Al-Suwair', labelAr: 'صوير', provinceCode: 'JF' }
  ];

  // Mapped options based on current language
  get saRegionsOptions(): Array<{ value: string; label: string }> {
    const isAr = this.language === 'ar';
    return this.saRegionsBase.map(r => ({ value: r.value, label: isAr ? r.labelAr : r.labelEn }));
  }

  get saCityOptionsFiltered(): Array<{ code?: string; value: string; label: string }> {
    const isAr = this.language === 'ar';
    const selected = this.form?.get('Region')?.value ?? this.selectedRegion ?? '';
    const selectedCode = this.saRegionsBase.find(r => r.value === selected || r.code === selected)?.code;
    const filtered = this.saCitiesBase
      .filter((c: any) => {
        if (!selected) return true;
        if (c.region || c.provinceCode) {
          return (c.region && (c.region === selected || c.region === selectedCode)) || (c.provinceCode && c.provinceCode === selectedCode);
        }
        return false;
      });
    const list = filtered.length ? filtered : this.saCitiesBase;
    return list.map((c: any) => ({ code: c.code, value: c.value ?? '', label: isAr ? c.labelAr : c.labelEn }));
  }

  months = [
    { key: 'Jan', ar: 'يناير', en: 'January' },
    { key: 'Feb', ar: 'فبراير', en: 'February' },
    { key: 'Mar', ar: 'مارس', en: 'March' },
    { key: 'Apr', ar: 'أبريل', en: 'April' },
    { key: 'May', ar: 'مايو', en: 'May' },
    { key: 'Jun', ar: 'يونيو', en: 'June' },
    { key: 'Jul', ar: 'يوليو', en: 'July' },
    { key: 'Aug', ar: 'أغسطس', en: 'August' },
    { key: 'Sep', ar: 'سبتمبر', en: 'September' },
    { key: 'Oct', ar: 'أكتوبر', en: 'October' },
    { key: 'Nov', ar: 'نوفمبر', en: 'November' },
    { key: 'Dec', ar: 'ديسمبر', en: 'December' },
  ];

  monthsColumns: { key: string; ar: string; en: string }[][] = [];

  // VAT breakdown data (placeholder values) and totals
  vatRate = 0.15;
  billingRows: Array<{ labelAr: string; labelEn: string; beforeVat: number }> = [
    { labelAr: 'ري المساحات الخضراء', labelEn: 'Green Landscape', beforeVat: 120 },
    { labelAr: 'مساحة حوض السباحة', labelEn: 'Swimming Pool', beforeVat: 80 },
    { labelAr: 'المساحة المفتوحة', labelEn: 'Open Space Area', beforeVat: 40 },
    { labelAr: 'عدد الأشجار', labelEn: 'Number of Trees', beforeVat: 35 },
    { labelAr: 'غسيل السيارات شهرياً', labelEn: 'Car Wash Monthly', beforeVat: 21 },
  ];

  get totalBeforeVat(): number {
    return this.billingRows.reduce((sum, r) => sum + r.beforeVat, 0);
  }

  get totalTax(): number {
    return +(this.totalBeforeVat * this.vatRate).toFixed(2);
  }

  get totalAfterVat(): number {
    return +(this.totalBeforeVat + this.totalTax).toFixed(2);
  }

  // Separate state for interest months selection (not part of reactive form)
  interestSelection: Record<string, boolean> = {};
  selectedInterestMonths: string[] = [];

  chartCategories: string[] = [];
  chartSeriesData: { name: string; data: number[]; color?: string; barWidth?: number }[] = [];


  onToggleMonth(key: string, checked: boolean) {
    const ctrl = this.form.get('PoolChangeMonths');
    const current: string[] = Array.isArray(ctrl?.value) ? [...(ctrl!.value as string[])] : [];
    if (checked && !current.includes(key)) current.push(key);
    if (!checked && current.includes(key)) current.splice(current.indexOf(key), 1);
    ctrl?.setValue(current);
    ctrl?.markAsDirty();
    ctrl?.markAsTouched();
    // Keep local helpers in sync if referenced elsewhere
    this.interestSelection[key] = checked;
    this.selectedInterestMonths = current;
  }

  constructor(private fb: FormBuilder, private calcService: ConsumptionCalculator) {
    this.form = this.fb.group({
      NumPeople: [null, [Validators.required, Validators.min(1), Validators.maxLength(10)]],
      LandscapeArea: [0],
      NumTrees: [0],
      PoolDimensionsM: this.fb.array([
        this.fb.control(0),
        this.fb.control(0),
        this.fb.control(0),
      ]),
      PoolChangeMonths: [],
      ShowPoolParts: [false],
      Region: [null, [Validators.required]],
      City: [null, [Validators.required]],
      OpenSpaceArea: [0],
      OpenSpaceWashFreq: [0],
      NumCars: [0],
      CarWashFreq: [0],
      MeterSize: [0],
    });

    const clampDigits = (ctrl: AbstractControl | null, max: number) => {
      if (!ctrl) return;
      ctrl.valueChanges.subscribe((val) => {
        const s = typeof val === 'number' ? String(val) : String(val ?? '');
        const digits = s.replace(/\D/g, '');
        if (digits.length > max) {
          ctrl.setValue(digits.slice(0, max), { emitEvent: false });
        } else if (digits !== s) {
          ctrl.setValue(digits, { emitEvent: false });
        }
      });
    };

    const maxLen = 10;
    clampDigits(this.form.get('NumPeople'), maxLen);
    clampDigits(this.form.get('LandscapeArea'), maxLen);
    clampDigits(this.form.get('NumTrees'), maxLen);
    clampDigits(this.form.get('OpenSpaceArea'), maxLen);
    clampDigits(this.form.get('OpenSpaceWashFreq'), maxLen);
    clampDigits(this.form.get('NumCars'), maxLen);
    clampDigits(this.form.get('CarWashFreq'), maxLen);
    clampDigits(this.form.get('MeterSize'), maxLen);
    const dims = this.form.get('PoolDimensionsM') as FormArray;
    [0, 1, 2].forEach(i => clampDigits(dims.at(i), maxLen));

    const regionCtrl = this.form.get('Region');
    regionCtrl?.valueChanges.subscribe((val) => {
      this.selectedRegion = val;
      this.form.get('City')?.setValue(null);
    });

    const showPoolCtrl = this.form.get('ShowPoolParts');
    showPoolCtrl?.valueChanges.subscribe((show) => {
      if (!show) {
        dims.at(0).setValue(0, { emitEvent: false });
        dims.at(1).setValue(0, { emitEvent: false });
        dims.at(2).setValue(0, { emitEvent: false });
        this.form.get('PoolChangeMonths')?.setValue([], { emitEvent: false });
      }
    });

    const monthsGroup = this.form.get('months');
    if (monthsGroup) {
      monthsGroup.addValidators(this.atLeastOneSelectedValidator());
    }

    this.monthsColumns = [
      ['Jan', 'Feb', 'Mar'].map((k) => this.months.find((m) => m.key === k)!),
      ['Apr', 'May', 'Jun'].map((k) => this.months.find((m) => m.key === k)!),
      ['Jul', 'Aug', 'Sep'].map((k) => this.months.find((m) => m.key === k)!),
      ['Oct', 'Nov', 'Dec'].map((k) => this.months.find((m) => m.key === k)!),
    ];
  }

  get poolDimensions(): FormArray {
    return this.form.get('PoolDimensionsM') as FormArray;
  }

  private atLeastOneSelectedValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      const group = control as FormGroup;
      const hasOneSelected = Object.values(group.value || {}).some((v) => !!v);
      return hasOneSelected ? null : { atLeastOne: true };
    };
  }

  // // chart functionality 

  // options: EChartsCoreOption = {
  //   legend: {},
  //   tooltip: {},
  //   dataset: {
  //     // Provide a set of data.
  //     source: [
  //       ['product', '2015', '2016', '2017'],
  //       ['Matcha Latte', 43.3, 85.8, 93.7],
  //       ['Milk Tea', 83.1, 73.4, 55.1],
  //       ['Cheese Cocoa', 86.4, 65.2, 82.5],
  //       ['Walnut Brownie', 72.4, 53.9, 39.1],
  //     ],
  //   },
  //   // Declare an x-axis (category axis).
  //   // The category map the first column in the dataset by default.
  //   xAxis: { type: 'category' },
  //   // Declare a y-axis (value axis).
  //   yAxis: {},
  //   // Declare several 'bar' series,
  //   // every series will auto-map to each column by default.
  //   series: [{ type: 'bar' }, { type: 'bar' }, { type: 'bar' }],
  // };

  // mergeOptions?: EChartsCoreOption;

  // RandomDataset() {
  //   this.mergeOptions = {
  //     dataset: {
  //       source: [
  //         ['product', '2015', '2016', '2017'],
  //         ['Matcha Latte', ...this.getRandomValues()],
  //         ['Milk Tea', ...this.getRandomValues()],
  //         ['Cheese Cocoa', ...this.getRandomValues()],
  //         ['Walnut Brownie', ...this.getRandomValues()],
  //       ],
  //     },
  //   };
  // }

  // private getRandomValues() {
  //   const res: number[] = [];
  //   for (let i = 0; i < 3; i++) {
  //     res.push(Math.random() * 100);
  //   }
  //   return res;
  // }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const selectedMonths: string[] = Array.isArray(this.form.get('PoolChangeMonths')?.value)
      ? (this.form.get('PoolChangeMonths')!.value as string[])
      : [];

    // Build payload dynamically; omit any empty or undefined values
    const payload: Partial<WaterInputModel> = {};
    const addNum = (key: keyof WaterInputModel, controlName: string) => {
      const raw = this.form.get(controlName)?.value;
      const isEmptyString = typeof raw === 'string' && raw.trim() === '';
      if (raw === null || raw === undefined || isEmptyString) return;
      const num = Number(raw);
      if (!Number.isNaN(num)) (payload as Record<string, unknown>)[key as string] = num;
    };

    addNum('NumPeople', 'NumPeople');
    addNum('LandscapeArea', 'LandscapeArea');
    addNum('NumTrees', 'NumTrees');
    addNum('OpenSpaceArea', 'OpenSpaceArea');
    addNum('OpenSpaceWashFreq', 'OpenSpaceWashFreq');
    addNum('NumCars', 'NumCars');
    addNum('CarWashFreq', 'CarWashFreq');
    addNum('MeterSize', 'MeterSize');

    const poolDimsRaw = this.form.get('PoolDimensionsM')?.value;
    const poolDimsClean = Array.isArray(poolDimsRaw)
      ? (poolDimsRaw as unknown[])
        .map((v) => Number(v))
        .filter((v) => !Number.isNaN(v))
      : [];
    if (poolDimsClean.length > 0) {
      payload.PoolDimensionsM = poolDimsClean;
    }
    if (selectedMonths.length > 0) {
      payload.PoolChangeMonths = selectedMonths;
    }

    this.submitting = true;
    this.calcService.calculateConsumption(payload as WaterInputModel).subscribe({
      next: (res) => {
        this.result = res;
        this.populateTableAndSummary();
        this.submitting = false;
      },
      error: () => {
        this.submitting = false;
      },
    });
  }

  private populateTableAndSummary() {
    if (!this.result) {
      this.tableData = [];
      return;
    }

    const monthsEn = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const monthsAr = [
      'يناير',
      'فبراير',
      'مارس',
      'أبريل',
      'مايو',
      'يونيو',
      'يوليو',
      'أغسطس',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ];

    const getMonthLabel = (i: number) =>
      this.language === 'ar' ? monthsAr[i] : monthsEn[i];

    // Build strongly-typed rows from the API response, supporting arrays and name keys.
    const rAny = this.result as unknown as Record<string, unknown>;
    const monthlyRaw: unknown = (rAny['Monthly'] ?? rAny['monthly']) ?? {};
    const billingRaw: unknown = (rAny['MonthlyBilling'] ?? rAny['monthlyBilling']) ?? {};

    type Entry = { idx: number; monthlyItem: MonthlyBreakdown; billingItem?: MonthlyBilling };
    const entries: Entry[] = [];

    const isRecord = (val: unknown): val is Record<string, unknown> => !!val && typeof val === 'object' && !Array.isArray(val);

    if (Array.isArray(monthlyRaw)) {
      const mArr = monthlyRaw as MonthlyBreakdown[];
      for (let idx = 0; idx < mArr.length; idx++) {
        const monthlyItem = mArr[idx];
        if (!monthlyItem) continue;
        let billingItem: MonthlyBilling | undefined;
        if (Array.isArray(billingRaw)) {
          billingItem = (billingRaw as MonthlyBilling[])[idx];
        } else if (isRecord(billingRaw)) {
          const bRec = billingRaw as Record<string, MonthlyBilling>;
          billingItem = bRec[String(idx)] ?? bRec[idx as unknown as keyof typeof bRec];
        }
        entries.push({ idx, monthlyItem, billingItem });
      }
    } else if (isRecord(monthlyRaw)) {
      const mRec = monthlyRaw as Record<string, MonthlyBreakdown>;
      const monthIndexByName = new Map<string, number>();
      monthsEn.forEach((m, i) => monthIndexByName.set(m.toLowerCase(), i));
      monthsAr.forEach((m, i) => monthIndexByName.set(m.toLowerCase(), i));

      for (const key of Object.keys(mRec)) {
        const monthlyItem = mRec[key];
        if (!monthlyItem) continue;
        let idx = Number.parseInt(key, 10);
        if (Number.isNaN(idx)) {
          const mapped = monthIndexByName.get(key.toLowerCase());
          if (typeof mapped !== 'number') continue;
          idx = mapped;
        }
        let billingItem: MonthlyBilling | undefined;
        if (Array.isArray(billingRaw)) {
          billingItem = (billingRaw as MonthlyBilling[])[idx];
        } else if (isRecord(billingRaw)) {
          const bRec = billingRaw as Record<string, MonthlyBilling>;
          billingItem = bRec[key] ?? bRec[String(idx)] ?? bRec[idx as unknown as keyof typeof bRec];
        }
        entries.push({ idx, monthlyItem, billingItem });
      }
    }

    // Detect one-based indexing
    const idxs = entries.map((e) => e.idx);
    const isOneBased = idxs.includes(1) && !idxs.includes(0);

    const rows = entries.map((e) => {
      const monthIndex = Math.max(0, Math.min(11, isOneBased ? e.idx - 1 : e.idx));
      return {
        Month: getMonthLabel(monthIndex),
        Residence: e.monthlyItem.residence ?? 0,
        CarWashing: e.monthlyItem.carWashing ?? 0,
        Days: e.monthlyItem.days ?? 0,
        GreenLandscape: e.monthlyItem.greenLandscape ?? 0,
        OpenSpace: e.monthlyItem.openSpace ?? 0,
        SwimmingPool: e.monthlyItem.swimmingPool ?? 0,
        Total: e.monthlyItem.total ?? 0,
      };
    });
    // for deploy
    this.tableData = rows;
    this.chartCategories = this.tableData.map((r) => r.Month);
    this.chartSeriesData = [
      {
        name: this.language === 'ar' ? 'السكن' : 'Residence',
        data: this.tableData.map((r) => r.Residence),
        color: '#1B8354',
        barWidth: 64,
      },
      {
        name: this.language === 'ar' ? 'غسيل السيارات' : 'Car Wash',
        data: this.tableData.map((r) => r.CarWashing),
        color: '#166A45',
        barWidth: 64,
      },
      {
        name: this.language === 'ar' ? 'المساحة الخضراء' : 'Green Landscape',
        data: this.tableData.map((r) => r.GreenLandscape),
        color: '#54C08A',
        barWidth: 64,
      },
      {
        name: this.language === 'ar' ? 'مساحة حمام السباحة' : 'Swimming Pool',
        data: this.tableData.map((r) => r.SwimmingPool),
        color: '#E5E7EB',
        barWidth: 64,
      },
      {
        name: this.language === 'ar' ? 'الفناء المنزلي' : 'Courtyard',
        data: this.tableData.map((r) => r.OpenSpace),
        color: '#14573A',
        barWidth: 64,
      },
    ];

    const sAny = this.result as unknown as Record<string, unknown>;
    const toNum = (v: unknown) => (typeof v === 'number' ? v : Number(v) || 0);
    this.summary = {
      avgBill: toNum(sAny['AvgBill'] ?? sAny['avgBill']),
      totalConsumption: toNum(sAny['TotalConsumption'] ?? sAny['totalConsumption']),
      avgConsumption: toNum(sAny['AvgConsumption'] ?? sAny['avgConsumption']),
      totalFixedCharges: toNum(sAny['TotalFixedCharges'] ?? sAny['totalFixedCharges']),
      totalVariableCharges: toNum(sAny['TotalVariableCharges'] ?? sAny['totalVariableCharges']),
      totalWastewaterCharges: toNum(sAny['TotalWastewaterCharges'] ?? sAny['totalWastewaterCharges']),
      summerIncreasePercent: toNum(sAny['SummerIncreasePercent'] ?? sAny['summerIncreasePercent']),
      winterDecreasePercent: toNum(sAny['WinterDecreasePercent'] ?? sAny['winterDecreasePercent']),
    };
  }
}
