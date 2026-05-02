import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import e from 'express';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';

@Component({
  selector: 'app-service-lvl',
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, FormsModule],
  templateUrl: './service-lvl.component.html',
  styleUrl: './service-lvl.component.scss'
})
export class ServiceLvlComponent {


  en = $localize`:@@en:en`;
  isBrowser?: boolean;
  pageName = {
    en: 'Service Level Agreement',
    ar: 'اتفاقية مستوى الخدمات'
  } as ILocalizedItem;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  ServiceLevelTitle = {
    en: 'Saudi Water Authority (SWA) is keen to improve the quality of services provided in portal, and in accordance with the government’s instructions to achieve client satisfaction, the SWA is working to extend swift and user-friendly e-services through the SWA Portal, electronic channels, and apps for mobile devices, recognizing that this time does not include completing the missing information in case the customer does not provide all required information, as well as the time to be taken by a third party, such as the government authorities, if the applications require such processing. This list will be continually updated to include all e-services.',
    ar: 'تحرص الهيئة السعودية للمياه على الارتقاء بجودة الخدمات المقدمة لزوار الموقع سواء من (الأفراد أو الأعمال)، عبر تسخير التقنية لأتمتة الخدمات الإلكترونية، وكذلك الأجهزة الذكية بأسهل وأسرع الطرق، علمًا بأن هذا الزمن لا يشمل استكمال النواقص في حال لم يقدم العميل كافة المعلومات المطلوبة، كما لا يشمل الزمن المستغرق في معالجة الطلب من قبل طرف ثالث في حال استدعى طبيعة الطلب ذلك، وسيتم​ إضافة كافة الخدمات الإلكترونية تباعًا إلى هذه القائمة.',
  }

  Privacy = {
    en: 'The management of SWA portal is committed to protecting the privacy of all portal users and visitors in order to deliver the highest possible quality of service to all beneficiaries, as outlined in its Privacy and confidentiality of information',
    ar: 'تضع بوابة الهيئة السعودية للمياه سرية معلومات مستخدميها وزوارها على رأس قائمة الأولويات، وتبذل إدارة البوابة كل جهودها؛ لتقديم​ خدمات ذات جودة عالية لكل المستفيدين من خلال سياسة الخصوصية، وسرية​ المعلومات.'
  }

  Support = {
    en: 'Help is available through the portal by clicking on this',
    ar: 'نسعد بخدمتكم والإجابة عن​ استفساراتكم على هذا'
  }

