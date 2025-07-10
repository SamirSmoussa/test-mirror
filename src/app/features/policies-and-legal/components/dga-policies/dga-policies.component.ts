import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Meta, Title } from "@angular/platform-browser";
import { RouterModule, ActivatedRoute } from "@angular/router";
import { UrlService } from "../../../../core/services/url.service";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { Service } from "../../../../_shared/_models/service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";

@Component({
  selector: 'app-dga-policies',
  templateUrl: './dga-policies.component.html',
  styleUrls: ['./dga-policies.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, FormsModule]
})
export class DgaPoliciesComponent implements OnInit {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;
  pageName = {} as ILocalizedItem;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];
  service: Service = {} as Service;
  serviceNew: any;
  title: string = this.en === 'en' ? '' : '';
  currentRoute: string = '';
  content = [];
  relatedLinks = [
    {
      name:
        this.en === 'en'
          ? 'Use and disclaimer'
          : 'سياسة الاستخدام وإخلاء المسؤولية',
      url: '/use-and-disclaimer',
    },
    {
      name: this.en === 'en' ? 'Privacy policy' : 'سياسة الخصوصية',
      url: '/privacy-policy',
    },
    {
      name:
        this.en === 'en'
          ? 'Intellectual property rights'
          : 'حقوق الملكية الفكرية',
      url: '/intellectual-property-rights',
    },
    {
      name: this.en === 'en' ? 'Terms and conditions' : 'الأحكام والسياسات',
      url: '/terms-and-policies',
    },
  ];

  // this should be dynamic
  policies: any = []

  constructor(private route: ActivatedRoute,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) { }

  ngOnInit(): void {
    this.currentRoute = this.route.snapshot.url[0].path;

    if (this.currentRoute === 'terms-and-policies') {
      this.title =
        this.en === 'en' ? 'Terms and policies' : 'الأحكام والسياسات';
      this.pageName = { en: ' Terms and policies', ar: 'الأحكام والسياسات' };


      // array for policies content
      this.policies = [

        {
          "id": 1,
          "titlear": "سياسة الجودة",
          "titleen": "Quality Policy",
          "contentar": "تلتزم الهيئة السعودية للمياه بتقديم خدمات مائية وفق أعلى معايير الجودة، بدءًا من معالجة المياه وتنقيتها، وصولًا​ إلى توزيعها بشكل آمن وفعال للمنازل والمرافق العامة. يتم تطبيق نظام المراقبة بجودة شاملة؛ لضمان سلامة المياه،​ وصلاحيتها للشرب والاستخدام، مع تحسين مستمر في العمليات؛ لضمان رضا العملاء، وتحقيق​ الاستدامة البيئية.",
          "contenten": "The Saudi Water Authority is committed to delivering water services in line with the highest quality standards, from water treatment and purification to its safe and efficient distribution to homes and public facilities. A comprehensive quality control system is in place to ensure water safety and suitability for consumption, with continuous process improvement to ensure customer satisfaction and environmental sustainability."
        },
        {
          "id": 2,
          "titlear": "سياسة الأمن والسلامة",
          "titleen": "Safety and Security Policy",
          "contentar": "تولي الهيئة السعودية للمياه أهمية قصوى؛ لضمان​ سلامة العاملين والمستفيدين من خدماتها، حيث يتم تنفيذ برامج تدريبية دورية للعاملين على معايير السلامة المهنية. كما تُتخذ إجراءات صارمة في جميع المرافق والمنشآت؛ لضمان​ الامتثال لمعايير الأمن والسلامة، بما في ذلك المراقبة الأمنية، الصيانة الدورية للبنية التحتية، وتطبيق خطط الطوارئ؛ لمواجهة أيّ​ مخاطر محتملة.",
          "contenten": "The Saudi Water Authority prioritizes the safety of its employees and service users, conducting regular training programs on occupational safety standards. Strict measures are implemented at all facilities and sites to ensure compliance with safety and security regulations, including security monitoring, regular infrastructure maintenance, and the enforcement of emergency response plans to mitigate potential risks."
        },
        {
          "id": 3,
          "titlear": "سياسة الشفافية",
          "titleen": "Transparency Policy",
          "contentar": "تلتزم الهيئة السعودية للمياه بالشفافية في جميع تعاملاتها مع المستفيدين والشركاء. يتم توفير معلومات تفصيلية حول السياسات والإجراءات والخدمات المائية من خلال قنوات التواصل الرسمية، مثل: الموقع الإلكتروني، والتطبيقات​ الذكية. كما يتم استقبال ومراجعة الشكاوى والمقترحات؛ لضمان التحسين المستمر، والامتثال​ لأعلى معايير النزاهة والشفافية.",
          "contenten": "The Saudi Water Authority is committed to transparency in all its dealings with beneficiaries and partners. Detailed information regarding policies, procedures, and water services is made available through official communication channels, such as the website and smart applications. Complaints and suggestions are received and reviewed to ensure continuous improvement and adherence to the highest standards of integrity and transparency."
        },
        {
          "id": 4,
          "titlear": "سياسة الترشيد",
          "titleen": "Conservation Policy",
          "contentar": "تهدف الهيئة السعودية للمياه إلى ترشيد استهلاك المياه من خلال إطلاق حملات توعية عامة تستهدف المجتمع بمختلف فئاته، إضافة إلى تطبيق تقنيات حديثة تساهم في تقليل الهدر المائي. تُشجع الهيئة المواطنين على استخدام أدوات الترشيد، والمشاركة​ في برامج الحفاظ على المياه، وتعمل مع الجهات الحكومية، والشركات الخاصة؛ لتعزيز​ استخدام الموارد المائية بكفاءة أكبر بما يضمن استدامتها للأجيال القادمة.",
          "contenten": "The Saudi Water Authority aims to conserve water through public awareness campaigns targeting all segments of society, along with implementing modern technologies to reduce water waste. The Authority encourages citizens to use conservation tools and participate in water preservation programs, working with government agencies and private companies to promote the efficient use of water resources, ensuring their sustainability for future generations."
        }

      ]
    }

    if (this.currentRoute === 'use-and-disclaimer') {
      this.title =
        this.en === 'en'
          ? 'Use and Disclaimer'
          : 'سياسة الاستخدام وإخلاء المسؤولية';

      this.pageName = { en: 'Use and Disclaimer', ar: 'سياسة الاستخدام وإخلاء المسؤولية' };


      // array for policies content
      this.policies = [

        {
          "id": 1,
          "titlear": "سياسة الاستخدام",
          "titleen": "Terms of Use",
          "contentar": "تنص سياسة الاستخدام على أن جميع المستخدمين الذين يصلون إلى الموقع الإلكتروني للهيئة السعودية للمياه، أو يستخدمون​ خدماتها يجب عليهم الالتزام بالشروط والقوانين المحلية. يُحظر استغلال الموقع لأغراض غير قانونية، أو ​ للتعدي على حقوق الغير. أيّ​ استخدام غير مصرح به للمحتويات؛ أو الخدمات ​ المعروضة قد يعرض المستخدم للمساءلة القانونية. تتحمل الهيئة الحق في تعديل، أو تحديث ​ سياسة الاستخدام في أي وقت، وعلى المستخدمين مراجعة السياسة بانتظام؛ للتأكد ​ من الامتثال للشروط.",
          "contenten": "The Terms of Use state that all users accessing the Saudi Water Authority's website or using its services must comply with local laws and regulations. The site may not be used for illegal purposes or to infringe on the rights of others. Unauthorized use of the content or services may subject the user to legal action. The Authority reserves the right to modify or update the Terms of Use at any time, and users are encouraged to review the policy regularly to ensure compliance with the conditions."
        },
        {
          "id": 2,
          "titlear": "إخلاء المسؤولية",
          "titleen": "Disclaimer",
          "contentar": "لا تتحمل الهيئة السعودية للمياه أيّ مسؤولية عن الأضرار المباشرة، أو غير المباشرة​ التي قد تنجم عن استخدام الموقع، أو الخدمات ​ المقدمة. المعلومات المقدمة على الموقع هي لأغراض معلوماتية فقط، ولا يُعتمد عليها في اتخاذ قرارات قانونية أو تجارية. جميع الروابط الخارجية المقدمة في الموقع هي لأغراض تسهيلية، ولا تتحمل الهيئة أيّ مسؤولية عن محتوى، أو سياسات​ المواقع الخارجية. يُنصح المستخدمون بالتأكد من صلاحية ودقة المعلومات قبل اتخاذ أيّ إجراءات.",
          "contenten": "The Saudi Water Authority assumes no liability for direct or indirect damages that may result from the use of the website or the services provided. The information on the site is for informational purposes only and should not be relied upon for legal or business decisions. All external links provided are for convenience, and the Authority bears no responsibility for the content or policies of external sites. Users are advised to verify the accuracy and validity of the information before taking any actions."
        },
        {
          "id": 3,
          "titlear": "حدود الاستخدام",
          "titleen": "Usage Limits",
          "contentar": "تحدد الهيئة السعودية للمياه حدودًا لاستخدام الموقع والخدمات التي تقدمها. يُمنع إعادة إنتاج، أو نشر أيّ​ محتوى من الموقع دون إذن كتابي مسبق. يجب استخدام المعلومات المتاحة على الموقع بشكل شخصي وغير تجاري، ولا يُسمح بتوزيع أو تعديل المحتوى لأغراض تجارية. أيّ محاولة للاختراق، أو التلاعب​ ببيانات الموقع ستُعد مخالفة قانونية، وستتعامل​ الهيئة معها بحزم.",
          "contenten": "The Saudi Water Authority sets usage limits for the site and the services it offers. Reproduction or redistribution of any content from the site without prior written consent is prohibited. Information available on the site should be used for personal and non-commercial purposes, and content cannot be distributed or modified for commercial purposes. Any attempt to hack or manipulate the site's data will be considered a legal violation and dealt with strictly by the Authority."
        },

      ]
    }

    if (this.currentRoute === 'privacy-policy') {
      this.title = this.en === 'en' ? 'Privacy policy' : 'سياسة الخصوصية';

      this.pageName = { en: 'Privacy policy', ar: 'سياسة الخصوصية' };

      // array for policies content
      this.policies = [

        {
          "id": 1,
          "titlear": "سياسة الخصوصية",
          "titleen": "Privacy Policy",
          "contentar": "تلتزم الهيئة السعودية للمياه بحماية خصوصية المستخدمين وضمان سرية المعلومات الشخصية التي يتم جمعها من خلال الموقع الإلكتروني أو أي من خدماتها. تُجمع المعلومات الشخصية فقط عند الضرورة، مثل تسجيل الحساب أو تقديم الطلبات، وتُستخدم لأغراض محددة ومعلنة مسبقًا. تلتزم الهيئة بعدم مشاركة أو بيع البيانات الشخصية لأي طرف ثالث بدون موافقة المستخدم، ما لم يكن ذلك مطلوبًا بموجب القانون.",
          "contenten": "The Saudi Water Authority is committed to protecting the privacy of users and ensuring the confidentiality of personal information collected through the website or any of its services. Personal information is collected only when necessary, such as account registration or submitting requests, and is used for specific and pre-declared purposes. The Authority is committed to not sharing or selling personal data to third parties without user consent, unless required by law."
        },
        {
          "id": 2,
          "titlear": "جمع البيانات",
          "titleen": "Data Collection",
          "contentar": "تقوم الهيئة السعودية للمياه بجمع بيانات المستخدمين لتقديم خدماتها بكفاءة. تشمل هذه البيانات الاسم، البريد الإلكتروني، رقم الهاتف، وعناوين الاتصال. يمكن أيضًا جمع معلومات إضافية تتعلق بتفضيلات المستخدمين لتحسين تجربة استخدام الموقع. تُجمع البيانات باستخدام أساليب آمنة وتقنيات تشفير لضمان حماية المعلومات من الوصول غير المصرح به.",
          "contenten": "The Saudi Water Authority collects user data to efficiently deliver its services. This data includes names, email addresses, phone numbers, and contact information. Additional information related to user preferences may also be collected to enhance the user experience. Data is collected using secure methods and encryption technologies to ensure protection from unauthorized access."
        },
        {
          "id": 3,
          "titlear": "استخدام البيانات",
          "titleen": "Data Usage",
          "contentar": "تستخدم الهيئة السعودية للمياه البيانات الشخصية لتحسين خدماتها وتلبية احتياجات المستخدمين. يمكن استخدام المعلومات لإرسال إشعارات تتعلق بالخدمات، أو تحديثات حول الأنظمة، أو استجابةً لطلبات المستخدمين. لا يتم استخدام البيانات لأي أغراض تسويقية دون موافقة صريحة من المستخدمين.",
          "contenten": "The Saudi Water Authority uses personal data to improve its services and meet user needs. Information may be used to send notifications related to services, updates on systems, or responses to user requests. Data will not be used for marketing purposes without the explicit consent of users."
        },
        {
          "id": 4,
          "titlear": "حماية البيانات",
          "titleen": "Data Protection",
          "contentar": "تطبق الهيئة السعودية للمياه إجراءات حماية متقدمة لضمان أمان المعلومات الشخصية المخزنة. يتم استخدام تقنيات التشفير وجدران الحماية لمنع الوصول غير المصرح به إلى البيانات. تلتزم الهيئة بمراجعة وتحديث أنظمة الحماية بانتظام لضمان التوافق مع أحدث المعايير الأمنية.",
          "contenten": "The Saudi Water Authority implements advanced protection measures to ensure the security of stored personal information. Encryption technologies and firewalls are used to prevent unauthorized access to data. The Authority is committed to regularly reviewing and updating its security systems to ensure compliance with the latest security standards."
        }

      ]
    }

    if (this.currentRoute === 'intellectual-property-rights') {
      this.title =
        this.en === 'en'
          ? 'Intellectual property rights'
          : 'حقوق الملكية الفكرية';

      this.pageName = { en: 'Intellectual property rights', ar: 'حقوق الملكية الفكرية' };

      // array for policies content
      this.policies = [

        {
          "id": 1,
          "titlear": "حقوق الملكية الفكرية",
          "titleen": "Intellectual Property Rights",
          "contentar": "تعد جميع المحتويات المتاحة على موقع الهيئة السعودية للمياه، بما في ذلك النصوص، الصور، الرسومات، التصاميم، والشعارات، ملكًا للهيئة ومحميّة بموجب قوانين حقوق الملكية الفكرية المحلية والدولية. يُحظر إعادة إنتاج، توزيع، أو تعديل أي من هذه المحتويات دون إذن كتابي مسبق من الهيئة. أي استخدام غير مصرح به قد يؤدي إلى اتخاذ إجراءات قانونية ضد المخالفين.",
          "contenten": "All content available on the Saudi Water Authority's website, including texts, images, graphics, designs, and logos, are the property of the Authority and are protected under local and international intellectual property laws. The reproduction, distribution, or modification of any of these contents without prior written consent from the Authority is prohibited. Unauthorized use may result in legal action against violators."
        },
        {
          "id": 2,
          "titlear": "العلامات التجارية",
          "titleen": "Trademarks",
          "contentar": "العلامات التجارية والشعارات التي تستخدمها الهيئة السعودية للمياه هي ملك للهيئة، ولا يجوز​ استخدامها بأي شكل من الأشكال دون إذن كتابي مسبق. أي استخدام غير مصرح به للعلامات التجارية الخاصة بالهيئة، سواء كان لأغراض تجارية، أو غير​ تجارية، يشكل انتهاكًا لقوانين الملكية الفكرية، وسيتم​ التعامل معه قانونيًا.",
          "contenten": "The trademarks and logos used by the Saudi Water Authority are the property of the Authority and may not be used in any way without prior written permission. Any unauthorized use of the Authority's trademarks, whether for commercial or non-commercial purposes, constitutes an intellectual property violation and will be addressed legally."
        },
        {
          "id": 3,
          "titlear": "التراخيص والاستخدام العادل",
          "titleen": "Licensing and Fair Use",
          "contentar": "قد تسمح الهيئة السعودية للمياه باستخدام بعض المحتويات المتاحة على موقعها لأغراض غير تجارية، بشرط الحصول على إذن كتابي مسبق، والالتزام​ بسياسة الاستخدام العادل. هذا الاستخدام يجب أن يكون لأغراض تعليمية، أو ​ بحثية، ولا يجب أن يؤثر في حقوق الملكية للهيئة، أو​ أن يتسبب في أي أضرار مادية.",
          "contenten": "The Saudi Water Authority may permit the use of some content available on its website for non-commercial purposes, provided prior written permission is obtained and the fair use policy is adhered to. Such use should be for educational or research purposes and should not infringe on the Authority's intellectual property rights or cause any financial harm."
        },
        {
          "id": 4,
          "titlear": "انتهاكات حقوق الملكية الفكرية",
          "titleen": "Intellectual Property Violations",
          "contentar": "في حال حدوث أي انتهاك لحقوق الملكية الفكرية الخاصة بالهيئة السعودية للمياه، ستتخذ الهيئة كافة الإجراءات القانونية اللازمة لحماية حقوقها. يُنصح المستخدمون بالإبلاغ عن أي انتهاك محتمل فور اكتشافه، وسيتم التحقيق في الأمر، واتخاذ​ التدابير المناسبة. الهيئة تحتفظ بحقها الكامل في المطالبة بالتعويضات عن أي أضرار ناتجة عن هذا الانتهاك.",
          "contenten": "In the event of any intellectual property rights violations concerning the Saudi Water Authority, the Authority will take all necessary legal actions to protect its rights. Users are encouraged to report any potential violations as soon as they are discovered, and the matter will be investigated with appropriate measures taken. The Authority reserves its full right to seek compensation for any damages resulting from such violations."
        }

      ]
    }

    this.setMetaTags();
  }

  setMetaTags() {
    // tags data
    const title = this.en === 'en' ? 'SWA | ' + this.pageName[this.en] : 'الهيئة السعودية للمياه | ' + this.pageName[this.en];
    const description: ILocalizedItem = {
      en: 'The Saudi Water Authority provides comprehensive terms of use, privacy policies, and intellectual property rights protections to ensure user trust and compliance with global standards. As sustainability is one of our core values, we follow an ambitious roadmap aligned with the Kingdom of Saudi Arabia’s Vision 2030, ensuring transparency and security in every aspect of our operations. ' + this.pageName[this.en],
      ar: 'توفر الهيئة السعودية للمياه شروط استخدام شاملة، وسياسات خصوصية، وحماية لحقوق الملكية الفكرية لضمان ثقة المستخدمين والامتثال للمعايير العالمية. كون الاستدامة إحدى قيمنا الأساسية، فإننا نتبع خارطة طريق طموحة تتماشى مع رؤية المملكة العربية السعودية 2030، مما يضمن الشفافية والأمان في كل جانب من جوانب عملياتنا.' + this.pageName[this.en],
    };
    const keywords: ILocalizedItem = {
      en: 'Terms of Use, Privacy Policy, Intellectual Property Rights, Data Protection, Legal Compliance, User Agreement, Saudi Water Authority',
      ar: 'الشروط والأحكام، سياسة الخصوصية، حقوق الملكية الفكرية، حماية البيانات، الامتثال القانوني، اتفاقية المستخدم، الهيئة السعودية للمياه',
    };

    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      name: 'keywords',
      content: keywords[this.en],
    });
    this.metaService.updateTag({
      name: 'description',
      content: description[this.en],
    });

    // Add Open Graph and Twitter Card meta tags
    this.metaService.updateTag({ property: 'og:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description[this.en], });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary' });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description[this.en], });
    this.metaService.updateTag({ name: 'twitter:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });
  }
}
