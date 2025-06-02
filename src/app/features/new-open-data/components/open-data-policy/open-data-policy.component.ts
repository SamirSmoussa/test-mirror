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
      link: { path: '' },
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
      "contenten": "Open data refers to information made available to all users of the electronic portal, aiming to enhance participation, raise awareness, and provide access to services and data usage policies. All open data published on the Authority’s portal is educational and non-commercial in nature, and may be updated periodically."
    }
    ,
    {
      "id": 2,
      "titlear": "مستخدمو البيانات المفتوحة",
      "titleen": "Open Data Users",
      "contentar": "يمكن لمستخدمي البوابة الاطلاع على البيانات المفتوحة، كما أن لهم الحق في استخدام هذه البيانات على مسؤوليتهم الشخصية، وهذا الحق مكفول لكافة المستفيدين.",
      "contenten": "Portal users can access open data and have the right to use it at their own responsibility. This right is granted to all beneficiaries equally."
    }
    ,
    {
      "id": 3,
      "titlear": "مسؤولية الهيئة",
      "titleen": "Authority Disclaimer",
      "contentar": "إن الهيئة غير مسؤولة عن أي ضرر أو سوء استخدام تتعرض له الجهات نتيجة استخدام البيانات المنشورة عبر بوابتها الإلكترونية. كما أنها لا تضمن استمرارية توافر هذه البيانات أو جزء منها، ولا تتحمل الهيئة أي مسؤولية تجاه مستخدمي هذه البيانات، وما قد يقع عليهم من ضرر أو خسارة بسبب إعادة استخدامها.",
      "contenten": "The Authority is not responsible for any harm or misuse experienced by entities as a result of using the data published on its electronic portal. It does not guarantee the continuous availability of all or part of this data, and bears no responsibility for any damage or loss incurred by users from reusing the data."
    }
    ,
    {
      "id": 4,
      "titlear": "شروط إعادة الاستخدام",
      "titleen": "Reuse Conditions",
      "contentar": `<ul class='list-disc ps-6 space-y-2'>
      <li>يجب على المستفيد عدم تحريف هذه البيانات أو مصدرها.</li>
      <li>يجب ‌ألا تستخدم هذه البيانات في أغراض سياسية أو لدعم نشاط غير مشروع أو إجرامي، أو في تعليقات عنصرية أو تمييزية أو التحريض أو التأجيج أو التأثير السلبي على الثقافة أو المساواة أو أي نشاط غير نظامي أو مخالف لعادات وتقاليد المملكة.</li>
      <li>يجب الإشارة إلى مصدر المعلومات التي تم إعادة استخدامها، وذلك عن طريق وضع رابط البوابة الإلكترونية للهيئة السعودية للمياه، حفاظًا على الملكية الفكرية للبيانات ومصداقيتها وصحة مصدرها.</li>
      </ul>`,
      "contenten": `<ul class='list-disc ps-6 space-y-2'>
      <li>Users must not distort the data or its original source.</li>
      <li>The data must not be used for political purposes, to support any illegal or criminal activity, or in any racist, discriminatory, inciting, or culturally inappropriate manner. It must also not be used in ways that negatively impact equality or promote activities contrary to the Kingdom's customs and traditions.</li>
      <li>The source of the reused information must be clearly referenced by including a link to the Saudi Water Authority's official portal, to preserve intellectual property rights, credibility, and data authenticity.</li>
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