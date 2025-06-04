import { Component } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';

@Component({
  selector: 'app-open-data-policy',
  standalone: true,
  imports: [CommonModule, RouterModule, ContentComponent, DgaPageContainerComponent],
  templateUrl: './open-data-policy.component.html',
  styleUrl: './open-data-policy.component.scss'
})
export class OpenDataPolicyComponent {

  en = $localize`:@@en:en`
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: ' مركز المعلومات' },
    },
  ];
  pageName: ILocalizedItem = { en: 'Open Data Polic', ar: 'سياسة البيانات المفتوحة' };
  description: ILocalizedItem = {
    en: 'The Saudi Water Authority provides open data for all portal users to enhance public awareness, promote engagement, and support informed access to services. The available datasets are non-commercial and educational, published transparently in alignment with Vision 2030.',
    ar: 'تُوفر الهيئة السعودية للمياه بيانات مفتوحة لجميع مستخدمي البوابة الإلكترونية بهدف تعزيز الوعي، وتشجيع المشاركة، والاطلاع على الخدمات وسياسات استخدام البيانات. جميع البيانات المتوفرة ذات طابع توعوي وغير ربحي، وتُنشر بشفافية انسجامًا مع رؤية المملكة 2030.'
  };

  keywords: ILocalizedItem = {
    en: 'Open Data, Saudi Water Authority, SWA, Government Transparency, Non-commercial Data, Awareness, Participation, Public Access, Vision 2030',
    ar: 'البيانات المفتوحة، الهيئة السعودية للمياه، SWA، الشفافية الحكومية، بيانات غير ربحية، التوعية، المشاركة، الوصول العام، رؤية 2030'
  };


  policies = [

    {
      "id": 1,
      "titlear": "ماهي البيانات المفتوحة",
      "titleen": "What is Open Data?",
      "contentar": "هي بيانات متاحة لجميع مستخدمي البوابة الإلكترونية، تهدف إلى تعزيز المشاركة ورفع مستوى المعرفة، والاطلاع على الخدمات وسياسة استخدام تلك البيانات لمعرفة أي تحديثات تتم عليها، وأن جميع البيانات المفتوحة المتوفرة على البوابة الإلكترونية للهيئة توعوية وغير ربحية.",
      "contenten": "Open data refers to the concept that certain data should be made freely accessible to all visitors and users of the Authority’s portal. This allows them to use and republish the data without restrictions. The purpose of open data is to promote participation and enhance public knowledge. Visitors and users are encouraged to review the data usage policy published on the portal to stay informed about updates and conditions. All open data made available by the Ministry’s portal is intended for awareness and non-commercial use."
    }
    ,
    {
      "id": 2,
      "titlear": "مستخدمو البيانات المفتوحة",
      "titleen": "Users of Open Data",
      "contentar": "يكون مستخدم البيانات المفتوحة مسؤولاً عن إعادة استخدام البيانات في البوابة الإلكترونية للهيئة، ولا يجب أن ينتج عن إعادة استخدام هذه البيانات أي أخطاء تتعلق بمحتوى البيانات ومصدرها وتاريخها.",
      "contenten": "All users of the Authority’s portal are entitled to access open data. They are also allowed to use and reuse the data at their own discretion and responsibility, with access guaranteed for all."
    },
    {
      "id": 3,
      "titlear": "مسؤولية مستخدمي البيانات",
      "titleen": "Responsibility of Data Users",
      "contentar": "يكون مستخدم البيانات المفتوحة مسؤولاً عن إعادة استخدام البيانات في البوابة الإلكترونية للهيئة، ولا يجب أن ينتج عن إعادة استخدام هذه البيانات أي أخطاء تتعلق بمحتوى البيانات ومصدرها وتاريخها.",
      "contenten": "Users of open data are responsible for any reuse of data provided through the Authority’s portal. They must ensure that such reuse does not result in errors or misrepresentations regarding the content, origin, or history of the data."
    }
    ,
    {
      "id": 4,
      "titlear": "مسؤولية الهيئة",
      "titleen": "Authority Disclaimer",
      "contentar": "إن الهيئة غير مسؤولة عن أي ضرر أو سوء استخدام تتعرض له الجهات نتيجة استخدام البيانات المنشورة عبر بوابتها الإلكترونية. كما أنها لا تضمن استمرارية توافر هذه البيانات أو جزء منها، ولا تتحمل الهيئة أي مسؤولية تجاه مستخدمي هذه البيانات، وما قد يقع عليهم من ضرر أو خسارة بسبب إعادة استخدامها.",
      "contenten": "The Saudi Water Authority shall not be held liable for any damage or misuse that may occur to bodies as a result of using the published open data. The Authority does not guarantee the continuity and availability of the data, whether in whole or in part. Furthermore, the Authority assumes no responsibility for any loss or harm that users may encounter due to the reuse of this data."
    }
    ,
    {
      "id": 5,
      "titlear": "شروط إعادة الاستخدام",
      "titleen": "Terms of Reuse",
      "contentar": `<ul class='list-disc ps-6 space-y-2'>
      <li>يجب على المستفيد عدم تحريف هذه البيانات أو مصدرها.</li>
      <li>يجب ‌ألا تستخدم هذه البيانات في أغراض سياسية أو لدعم نشاط غير مشروع أو إجرامي أو في تعليقات عنصرية أو تمييزية أو التأجيج أو التأثير السلبي في الثقافة أو المساواة أو التحريض أو أي نشاط غير نظامي أو مخالف لعادات المملكة وتقاليدها.</li>
      <li>يجب الإشارة إلى مصدر المعلومات التي تم إعادة استخدامها عن طريق وضع رابط البوابة الإلكترونية للهيئة السعودية للمياه للمحافظة على الملكية الفكرية للبيانات ومصداقيتها وصحة مصدرها.</li>
      </ul>`,
      "contenten": `<ul class='list-disc ps-6 space-y-2'>
      <li>The user must not distort the data or its source.</li>
      <li>This data must not be used for political purposes, to support illegal activities or criminal behavior, or to promote discrimination, racism, or actions that incite cultural or societal discord, and it must not be used in any way that conflicts with the laws, customs, or values of the Kingdom of Saudi Arabia.</li>
      <li>
      Reused data must be properly attributed by including a link to the Saudi Water Authority’s portal, ensuring the preservation of data integrity, credibility, and intellectual property.
      </li>
      </ul>`
    }


  ]
  constructor(
    private metaService: MetaTagsService



  ) { }



  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }

}
