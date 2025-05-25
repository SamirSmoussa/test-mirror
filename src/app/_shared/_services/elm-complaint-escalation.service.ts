import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ComplaintStatus } from '../_models/IEscalations.interface';

export interface ELMComplaintEscalationRequest {
  // Beneficiary Information
  beneficiaryFirstName: string;
  beneficiaryLastName: string;
  beneficiaryIdentityNumber: string;
  beneficiaryMobileNumber: string;
  beneficiaryRegion: string;
  beneficiaryCity: string;

  // Complaint Information
  relatedAuthorityName: number;
  relatedAuthorityComplaintNumber: string;
  relatedAuthorityAccountId: number;
  description: string;

  // Classification
  classification: number;

  // Classification-specific fields (optional)
  invoicingComplaintsType?: number;
  invoiceNumber?: string;
  qualityOfServiceType?: number;
  serviceQualityNote?: string;
  tankerComplaintType?: number;
  tankerRequestNumber?: string;
  violationReason?: string;
  violationNumber?: string;
  waterQualityType?: number;
  waterSourceType?: number;
  waterOutageType?: number;

  // Optional Attachment
  attachment?: File;
}

export interface ELMComplaintEscalationResponse {
  success: boolean;
  message: string;
  escalationId?: string;
  crmTicketNumber?: string;
  errorDetails?: any;
}

export enum ComplaintClassification {
  InvoicingComplaints = 342,
  Tanker = 343,
  GeneralComplaint = 344,
  QualityOfService = 345,
  Violation = 346,
  WaterQuality = 347,
  WaterSource = 348
}

export interface Region {
  code: string;
  nameEn: string;
  nameAr: string;
}

export interface City {
  code: string;
  nameEn: string;
  nameAr: string;
  regionCode: string;
}

@Injectable({
  providedIn: 'root',
})
export class ElmComplaintEscalationService {
  private apiUrl = environment.apiUrl + '/api/ELM_CRM_ComplaintEscalation';

  status: any[] = [
    {
      id: ComplaintStatus.New,
      title: { en: 'New', ar: 'جديد' },
      class: 'new',
    },
    {
      id: ComplaintStatus.UnderReview,
      title: { en: 'In Progress', ar: 'قيد المراجعة' },
      class: 'under-review',
    },
    {
      id: ComplaintStatus.Accepted,
      title: { en: 'Accepted', ar: 'مقبول' },
      class: 'accepted',
    },
    {
      id: ComplaintStatus.Rejected,
      title: { en: 'Rejected', ar: 'مرفوض' },
      class: 'rejected',
    },
    {
      id: ComplaintStatus.Processed,
      title: { en: 'Resolved', ar: 'تمت المعالجة' },
      class: 'processed',
    },
    {
      id: ComplaintStatus.Completed,
      title: { en: 'Completed', ar: 'مكتمل' },
      class: 'completed',
    }
  ];

  // Classification options for dropdowns
  invoicingTypes: any[] = [
    { id: 1, title: { en: 'Inactive sewage service invoiced', ar: 'تم فوترة خدمة صرف غير نشطة' } },
    { id: 2, title: { en: 'Inactive water service invoiced', ar: 'تم فوترة خدمة مياه غير نشطة' } },
    { id: 3, title: { en: 'The invoice has not been issued', ar: 'لم يتم اصدار فاتورة' } },
    { id: 4, title: { en: 'Current month invoice amount is high', ar: 'مبلغ فاتورة الشهر الحالي مرتفعة' } },
    { id: 5, title: { en: 'Previous months invoices amount is high', ar: 'مبلغ فواتير الأشهر السابقة مرتفعة' } }
  ];

  tankerTypes: any[] = [
    { id: 1, title: { en: 'Tanker complaint', ar: 'شكوى على ناقلة' } }
  ];