  services = [
    {
      "id": 1,
      "mainService": {
        "ar": "خدمة تصعيد الشكاوى",
        "en": "Escalating Complaints Request"
      },
      "expectedTime": {
        "ar": "5 أيام",
        "en": "5 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 2,
      "mainService": {
        "ar": "خدمة الاستعلام عن الشكوى",
        "en": "Complaint Inquiry Service"
      },
      "expectedTime": {
        "ar": "استعلام فوري",
        "en": "Instant inquiry"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 3,
      "mainService": {
        "ar": "حاسبة فاتورة المياه",
        "en": "Water Bill Calculator"
      },
      "expectedTime": {
        "ar": "حساب فوري",
        "en": "Instant calculation"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 4,
      "mainService": {
        "ar": "خدمة تقديم البلاغات",
        "en": "Citizens Violation Reports Service"
      },
      "expectedTime": {
        "ar": "10 أيام",
        "en": "10 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 5,
      "mainService": {
        "ar": "خدمة الاستعلام عن بلاغ",
        "en": "Citizens Violation Reports Inquiry Service"
      },
      "expectedTime": {
        "ar": "استعلام فوري",
        "en": "Instant inquiry"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 6,
      "mainService": {
        "ar": "طلب ترخيص خدمات المياه اللاشبكية (صهريج)",
        "en": "Non-Networked Water Services License Request (Tanker)"
      },
      "expectedTime": {
        "ar": "ترخيص فوري",
        "en": "Instant License"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 7,
      "mainService": {
        "ar": "برنامج تدريب التعاوني",
        "en": "Co-op Training Program"
        // "en": 'King Fahd University of Petroleum and Minerals Career Fair',
        // "ar": 'معرض التوظيف جامعة الملك فهد للبترول والمعادن'
      },
      "expectedTime": {
        "ar": "20 يومًا",
        "en": "20 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 8,
      "mainService": {
        "ar": "محطة تعبئة المياه الصالحة للشرب (إنتاج المياه المحلاة)",
        "en": "Potable Water Filling Station (Production of Desalinated Water)"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 9,
      "mainService": {
        "ar": "محطة تعبئة المياه الصالحة للشرب (إنتاج المياه المنقاة)",
        "en": "Potable Water Filling station (Production of Purified Water)"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 10,
      "mainService": {
        "ar": "نقل المياه المحلاة والمنقاة",
        "en": "Transport of Desalinated and Purified Water"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 11,
      "mainService": {
        "ar": "الخزن الإستراتيجي",
        "en": "Strategic Water Storage"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 12,
      "mainService": {
        "ar": "توزيع المياه المحلاة والمنقاة",
        "en": "Distribution of Desalinated and Purified Water"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 13,
      "mainService": {
        "ar": "تجميع ونقل مياه الصرف الصحي",
        "en": "Collecting and Transmitting of Sewage Wastewater"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 14,
      "mainService": {
        "ar": "نقل وتوزيع المياه المعالجة",
        "en": "Transport and Distribution of Treated Water"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 15,
      "mainService": {
        "ar": "طلب الدعم التنظيمي",
        "en": "Organization Support Request"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 16,
      "mainService": {
        "ar": "تواصل مع معالي رئيس الهيئة السعودية للمياه",
        "en": "Contact His Excellency the President  of the Saudi Water Authority"
      },
      "expectedTime": {
        "ar": "10 أيام",
        "en": "10 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 17,
      "mainService": {
        "ar": "طلب البيانات المفتوحة",
        "en": "Request Open Data"
      },
      "expectedTime": {
        "ar": "10 أيام",
        "en": "10 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 18,
      "mainService": {
        "ar": "خدمة الاستعلام عن التراخيص",
        "en": "License Inquiry Service"
      },
      "expectedTime": {
        "ar": "استعلام فوري",
        "en": "Instant Inquiry"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 19,
      "mainService": {
        "ar": "الاستعلام عن رخص المياه اللاشبكية (صهريج)",
        "en": "Inquiry about a non-network water license (Tanker)"
      },
      "expectedTime": {
        "ar": "استعلام فوري",
        "en": "Instant Inquiry"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 20,
      "mainService": {
        "ar": "خدمة الدفع الإلكتروني",
        "en": "Payment Service"
      },
      "expectedTime": {
        "ar": "دفع فوري",
        "en": "Instant Payment"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 21,
      "mainService": {
        "ar": "حاسبة تقدير استهلاك المياه",
        "en": "Water Consumption Estimation Calculator"
      },
      "expectedTime": {
        "ar": "حساب فوري",
        "en": "Instant Calculation"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 22,
      "mainService": {
        "ar": "مؤشر جودة المياه السعودي",
        "en": "Saudi Water Quality Index"
      },
      "expectedTime": {
        "ar": "حساب فوري",
        "en": "Instant calculation"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
    {
      "id": 23,
      "mainService": {
        "ar": "ترخيص محطة تعبئة المياه",
        "en": "License for a Water Filling Station"
      },
      "expectedTime": {
        "ar": "15 يومًا",
        "en": "15 days"
      },
      "serviceAvailability": {
        "ar": "24/7",
        "en": "24/7"
      }
    },
  ]

  keywords = {
    en: 'Saudi Water Authority, SWA, service level agreement, water services, desalinated water, purified water, wastewater treatment, complaint service, water bill, water management, electronic services, online services',
    ar: 'الهيئة السعودية للمياه، اتفاقية مستوى الخدمات، خدمات المياه، المياه المحلاة، المياه المنقاة، معالجة مياه الصرف الصحي، خدمة الشكاوى، فاتورة المياه، إدارة المياه، الخدمات الإلكترونية'
  } as ILocalizedItem;


  constructor(private metaService: MetaTagsService) {
    this.setMetaTags()
  }

  setMetaTags() {
    this.metaService.setMetaTags(
      this.pageName,
      this.ServiceLevelTitle,
      this.keywords,
      this.en
    );
  }




}
