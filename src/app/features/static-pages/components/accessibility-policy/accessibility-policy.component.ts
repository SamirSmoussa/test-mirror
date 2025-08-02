import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';

@Component({
  selector: 'app-accessibility-policy',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    ContentComponent,
  ], templateUrl: './accessibility-policy.component.html',
  styleUrl: './accessibility-policy.component.scss'
})
export class AccessibilityPolicyComponent {


  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },

  ];

  pageName: ILocalizedItem = {
    en: 'Accessibility Policy for Digital Platforms and Services',
    ar: 'سياسة سهولة الوصول للمنصات والخدمات الرقمية',
  };

  description: ILocalizedItem = {
    en: 'In line with the Saudi Water Authority’s commitment to promoting digital inclusivity and ensuring that all members of society can access its digital services, the Authority has adopted accessibility standards for its electronic services. The Authority is committed to providing digital platforms that enable users, including senior citizens and persons with disabilities, to access its services easily and conveniently, in compliance with applicable local and international standards and regulations.',
    ar: 'في إطار سعي الهيئة السعودية للمياه إلى تعزيز الشمول الرقمي وضمان وصول جميع فئات المجتمع إلى خدماتها الإلكترونية، تولي الهيئة أهمية قصوى لتطبيق أعلى معايير سهولة الاستخدام والوصول الرقمي، وتلتزم الهيئة بتوفير منصات رقمية تمكن المستخدمين من الوصول للخدمات بكل يسر وسهولة بما في ذلك كبار السن والأشخاص ذوي الإعاقة، وذلك امتثالاً للضوابط والمعايير المحلية والعالمية المعتمدة في هذا السياق.',
  };

  keywords: ILocalizedItem = {
    en: 'accessibility, digital inclusion, Saudi Water Authority, digital services, people with disabilities, usability, digital platforms, elderly users, web accessibility standards',
    ar: 'سهولة الوصول، الشمول الرقمي، الهيئة السعودية للمياه، الخدمات الرقمية، ذوي الإعاقة، سهولة الاستخدام، المنصات الرقمية، كبار السن، معايير الوصول الرقمي',
  };

  policy_Objectives: ILocalizedItem[] = [
    {
      en: 'Ensure accessibility to all the Authority’s digital platforms and services for all users.',
      ar: 'إتاحة الوصول للمنصات والخدمات الرقمية للهيئة السعودية للمياه لجميع المستخدمين.'
    },
    {
      en: 'Use appropriate technologies to provide access for persons with disabilities and senior citizens.',
      ar: 'استخدام التقنيات اللازمة لتوفير سهولة الوصول إلى الخدمات للأشخاص ذوي الإعاقة وكبار السن.'
    },
    {
      en: 'Comply with local regulations and international best practices, such as the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.',
      ar: 'الامتثال للأنظمة المحلية وأفضل الممارسات العالمية، مثل: إرشادات الوصول إلى محتوى الويب (WCAG) 2.1.'
    }
  ];

  policy_Scope = [
    {
      en: 'All external digital platforms and services of the Saudi Water Authority.',
      ar: 'جميع المنصات والخدمات الرقمية الخارجية التي تخص الهيئة السعودية للمياه.'
    },
    {
      en: 'All users of the digital platforms and services:',
      ar: 'كافة المستخدمين للمنصات والخدمات الرقمية:',
      sub_List: [
        {
          en: 'Individuals (citizens and residents).',
          ar: 'قطاع أفراد (مواطنين ومقيمين).'
        },
        {
          en: 'Business sector.',
          ar: 'قطاع أعمال.'
        },
        {
          en: 'Employees.',
          ar: 'العاملين.'
        }
      ]
    }
  ];

  definitions = [
    {
      Terms: { ar: 'الهيئة', en: 'Saudi Water Authority (SWA)' },
      Definition: {
        ar: 'الهيئة السعودية للمياه.',
        en: 'The governmental entity responsible for water sector services and related digital platforms.'
      }
    },
    {
      Terms: { ar: 'المنصات والخدمات الرقمية', en: 'Digital Platforms and Services' },
      Definition: {
        ar: 'هي الحلول التقنية التي تُبنى عليها المنتجات والخدمات الرقمية، وتُقدّم للمستفيدين تجربة رقمية معززة من خلال (البوابات الرقمية أو تطبيقات الأجهزة الذكية). وتتيح المنصة الرقمية لهذه القنوات أن تتصل وتتكامل فيما بينها، كما أنها تتيح تكامل خدماتها مع الخدمات الخارجية الأخرى.',
        en: 'Technical solutions that deliver digital experiences through portals, smart applications, and integrated services.'
      }
    },
    {
      Terms: { ar: 'إرشادات WCAG 2.1', en: 'WCAG 2.1 Guidelines' },
      Definition: {
        ar: 'معايير دولية تحدد كيفية تصميم محتوى الويب بما يتناسب مع الأشخاص ذوي الإعاقة، بهدف تمكينهم من الوصول للمحتوى بسهولة ودون عوائق.',
        en: 'International standards for designing web content to ensure accessibility for persons with disabilities.'
      }
    },
    {
      Terms: { ar: 'شات بوت', en: 'Chatbot' },
      Definition: {
        ar: 'مساعد افتراضي مدعوم بالذكاء الاصطناعي، صُمم للتفاعل مع المستخدمين بشكل تلقائي والإجابة على استفساراتهم.',
        en: 'An AI-powered virtual assistant designed to interact with users and respond automatically to their inquiries. '
      }
    }
  ];


  Responsibility: ILocalizedItem = {
    ar: 'يتولى قطاع الرقمنة وتقنية الأعمال مسؤولية تطبيق هذه الوثيقة بالتعاون مع الوحدات التنظيمية ذات العلاقة.',
    en: 'The Digitalization and Business Technology Sector is responsible for implementing this policy in collaboration with the relevant organizational units.'
  }

  Review: ILocalizedItem = {
    ar: 'تراجع هذه الوثيقة مرة واحدة سنوياً أو كلما دعت الحاجة لذلك.',
    en: 'This policy shall be reviewed annually or as needed to ensure ongoing compliance with accessibility standards and technological advancements. '
  }

  related_Links = [
    {
      name: { ar: 'سياسة الخصوصية', en: 'Privacy policy' },
      url: '/privacy-policy'
    },
    {
      name: { ar: 'سياسة الاستخدام وإخلاء المسؤولية', en: 'Use and Disclaimer' },
      url: '/use-and-disclaimer'
    },
    {
      name: { ar: 'حقوق الملكية الفكرية', en: 'Intellectual Property Rights' },
      url: '/intellectual-property-rights'
    }

  ]

  principles = [
    {
      title: { ar: 'الإدراك', en: 'Perceivability' },
      description: {
        ar: 'التأكد من أن جميع المحتويات وعناصر واجهة المستخدم تُعرض بطرق يمكن لجميع المستخدمين إدراكها.',
        en: 'Ensure that all content and interface elements are presented in a way that all users can perceive.'
      }
    },
    {
      title: { ar: 'السهولة', en: 'Usability' },
      description: {
        ar: 'تصميم الواجهات بحيث تكون سهلة الاستخدام ومتوافقة مع أدوات المساعدة.',
        en: 'Design interfaces to be user-friendly and compatible with assistive tools.'
      }
    },
    {
      title: { ar: 'الفهم', en: 'Comprehensibility' },
      description: {
        ar: 'ضمان أن يكون المحتوى والواجهة سهلة للفهم والتفاعل، بغض النظر عن القدرات الإدراكية للمستخدمين.',
        en: 'Ensure that content and interfaces are clear and easy to understand, regardless of users’ cognitive abilities.'
      }
    },
    {
      title: { ar: 'المرونة', en: 'Flexibility' },
      description: {
        ar: 'مواكبة المحتوى للتطور التكنولوجي من خلال ضمان قابليته للوصول إليه عن طريق مختلف التقنيات المساعدة.',
        en: 'Support access through various technologies and assistive tools without disruption.'
      }
    },
    {
      title: { ar: 'الاستدامة', en: 'Sustainability' },
      description: {
        ar: 'التأكد من استدامة المحتوى وإمكانية الوصول له بالتأثر بالتغييرات أو التطورات التي تتم عليه.',
        en: 'Ensure that digital content remains accessible even when updated or modified.'
      }
    }
  ];

  principles2 = [
    {
      title: {
        ar: 'الامتثال لمستوى AAA من إرشادات WCAG 2.1',
        en: 'WCAG Compliance'
      },
      description: {
        ar: 'تلتزم جميع الخدمات الرقمية للهيئة بإرشادات الوصول إلى محتوى الويب (WCAG) 2.1 بمستوى AAA لضمان الوصول لجميع الأفراد بما في ذلك كبار السن وذوي الإعاقة.',
        en: 'All digital services must comply with WCAG 2.1 guidelines at level AA to ensure accessibility for all, including senior citizens and persons with disabilities. '
      }
    },
    {
      title: {
        ar: 'التوافق مع أدوات المساعدة',
        en: 'Assistive Tool Compatibility'
      },
      description: {
        ar: 'تدعم المنصات والخدمات الرقمية للهيئة مجموعة واسعة من تقنيات المساعدة، بما في ذلك قارئات الشاشة وأدوات التكبير، لضمان تمكين المستخدمين ذوي الإعاقة وكبار السن من التفاعل مع المنصات.',
        en: 'Platforms must support a wide range of assistive technologies, such as screen readers and magnification tools, to facilitate interaction for users with disabilities and senior citizens.'
      }
    },
    {
      title: {
        ar: 'هيكلية المنصات الرقمية',
        en: 'Structured Layout'
      },
      description: {
        ar: 'بناء هيكل واضح وسهل لتسهيل التنقل بين صفحات وشاشات المنصة.',
        en: 'Platforms must have a clear and well-organized structure to ensure smooth navigation between pages and screens.'
      }
    },
    {
      title: {
        ar: 'المحادثة باستخدام تقنيات الذكاء الاصطناعي',
        en: 'Interactive Chatbot'
      },
      description: {
        ar: 'يحتوي الموقع على شات بوت تفاعلي وذلك للإجابة على أسئلة واستفسارات المستخدمين حول تقديم الخدمات',
        en: 'Platforms must include an AI-powered chatbot to respond to users’ service-related inquiries.'
      }
    },
    {
      title: {
        ar: 'اللغات',
        en: 'Language Accessibility'
      },
      description: {
        ar: 'تصميم الموقع باللغة العربية واللغة الإنجليزية لسهولة الوصول لجميع فئات المستخدمين',
        en: 'Platforms must be available in both Arabic and English to ensure accessibility for all user groups.'
      }
    }
  ];



  principles3 = [
    {
      title: {
        ar: 'بدائل النصوص',
        en: 'Text Alternatives'
      },
      description: {
        ar: 'توفير بدائل تناسب احتياجات ذوي الإعاقة وتتيح لهم التعرف على المحتويات النصية أو الوسائط المنشورة في المنصة.',
        en: 'Provide alternative text for all non-text content to help users with disabilities understand published content.'
      }
    },
    {
      title: {
        ar: 'التباين العالي',
        en: 'High Contrast'
      },
      description: {
        ar: 'يجب ضمان نسبة تباين 1:7 لسهولة قراءة النصوص، مما يساعد المستخدمين ذوي الرؤية المنخفضة.',
        en: 'Ensure a contrast ratio of at least 7:1 for improved readability, especially for users with low vision.'
      }
    },
    {
      title: {
        ar: 'إعادة تحجيم النصوص',
        en: 'Text Resizing'
      },
      description: {
        ar: 'يجب السماح للمستخدمين بإعادة تحجيم النصوص حتى 200٪ دون فقدان المحتوى أو تعطيل الوظائف.',
        en: 'Allow users to resize text up to 200% without losing content or functionality.'
      }
    },
    {
      title: {
        ar: 'التنقل السهل',
        en: 'Keyboard Navigation'
      },
      description: {
        ar: 'يجب أن يوفر الموقع نظاماً يدعم التصفح باستخدام لوحة المفاتيح لضمان إمكانية الوصول للمستخدمين.',
        en: 'Enable navigation using only the keyboard for users who cannot use a mouse.'
      }
    },
    {
      title: {
        ar: 'إدخال الصوت',
        en: 'Voice Input'
      },
      description: {
        ar: 'يجب تمكين البحث الصوتي والتنقل عبر الموقع باستخدام الأوامر الصوتية، لدعم المستخدمين.',
        en: 'Provide voice-based search and navigation options to support users who rely on voice commands.'
      }
    }
  ];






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