  qualityOfServiceTypes: any[] = [
    { id: 1, title: { en: 'Household sewer connection', ar: 'توصيلة صرف منزلية' } },
    { id: 2, title: { en: 'Household water connection', ar: 'توصيلة مياه منزلية' } },
    { id: 3, title: { en: 'Other', ar: 'أخرى' } }
  ];

  waterQualityTypes: any[] = [
    { id: 1, title: { en: 'Water quality complaint', ar: 'شكوى جودة مياه' } }
  ];

  waterSourceTypes: any[] = [
    { id: 1, title: { en: 'Water Outage', ar: 'انقطاع المياه' } }
  ];

  waterOutageTypes: any[] = [
    { id: 1, title: { en: 'Leakage causing water shortage', ar: 'تسرب تسبب في نقص المياه' } },
    { id: 2, title: { en: 'Low water pressure', ar: 'ضغط المياه ضعيف' } },
    { id: 3, title: { en: 'Meter not working', ar: 'العداد لا يعمل' } },
    { id: 4, title: { en: 'The water has not reached me according to the pumping schedule', ar: 'لم تصلني المياه بناء على جدول الضخ' } },
    { id: 5, title: { en: 'Payment has been made in advance, but water has not been provided', ar: 'تم الدفع مسبقا ولم يتم توفير المياه' } },
    { id: 6, title: { en: 'Other', ar: 'أخرى' } }
  ];

  // Custom regions data
  regions: Region[] = [
    { code: '1', nameEn: 'Riyadh Region', nameAr: 'منطقة الرياض' },
    { code: '5', nameEn: 'Eastern Region', nameAr: 'المنطقة الشرقية' },
    { code: '13', nameEn: 'Al Jouf Region', nameAr: 'منطقة الجوف' },
    { code: '9', nameEn: 'Northern Borders Region', nameAr: 'منطقة الحدود الشمالية' },
    { code: '4', nameEn: 'Al Qaseem Region', nameAr: 'منطقة القصيم' },
    { code: '8', nameEn: 'Ha\'il Region', nameAr: 'منطقة حائل' },
    { code: '3', nameEn: 'Al Madinah Region', nameAr: 'منطقة المدينة المنورة' },
    { code: '7', nameEn: 'Tabuk Region', nameAr: 'منطقة تبوك' },
    { code: '12', nameEn: 'Al Bahah Region', nameAr: 'منطقة الباحة' },
    { code: '6', nameEn: 'Aseer Region', nameAr: 'منطقة عسير' },
    { code: '10', nameEn: 'Jazan Region', nameAr: 'منطقة جازان' },
    { code: '11', nameEn: 'Najran Region', nameAr: 'منطقة نجران' },
    { code: '2', nameEn: 'Makkah Region', nameAr: 'منطقة مكة المكرمة' }
  ];

