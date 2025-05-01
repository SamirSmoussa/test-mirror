import { CommonModule, isPlatformBrowser, isPlatformServer } from "@angular/common";
import { Component, OnInit, Inject, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { Router } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { IBoardMember } from "./IBoardMember.interface";

@Component({
  selector: 'appdga--board-of-directors',
  templateUrl: './dga-board-of-directors.component.html',
  styleUrls: ['./dga-board-of-directors.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent]
})
export class DgaBoardOfDirectorsComponent implements OnInit {
  isBrowser: boolean;
  isServer: boolean;
  language = $localize`:@@en:en`;

  description: ILocalizedItem = {
    en: "Introduction to the organization's president and board of directors  ",
    ar: 'تعريف برئيس المنظمة ومجلس إدارتها',
  };
  keywords: ILocalizedItem = {
    en: 'Organization, president, Members, Directors, Members',
    ar: 'المنظمة، الرئيس، الأعضاء، المديرون، الأعضاء',
  };

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'About the Authority', ar: 'عن الهيئة' } },
  ];

  // headerContent: ILocalizedItem = {
  //   en: 'The Water Authority Board of Directors includes a group of leaders and experts who work to develop infrastructure and enhance resource sustainability in the Kingdom. It focuses on improving water and transportation services through innovative policies and sustainable strategies to support economic growth and community well-being.',
  //   ar: 'يضم مجلس إدارة هيئة المياه نخبة من القادة والخبراء الذين يعملون على تطوير البنية التحتية وتعزيز استدامة الموارد في المملكة. حيث يركز على تحسين خدمات المياه والنقل من خلال سياسات مبتكرة واستراتيجيات مستدامة لدعم النمو الاقتصادي ورفاهية المجتمع',
  // };
  pageName: ILocalizedItem = { en: 'Board of Directors', ar: 'مجـلس الإدارة' };
  // add
  boardMembers: IBoardMember[] = [
    {
      name: {
        en: 'His Excellency Eng. Abdullah bin Ibrahim Al-Abdulkareem',
        ar: 'معالي م. عبدالله بن إبراهيم العبدالكريم',
      },
      title: {
        en: 'Chairman of the Authority',
        ar: 'رئيس الهيئة',
      },
      role: {
        en: 'Deputy Chairman Of The Board',
        ar: 'نائب رئيس مجلس الإدارة',
      },
      image: '/assets/images/board-directors-v2/معالي عبدالله العبدالكريم.webp',
      biography: {
        en: `H.E. Eng. Abdullah ‏Al-Abdulkarim is a prominent figure in the water sector, known for his expertise in sectoral transformations, strategic management, and privatization efforts in Saudi Arabia. He has made significant contributions to global organizations concerned with water resources.

        He led the General Corporation for Desalination of Saline Water (now the Saudi Water Authority), driving successive achievements in desalination, and overseeing the execution of large-scale projects in production, transmission, and strategic storage. His efforts in innovation, technology, and research have positioned the organization as a global leader in the desalination industry.

        H.E. ‏Al-Abdulkarim played a pivotal role in the strategic transformation inspired by Saudi Vision 2030, transitioning the corporation into an authority that supervises the implementation of sectoral strategies, manages water security, and regulates the water sector by overseeing service providers and production across the water supply chain. This model significantly contributes to improving the quality of life and the environment in a sustainable manner, with broader global implications.

        In addition, he serves as Chairman of the Board of the Water Transmission and Technologies Company (WTTCO) and Vice Chairman of the Water Solutions Company (WSM), both key leadership roles influencing the growth and development of the water sector in various directions.

        H.E. ‏Al-Abdulkarim's achievements and career reflect his exceptional ability in managing organizations, leading strategic transformations, fostering innovation, supporting talent, and pursuing systematic approaches to achieve sustainability.`,

        ar: `من الشخصيات البارزة في مجال قطاع المياه وإدارة التحولات القطاعية والاستراتيجية والتخصيص في المملكة العربية السعودية وله إسهامات في المنظمات العالمية المهتمة بموارد المياه.
        قاد العمل في المؤسسة العامة لتحلية المياه المالحة (الهيئة السعودية للمياه حاليًا) التي حققت نجاحات نوعية متتابعة في صناعة التحلية وقيادة التنفيذ لحزم مشاريع عملاقة في الإنتاج والنقل والخزن الاستراتيجي بالإضافة للعديد من النجاحات على مستوى الابتكار والتقنيات والأبحاث، أوصلتها إلى الريادة على مستوى العالم في هذه الصناعة.

        وكان له دور قيادي في تحولٍ استراتيجي مستلهم من رؤية السعودية 2030 بتحويل المؤسسة إلى هيئة تتولى الإشراف على تنفيذ التوجهات الاستراتيجية للقطاع وتخطيط وإدارة الأمن المائي وتنظيم قطاع المياه بإدارة مقدمي الخدمات وإنتاجهم في سلاسل إمداد خدمات المياه. في نموذج يسهم بشكل فعال ومستدام في تحسين جودة الحياة والبيئة، والانطلاق منها نحو أبعاد أوسع على مستوى العالم.

        بالإضافة لذلك يشغل منصب رئيس مجلس إدارة شركة نقل وتقنيات المياه (WTTCO) ونائب رئيس مجلس إدارة شركة حلول المياه (WSM) وهي أدوار قيادية مؤثرة على مستوى قطاع المياه في النمو والتطور في مختلف الاتجاهات.

        تعكس إنجازات العبدالكريم وسيرته الذاتية قدراتٍ عالية في إدارة المنظمات وقيادة التحولات الاستراتيجية والاهتمام بالابتكار ودعم الكفاءات والعمل المنهجي لتحقيق الاستدامة.`
      },


    },
    {
      name: {
        en: 'Eng. Nasser bin Hadi Al-Qahtani',
        ar: 'سعادة م. ناصر بن هادي القحطاني',
      },
      title: {
        en: 'Assistant Minister of Energy for Electricity Affairs',
        ar: 'مساعد وزير الطاقة لشؤون الكهرباء',
      },
      role: {
        en: 'Board Member',
        ar: 'عضو مجلس الإدارة',
      },
      image: '/assets/images/board-directors-v2/ناصر القحطاني.webp',
      biography: {
        en: "Engineer Nasser Al-Qahtani has extensive experience in electrical engineering, holding a Bachelor's in Electrical Engineering from King Saud University, a Master's in Electrical Engineering from Texas A&M University, and an MBA from Strathclyde Business School. He also holds the CFA designation. Currently, he serves as the Assistant Minister of Energy for Electricity Affairs, responsible for developing and implementing policies for the electricity sector. Before this, he held prominent executive roles including CEO of Water and Energy Sector at Abunayyan Holding, CEO of Unigas Arabia, and Deputy Governor for Regulatory Affairs at the Electricity Regulatory Authority. With over 25 years in energy and water, he has worked in various roles across oil, gas, and utilities, focusing on strategy development, engineering, project management, and utilities operations.",
        ar: 'مساعد وزير الطاقة لشؤون الكهرباء، يتميز المهندس ناصر القحطاني بخبرة واسعة في مجال الهندسة الكهربائية، حيث حصل على درجة البكالوريوس في الهندسة الكهربائية من جامعة الملك سعود، ودرجة الماجستير في الهندسة الكهربائية من جامعة تكساس إيه آند إم، ودرجة الماجستير في إدارة الأعمال من كلية ستراثكلايد للأعمال، كما يحمل شهادة المحلل المالي المعتمد (CFA). ويشغل القحطاني حاليًا منصب مساعد وزير الطاقة لشؤون الكهرباء، حيث يتولى مسؤولية تطوير وتنفيذ السياسات والاستراتيجيات لقطاع الكهرباء. قبل توليه هذا المنصب، شغل ناصر عدة مناصب تنفيذية بارزة في القطاعين الخاص والعام، منها الرئيس التنفيذي لقطاع المياه والطاقة في مجموعة أبونيان القابضة، والرئيس التنفيذي لشركة يونيغاز العربية، ونائب المحافظ للشؤون التنظيمية في هيئة تنظيم الكهرباء. يمتلك المهندس ناصر أكثر من 25 عامًا من الخبرة في صناعة الطاقة والمياه، وقد شغل أدوارًا فنية وإدارية متنوعة عبر قطاعات النفط والغاز والمرافق، وتشمل خبرته تطوير الاستراتيجيات والأعمال، والأنشطة الهندسية، والصناعة، وإدارة المشاريع، وتشغيل وصيانة المرافق.',
      },
    },
    {
      name: {
        en: 'Eng. Abdul Rahman bin Muhammad Al-Zughaibi',
        ar: 'سعادة أ. عبدالرحمن بن محمد الزغيبي',
      },
      title: {
        en: 'Deputy Minister for Economic Affairs and Privatization At Ministry Of Environment, Water & Agriculture',
        ar: 'وكيل وزارة البيئة والمياه والزراعة للشؤون الاقتصادية والتخصيص',
      },
      role: {
        en: 'Board Member',
        ar: 'عضو مجلس الإدارة',
      },
      image: '/assets/images/board-directors-v2/عبدالرحمن الزغبي.webp',
      biography: {
        en: "Abdulrahman Al-Zughaibi has over 30 years of experience in finance and accounting across various sectors, including banking, investment, consulting, telecommunications, aviation, real estate, agriculture, and auditing. He holds a Master's and Bachelor's degree in Accounting from King Saud University. Currently, he serves as the Deputy Minister for Economic Affairs and Privatization at the Ministry of Environment, Water, and Agriculture since September 2018. Previously, he was the CEO of the National Agricultural Services Company, and held positions as Deputy Minister for Planning and Budget, and financial advisor in several prestigious institutions. He has played a significant role in the privatization of Saudi Telecom, established the National Agricultural Services Company, and developed privatization strategies for the environment, water, and agriculture sectors. He is a board member of several notable companies, including the Saudi Water Authority, National Water Company, and SABIC, and has chaired various supervisory and executive committees focusing on privatization, governance, and strategic development.",
        ar: 'وكيل وزارة البيئة والمياه والزراعة للشؤون الاقتصادية والتخصيص يمتلك الأستاذ عبدالرحمن أكثر من 30 عامًا من الخبرة في مجال المالية والمحاسبة وتطوير الأعمال في قطاعات مختلفة تشمل البنوك، والاستثمار، والاستشارات، والاتصالات، والطيران، والعقارات، والزراعة، والتدقيق، وحصل الأستاذ عبدالرحمن على درجة الماجستير في المحاسبة، ودرجة البكالوريوس في المحاسبة من جامعة الملك سعود، يشغل الأستاذ عبدالرحمن حاليًا منصب وكيل وزارة البيئة والمياه والزراعة للشؤون الاقتصادية والتخصيص منذ سبتمبر 2018، وعمل سابقًا رئيسًا تنفيذيًا لشركة الخدمات الزراعية الوطنية. وتشمل مناصب الأستاذ عبدالرحمن السابقة وكيل وزارة البيئة والمياه والزراعة للتخطيط والميزانية ومستشار ومدير عام الخصخصة والاستثمار، ومستشار ومدير مالي في عدة مؤسسات مرموقة. تمتد خبرة الأستاذ عبدالرحمن إلى قيادة عمليات إعادة الهيكلة والخصخصة والتحول، وكان له دور بارز في خصخصة الاتصالات السعودية، وتأسيس شركة الخدمات الزراعية الوطنية، وتطوير استراتيجيات الخصخصة لقطاعات البيئة والمياه والزراعة. ويتولى الأستاذ عبدالرحمن منصب عضو مجلس إدارة في العديد من الشركات والهيئات البارزة، بما في ذلك الهيئة السعودية للمياه، وشركة المياه الوطنية، وسابك، كما ترأس وشارك في العديد من اللجان الإشرافية والتنفيذية، مع التركيز على الخصخصة والحوكمة والتطوير الاستراتيجي.',
      },
    },
    {
      name: {
        en: 'Mr. Haitham bin Abdulrahman Al-Turaifi',
        ar: 'سعادة أ. هيثم بن عبدالرحمن الطريف',
      },
      title: {
        en: 'Assistant Minister of Finance for Financial Affairs',
        ar: 'مساعد وزير المالية للشؤون المالية',
      },
      role: {
        en: 'Board Member',
        ar: 'عضو مجلس الإدارة',
      },
      image: '/assets/images/board-directors-v2/هيثم الطريف.webp',
      biography: {
        en: "Al-Turaifi holds a Bachelor's in Biomedical Technologies from King Saud University (2002), a Master's in Business Administration from the University of Liverpool (2009), and an Executive Diploma in Public Administration from Harvard University (2013). Since May 2024, he has served as the Assistant Minister of Finance for Financial Affairs. Previously, he held roles such as Undersecretary for the General Budget at the Ministry of Finance, Assistant Undersecretary for Budget Management, and Assistant Undersecretary for Budget Policies and Governance. He is a board member of MODON, the Saudi Rural Development Program, Estidama, and the Royal Commission for Jubail and Yanbu. Al-Turaifi also served as CEO of Yadak Mérieux, President at ARASCO, General Manager at Al Saif, and chaired various national committees and councils.",
        ar: 'حصل الطريف على بكالوريوس تقنيات طبية حيوية من جامعة الملك سعود عام 2002م، وماجستير إدارة أعمال من جامعة ليفربول عام 2009م، ودبلوم تنفيذي في الإدارة العامة من جامعة هارفارد عام 2013م. يشغل الطريف منصب مساعد وزير المالية للشؤون المالية منذ مايو 2024م. شغل سابقًا منصب وكيل الميزانية العامة في وزارة المالية، ووكيل مساعد لإدارة الميزانية، ووكيل مساعد لسياسات وحوكمة الميزانية. الطريف عضو مجلس إدارة في مدن، وبرنامج التنمية الريفية، واستدامة، والهيئة الملكية للجبيل وينبع. كما شغل منصب الرئيس التنفيذي لشركة يداك ميريوكس، ورئيسًا في أراسكو، ومديرًا عامًا في السيف، ورأس عدة لجان وطنية واستشارية.',
      },
    },
    {
      name: {
        en: 'Dr. Abdulrahman bin Mohammed Al-Barrak',
        ar: 'سعادة د. عبدالرحمن بن محمد البراك',
      },
      title: {
        en: 'Board Member from the Private Sector',
        ar: 'عضو مجلس الإدارة من القطاع الأهلي',
      },
      role: {
        en: 'Board Member',
        ar: 'عضو مجلس الإدارة',
      },
      image: '/assets/images/board-directors-v2/عبدالرحمن البراك.webp',
      biography: {
        en: "Dr. Abdulrahman Al-Barak holds a PhD in Financial Sciences from Newcastle University, a Master's in Financial Sciences from Colorado University, and a Bachelor's in Accounting from King Faisal University. He began his academic career as an Associate Professor and Head of the Finance Department at King Faisal University, later serving as a member of the Capital Market Authority Board and its Vice Chairman. He is a board member of several organizations, including the Health Holding Company, Bin Dawood Holding Company, the Saudi Credit Information Company 'SIMAH', and the Chairman of Qarar Consultancy Company. Dr. Al-Barak currently chairs several committees, including the Audit Committee at National Industry Company, the Risk Committee at Social Development Bank, and the Audit Committee at the Saudi Artificial Intelligence Company. He has also served on previous boards and committees, including National Poultry Company, the Efficiency and Government Projects Authority, and Al-Andalus Real Estate Company.",
        ar: 'حصل الدكتور عبدالرحمن بن محمد البراك على درجة الدكتوراه في العلوم المالية من جامعة نيوكاسل، والماجستير في العلوم المالية من جامعة كولورادو، والبكالوريوس في المحاسبة من جامعة الملك فيصل. بدأ مسيرته الأكاديمية كأستاذ مشارك ورئيس قسم المالية بجامعة الملك فيصل، ثم شغل منصب عضو مجلس هيئة السوق المالية، ونائب رئيس الهيئة، وشغل أيضًا منصب عضو مجلس إدارة الهيئة السعودية للمحاسبين القانونيين. يشغل الدكتور عبدالرحمن عضوية عدة مجالس، ومنها عضو مجلس إدارة شركة الصحة القابضة، وعضو مجلس إدارة شركة بن داود القابضة، وعضو مجلس إدارة الشركة السعودية للمعلومات الائتمانية “سمة”، وأيضًا رئيس مجلس إدارة شركة قرار كونسلتنسي، وعضو مجلس إدارة الهيئة العامة للنقل، ورئيس مجلس إدارة شركة الحلول البسيطة المالية “سيفي”. يترأس الدكتور البراك حاليًا عدة لجان، بما في ذلك لجنة المراجعة بشركة الوطنية للصناعة، ولجنة المخاطر ببنك التنمية الاجتماعية، ولجنة المراجعة بالشركة السعودية للذكاء الاصطناعي. وكان عضوًا في مجالس ولجان سابقة تشمل شركة دواجن الوطنية، وهيئة كفاءة الإنفاق والمشروعات الحكومية، وشركة الأندلس العقارية.',
      },
    },
    {
      name: {
        en: 'Eng. Sami bin Abdulaziz Al-Makhdoub',
        ar: 'سعادة م. سامي بن عبدالعزيز المخضوب',
      },
      title: {
        en: 'Board Member from the Private Sector',
        ar: 'عضو مجلس الإدارة من القطاع الأهلي',
      },
      role: {
        en: 'Board Member',
        ar: 'عضو مجلس الإدارة',
      },
      image: '/assets/images/board-directors-v2/سامي.webp',
      biography: {
        en: "Sami Al-Makhdoub holds a Bachelor's degree in Engineering with honors from King Saud University (1992), advanced courses in investment management from Harvard, and an Executive Leadership program from Rice University. He founded Snam Development and Investment Company, serving as CEO, and has held significant roles in various real estate firms. He is a board member of several prominent organizations, including the Saudi Water Authority, and has extensive experience in managing major real estate projects exceeding 5 million square meters, including residential developments and hotels. He has worked with prestigious global companies in the USA and Europe and has unique expertise in financial and real estate investment management.",
        ar: 'حاصل على شهادة البكالوريوس في الهندسة مع مرتبة الشرف من جامعة الملك سعود في عام 1992م، ودورات متقدمة في إدارة وتقييم الاستثمار من جامعة هارفارد، بالإضافة إلى برنامج الإدارة التنفيذية والقيادة المتقدم من جامعة رايس الأمريكية، كما حصل على دورة إدارة العقود والمشاريع، ودورة إدارة مشاريع الإنشاء من معهد الإدارة العامة بالرياض. شغّل المهندس سامي عدة مناصب بارزة في كبرى شركات التطوير العقاري، وأسس شركة سنام للتطوير والاستثمار العقاري وأصبح رئيسها التنفيذي، كما أنه العضو المنتدب والشريك في شركة هلب الشمال الطبية. شارك المخضوب أيضًا في تأسيس مكتب الاستشارات التصميمية العالمي JAMES CUBITT بالسعودية، كما شغّل منصب الرئيس التنفيذي لشركة مدينة المعرفة الاقتصادية، ونائب محافظ الهيئة العامة لعقارات الدولة، والرئيس التنفيذي لشركة مباركة القابضة، وشركة مثمرة للاستثمار العقاري، وشركة بيت الإجابة للتنمية العقارية، وشركة ذاخر للاستثمار والتنمية، وشركة معاد العالمية. حصل المخضوب على عضويات متعددة في مجالس إدارات كبرى المؤسسات والشركات، منها: عضو مجلس إدارة الهيئة السعودية للمياه، وشركة نقل وتقنيات المياه كعضو مستقل، ورئيس مجلس إدارة شركة عبدالله محمد بن سعيدان وأولاده العقارية، وعضو مجلس إدارة شركة أوج العقارية، وشركة ذاخر للاستثمار والتنمية، وكذلك عضو المجلس التنفيذي لشركة معاد الدولية. وساهم المهندس المخضوب في إدارة وتطوير مشاريع عقارية كبرى بمسطحات بناء تجاوزت 5 ملايين متر مربع، شملت المشاريع الإسكانية، الأبراج الفندقية، الأسواق، المحال التجارية، والمباني المكتبية، كما عمل في القطاع البنكي من خلال دوره في بنك البلاد، ولديه خبرة متميزة في إدارة الاستثمارات المالية والعقارية. عمل المهندس المخضوب خارج المملكة مع شركات عالمية مرموقة، مثل شركة ستون وبستر في هيوستن، وشركة أكر الهندسية في أوسلو، وشركة إي بي في روك جروب في ستوكهولم، وشركة سنامبروجيتي في ميلانو.',
      },
    },
    {
      name: {
        en: 'Eng. Majid bin Abdullah Al-Mubddil',
        ar: 'سعادة م. ماجد بن عبدالله المبدل',
      },
      title: {
        en: 'Assistant Minister of Municipalities and Housing for Planning and Development',
        ar: 'مساعد وزير البلديات والإسكان للتخطيط والتطوير',
      },
      role: {
        en: 'Board Member',
        ar: 'عضو مجلس الإدارة',
      },
      image: '/assets/images/board-directors-v2/ماجد المبدل.webp',
      biography: {
        en: 'General Supervisor of Achievement Support and Performance Management Centers, Ministry of Municipalities and Housing',
        ar: 'المشرف العام على مراكز دعم الإنجاز وإدارة الأداء بوزارة الشؤون البلدية والإسكان',
      },
    },
    {
      name: {
        en: 'Dr. Sattam bin Fahd Al-Mojil',
        ar: 'سعادة د. سطام بن فهد المعجل',
      },
      title: {
        en: 'Ministry of Economy and Planning',
        ar: 'وزارة الاقتصاد والتخطيط',
      },
      role: {
        en: 'Board Member',
        ar: 'عضو مجلس الإدارة',
      },
      image: '/assets/images/board-directors-v2/سطام المعجل.webp',
      biography: {
        en: `Dr. Al-Mojil has been the Advisor and Head of the Environment, Water, and Agriculture Sector at the Ministry of Economy and Planning since May 2017. He is also an Associate Professor in Civil Engineering (Environmental Engineering) at King Saud University. Dr. Al-Mojil holds a Bachelor's degree in Civil Engineering (Geotechnical and Construction) from King Saud University, a Master's degree in Environmental Engineering from Washington State University, and a Ph.D. in Civil Engineering (Environmental Engineering) from the same university.

        Dr. Sattam has held various academic and professional positions, starting his career as a Teaching Assistant and Lecturer at King Saud University, later becoming an Assistant Professor there. He also served as a part-time consultant at Dr. Abdulaziz Al-Tarbaq Water Consultations Office.

        He has been a member of several boards and national committees, including the Board of Directors of the Sustainable Rural Agricultural Development Program, the National Waste Management Center, and the Commodity Sufficiency Committee. He has contributed to developing numerous national strategies in the fields of environment, water, and agriculture and played a role in establishing the Special Forces for Environmental Security. Dr. Sattam has published over 50 scientific papers in water, environmental, energy, and economic fields. He has also been involved in preparing and reviewing technical and regulatory systems and regulations for various developmental sectors and has played a significant role in developing governance and financing mechanisms for several national initiatives and funds, such as the Saudi Green Initiative, the Red Sea Sustainability Strategy, and the Environmental Fund.`,

        ar: `مستشار ورئيس قطاع البيئة والمياه والزراعة بوزارة الاقتصاد والتخطيط منذ مايو 2017، بالإضافة إلى عمله كأستاذ مشارك في الهندسة المدنية (الهندسة البيئية) بجامعة الملك سعود. حصل المعجل على درجة البكالوريوس في الهندسة المدنية (الهندسة الجيوتقنية والإنشاءات) من جامعة الملك سعود، ودرجة الماجستير في الهندسة البيئية من جامعة ولاية واشنطن، والدكتوراه في الهندسة المدنية (الهندسة البيئية) من نفس الجامعة.

        تقلد الدكتور سطام العديد من المناصب الأكاديمية والمهنية؛ حيث بدأ مسيرته معيدًا ومحاضرًا بجامعة الملك سعود، كما شغل منصب أستاذ مساعد بالجامعة، وعمل مستشارًا غير متفرغ لدى مكتب د. عبدالعزيز الطرباق للاستشارات المائية.

        تقلد الدكتور سطام عضوية عدد من مجالس الإدارات واللجان الوطنية، منها عضوية مجلس إدارة برنامج التنمية الريفية الزراعية المستدامة، والمركز الوطني لإدارة النفايات، ولجنة وفرة السلع، كما شارك في إعداد العديد من الاستراتيجيات الوطنية في مجالات البيئة والمياه والزراعة، وساهم في تأسيس القوات الخاصة للأمن البيئي.

        كما ساهم الدكتور سطام في نشر أكثر من 50 ورقة علمية في مجالات المياه والبيئة والطاقة والاقتصاد، وشارك في إعداد ومراجعة الأنظمة واللوائح الفنية والتنظيمية لعدد من القطاعات التنموية، كما كان له دور بارز في تطوير الحوكمة وآليات التمويل لعدد من المبادرات والصناديق والبرامج الوطنية، مثل مبادرة السعودية الخضراء، واستراتيجية استدامة البحر الأحمر، وصندوق البيئة.`
      },
    },
  ];

  biographyLink: ILocalizedItem = {
    en: 'View CV',
    ar: 'شاهد السيرة الذاتية',
  };
  briefSummary: ILocalizedItem = {
    en: 'Brief summary',
    ar: 'نبذة مختصرة',
  };

  selectedMember: IBoardMember | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }
  chairman = {
    name: 'His Excellency Eng. Abdulrahman bin Abdulmohsen Al-Fadli',
    nameAr: 'معالي م. عبدالرحمن بن عبدالمحسن الفضلي',
    title: 'Minister of Environment, Water, and Agriculture',
    titleAr: 'وزير البيئة والمياه والزراعة',
    role: 'Chairman of SWA Board of Directors',
    roleAr: 'رئيس مجلس الإدارة',
    description:
      'Minister of Environment, Water, and Agriculture in Saudi Arabia. Al-Fadli focuses on supporting sustainable development in agriculture and water through initiatives aimed at improving resource efficiency. Under his leadership, the ministry has seen several strategic initiatives to enhance food and water security in the Kingdom, in line with Saudi Vision 2030.',
    descriptionAr:
      'وزير البيئة والمياه والزراعة في المملكة العربية السعودية. يركز الفضلي على دعم التنمية المستدامة في مجالات الزراعة والمياه من خلال مبادرات تهدف إلى تحسين كفاءة استخدام الموارد. تحت قيادته، شهدت الوزارة عدة مبادرات استراتيجية لتعزيز الأمن الغذائي والمائي في المملكة، بما يتماشى مع رؤية السعودية 2030.',
    image: '/assets/images/board-directors-v2/Minister of Environment.webp',
  };

  scrollToSection(sectionId: string, offset = 100, event: MouseEvent) {
    event.preventDefault();
    this.router.navigateByUrl('/').then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetPosition = element.offsetTop - offset;
          if (this.isBrowser) {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            });
          }
        }
      }, 0);
    });
  }
}
