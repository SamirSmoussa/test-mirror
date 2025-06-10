import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-safe-usage-policy',
  templateUrl: './safe-usage-policy.component.html',
  styleUrls: ['./safe-usage-policy.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    ContentComponent,
  ],
})
export class SafeUsagePolicyComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  pageName: ILocalizedItem = {
    en: 'Safe Usage Policy',
    ar: 'سياسة الاستخدام الآمن',
  };

  intro: ILocalizedItem = {
    en: 'Introduction',
    ar: 'المقدمة',
  };

  // Introduction section
  introContent: ILocalizedItem = {
    en: 'This electronic portal of the Authority has been established to serve you. To ensure the security of your data and the safety of your browsing experience, access to the Authority’s portal, navigation of any related pages, uploading of materials, or copying of any information is subject to the Safe Usage Policy, which includes the usage guidelines outlined below. We kindly ask that you read these rules and policies carefully before using this portal.  Please note that by simply accessing the portal, you are considered bound by the terms and conditions detailed below.   If you do not agree to these terms, you are requested not to access the portal or view any of its pages.',
    ar: 'وُجِدت هذه البوابة الإلكترونية الخاصة بالهيئة لخدمتك. ولضمان سلامة البيانات وسلامة تصفحك في البوابة، تخضع عملية النفاذ إلى بوابة الهيئة، أو التصفح في أي صفحات مرتبطة به، أو رفع مواد، أو نسخ أي معلومات لسياسة الاستخدام الآمن، والتي تحتوي على ضوابط الاستخدام الآمن المنصوص عليها أدناه، لذا يرجى قراءة هذه الضوابط والسياسات بعناية قبل استخدام هذه البوابة، علماً بأنه لمجرد دخولك للبوابة فإن ذلك يعني أنك ملزم بالتقيد بالضوابط الموضحة أدناه، وفي حال عدم موافقتك عليها يرجى عدم الدخول إلى هذه البوابة أو الاطلاع على أي صفحات منها.',
  };

  // Safe Usage Guidelines section
  safeUsageTitle: ILocalizedItem = {
    en: 'Safe Usage Guidelines',
    ar: 'ضوابط الاستخدام الآمن',
  };

  safeUsageIntro: ILocalizedItem = {
    en: "By using the Authority's portal, the visitor agrees to refrain from the following:",
    ar: 'باستخدام الزائر لبوابة الهيئة، فإنه يقر بالامتناع عما يلي:',
  };

  safeUsageGuidelines: ILocalizedItem[] = [
    {
      en: 'Using the portal as a medium for distributing unauthorized promotional content or publishing material that violates public morals.',
      ar: 'استخدام بوابة الهيئة كوسيلة لنشر مواد ترويجية غير مرغوب بها وغير مصرح بها، أو بث ما يخل بالأخلاق العامة.',
    },
    {
      en: 'Uploading files that contain malware, spyware, or data and information not owned by the user, with prior knowledge of that.',
      ar: 'رفع ملفات تحتوي على برمجيات خبيثة أو برمجيات تجسس أو بيانات ومعلومات ليست مملوكة للزائر وعلى معرفة بذلك.',
    },
    {
      en: 'Engaging in unlawful or illegal activities through the portal.',
      ar: 'الاشتراك عن طريق بوابة الهيئة في أنشطة غير مشروعة أو غير قانونية.',
    },
    {
      en: "Intentionally disrupting or attempting to disrupt the portal by any means, such as malware, hacking, or promoting services or products that compromise the portal's integrity.",
      ar: 'تعطيل بوابة الهيئة بقصد أو المشاركة والعمل على تعطيلها باستخدام أي وسيلة كانت؛ سواء برمجيات خبيثة أو اختراقا، أو الإعلان على بوابة الهيئة عن أي منتج أو خدمة تجعل البوابة في وضع الانتهاك.',
    },
    {
      en: "Uploading content that contains viruses, trojans, or any code, files, or programs that may damage, alter, or impair the portal or users' devices and systems.",
      ar: 'استخدام البوابة لرفع أي مادة فيها برامج تحتوي على فيروسات، أو "أحصنة طروادة"، أو أي شفرات حاسوبية أو ملفات أو برامج قد تعمل على تغيير أو إتلاف أو إعاقة عمل البوابة أو أي جهاز أو برنامج عائد إلى أي شخص يدخل إلى البوابة.',
    },
    {
      en: "Placing an excessive or unreasonable load on the portal's infrastructure through repeated or inappropriate actions.",
      ar: 'القيام بأي إجراء يفرض حملاً غير معقول متكررًا بصورة كبيرة أو غير مناسبة على البنية التحتية لبوابة الهيئة.',
    },
    {
      en: 'Modifying, destroying, deleting, or tampering with data or information on the portal.',
      ar: 'تعديل أو إتلاف أو حذف أو قرصنة البيانات والمعلومات أو خلاف ذلك على بوابة الهيئة.',
    },
    {
      en: 'Using the portal in association with suspicious or illegal websites, either within or outside Saudi Arabia.',
      ar: 'استخدام بوابة الهيئة في مواقع مشبوهة أو غير شرعية داخل المملكة العربية السعودية أو خارجها.',
    },
    {
      en: 'Falsely claiming affiliation with or representing any organization or entity without proper authorization.',
      ar: 'التظاهر والادعاء بالارتباط مع، أو تمثيل أي شركة أو جمعية أو هيئة من دون أن تكون مخولاً بادعاء تلك العلاقة أو ذلك التمثيل.',
    },
    {
      en: 'Impersonating others or using the portal for unlawful or suspicious activities that threaten national security.',
      ar: 'استخدام البوابة من أجل انتحال شخصية أو ما شابه في أنشطة غير شرعية ومشبوهة تخالف الأمن الوطني.',
    },
    {
      en: 'Engaging in questionable activities through the portal or misusing its data in violation of intellectual property rights or personal and public data ownership rights.',
      ar: 'استخدام البوابة الخاصة بالهيئة في أعمال مشبوهة واستخدام البيانات التي تحتويها بشكل مسيء بحقوق الملكية الفكرية أو الحقوق العامة والخاصة بالمالكين للبيانات.',
    },
    {
      en: 'Interfering with the methods used by the Authority to present its data and services.',
      ar: 'استخدام أي وسيلة تعترض الطريقة الصحيحة التي تستخدمها الهيئة في عرض بياناتها وأعمالها.',
    },
    {
      en: 'Committing any action that violates the Anti-Cybercrime Law or any other applicable regulations within the Kingdom of Saudi Arabia.',
      ar: 'كل ما يعد مخالفة لنظام مكافحة الجرائم المعلوماتية أو أي نظام آخر ذي علاقة في المملكة.',
    },
  ];

  // Privacy Policy section
  privacyPolicyTitle: ILocalizedItem = {
    en: 'Privacy Policy',
    ar: 'سياسة الخصوصية',
  };

  privacyPolicyContent1: ILocalizedItem = {
    en: 'This website does not collect any personal information about you when you visit it, unless you choose to knowingly and explicitly provide such information to us. If you do choose to provide information, it will only be used to fulfill your request for information or services from the Authority.',
    ar: 'لا يقوم هذا الموقع بجمع معلومات شخصية عنك عندما تقوم بزيارة الموقع، إلا إذا اخترت تحديداً وبمعرفتك تقديم هذه المعلومات لنا. وفي حال اخترت تقديم معلومات لنا، فإننا لا نستخدمها إلا لإنجاز طلبك للحصول على معلومات أو خدمات من قبل الهيئة.',
  };

  privacyPolicyContent2: ILocalizedItem = {
    en: 'By using this website, you agree to the terms of this Privacy Policy. Please note that any information you submit may be shared with other national entities if required to complete your request, without the need to refer back to any involved party.',
    ar: 'وباستخدامك هذا الموقع، فإنك توافق على شروط سياسة الخصوصية هذه، مع ملاحظة أن المعلومات المرسلة من قبلك قد يتم مشاركتها مع الجهات الوطنية الأخرى، في حال تطلب إنجاز طلبك لذلك، ودون الرجوع إلى أي طرف من الأطراف.',
  };

  privacyPolicyContent3: ILocalizedItem = {
    en: 'All information provided by website visitors is considered the property of the Authority, which reserves the right to use this information for any purpose. The Authority may also utilize any ideas, concepts, expertise, or techniques contained in any information submitted by a visitor to this website.',
    ar: 'تعد جميع المعلومات المقدمة من زوار الموقع ملكاً للمؤسسة التي يحق لها استخدام هذه المعلومات لأي غرض، وكذلك استخدام أي أفكار أو مفاهيم أو أي خبرة أو تقنية تحتويها أي معلومات يوفرها أي زائر لهذا الموقع.',
  };

  // Roles and Responsibilities section
  rolesTitle: ILocalizedItem = {
    en: 'Roles and Responsibilities',
    ar: 'الأدوار والمسؤوليات',
  };

  rolesContent: ILocalizedItem = {
    en: "In addition to what is stated in the Authority's Roles and Responsibilities document regarding cybersecurity, all departments and employees within the Authority shall implement the provisions of this policy and actively contribute to enhancing the level of maturity and compliance in the field of cybersecurity. This aims to reduce cyber risks to the Authority's information technology (IT) and operational technology (OT) assets and protect them from both internal and external threats.",
    ar: 'بالإضافة إلى ما ورد في وثيقة أدوار ومسؤوليات جهات الهيئة تجاه الأمن السيبراني، تقوم جميع الجهات والعاملين في الهيئة بتطبيق ما ذكر في هذه السياسة والمشاركة الفعَّالة للرفع من مستوى النضج والالتزام في مجال الأمن السيبراني، وذلك بهدف خفض المخاطر السيبرانية على أصول الهيئة التقنية (IT) والتقنية التشغيلية (OT) وحمايتها من التهديدات الداخلية والخارجية.',
  };

  // Compliance section
  complianceTitle: ILocalizedItem = {
    en: 'Compliance',
    ar: 'الالتزام',
  };

  complianceContent: ILocalizedItem = {
    en: 'Adherence to this document is mandatory. Compliance will be subject to periodic review by the Executive Cybersecurity Management. In the event of any violation of this policy, the necessary corrective actions will be taken, and any disciplinary measures will be applied in accordance with the Work Regulation.',
    ar: 'يعتبر التقيُّد بهذه الوثيقة إلزامياً، وستخضع عملية الالتزام للمراجعة الدورية من قبل الإدارة التنفيذية للأمن السيبراني، وفي حال اكتشاف أي مخالفة لهذه السياسة، سيتم اتخاذ الإجراءات التصحيحية اللازمة، على أن يكون مستوى الإجراءات الجزائية المطبقة حسب لائحة تنظيم العمل.',
  };

  // Exception Criteria section
  exceptionTitle: ILocalizedItem = {
    en: 'Exception Criteria',
    ar: 'معايير الاستثناءات',
  };

  exceptionContent: ILocalizedItem = {
    en: 'It is prohibited to bypass cybersecurity policies, procedures, or requirements without obtaining prior official authorization from the Executive Director of Cybersecurity, unless such action conflicts with relevant legislative or regulatory requirements.',
    ar: 'يمنع تجاوز سياسات وإجراءات ومتطلبات الأمن السيبراني، دون الحصول على تصريح رسمي مسبق من المدير التنفيذي للأمن السيبراني، ما لم يتعارض مع المتطلبات التشريعية والتنظيمية ذات العلاقة.',
  };

  // Document Validity section
  validityTitle: ILocalizedItem = {
    en: 'Document Validity',
    ar: 'صلاحية الوثيقة',
  };

  validityContent: ILocalizedItem = {
    en: 'The validity period of this document is three years from the date of issuance. The document must be reviewed by the Executive Department of Cybersecurity whenever needed. In the event of any changes—whether major or minor—the document version number must be updated accordingly.',
    ar: 'إن مدة صلاحية هذه الوثيقة هي ثلاث سنوات من تاريخ إصدارها، ويجب مراجعة هذه الوثيقة متى ما تطلبت الحاجة إلى ذلك بواسطة الإدارة التنفيذية للأمن السيبراني، وفي حال حدوث أي تغييرات؛ سواء كانت رئيسية أو ثانوية يجب تغيير رقم إصدار الوثيقة.',
  };

  // Approval of Amendments section
  approvalTitle: ILocalizedItem = {
    en: 'Approval of Amendments',
    ar: 'الموافقة على التعديلات',
  };

  approvalContent: ILocalizedItem = {
    en: 'This document represents an official policy approved by the authorized authority within the Authority. Accessing or printing this document is strictly prohibited except by the parties authorized to do so.',
    ar: 'تمثل هذه الوثيقة سياسة معتمدة من قبل صاحب الصلاحية بالهيئة، ويُحظر الاطلاع على هذه الوثيقة وطباعتها، إلا من قبل الجهات المصرح لها بذلك.',
  };

  // References section
  referencesTitle: ILocalizedItem = {
    en: 'References',
    ar: 'المراجع',
  };

  referencesList: ILocalizedItem[] = [
    {
      en: 'Essential Cybersecurity Controls – ECC-1:2018',
      ar: 'الضوابط الأساسية للأمن السيبراني ECC-1:2018',
    },
    {
      en: 'Cloud Cybersecurity Controls – CCC-1:2020',
      ar: 'ضوابط الأمن السيبراني للحوسبة السحابية CCC-1:2020',
    },
    {
      en: 'Telework Cybersecurity Controls – TCC-1:2021',
      ar: 'ضوابط الأمن السيبراني للعمل عن بعد TCC-1:2021',
    },
  ];
  referencesLinkText: ILocalizedItem = {
    en: 'To view the policy:',
    ar: 'للاطلاع عليها من خلال الرابط:',
  };

  description: ILocalizedItem = {
    en: 'The Safe Usage Policy outlines the guidelines and regulations for accessing and using the Saudi Water Authority portal, ensuring data security and compliance with cybersecurity standards.',
    ar: 'سياسة الاستخدام الآمن تحدد الضوابط واللوائح للنفاذ واستخدام بوابة الهيئة السعودية للمياه، مع ضمان أمن البيانات والامتثال لمعايير الأمن السيبراني.',
  };

  keywords: ILocalizedItem = {
    en: 'Safe Usage Policy, Cybersecurity, Privacy Policy, Saudi Water Authority, Portal Security, Compliance',
    ar: 'سياسة الاستخدام الآمن، الأمن السيبراني، سياسة الخصوصية، الهيئة السعودية للمياه، أمن البوابة، الامتثال',
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }
}