  // Custom cities data
  cities: City[] = [
    { code: '1', nameEn: 'Riyadh City', nameAr: 'مدينة الرياض', regionCode: '1' },
    { code: '2', nameEn: 'Diriyah', nameAr: 'محافظة الدرعية', regionCode: '1' },
    { code: '3', nameEn: 'Al Kharj', nameAr: 'محافظة الخرج', regionCode: '1' },
    { code: '4', nameEn: 'Dawadmi', nameAr: 'محافظة الدوادمي', regionCode: '1' },
    { code: '5', nameEn: 'Al Majma\'ah', nameAr: 'محافظة المجمعة', regionCode: '1' },
    { code: '6', nameEn: 'Al Quwaiiyah', nameAr: 'محافظة القويعية', regionCode: '1' },
    { code: '7', nameEn: 'Wadi Al-Dawaser', nameAr: 'محافظة وادي الدواسر', regionCode: '1' },
    { code: '8', nameEn: 'Al Aflaj', nameAr: 'محافظة الأفلاج', regionCode: '1' },
    { code: '9', nameEn: 'Al Zulfi', nameAr: 'محافظة الزلفي', regionCode: '1' },
    { code: '10', nameEn: 'Shaqra', nameAr: 'محافظة شقراء', regionCode: '1' },
    { code: '11', nameEn: 'Hotat Bani Tamim', nameAr: 'محافظة حوطة بني تميم', regionCode: '1' },
    { code: '12', nameEn: 'Afif', nameAr: 'محافظة عفيف', regionCode: '1' },
    { code: '13', nameEn: 'As Sulayyil', nameAr: 'محافظة السليل', regionCode: '1' },
    { code: '14', nameEn: 'Dhurma', nameAr: 'محافظة ضرماء', regionCode: '1' },
    { code: '15', nameEn: 'Muzahmiyya', nameAr: 'محافظة المزاحمية', regionCode: '1' },
    { code: '16', nameEn: 'Rimah', nameAr: 'محافظة رماح', regionCode: '1' },
    { code: '17', nameEn: 'Thadiq', nameAr: 'محافظة ثادق', regionCode: '1' },
    { code: '18', nameEn: 'Huraymila', nameAr: 'محافظة حريملاء', regionCode: '1' },
    { code: '19', nameEn: 'Al Hariq', nameAr: 'محافظة الحريق', regionCode: '1' },
    { code: '20', nameEn: 'Al Ghat', nameAr: 'محافظة الغاط', regionCode: '1' },
    { code: '21', nameEn: 'Marat', nameAr: 'محافظة مرات', regionCode: '1' },
    { code: '22', nameEn: 'Ad Dilam', nameAr: 'محافظة الدلم', regionCode: '1' },
    { code: '23', nameEn: 'Ar Rayn', nameAr: 'محافظة الرين', regionCode: '1' },

    { code: '24', nameEn: 'Makkah City', nameAr: 'مدينة مكة المكرمة', regionCode: '2' },
    { code: '25', nameEn: 'Jeddah', nameAr: 'محافظة جده', regionCode: '2' },
    { code: '26', nameEn: 'Al Ta\'if', nameAr: 'محافظة الطائف', regionCode: '2' },
    { code: '27', nameEn: 'Al Qunfudhah', nameAr: 'القنفذه محافظة', regionCode: '2' },
    { code: '28', nameEn: 'Al Lith', nameAr: 'محافظة الليث', regionCode: '2' },
    { code: '29', nameEn: 'Rabigh', nameAr: 'محافظة رابغ', regionCode: '2' },
    { code: '30', nameEn: 'Al Jumum', nameAr: 'محافظة الجموم', regionCode: '2' },
    { code: '31', nameEn: 'Khulais', nameAr: 'محافظة خليص', regionCode: '2' },
    { code: '32', nameEn: 'Al Kamil', nameAr: 'محافظة الكامل', regionCode: '2' },
    { code: '33', nameEn: 'Al Khurma', nameAr: 'محافظة الخرمة', regionCode: '2' },
    { code: '34', nameEn: 'Ranyah', nameAr: 'رنيه محافظة', regionCode: '2' },
    { code: '35', nameEn: 'Turbah', nameAr: 'محافظة تربة', regionCode: '2' },
    { code: '36', nameEn: 'Maysan', nameAr: 'محافظة ميسان', regionCode: '2' },
    { code: '37', nameEn: 'Al Muwayh', nameAr: 'محافظة المويه', regionCode: '2' },
    { code: '38', nameEn: 'Adham', nameAr: 'محافظة أضم', regionCode: '2' },
    { code: '39', nameEn: 'Ardiyat', nameAr: 'محافظة العرضيات', regionCode: '2' },
    { code: '40', nameEn: 'Bahrah', nameAr: 'محافظة بحره', regionCode: '2' },

    { code: '41', nameEn: 'Medinah City', nameAr: 'مدينة المدينة المنورة', regionCode: '3' },
    { code: '42', nameEn: 'Yanbu', nameAr: 'محافظة ينبع', regionCode: '3' },
    { code: '43', nameEn: 'Al Ula', nameAr: 'محافظة العلا', regionCode: '3' },
    { code: '44', nameEn: 'Al Mahd', nameAr: 'محافظة المهد', regionCode: '3' },
    { code: '45', nameEn: 'Badr', nameAr: 'محافظة بدر', regionCode: '3' },
    { code: '46', nameEn: 'Khaybar', nameAr: 'محافظة خيبر', regionCode: '3' },
    { code: '47', nameEn: 'Al Hanakiyah', nameAr: 'الحناكية محافظة', regionCode: '3' },
    { code: '48', nameEn: 'Al Ais', nameAr: 'محافظة العيص', regionCode: '3' },
    { code: '49', nameEn: 'Wadi Al For a\'a', nameAr: 'محافظة وادي الفرع', regionCode: '3' },

    { code: '50', nameEn: 'Buraydah', nameAr: 'مدينة بريدة', regionCode: '4' },
    { code: '51', nameEn: 'Unaizah', nameAr: 'محافظة عنيزة', regionCode: '4' },
    { code: '52', nameEn: 'Ar Rass', nameAr: 'محافظة الرس', regionCode: '4' },
    { code: '53', nameEn: 'Al Mithnab', nameAr: 'محافظة المذنب', regionCode: '4' },
    { code: '54', nameEn: 'Al Bukayriyah', nameAr: 'محافظة البكيرية', regionCode: '4' },
    { code: '55', nameEn: 'Al Badayea', nameAr: 'محافظة البدائع', regionCode: '4' },
    { code: '56', nameEn: 'Asyah', nameAr: 'محافظة الأسياح', regionCode: '4' },
    { code: '57', nameEn: 'An Nabhaniyah', nameAr: 'النبهانية محافظة', regionCode: '4' },
    { code: '58', nameEn: 'Uyun Al Jawa', nameAr: 'محافظة عيون الجواء', regionCode: '4' },
    { code: '59', nameEn: 'Riyadh Al Khabra', nameAr: 'محافظة رياض الخبراء', regionCode: '4' },
    { code: '60', nameEn: 'Al Shamasiyah', nameAr: 'محافظة الشماسية', regionCode: '4' },
    { code: '61', nameEn: 'Uglat Asugour', nameAr: 'محافظة عقلة الصقور', regionCode: '4' },
    { code: '62', nameEn: 'Dariyah', nameAr: 'محافظة ضرية', regionCode: '4' },
    { code: '63', nameEn: 'Abanat', nameAr: 'أبانات محافظة', regionCode: '4' },

    { code: '64', nameEn: 'Dammam', nameAr: 'مدينة الدمام', regionCode: '5' },
    { code: '65', nameEn: 'Al Ahsa', nameAr: 'محافظة الإحساء', regionCode: '5' },
    { code: '66', nameEn: 'Hafar Al Batin', nameAr: 'محافظة حفر الباطن', regionCode: '5' },
    { code: '67', nameEn: 'Al Jubail', nameAr: 'محافظة الجبيل', regionCode: '5' },
    { code: '68', nameEn: 'Al Qatif', nameAr: 'محافظة القطيف', regionCode: '5' },
    { code: '69', nameEn: 'Al Khobar', nameAr: 'محافظة الخبر', regionCode: '5' },
    { code: '70', nameEn: 'Al Khafji', nameAr: 'محافظة الخفجي', regionCode: '5' },
    { code: '71', nameEn: 'Ras Tanura', nameAr: 'محافظة رأس تنورة', regionCode: '5' },
    { code: '72', nameEn: 'Baqiq', nameAr: 'محافظة بقيق', regionCode: '5' },
    { code: '73', nameEn: 'Nairyah', nameAr: 'محافظة النعيرية', regionCode: '5' },
    { code: '74', nameEn: 'Qaryat Al Ulya', nameAr: 'محافظة قرية العليا', regionCode: '5' },
    { code: '75', nameEn: 'Al Udeid', nameAr: 'محافظة العديد', regionCode: '5' },
    { code: '76', nameEn: 'Al Bayda\'', nameAr: 'محافظة البيضاء', regionCode: '5' },

    { code: '77', nameEn: 'Abha', nameAr: 'مدينة أبـها', regionCode: '6' },
    { code: '78', nameEn: 'Khamis Mushait', nameAr: 'محافظة خميس مشيط', regionCode: '6' },
    { code: '79', nameEn: 'Bisha', nameAr: 'محافظة بيشة', regionCode: '6' },
    { code: '80', nameEn: 'Al Namas', nameAr: 'محافظة النماص', regionCode: '6' },
    { code: '81', nameEn: 'Muhayil', nameAr: 'محافظة محايل', regionCode: '6' },
    { code: '82', nameEn: 'Sarat Abidah', nameAr: 'محافظة سراة عبيدة', regionCode: '6' },
    { code: '83', nameEn: 'Tathleeth', nameAr: 'محافظة تثليث', regionCode: '6' },
    { code: '84', nameEn: 'Rijal Almaa', nameAr: 'محافظة رجال ألمع', regionCode: '6' },
    { code: '85', nameEn: 'Ahad Rafidah', nameAr: 'محافظة أحد رفيدة', regionCode: '6' },
    { code: '86', nameEn: 'Dharan Al Janub', nameAr: 'محافظة ظهران الجنوب', regionCode: '6' },
    { code: '87', nameEn: 'Balqarn', nameAr: 'محافظة بلقرن', regionCode: '6' },
    { code: '88', nameEn: 'Al Majardah', nameAr: 'المجاردة محافظة', regionCode: '6' },
    { code: '89', nameEn: 'Tanomah', nameAr: 'تنومة محافظة', regionCode: '6' },
    { code: '90', nameEn: 'Turaib', nameAr: 'طريب محافظة', regionCode: '6' },
    { code: '91', nameEn: 'Bariq', nameAr: 'محافظة بارق', regionCode: '6' },
    { code: '92', nameEn: 'Al-Barak', nameAr: 'محافظة البرك', regionCode: '6' },
    { code: '93', nameEn: 'Al-Harjah', nameAr: 'محافظة الحرجة', regionCode: '6' },
    { code: '94', nameEn: 'Al-Amwah', nameAr: 'محافظة الأمواه', regionCode: '6' },
    { code: '95', nameEn: 'Al-Farshah', nameAr: 'محافظة الفرشة', regionCode: '6' },

    { code: '96', nameEn: 'Tabuk City', nameAr: 'مدينة تبوك', regionCode: '7' },
    { code: '97', nameEn: 'Al-Wajh', nameAr: 'محافظة الوجه', regionCode: '7' },
    { code: '98', nameEn: 'Duba', nameAr: 'محافظة ضباء', regionCode: '7' },
    { code: '99', nameEn: 'Tayma', nameAr: 'محافظة تيماء', regionCode: '7' },
    { code: '100', nameEn: 'Umluj', nameAr: 'محافظة أملج', regionCode: '7' },
    { code: '101', nameEn: 'Haql', nameAr: 'محافظة حقل', regionCode: '7' },
    { code: '102', nameEn: 'Al-Bad\'', nameAr: 'محافظة البدع', regionCode: '7' },

    { code: '103', nameEn: 'Hail City', nameAr: 'مدينة حائل', regionCode: '8' },
    { code: '104', nameEn: 'Baqaa', nameAr: 'محافظة بقعاء', regionCode: '8' },
    { code: '105', nameEn: 'Al-Ghazalah', nameAr: 'محافظة الغزالة', regionCode: '8' },
    { code: '106', nameEn: 'Al-Shinan', nameAr: 'محافظة الشنان', regionCode: '8' },
    { code: '107', nameEn: 'Al-Sulaimi', nameAr: 'السليمي محافظة', regionCode: '8' },
    { code: '108', nameEn: 'Al-Hait', nameAr: 'محافظة الحائط', regionCode: '8' },
    { code: '109', nameEn: 'Sumaira\'a', nameAr: 'محافظة سميراء', regionCode: '8' },
    { code: '110', nameEn: 'Al-Shamli', nameAr: 'الشملي محافظة', regionCode: '8' },
    { code: '111', nameEn: 'Mawqaq', nameAr: 'موقق محافظة', regionCode: '8' },

    { code: '112', nameEn: 'Arar', nameAr: 'مدينة عرعر', regionCode: '9' },
    { code: '113', nameEn: 'Rafha', nameAr: 'محافظة رفحاء', regionCode: '9' },
    { code: '114', nameEn: 'Turaif', nameAr: 'محافظة طريف', regionCode: '9' },
    { code: '115', nameEn: 'Al-Uwayqilah', nameAr: 'العويقيلة محافظة', regionCode: '9' },

    { code: '116', nameEn: 'Jazan City', nameAr: 'مدينة جازان', regionCode: '10' },
    { code: '117', nameEn: 'Sabya', nameAr: 'صبياء محافظة', regionCode: '10' },
    { code: '118', nameEn: 'Abu Arish', nameAr: 'محافظة أبو عريش', regionCode: '10' },
    { code: '119', nameEn: 'Samtah', nameAr: 'محافظة صامطة', regionCode: '10' },
    { code: '120', nameEn: 'Al-Harth', nameAr: 'محافظة الحرث', regionCode: '10' },
    { code: '121', nameEn: 'Damad', nameAr: 'محافظة ضمد', regionCode: '10' },
    { code: '122', nameEn: 'Al-Reeth', nameAr: 'محافظة الريث', regionCode: '10' },
    { code: '123', nameEn: 'Baish', nameAr: 'محافظة بيش', regionCode: '10' },
    { code: '124', nameEn: 'Farasan', nameAr: 'محافظة فرسان', regionCode: '10' },
    { code: '125', nameEn: 'Al-Dayer', nameAr: 'محافظة الدائر', regionCode: '10' },
    { code: '126', nameEn: 'Ahad Al Masarihah', nameAr: 'المسارحة محافظة أحد', regionCode: '10' },
    { code: '127', nameEn: 'Al-Edabi', nameAr: 'العيدابي محافظة', regionCode: '10' },
    { code: '128', nameEn: 'Al-Ardah', nameAr: 'محافظة العارضة', regionCode: '10' },
    { code: '129', nameEn: 'Al-Darb', nameAr: 'محافظة الدرب', regionCode: '10' },
    { code: '130', nameEn: 'Harub', nameAr: 'محافظة هروب', regionCode: '10' },
    { code: '131', nameEn: 'Fayfa', nameAr: 'محافظة فيفا', regionCode: '10' },
    { code: '132', nameEn: 'Al-Tuwal', nameAr: 'محافظة الطوال', regionCode: '10' },

    { code: '133', nameEn: 'Najran City', nameAr: 'مدينة نجران', regionCode: '11' },
    { code: '134', nameEn: 'Sharurah', nameAr: 'شرورة محافظة', regionCode: '11' },
    { code: '135', nameEn: 'Hubuna', nameAr: 'محافظة حبونا', regionCode: '11' },
    { code: '136', nameEn: 'Badr al-Janub', nameAr: 'محافظة بدر الجنوب', regionCode: '11' },
    { code: '137', nameEn: 'Yadamah', nameAr: 'يدمة محافظة', regionCode: '11' },
    { code: '138', nameEn: 'Thar', nameAr: 'محافظة ثار', regionCode: '11' },
    { code: '139', nameEn: 'Khbash', nameAr: 'خباش محافظة', regionCode: '11' },

    { code: '140', nameEn: 'Al Bahah City', nameAr: 'مدينة الباحة', regionCode: '12' },
    { code: '141', nameEn: 'Baljurashi', nameAr: 'محافظة بالجرشي', regionCode: '12' },
    { code: '142', nameEn: 'Al-Mandaq', nameAr: 'محافظة المندق', regionCode: '12' },
    { code: '143', nameEn: 'Al-Makhwah', nameAr: 'المخواة محافظة', regionCode: '12' },
    { code: '144', nameEn: 'Al-Aqiq', nameAr: 'محافظة العقيق', regionCode: '12' },
    { code: '145', nameEn: 'Qalwa', nameAr: 'محافظة قلوه', regionCode: '12' },
    { code: '146', nameEn: 'Al-Qura', nameAr: 'محافظة القرى', regionCode: '12' },
    { code: '147', nameEn: 'Bani Hassan', nameAr: 'محافظة بني حسن', regionCode: '12' },
    { code: '148', nameEn: 'Ghamid al-Zinad', nameAr: 'محافظة غامد الزناد', regionCode: '12' },
    { code: '149', nameEn: 'Al-Hajra', nameAr: 'محافظة الحجرة', regionCode: '12' },

    { code: '150', nameEn: 'Sakaka', nameAr: 'مدينة سكاكا', regionCode: '13' },
    { code: '151', nameEn: 'Al-Qurayyat', nameAr: 'محافظة القريات', regionCode: '13' },
    { code: '152', nameEn: 'Dumat al-Jandal', nameAr: 'محافظة دومة الجندل', regionCode: '13' },
    { code: '153', nameEn: 'Tabarjal', nameAr: 'محافظة طبرجل', regionCode: '13' },
    { code: '154', nameEn: 'Suwayr', nameAr: 'صوير محافظة', regionCode: '13' }
  ];

