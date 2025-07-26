import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { start } from 'repl';
import { environment } from '../../../../environments/environment';
export interface Organizational {
  SurveyType?: number
  id: number;
  category: {
    ar: string;
    en: string;
  };
  title: {
    ar: string;
    en: string;
  }
  desc?: {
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
      Qar: string;
      Qen: string;
      answer: { labelAr: string; labelEn: string; value: string }[];
    }[];
    effect?: { ar: string; en: string; }; // (اختياري)
  }
}
@Injectable({
  providedIn: 'root'
})
export class PublicVisualsService {

  baseUrl = environment.apiUrl + '/api/'



  organizationalList: Organizational[] = [

    {
      SurveyType: 1,
      id: 8,
      category: {
        ar: 'الاستشارات',
        en: 'Consultations'
      },
      title: {
        ar: "إضافة الخدمات ذات الأولوية",
        en: 'Adding high-priority services'
      },
      desc: {
        ar: 'تسعى الهيئة السعودية للمياه إلى معرفة  رأي المستفيدين في أضافة وتحسين خدمات المنصة الإلكترونية، مما قد يسهم في تحسين سرعة الوصول للمعلومة وتسهيل تجربة الاستخدام.',
        en: "The Saudi Water Authority seeks to gather beneficiaries' opinions on adding and improving services on the digital platform, which may contribute to enhancing information accessibility and improving the user experience."
      },
      status: {
        ar: 'قادمة',
        en: 'Upcoming'
      },
      startDate: new Date('2025-11-02'),
      endDate: new Date('2025-11-22'),
      type: {
        ar: 'تقنية',
        en: 'Technology'
      },
      link: 'Adding-high-priority-services',
      form: {
        surveyLink: "complete-survey",
        Question: [
          {
            Qar: "ما هي الخدمة الأكثر أولوية إضافتها ضمن الموقع الإلكتروني الخاص الهيئة السعودية للمياه؟",
            Qen: "What is the highest priority service to be added or improved on the Saudi Water Authority's official website?",
            answer: [
              {
                labelAr: 'نظام الرد الفوري (شات بوت) مدعوم بقاعدة بيانات شاملة.',
                labelEn: "Instant response chatbot with knowledge base",
                value: 'Instant response chatbot with knowledge base'
              },
              {
                labelAr: 'خدمة المساعد الافتراضي الصوتي للمكالمات الهاتفية.',
                labelEn: 'Voice assistant service for phone inquiries',
                value: 'Voice assistant service for phone inquiries'
              }
            ]
          },
        ],
        effect: {
          ar: 'تُسهم نتائج هذه الاستشارة في تقييم مدى الحاجة حسين أو إضافة خدمات إضافية، مما يساعد الهيئة في اتخاذ قرار مدروس حول تطوير أدوات الدعم التفاعلي، وتحسين جودة التواصل مع المستفيدين وتقليل وقت الاستجابة.',
          en: "The results of this consultation contribute to assessing the need to enhance or add additional services, helping the Authority make an informed decision regarding the development of interactive support tools, improving the quality of communication with beneficiaries, and reducing response time."
        }
      }
    },
    // Consultations
    {
      SurveyType: 0,
      id: 7,
      category: {
        ar: 'الاستشارات',
        en: 'Consultations'
      },
      title: {
        ar: 'خدمات الموقع الإلكتروني للهيئة السعودية للمياه',
        en: 'Saudi Water Authority Website Services'
      },
      desc: {
        ar: 'تسعى الهيئة السعودية للمياه بشكل مستمر إلى تعزيز المشاركة الإلكترونية، وذلك بهدف التعرف على أبرز التحديات التي تواجه المستفيدين في استخدام الخدمات الإلكترونية للهيئة، مما يسهم في تحقيق التطلعات وتقديم خدمات مبتكرة ذات أثر ايجابي مستدام في القطاع. ',
        en: "The Saudi Water Authority continuously strives to enhance electronic participation in order to identify the key challenges faced by beneficiaries when using the Authority's electronic services. This contributes to meeting expectations and delivering innovative services that create a sustainable positive impact in the sector."
      },
      status: {
        ar: 'سارية',
        en: 'Active'
      },
      startDate: new Date('2025-05-04'),
      endDate: new Date('2025-12-04'),
      type: {
        ar: 'تقنية',
        en: 'Technology'
      },
      link: 'saudi-water-authority-website-services',
      form: {
        surveyLink: "complete-survey",
        Question: [
          {
            Qar: 'ماهي أبرز التحديات التي تواجهك خلال استخدام الخدمات الإلكترونية للهيئة السعودية للمياه؟',
            Qen: 'What are the main challenges you face while using the Saudi Water Authority website services?',
            answer: [
              {
                labelAr: 'عدم وضوح المتطلبات والمستندات المطلوبة.',
                labelEn: 'Difficulty understanding the requirements and documents required.',
                value: 'Difficulty understanding the requirements and documents required.'
              },
              {
                labelAr: 'صعوبة الإجراءات عند تقديم الطلب.',
                labelEn: 'Difficulty in procedures when submitting the request.',
                value: 'Difficulty in procedures when submitting the request.'
              },
              {
                labelAr: 'مواجهة مشكلة تقنية.',
                labelEn: 'Facing a technological issue.',
                value: 'Facing a technological issue.'
              },
              {
                labelAr: 'مواجهة تحدي في فهم المحتوى.',
                labelEn: 'Facing a content understanding issue.',
                value: 'Facing a content understanding issue.'
              }
            ]
          },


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
    private http: HttpClient
  ) {
    const today = new Date();

    this.organizationalList = this.organizationalList.map(item => {
      let statusEn: string;
      let statusAr: string;

      if (today < item.startDate) {
        statusEn = 'Upcoming';
        statusAr = 'قادمة';
      } else if (today >= item.startDate && today <= item.endDate) {
        statusEn = 'Active';
        statusAr = 'سارية';
      } else {
        statusEn = 'Completed';
        statusAr = 'منتهية';
      }

      return {
        ...item,
        status: {
          en: statusEn,
          ar: statusAr
        }
      };
    });
  }



  sendSurvey(data: any) {
    return this.http.post<any>(`${this.baseUrl}CommunityParticipationSurvey/add`, data);
  }
}
