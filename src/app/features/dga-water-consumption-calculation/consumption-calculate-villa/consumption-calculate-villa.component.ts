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
import { ChartMonthlyBillComponent } from '../chart-monthly-bill/chart-monthly-bill.component';



@Component({
  selector: 'app-consumption-calculate-villa',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, DropdownInputComponent, TextInputModernComponent2, CheckboxInputConsumptionComponent, DgaButtonComponent, ChartConsumptionComponent, AverageRegionChartComponent, ChartMonthlyBillComponent],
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
  maxConsumption = 0;
  minConsumption = 0;
  maxMonthLabel = '';
  minMonthLabel = '';

  regionOptions: Array<{ value: string; label: string }> = [];
  cityOptions: Array<{ value: string; label: string }> = [];

  // Separate variables for Area (Region) and City selection
  selectedRegion: string | null = null;
  selectedCity: string | null = null;
  selectedRegionCode: string | null = null;
  selectedRegionAvg: number | null = null;
  highestCategoryPercent: string = '0';
  highestCategoryKey: string = '';
  get highestCategoryLabel(): string {
    const key = this.highestCategoryKey;
    if (this.language === 'ar') {
      const map: Record<string, string> = {
        Residence: 'السكن',
        CarWashing: 'غسيل السيارات',
        GreenLandscape: 'المساحة الخضراء',
        SwimmingPool: 'حمام السباحة',
        OpenSpace: 'الفناء المنزلي',
      };
      return map[key] ?? key;
    } else {
      const map: Record<string, string> = {
        Residence: 'Residence',
        CarWashing: 'Car Wash',
        GreenLandscape: 'Green Landscape',
        SwimmingPool: 'Swimming Pool',
        OpenSpace: 'Open Space',
      };
      return map[key] ?? key;
    }
  }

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
    { code: 'RUH', value: 'riyadh', labelAr: 'الرياض', labelEn: 'Riyadh', provinceCode: 'RD' },
    { code: 'DWD', value: 'dawadmi', labelAr: 'الدوادمي', labelEn: 'Dawadmi', provinceCode: 'RD' },
    { code: 'MJM', value: 'al-majmaah', labelAr: 'المجمعة', labelEn: 'Al Majma\'ah', provinceCode: 'RD' },
    { code: 'SHQ', value: 'shaqra', labelAr: 'شقراء', labelEn: 'Shaqra', provinceCode: 'RD' },
    { code: 'ZLF', value: 'zulfi', labelAr: 'الزلفي', labelEn: 'Zulfi', provinceCode: 'RD' },
    { code: 'HTB', value: 'hotat-bani-tamim', labelAr: 'حوطة بني تميم', labelEn: 'Hotat Bani Tamim', provinceCode: 'RD' },
    { code: 'DIL', value: 'ad-dilam', labelAr: 'الدلم', labelEn: 'Ad-Dilam', provinceCode: 'RD' },
    { code: 'HRQ', value: 'al-hareeq', labelAr: 'الحريق', labelEn: 'Al-Hareeq', provinceCode: 'RD' },
    { code: 'DIR', value: 'diriyah', labelAr: 'الدرعية', labelEn: 'Diriyah', provinceCode: 'RD' },
    { code: 'HRM', value: 'harmah', labelAr: 'حرمة', labelEn: 'Harmah', provinceCode: 'RD' },
    { code: 'MZH', value: 'muzahmiyya', labelAr: 'المزاحمية', labelEn: 'Muzahmiyya', provinceCode: 'RD' },
    { code: 'HWS', value: 'hautat-sudair', labelAr: 'حوطة سدير', labelEn: 'Hautat Sudair', provinceCode: 'RD' },
    { code: 'DRM', value: 'dhurma', labelAr: 'ضرما', labelEn: 'Dhurma', provinceCode: 'RD' },
    //newly added cities
    { code: 'KHA', value: 'al-kharj', labelAr: 'الخرج', labelEn: 'Al Kharj', provinceCode: 'RD' },
    { code: 'WAD', value: 'wadil-dawaser', labelAr: 'وادي الدواسر', labelEn: 'Wadil-Dawaser', provinceCode: 'RD' },
    { code: 'QUE', value: 'al-queyah', labelAr: 'القويعية', labelEn: 'Al-Queyah', provinceCode: 'RD' },
    { code: 'AFJ', value: 'al-aflaj', labelAr: 'الافلاج', labelEn: 'Al-Aflaj', provinceCode: 'RD' },
    { code: 'AFF', value: 'afeef', labelAr: 'عفيف', labelEn: 'Afeef', provinceCode: 'RD' },
    { code: 'SEL', value: 'al-selail', labelAr: 'السليل', labelEn: 'Al-Selail', provinceCode: 'RD' },
    { code: 'RUM', value: 'rumah', labelAr: 'رماح', labelEn: 'Rumah', provinceCode: 'RD' },
    { code: 'THA', value: 'thadeg', labelAr: 'ثادق', labelEn: 'Thadeg', provinceCode: 'RD' },
    { code: 'HMA', value: 'huraimelaa', labelAr: 'حريملاء', labelEn: 'Huraimelaa', provinceCode: 'RD' },
    { code: 'GAT', value: 'al-gatt', labelAr: 'الغاط', labelEn: 'Al-Gatt', provinceCode: 'RD' },

    // Makkah Province (MK)
    { code: 'MKH', value: 'mecca', labelAr: 'مكة المكرمة', labelEn: 'Mecca', provinceCode: 'MK' },
    { code: 'JED', value: 'jeddah', labelAr: 'جدة', labelEn: 'Jeddah', provinceCode: 'MK' },
    { code: 'TAF', value: 'taif', labelAr: 'الطائف', labelEn: 'Taif', provinceCode: 'MK' },
    { code: 'LTH', value: 'al-lith', labelAr: 'الليث', labelEn: 'Al Lith', provinceCode: 'MK' },
    { code: 'QNF', value: 'al-qunfudhah', labelAr: 'القنفذة', labelEn: 'Al Qunfudhah', provinceCode: 'MK' },
    { code: 'RBG', value: 'rabigh', labelAr: 'رابغ', labelEn: 'Rabigh', provinceCode: 'MK' },
    { code: 'KEC', value: 'king-abdullah-economic-city', labelAr: 'مدينة الملك عبد الله الاقتصادية', labelEn: 'King Abdullah Economic City', provinceCode: 'MK' },
    //newly added cities
    { code: 'JAM', value: 'al-jammom', labelAr: 'الجموم', labelEn: 'Al-Jammom', provinceCode: 'MK' },
    { code: 'KLS', value: 'khulais', labelAr: 'الخليص', labelEn: 'Khulais', provinceCode: 'MK' },
    { code: 'KAM', value: 'al-kamel', labelAr: 'الكامل', labelEn: 'Al-Kamel', provinceCode: 'MK' },
    { code: 'KRM', value: 'al-khurma', labelAr: 'الخرمة', labelEn: 'Al-Khurma', provinceCode: 'MK' },
    { code: 'RAN', value: 'ranya', labelAr: 'رنية', labelEn: 'Ranya', provinceCode: 'MK' },
    { code: 'TUR', value: 'turba', labelAr: 'تربة', labelEn: 'Turba', provinceCode: 'MK' },
    { code: 'MUW', value: 'al-muwayh', labelAr: 'المويه', labelEn: 'Al-Muwayh', provinceCode: 'MK' },
    { code: 'MAY', value: 'al-maysan', labelAr: 'ميسان', labelEn: 'Al-Maysan', provinceCode: 'MK' },
    { code: 'UDM', value: 'al-udhaym', labelAr: 'أضم', labelEn: 'Al-\'Udhaym', provinceCode: 'MK' },
    { code: 'ARD', value: 'al-ardhiyat', labelAr: 'العرضيات', labelEn: 'Al-\'Ardhiyat', provinceCode: 'MK' },
    { code: 'BHR', value: 'bahr', labelAr: 'بحرة', labelEn: 'Bahr', provinceCode: 'MK' },

    // Madinah Province (MD)
    { code: 'MED', value: 'medina', labelAr: 'المدينة المنورة', labelEn: 'Medina', provinceCode: 'MD' },
    { code: 'YNB', value: 'yanbu', labelAr: 'ينبع', labelEn: 'Yanbu', provinceCode: 'MD' },
    { code: 'BDR', value: 'badr', labelAr: 'بدر', labelEn: 'Badr', provinceCode: 'MD' },
    { code: 'ULA', value: 'al-ula', labelAr: 'العلا', labelEn: 'Al-Ula', provinceCode: 'MD' },
    { code: 'MDB', value: 'mahd-adh-dahab', labelAr: 'مهد الذهب', labelEn: 'Mahd adh Dhahab', provinceCode: 'MD' },
    //newly added cities
    { code: 'KBR', value: 'khaibar', labelAr: 'خيبر', labelEn: 'Khaibar', provinceCode: 'MD' },
    { code: 'HAN', value: 'al-hannakiyah', labelAr: 'الحناكية', labelEn: 'Al-Hannakiyah', provinceCode: 'MD' },
    { code: 'AYS', value: 'al-ais', labelAr: 'العيص', labelEn: 'Al-Ais', provinceCode: 'MD' },
    { code: 'FRA', value: 'wadi-al-fara', labelAr: 'وادي الفرع', labelEn: 'Wadi Al-Fara', provinceCode: 'MD' },

    // Eastern Province (EP)
    { code: 'DMM', value: 'dammam', labelAr: 'الدمام', labelEn: 'Dammam', provinceCode: 'EP' },
    { code: 'ASA', value: 'al-ahsa', labelAr: 'الأحساء', labelEn: 'Al-Ahsa', provinceCode: 'EP' },
    { code: 'KHB', value: 'khobar', labelAr: 'الخبر', labelEn: 'Khobar', provinceCode: 'EP' },
    { code: 'JBL', value: 'jubail', labelAr: 'الجبيل', labelEn: 'Jubail', provinceCode: 'EP' },
    { code: 'HFB', value: 'hafr-al-batin', labelAr: 'حفر الباطن', labelEn: 'Hafr Al-Batin', provinceCode: 'EP' },
    { code: 'QTF', value: 'qatif', labelAr: 'القطيف', labelEn: 'Qatif', provinceCode: 'EP' },
    { code: 'RST', value: 'ras-tanura', labelAr: 'رأس تنورة', labelEn: 'Ras Tanura', provinceCode: 'EP' },
    { code: 'KFJ', value: 'khafji', labelAr: 'الخفجي', labelEn: 'Khafji', provinceCode: 'EP' },
    { code: 'AOD', value: 'al-olayad', labelAr: 'العديد', labelEn: 'Al-Olayad', provinceCode: 'EP' },
    { code: 'ATA', value: 'abqaiq', labelAr: 'ابقيق', labelEn: 'Abqaiq', provinceCode: 'EP' },
    { code: 'NAI', value: 'nairyah', labelAr: 'النعيرية', labelEn: 'Nairyah', provinceCode: 'EP' },
    { code: 'QRA', value: 'qarya-al-olaya', labelAr: 'قرية العليا', labelEn: 'Qarya Al Olaya', provinceCode: 'EP' },
    { code: 'BYD', value: 'baithah', labelAr: 'البيضاء', labelEn: 'Baithah', provinceCode: 'EP' },

    // Al-Qassim Province (QS)
    { code: 'BRD', value: 'buraydah', labelAr: 'بريدة', labelEn: 'Buraydah', provinceCode: 'QS' },
    { code: 'UNZ', value: 'unaizah', labelAr: 'عنيزة', labelEn: 'Unaizah', provinceCode: 'QS' },
    { code: 'RSS', value: 'ar-rass', labelAr: 'الرس', labelEn: 'Ar Rass', provinceCode: 'QS' },
    { code: 'BKR', value: 'al-bukayriyah', labelAr: 'البكيرية', labelEn: 'Al Bukayriyah', provinceCode: 'QS' },
    { code: 'MDN', value: 'al-midhnab', labelAr: 'المذنب', labelEn: 'Al Midhnab', provinceCode: 'QS' },
    { code: 'BDA', value: 'al-badaya', labelAr: 'البدائع', labelEn: 'Al Badaya', provinceCode: 'QS' },
    { code: 'ASH', value: 'al-asyah', labelAr: 'الأسياح', labelEn: 'Al Asyah', provinceCode: 'QS' },
    { code: 'BNH', value: 'an-nabhaniyah', labelAr: 'النبهانية', labelEn: 'An Nabhaniyah', provinceCode: 'QS' },
    { code: 'AHS', value: 'ash-shimasiyah', labelAr: 'الشماسية', labelEn: 'Ash Shimasiyah', provinceCode: 'QS' },
    { code: 'AUY', value: 'uyun-al-jawa', labelAr: 'عيون الجواء', labelEn: 'Uyun Al Jawa', provinceCode: 'QS' },
    { code: 'RKH', value: 'riyadh-al-khabra', labelAr: 'رياض الخبراء', labelEn: 'Riyadh Al Khabra', provinceCode: 'QS' },
    { code: 'UGF', value: 'uglat-asugoor', labelAr: 'عقلة الصقور', labelEn: 'Uglat Asugoor', provinceCode: 'QS' },
    { code: 'DHR', value: 'dariyah', labelAr: 'ضريه', labelEn: 'Dariyah', provinceCode: 'QS' },
    //newly added cities
    { code: 'ABN', value: 'abnat', labelAr: 'أبانات', labelEn: 'Abanat', provinceCode: 'QS' },

    // Asir Province (AS)
    { code: 'ABH', value: 'abha', labelAr: 'أبها', labelEn: 'Abha', provinceCode: 'AS' },
    { code: 'KMS', value: 'khamis-mushait', labelAr: 'خميس مشيط', labelEn: 'Khamis Mushait', provinceCode: 'AS' },
    { code: 'NMS', value: 'al-namas', labelAr: 'النماص', labelEn: 'Al-Namas', provinceCode: 'AS' },
    { code: 'BHH', value: 'bisha', labelAr: 'بيشة', labelEn: 'Bisha', provinceCode: 'AS' },
    { code: 'MHY', value: 'mahayil', labelAr: 'محايل', labelEn: 'Mahayil', provinceCode: 'AS' },
    { code: 'TGH', value: 'tathlith', labelAr: 'تثليث', labelEn: 'Tathlith', provinceCode: 'AS' },
    { code: 'TJN', value: 'tuhayat-janub', labelAr: 'ظهران الجنوب', labelEn: 'Tuhayat Janub', provinceCode: 'AS' },
    { code: 'SRB', value: 'sarat-abidah', labelAr: 'سراة عبيدة', labelEn: 'Sarat Abidah', provinceCode: 'AS' },
    { code: 'RGJ', value: 'rijal-almaa', labelAr: 'رجال المع', labelEn: 'Rijal Almaa', provinceCode: 'AS' },
    { code: 'BLQ', value: 'balqarn', labelAr: 'بلقرن', labelEn: 'Balqarn', provinceCode: 'AS' },
    { code: 'AHJ', value: 'ahad-rufaida', labelAr: 'أحد رفيدة', labelEn: 'Ahad Rufaida', provinceCode: 'AS' },
    { code: 'MJR', value: 'al-majardah', labelAr: 'المجاردة', labelEn: 'Al-Majardah', provinceCode: 'AS' },
    { code: 'BRK', value: 'al-birk', labelAr: 'البرك', labelEn: 'Al-Birk', provinceCode: 'AS' },
    { code: 'BRQ', value: 'bareq', labelAr: 'بارق', labelEn: 'Bareq', provinceCode: 'AS' },
    { code: 'TNM', value: 'tanuma', labelAr: 'تنومة', labelEn: 'Tanuma', provinceCode: 'AS' },
    { code: 'HRJ', value: 'al-harajah', labelAr: 'الحرجة', labelEn: 'Al-Harajah', provinceCode: 'AS' },
    { code: 'TRY', value: 'tareeb', labelAr: 'طريب', labelEn: 'Tareeb', provinceCode: 'AS' },
    { code: 'AMW', value: 'al-awa', labelAr: 'الامواه', labelEn: 'Al-Awa', provinceCode: 'AS' },
    //newly added cities
    { code: 'FSH', value: 'al-farshah', labelAr: 'الفرشة', labelEn: 'Al-Farshah', provinceCode: 'AS' },

    // Tabuk Province (TB)
    { code: 'TBK', value: 'tabuk', labelAr: 'تبوك', labelEn: 'Tabuk', provinceCode: 'TB' },
    { code: 'WJH', value: 'al-wajh', labelAr: 'الوجه', labelEn: 'Al Wajh', provinceCode: 'TB' },
    { code: 'DBA', value: 'duba', labelAr: 'ضباء', labelEn: 'Duba', provinceCode: 'TB' },
    { code: 'TYM', value: 'tayma', labelAr: 'تيماء', labelEn: 'Tayma', provinceCode: 'TB' },
    { code: 'MLH', value: 'al-muwailih', labelAr: 'أملج', labelEn: 'Al Muwailih', provinceCode: 'TB' },
    { code: 'HQL', value: 'haql', labelAr: 'حقل', labelEn: 'Haql', provinceCode: 'TB' },
    { code: 'ABD', value: 'al-bada', labelAr: 'البدع', labelEn: 'Al Bada', provinceCode: 'TB' },

    // Ha'il Province (HA)
    { code: 'HAL', value: 'ha-il', labelAr: 'حائل', labelEn: "Ha'il", provinceCode: 'HA' },
    { code: 'BQA', value: 'baqa', labelAr: 'بقعاء', labelEn: 'Baqa', provinceCode: 'HA' },
    { code: 'GZL', value: 'al-ghazalah', labelAr: 'الغزالة', labelEn: 'Al-Ghazalah', provinceCode: 'HA' },
    { code: 'SHN', value: 'ash-shinan', labelAr: 'الشنان', labelEn: 'Ash Shinan', provinceCode: 'HA' },
    { code: 'HAT', value: 'al-hait', labelAr: 'الحائط', labelEn: 'Al Hait', provinceCode: 'HA' },
    { code: 'SLM', value: 'as-sulaymi', labelAr: 'السليمي', labelEn: 'As Sulaymi', provinceCode: 'HA' },
    { code: 'SHM', value: 'ash-shamli', labelAr: 'الشملي', labelEn: 'Ash Shamli', provinceCode: 'HA' },
    { code: 'MFW', value: 'moqaq', labelEn: 'Moqaq', labelAr: 'موقق', provinceCode: 'HA' },
    { code: 'SMR', value: 'samra', labelEn: 'Samra', labelAr: 'سميراء', provinceCode: 'HA' },

    // Northern Borders Province (NB)
    { code: 'ARR', value: 'arar', labelEn: 'Arar', labelAr: 'عرعر', provinceCode: 'NB' },
    { code: 'RFH', value: 'rafha', labelEn: 'Rafha', labelAr: 'رفحاء', provinceCode: 'NB' },
    { code: 'TRF', value: 'turaif', labelEn: 'Turaif', labelAr: 'طريف', provinceCode: 'NB' },
    { code: 'AWQ', value: 'al-uwayqilah', labelEn: 'Al Uwayqilah', labelAr: 'العويقلية', provinceCode: 'NB' },
    // Jazan Province (JZ)
    { code: 'JZN', value: 'jizan', labelAr: 'جازان', labelEn: 'Jizan', provinceCode: 'JZ' },
    { code: 'SBY', value: 'sabya', labelAr: 'صبيا', labelEn: 'Sabya', provinceCode: 'JZ' },
    { code: 'BSH', value: 'baish', labelAr: 'بيش', labelEn: 'Baish', provinceCode: 'JZ' },
    { code: 'ABU', value: 'abu-arish', labelAr: 'أبو عريش', labelEn: 'Abu Arish', provinceCode: 'JZ' },
    { code: 'SMT', value: 'samta', labelAr: 'صامطة', labelEn: 'Samta', provinceCode: 'JZ' },
    { code: 'DYR', value: 'al-dayer', labelAr: 'الدائر', labelEn: 'Al Dayer', provinceCode: 'JZ' },
    { code: 'MAS', value: 'al-masarhah', labelAr: 'أحد المسارحة', labelEn: 'Al Masarhah', provinceCode: 'JZ' },
    { code: 'ADR', value: 'al-aridah', labelAr: 'العارضة', labelEn: 'Al Aridah', provinceCode: 'JZ' },
    { code: 'AJB', value: 'al-aydabi', labelAr: 'العيدابي', labelEn: 'Al Aydabi', provinceCode: 'JZ' },
    { code: 'HUR', value: 'haroub', labelAr: 'هروب', labelEn: 'Haroub', provinceCode: 'JZ' },
    { code: 'FAF', value: 'faifa', labelAr: 'فيفا', labelEn: 'Faifa', provinceCode: 'JZ' },
    { code: 'TWL', value: 'al-tuwal', labelAr: 'الطوال', labelEn: 'Al Tuwal', provinceCode: 'JZ' },
    { code: 'RTH', value: 'al-reeth', labelAr: 'الريث', labelEn: 'Al Reeth', provinceCode: 'JZ' },
    { code: 'DUM', value: 'damad', labelAr: 'ضمد', labelEn: 'Damad', provinceCode: 'JZ' },
    { code: 'FRS', value: 'farasan-islands', labelAr: 'جزر فرسان', labelEn: 'Farasan Islands', provinceCode: 'JZ' },
    //newly added cities
    { code: 'HRT', value: 'al-harth', labelAr: 'الحرث', labelEn: 'Al-Harth', provinceCode: 'JZ' },
    { code: 'DRB', value: 'al-darb', labelAr: 'الدرب', labelEn: 'Al-Darb', provinceCode: 'JZ' },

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


  // get highestCategoryPercent(): number {

  // }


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
      NumPeople: [
        null,
        [Validators.required, Validators.min(1), Validators.maxLength(10)],
      ],
      LandscapeArea: [null],
      NumTrees: [null],
      PoolDimensionsM: this.fb.array([
        this.fb.control(null),
        this.fb.control(null),
        this.fb.control(null),
      ]),
      PoolPreset: [],
      PoolChangeMonths: [],
      ShowPoolParts: [false],
      Region: [null, [Validators.required]],
      City: [null, [Validators.required]],
      OpenSpaceArea: [null],
      OpenSpaceWashFreq: [null],
      NumCars: [null],
      CarWashFreq: [null],
      MeterSize: [null],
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
      const selectedCode = this.saRegionsBase.find(r => r.value === val || r.code === val)?.code ?? null;
      this.selectedRegionCode = selectedCode;
      const avgItem = selectedCode ? this.newChartAvgData.find(d => d.code === selectedCode) : undefined;
      this.selectedRegionAvg = avgItem?.avg ?? null;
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

  private computeHighestCategoryPercent() {
    const categories = ['Residence', 'GreenLandscape', 'SwimmingPool', 'OpenSpace', 'CarWashing'];
    const keyMap: Record<string, string> = {
      Residence: 'residence',
      GreenLandscape: 'greenLandscape',
      SwimmingPool: 'swimmingPool',
      OpenSpace: 'openSpace',
      CarWashing: 'carWashing',
    };
    const resAny: any = this.result as any;
    const monthly: any = resAny?.monthly ?? resAny?.Monthly ?? {};
    const monthsEn = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const monthsAr = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    const getMonthObj = (i: number) => {
      if (Array.isArray(monthly)) {
        // Prefer 0-based arrays, fallback to one-based
        return monthly[i] ?? monthly[i + 1] ?? null;
      }
      const idx1 = i + 1;
      return monthly[idx1] ?? monthly[i] ?? monthly[String(idx1)] ?? monthly[String(i)] ?? monthly[monthsEn[i]] ?? monthly[monthsAr[i]] ?? null;
    };
    const categoryTotals = categories.reduce((acc, cat) => {
      acc[cat] = 0;
      for (let i = 0; i < 12; i++) {
        const monthObj: any = getMonthObj(i);
        const prop = keyMap[cat] ?? cat;
        const val = monthObj ? (monthObj[prop] ?? monthObj[cat] ?? 0) : 0;
        acc[cat] += Number(val) || 0;
      }
      return acc;
    }, {} as Record<string, number>);
    const totalConsumptionAllCategories = Object.values(categoryTotals).reduce((a, b) => a + b, 0);
    let highestCategory = '';
    let highestValue = 0;
    for (const [cat, val] of Object.entries(categoryTotals)) {
      if (val > highestValue) {
        highestValue = val;
        highestCategory = cat;
      }
    }
    const highestCategoryPercent = totalConsumptionAllCategories
      ? ((highestValue / totalConsumptionAllCategories) * 100).toFixed(2)
      : '0';
    this.highestCategoryPercent = highestCategoryPercent;
    this.highestCategoryKey = highestCategory;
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

  newChartAvgData = [
    { id: 1, area: "الرياض", avg: 66.48, code: "RD" },
    { id: 2, area: "مكة المكرمة", avg: 81.39, code: "MK" },
    { id: 3, area: "المدينة المنورة", avg: 69.72, code: "MD" },
    { id: 4, area: "المنطقة الشرقية", avg: 67.73, code: "EP" },
    { id: 5, area: "تبوك", avg: 63.00, code: "TB" },
    { id: 6, area: "حائل", avg: 30.37, code: "HA" },
    { id: 7, area: "الجوف", avg: 41.73, code: "JF" },
    { id: 8, area: "القصيم", avg: 36.09, code: "QS" },
    { id: 9, area: "الحدود الشمالية", avg: 44.64, code: "NB" },
    { id: 10, area: "نجران", avg: 22.51, code: "NJ" },
    { id: 11, area: "عسير", avg: 42.40, code: "AS" },
    { id: 12, area: "جازان", avg: 33.09, code: "JZ" },
    { id: 13, area: "الباحة", avg: 29.08, code: "BH" },
  ]

  private poolOptionsBase: { labelEn: string; labelAr: string; value: string }[] = [
    { labelEn: 'Small (2x3x1m)', labelAr: 'صغير (2×3×1م)', value: '[2,3,1]' },
    { labelEn: 'Medium (5x5x3m)', labelAr: 'متوسط (5×5×3م)', value: '[5, 5, 3]' },
    { labelEn: 'Large (4x6x2m)', labelAr: 'كبير (4×6×2م)', value: '[4,6,2]' },
    { labelEn: 'Custom', labelAr: 'مخصص', value: '' },
  ];
  get poolOptions(): { label: string; value: string }[] {
    const isAr = this.language === 'ar';
    return this.poolOptionsBase.map(o => ({ label: isAr ? o.labelAr : o.labelEn, value: o.value }));
  }

  onPoolPresetSelected(option: any) {
    const v = option?.value ?? '';
    if (v === '') {
      this.poolDimensions.at(0).setValue(0, { emitEvent: false });
      this.poolDimensions.at(1).setValue(0, { emitEvent: false });
      this.poolDimensions.at(2).setValue(0, { emitEvent: false });
      return;
    }
    try {
      const arr = JSON.parse(v);
      const a0 = Number(arr[0]) || 0;
      const a1 = Number(arr[1]) || 0;
      const a2 = Number(arr[2]) || 0;
      this.poolDimensions.at(0).setValue(a0, { emitEvent: false });
      this.poolDimensions.at(1).setValue(a1, { emitEvent: false });
      this.poolDimensions.at(2).setValue(a2, { emitEvent: false });
    } catch { }
  }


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
      if (raw === null || raw === undefined || isEmptyString) {
        (payload as Record<string, unknown>)[key as string] = 0;
        return;
      }
      const num = Number(raw);
      if (!Number.isNaN(num))
        (payload as Record<string, unknown>)[key as string] = num;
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
        this.setMaxConsumption(res.maxMonth);
        this.setMinConsumption(res.minMonth);
        this.computeHighestCategoryPercent();
        this.submitting = false;
      },
      error: () => {
        this.submitting = false;
      },
    });
  }

  setMaxConsumption(maxMonth: number) {
    const r: any = this.result as any;
    const monthly = r?.monthly ?? r?.Monthly ?? [];
    const item = Array.isArray(monthly) ? monthly[maxMonth] : monthly?.[maxMonth];
    this.maxConsumption = item?.total ?? 0;
    this.maxMonthLabel = this.monthLabelFromIndex(maxMonth);
  }
  setMinConsumption(minMonth: number) {
    const r: any = this.result as any;
    const monthly = r?.monthly ?? r?.Monthly ?? [];
    const item = Array.isArray(monthly) ? monthly[minMonth] : monthly?.[minMonth];
    this.minConsumption = item?.total ?? 0;
    this.minMonthLabel = this.monthLabelFromIndex(minMonth);
  }

  private monthLabelFromIndex(idx: number): string {
    const monthsEn = [
      '',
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
      '',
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
    const r: any = this.result as any;
    const monthly = r?.monthly ?? r?.Monthly ?? [];
    let index = idx;
    if (Array.isArray(monthly)) {
      const zeroExists = monthly[0] !== undefined;
      const oneExists = monthly[1] !== undefined;
      if (!zeroExists && oneExists) index = idx - 1;
    }
    index = Math.max(0, Math.min(11, index));
    return this.language === 'ar' ? monthsAr[index] : monthsEn[index];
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
