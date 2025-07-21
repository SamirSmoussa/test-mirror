import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { start } from 'repl';
import { environment } from '../../../../environments/environment';
export interface Organizational {
  id: number;
  category: {
    ar: string;
    en: string;
  };
  title: {
    ar: string;
    en: string;
  }
  status: {
    ar: string;
    en: string;
  };
  startDate: Date;
  endDate: Date;
  type: {
    ar: string;
    en: string;
  };
  link?: string;
  duration?: number; // (اختياري)
  form?: {
    surveyLink?: string;
    Question: {
      ar: string;
      en: string;
    };
    Answer: { ar: string; en: string; value: string }[],
    effect?: { ar: string; en: string; }; // (اختياري)
  }

}
@Injectable({
  providedIn: 'root'
})
export class PublicVisualsService {

  baseUrl = environment.apiUrl + '/api/'



  organizationalList: Organizational[] = [
    // Consultations
    {
      id: 7,
      category: {
        ar: 'الاستشارات',
        en: 'Consultations'
      },
      title: {
        ar: 'خدمات الموقع الإلكتروني للهيئة السعودية للمياه',
        en: 'Saudi Water Authority Website Services'
      },
      status: {
        ar: 'ساري',
        en: 'Active'
      },
      startDate: new Date('2025-07-01'),
      endDate: new Date('2025-12-01'),
      type: {
        ar: 'تقنية',
        en: 'Technology'
      },
      link: 'saudi-water-authority-website-services',
      form: {
        surveyLink: "complete-survey",
        Question: {
          ar: 'ماهي أبرز التحديات التي تواجهك خلال استخدام الخدمات الإلكترونية للهيئة السعودية للمياه؟',
          en: 'What are the main challenges you face while using the Saudi Water Authority website services?'
        },
        Answer: [
          {
            ar: 'عدم وضوح المتطلبات والمستندات المطلوبة.',
            en: 'Difficulty understanding the requirements and documents required.',
            value: 'Difficulty understanding the requirements and documents required.'

          },
          {
            ar: 'صعوبة الإجراءات عند تقديم الطلب.',
            en: 'Difficulty in procedures when submitting the request.',
            value: 'Difficulty in procedures when submitting the request.'
          },
          {
            ar: 'مواجهة مشكلة تقنية.',
            en: 'Facing a technological issue.',
            value: 'Facing a technological issue.'
          },
          {
            ar: 'مواجهة تحدي في فهم المحتوى.',
            en: 'Facing a content understanding issue.',
            value: 'Facing a content understanding issue.'

          }
        ],
        effect: {
          ar: 'تساهم في معرفة التحديات التي تواجه المستفيدين خلال استخدام منصة الهيئة السعودية للمياه إلى توجية جهود التحسين بشكل أكثر فعالية وكفاءة لتلبية احتياجاتهم.',
          en: 'Contributing to understanding the challenges faced by beneficiaries while using the Saudi Water Authority website to promote more effective and efficient measures to meet their needs.'
        }
      }
    },



    // Organizational Documents
    {
      id: 1,
      category: {
        ar: 'الوثائق التنظيمية',
        en: 'Organizational Documents'
      },
      title: {
        ar: 'قواعد إيصال خدمات المياه والصرف الصحي للمخططات المعتمدة والمشاريع التنموية',
        en: 'Rules for Connecting Water and Sanitation Services to Approved Plans and Development Projects'
      },
      status: {
        ar: 'منتهية',
        en: 'Completed'
      },
      startDate: new Date('2025-04-14'),
      endDate: new Date('2025-04-29'),
      type: {
        ar: 'قواعد',
        en: 'Rules'
      },
      link: 'https://istitlaa.ncc.gov.sa/ar/Civil/SWA/RFU/Pages/default.aspx',
      duration: 15
    },
    {
      id: 2,
      category: {
        ar: 'الوثائق التنظيمية',
        en: 'Organizational Documents'
      },
      title: {
        ar: 'قواعد وإجراءات الرخص وفقاً لنظام المياه',
        en: 'Rules and Procedures for Water Licenses According to the Water System'
      },
      status: {
        ar: 'منتهية',
        en: 'Completed'
      },
      startDate: new Date('2025-02-20'),
      endDate: new Date('2025-03-07'),
      type: {
        ar: 'قواعد',
        en: 'Rules'
      },
      link: 'https://istitlaa.ncc.gov.sa/ar/Civil/SWA/RulesandProceduresforLicenses/Pages/default.aspx',

      duration: 16
    },
    {
      id: 3,
      category: {
        ar: 'الوثائق التنظيمية',
        en: 'Organizational Documents'
      },
      title: {
        ar: 'الإطار التنظيمي لخدمات المياه اللاشبكية',
        en: 'The Organizational Framework for Off-Grid Water Services'
      },
      status: {
        ar: 'منتهية',
        en: 'Completed'
      },
      startDate: new Date('2025-04-15'),
      endDate: new Date('2025-04-30'),
      type: {
        ar: 'إطار تنظيمي',
        en: 'Organizational Framework'
      },
      link: 'https://istitlaa.ncc.gov.sa/ar/Civil/SWA/RDWSSA/Pages/default.aspx',

      duration: 15
    },
    {
      id: 4,
      category: {
        ar: 'الوثائق التنظيمية',
        en: 'Organizational Documents'
      },
      title: {
        ar: 'قواعد وإجراءات الإبلاغ عن حالات الحوادث',
        en: 'Rules and Procedures for Incident Reporting'
      },
      status: {
        ar: 'منتهية',
        en: 'Completed'
      },
      startDate: new Date('2022-09-22'),
      endDate: new Date('2022-10-06'),
      type: {
        ar: 'قواعد',
        en: 'Rules'
      },
      link: 'https://istitlaa.ncc.gov.sa/ar/Civil/SWA/projectfortheconditionsandregulation/Pages/default.aspx',

      duration: 14
    },
    {
      id: 5,
      category: {
        ar: 'الوثائق التنظيمية',
        en: 'Organizational Documents'
      },
      title: {
        ar: 'دليل تقديم خدمات المياه والصرف الصحي',
        en: 'Guide to Providing Water and Sanitation Services'
      },
      status: {
        ar: 'منتهية',
        en: 'Completed'
      },
      startDate: new Date('2022-09-22'),
      endDate: new Date('2022-10-26'),
      type: {
        ar: 'أدلة',
        en: 'Guides'
      },
      link: 'https://istitlaa.ncc.gov.sa/ar/Civil/SWA/WSM/Pages/default.aspx',

      duration: 34
    },
    {
      id: 6,
      category: {
        ar: 'الوثائق التنظيمية',
        en: 'Organizational Documents'
      },
      title: {
        ar: 'شروط وضوابط رخصة نشاط إنتاج المياه الصالحة للشرب من المحطات المصغرة',
        en: 'Requirements and Regulations for Licensing Drinking Water Production from Small-Scale Plants'
      },
      status: {
        ar: 'منتهية',
        en: 'Completed'
      },
      startDate: new Date('2024-03-10'),
      endDate: new Date('2024-03-25'),
      type: {
        ar: 'قواعد',
        en: 'Rules'
      },
      link: 'https://istitlaa.ncc.gov.sa/ar/Civil/SWA/Rpra/Pages/default.aspx',

      duration: 15
    },



  ];




  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient,

  ) {


  }



  sendSurvey(data: any) {
    return this.http.post<any>(`${this.baseUrl}CommunityParticipationSurvey/add`, data);
  }
}
