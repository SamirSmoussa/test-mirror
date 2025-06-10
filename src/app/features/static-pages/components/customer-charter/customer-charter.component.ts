import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-customer-charter',
  templateUrl: './customer-charter.component.html',
  styleUrls: ['./customer-charter.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    ContentComponent,
  ],
})
export class CustomerCharterComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
    },
  ];

  pageName: ILocalizedItem = { en: 'Customer Charter', ar: 'ميثاق العملاء' };

  // Main intro section
  commitmentTitle: ILocalizedItem = {
    en: 'Commitments of the Saudi Water Authority',
    ar: 'التزامات الهيئة السعودية للمياه',
  };

  commitmentContent: ILocalizedItem = {
    en: "This charter reflects the Saudi Water Authority's commitment to the highest standards of transparency, quality, and sustainability. The Authority's digital portal serves as a key point of interaction with all beneficiaries. The Authority aims for global leadership in water management through advanced oversight and supervision, innovation, and continuous improvement of service quality. It remains firmly dedicated to protecting the environment and supporting economic development. This approach reflects our commitment to leading transformation in the water sector and driving sustainable excellence.",
    ar: 'يجسد هذا الميثاق التزام الهيئة السعودية للمياه بأعلى معايير الشفافية والجودة والاستدامة، حيث تمثل بوابتها الإلكترونية نقطة التقاء فاعلة مع جميع المستفيدين. وتهدف الهيئة إلى الريادة العالمية في إدارة المياه، من خلال الرقابة والإشراف المتقدم، والابتكار، وتحسين جودة الخدمات، مع الحرص الدائم على حماية البيئة، وتعزيز التنمية الاقتصادية. هذا النهج يعكس التزامنا بقيادة التحول في قطاع المياه، وتحفيز التميز المستدام.',
  };

  // Authority Commitments section
  authorityCommitmentsTitle: ILocalizedItem = {
    en: 'The Authority Commitments to Beneficiaries',
    ar: 'التزامات الهيئة تجاه المستفيدين',
  };

  // Commitment A
  supportTitle: ILocalizedItem = {
    en: 'A. Support and Assistance:',
    ar: 'أ. المساعدة والدعم:',
  };

  supportContent: ILocalizedItem = {
    en: 'Beneficiaries can easily access services and receive support through email or via dedicated service sections. The Authority also provides a comprehensive information center, open data services, knowledge materials, and important links such as service-specific FAQs, all designed to ensure a smooth and rich user experience.',
    ar: 'يمكن الاستفادة من الخدمات من خلال المستفيدين بكل سهولة، والحصول على الدعم، عبر البريد الإلكتروني، أو من خلال الأقسام المخصصة لكل خدمة، كما توفر الهيئة مركزًا متكاملًا للمعلومات، بالإضافة إلى خدمة البيانات المفتوحة وطلبها، ومواد معرفية وروابط مهمة مثل الأسئلة الشائعة المصممة خصيصًا لكل خدمة، لضمان تجربة سلسة وثرية للجميع.',
  };

  // Commitment B
  privacyTitle: ILocalizedItem = {
    en: 'B. Privacy and Confidentiality of Information:',
    ar: 'ب. الخصوصية وسرية المعلومات:',
  };

  privacyContent: ILocalizedItem = {
    en: 'In line with its commitment to protecting personal data, the Saudi Water Authority has developed a privacy policy based on the Personal Data Protection Law and its executive regulations. This document outlines the policies and procedures for collecting and processing personal data, including types of data collected, purposes of use, methods of storage and protection, and rules for sharing or disclosing such data.\n\nThe Authority is committed to safeguarding the confidentiality and privacy of information, and to empowering individuals with rights related to their personal data in accordance with the highest standards of transparency and reliability.',
    ar: 'انطلاقًا من التزام الهيئة السعودية للمياه بأهمية حماية البيانات الشخصية للمستفيدين، أعدت الهيئة وثيقة لحماية المستفيدين؛ استنادًا إلى نظام حماية البيانات الشخصية ولوائحه التنفيذية، حيث تهدف هذه الوثيقة إلى توضيح السياسات والإجراءات المعتمدة لجمع ومعالجة البيانات الشخصية، بما يشمل تحديد أنواع البيانات التي يتم جمعها، وأغراض استخدامها، وآليات حفظها وحمايتها، والضوابط المتعلقة بمشاركتها أو الإفصاح عنها.\n\nكما تلتزم الهيئة بضمان سرية وخصوصية المعلومات، وتمكين الأفراد من حقوقهم المتعلقة ببياناتهم الشخصية، وذلك وفقًا لأعلى معايير الشفافية والموثوقية.',
  };

  privacyLinkText: ILocalizedItem = {
    en: 'To view the policy:',
    ar: 'للاطلاع عليها من خلال الرابط:',
  };

  // Commitment C
  transparencyTitle: ILocalizedItem = {
    en: 'C. Information Transparency:',
    ar: 'ج. شفافية المعلومات:',
  };

  transparencyContent: ILocalizedItem = {
    en: "To enhance transparency and promote knowledge in the water sector, the Saudi Water Authority has established a comprehensive Information Center. It features annual and specialized reports reflecting the state and progress of the water sector, in addition to pioneering research papers that support scientific research and innovation. The center also includes detailed user guides to help beneficiaries navigate the platform and benefit from its services effectively, making it a trusted reference for researchers and stakeholders in the development of Saudi Arabia's water sector.",
    ar: 'انطلاقًا من حرصها على تعزيز الشفافية وتطوير المعرفة في قطاع المياه، أنشأت الهيئة السعودية للمياه مركزاً متكاملًا للمعلومات، يتضمن التقارير السنوية والتقارير المتخصصة التي تعكس واقع وتطورات قطاع المياه، بالإضافة إلى أوراق بحثية رائدة، تسهم في دعم البحث العلمي والابتكار. كما يضم المركز أدلة إرشادية مفصلة، تساعد المستفيدين على استخدام المنصة والاستفادة من خدماتها بكفاءة، ليكون بذلك مرجعًا معرفيًّا ووجهة موثوقة لكل باحث ومهتم بتطوير قطاع المياه في المملكة.',
  };

  infoCenterText: ILocalizedItem = {
    en: 'Information Center:',
    ar: 'مركز المعلومات',
  };

  // Commitment D
  communicationTitle: ILocalizedItem = {
    en: 'D. Communication and Participation Channels:',
    ar: 'د. توفير قنوات التواصل والمشاركة:',
  };

  communicationContent: ILocalizedItem = {
    en: 'The Saudi Water Authority places high importance on prompt interaction with beneficiary inquiries and suggestions through its "Contact Us" page and community engagement platforms. A direct channel is also available to communicate with His Excellency the President of the Authority, along with a digital service to request a meeting, reflecting the Authority\'s commitment to beneficiary interests, service quality, and operational excellence.',
    ar: 'تولي الهيئة السعودية للمياه أهمية كبيرة للتفاعل السريع مع استفسارات واقتراحات المستفيدين عبر صفحة "تواصل معنا" وقنوات المشاركة المجتمعية، كما تتيح قناة مباشرة للتواصل مع معالي رئيس الهيئة، وخدمة رقمية لطلب مقابلة معالي الرئيس، بما يعكس التزام الهيئة برعاية مصالح المستفيدين وتطوير جودة الخدمات وتحقيق التميز في أعمال الهيئة.',
  };

  communicationChannelsText: ILocalizedItem = {
    en: 'Communication Channels:',
    ar: 'قنوات التواصل',
  };

  meetingRequestText: ILocalizedItem = {
    en: 'Request a Meeting with His Excellency:',
    ar: 'خدمة تواصل مع معالي الرئيس',
  };

  // Quality Standards section
  qualityStandardsTitle: ILocalizedItem = {
    en: 'E-Services Quality Standards',
    ar: 'معايير جودة الخدمة الإلكترونية',
  };

  qualityStandardsList: ILocalizedItem[] = [
    {
      en: 'Website response time not exceeding 5 seconds.',
      ar: 'سرعة استجابة الموقع الإلكتروني بحدود 5 ثوانٍ كحد أقصى.',
    },
    {
      en: 'Website availability and uptime of 99% or higher.',
      ar: 'توفر الموقع وارتفاع الجاهزية 99% أو أعلى.',
    },
    {
      en: 'Compatibility with various devices and platforms, including desktop, mobile, and tablets.',
      ar: 'دعم مختلف الأجهزة والمنصات مثل الأجهزة المكتبية، والأجهزة الذكية، والأجهزة اللوحية.',
    },
    {
      en: 'Compliance with international WCAG standards to ensure accessibility for persons with disabilities.',
      ar: 'الامتثال للمعايير الدولية WCAG ليكون محتوى الموقع في متناول الأشخاص ذوي الإعاقة.',
    },
  ];

  // Rights and Responsibilities section
  rightsTitle: ILocalizedItem = {
    en: 'Rights and Responsibilities of Beneficiaries',
    ar: 'حقوق ومسؤوليات المستفيدين',
  };

  rightsIntro: ILocalizedItem = {
    en: 'As part of The Authority commitment to providing the highest level of e-services, beneficiaries are expected to fulfill certain responsibilities to ensure optimal use, including:',
    ar: 'انطلاقًا من حرص الهيئة السعودية للمياه على تقديم أفضل مستوى من الخدمات الإلكترونية، فإن على المستفيدين من البوابة، الالتزام بعدد من المسؤوليات التي تضمن تحقيق الفائدة المثلى من الخدمات، ومنها:',
  };

  rightsList: ILocalizedItem[] = [
    {
      en: 'Using the portal in accordance with regulations, the usage policy, and the disclaimer.',
      ar: 'الالتزام باستخدام البوابة، ضمن الأطر النظامية وسياسة الاستخدام وإخلاء المسؤولية.',
    },
    {
      en: 'Reviewing and adhering to the privacy and confidentiality policies.',
      ar: 'الاطلاع على سياسات الخصوصية وسرية المعلومات، والالتزام بما ورد فيها.',
    },
    {
      en: "Following the Authority's official guidelines and instructions as outlined in the user support pages.",
      ar: 'مراجعة الصفحات والإرشادات المخصصة للمستخدمين والالتزام بالتعليمات المعتمدة من الهيئة السعودية للمياه.',
    },
  ];

  policiesLinkText: ILocalizedItem = {
    en: 'To review the full policies:',
    ar: 'للاطلاع على السياسات من خلال الرابط التالي:',
  };

  // Continuous Improvement section
  improvementTitle: ILocalizedItem = {
    en: 'Continuous Improvement and Innovation',
    ar: 'التحسين المستمر والابتكار',
  };

  improvementContent: ILocalizedItem = {
    en: 'The Authority regularly measures beneficiary satisfaction with its services and actively engages users in improvement processes. It also leverages the latest technologies and provides a dedicated platform for community participation, enabling users to contribute to decision-making by submitting meaningful suggestions that enhance the quality of current and future services and projects.',
    ar: 'تلتزم الهيئة بقياس رضا المستفيدين بشكل دوري بشأن الخدمات المقدمة لهم في القطاع، من خلال قنوات الهيئة، مع إشراكهم في عمليات التحسين والاستفادة من أحدث التقنيات، عبر صفحة مخصصة للمشاركة المجتمعية، تمكّن من الإسهام المباشر في دعم عملية صنع القرار، من خلال تقديم معلومات ومقترحات جادّة، تصبّ في تحسين جودة الخدمات والمشاريع الحالية والمستقبلية.',
  };

  // Service Level Agreement section
  slaTitle: ILocalizedItem = {
    en: 'Service Level Agreements and Quality Assurance',
    ar: 'اتفاقية مستوى الخدمة وضمان الجودة',
  };

  slaContent: ILocalizedItem = {
    en: 'The Saudi Water Authority is committed to the continuous enhancement of service quality for website visitors from both individuals and the business sector, by leveraging the latest technologies to automate digital services and deliver them through smart devices in the easiest and fastest ways possible.\n\nService Level Agreements (SLAs) have been established for each service to guarantee the highest standards of quality and reliability in the delivery of all digital services.',
    ar: 'تلتزم الهيئة السعودية للمياه بالارتقاء المستمر بجودة الخدمات المقدمة لزوار الموقع من الأفراد وقطاع الأعمال، من خلال تسخير أحدث التقنيات لأتمتة الخدمات الإلكترونية، وتوفيرها عبر الأجهزة الذكية بأيسر وأسرع الطرق الممكنة، كما وضعت الهيئة اتفاقيات مستوى الخدمة (SLA) لكل خدمة؛ لضمان تحقيق أعلى معايير الجودة والموثوقية في تقديم جميع الخدمات الرقمية.',
  };

  description: ILocalizedItem = {
    en: 'The Saudi Water Authority Customer Charter outlines our commitment to transparency, quality, and sustainable excellence in water management services, ensuring the highest standards of service delivery for all beneficiaries.',
    ar: 'ميثاق عملاء الهيئة السعودية للمياه يوضح التزامنا بالشفافية والجودة والتميز المستدام في خدمات إدارة المياه، مع ضمان أعلى معايير تقديم الخدمات لجميع المستفيدين.',
  };

  keywords: ILocalizedItem = {
    en: 'Customer Charter, Saudi Water Authority, Service Quality, Transparency, Privacy, Communication, Innovation',
    ar: 'ميثاق العملاء، الهيئة السعودية للمياه، جودة الخدمة، الشفافية، الخصوصية، التواصل، الابتكار',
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