  constructor(private http: HttpClient) { }

  // Submit complaint escalation
  escalateComplaint(request: ELMComplaintEscalationRequest): Observable<ELMComplaintEscalationResponse> {
    const formData = this.createFormData(request);
    return this.http.post<ELMComplaintEscalationResponse>(this.apiUrl, formData)
      .pipe(
        catchError(this.handleError)
      );
  }

  getByIdAndPhone(phone: string, nid: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/user-complaints?mobile=${phone}&nid=${nid}`
    );
  }

  // Convert request to FormData for file upload
  private createFormData(request: ELMComplaintEscalationRequest): FormData {
    const formData = new FormData();

    // Add all fields to form data
    Object.keys(request).forEach((key) => {
      const value = (request as any)[key];
      if (value !== null && value !== undefined) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    return formData;
  }

  // Format mobile number to match backend expectations (add 966 prefix if needed)
  formatMobileNumber(mobileNumber: string): string {
    if (mobileNumber.startsWith('05')) {
      return '966' + mobileNumber.substring(1);
    } else if (!mobileNumber.startsWith('966')) {
      return '966' + mobileNumber;
    }
    return mobileNumber;
  }

  // Get regions for dropdown
  getRegionsForDropdown(language: string): { value: string; label: string }[] {
    return this.regions.map(region => ({
      value: region.code,
      label: language === 'en' ? region.nameEn : region.nameAr
    }));
  }

  // Get cities for dropdown by region
  getCitiesByRegion(regionCode: string, language: string): { value: string; label: string }[] {
    return this.cities
      .filter(city => city.regionCode === regionCode)
      .map(city => ({
        value: city.code,
        label: language === 'en' ? city.nameEn : city.nameAr
      }));
  }

  // Get all cities for dropdown
  getAllCitiesForDropdown(language: string): { value: string; label: string }[] {
    return this.cities.map(city => ({
      value: city.code,
      label: language === 'en' ? city.nameEn : city.nameAr
    }));
  }

  // Error handling
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Backend error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;

      if (error.error && typeof error.error === 'object') {
        const problemDetails = error.error as any;
        if (problemDetails.detail) {
          errorMessage = problemDetails.detail;
        } else if (problemDetails.title) {
          errorMessage = problemDetails.title;
        }
      }
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}