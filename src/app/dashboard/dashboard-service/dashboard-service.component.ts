import { Component, OnInit } from '@angular/core';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EServicesService } from '../../_shared/_services/eservices.service';
import { Service } from '../../_shared/_models/service';
import { User } from '../../_shared/_models/user';
import { AccountService } from '../../_shared/_services/account.service';
import {
  ServiceCategoriesService,
  ServiceCategory,
  ServiceItem,
} from '../../_shared/_services/service-categories.service';

@Component({
  selector: 'app-dashboard-service',
  standalone: true,
  imports: [DropdownComponent, RouterLink, CommonModule, FormsModule],
  templateUrl: './dashboard-service.component.html',
  styleUrl: './dashboard-service.component.scss',
})
export class DashboardServiceComponent implements OnInit {
  en = $localize`:@@en:en`;
  searchQuery: string = '';
  serviceData: Service[] = [];
  filterdService: any[] = [];
  selctedType = 'All';
  user: User | null = null;
  serviceCategories: ServiceCategory[] = [];
  filteredServiceCategories: ServiceCategory[] = [];

  constructor(
    private activeRoute: ActivatedRoute,
    private eService: EServicesService,
    private accountService: AccountService,
    private serviceCategoriesService: ServiceCategoriesService
  ) {}

  get filteredServicesCount(): number {
    return this.filteredServiceCategories.reduce(
      (total, category) => total + category.services.length,
      0
    );
  }

  filterServiceData(type: string) {
    this.selctedType = type;
    this.filterdService =
      type === 'All'
        ? this.serviceData
        : this.serviceData.filter((service: any) => service.beneficiaries === type);
  }

  filterServices(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredServiceCategories = this.serviceCategories
      .map((category) => {
        const filteredServices = category.services.filter(
          (service: ServiceItem) =>
            service.title.toLowerCase().includes(query) ||
            service.description.toLowerCase().includes(query)
        );
        return { ...category, services: filteredServices };
      })
      .filter((category) => category.services.length > 0);
  }

  ngOnInit() {
    this.accountService.currentUser$.subscribe((user) => {
      this.user = user;
      this.initializeServiceCategories();
      this.filteredServiceCategories = [...this.serviceCategories];
    });
    this.loadInitialData();
  }

  loadInitialData() {
    this.eService.getEservice().subscribe((data: any[]) => {
      this.serviceData = data;
    });
  }

  initializeServiceCategories() {
    this.serviceCategories = this.serviceCategoriesService.getServiceCategories(this.user, this.en);
  }

  // initializeServiceCategoriesOld() {
  //   // console.log(this.user?.chosenCompany?.id);
  //   this.serviceCategories = [
  //     {
  //       name: this.en == 'en' ? 'Manage Establishment' : 'إدارة المنشأة',
  //       services: [
  //         {
  //           title: this.en == 'en' ? 'Establishment Information' : 'معلومات المنشأة',
  //           description:
  //             this.en == 'en'
  //               ? 'Access detailed information and management tools for your establishment, including updates and historical data.'
  //               : 'الوصول إلى معلومات مفصلة وأدوات إدارة لمنشأتك، بما في ذلك التحديثات والبيانات التاريخية.',
  //           link: '/dashboard/establishment/view/' + this.user?.chosenCompany?.id,
  //           isActive: true,
  //         },
  //         // Future Release
  //         // {
  //         //   title: this.en == 'en' ? 'Active Licenses' : 'التراخيص النشطة',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'View and manage all active licenses associated with your establishment, ensuring compliance and renewal reminders.'
  //         //       : 'عرض وإدارة جميع التراخيص النشطة المرتبطة بمنشأتك، وضمان الامتثال وتذكيرات التجديد.',
  //         //   link: '/dashboard/licenses/active',
  //         //   isActive: false,
  //         // },
  //         {
  //           title: this.en == 'en' ? 'All Requests' : 'جميع الطلبات',
  //           description:
  //             this.en == 'en'
  //               ? 'Review and track the status of all submitted requests, including approvals, rejections, and pending actions.'
  //               : 'مراجعة وتتبع حالة جميع الطلبات المقدمة، بما في ذلك الموافقات والرفض والإجراءات المعلقة.',
  //           link: '/dashboard/my-requests',
  //           isActive: true,
  //         },
  //       ],
  //     },
  //     // Future Release
  //     // {
  //     //   name: this.en == 'en' ? 'Tools' : 'الأدوات',
  //     //   services: [
  //     //     {
  //     //       title: this.en == 'en' ? 'Knowledge Center' : 'مركز المعرفة',
  //     //       description:
  //     //         this.en == 'en'
  //     //           ? 'Access a comprehensive library of knowledge resources and guides to support your business operations.'
  //     //           : 'الوصول إلى مكتبة شاملة من موارد المعرفة والأدلة لدعم عمليات عملك.',
  //     //       link: '/dashboard/tools/knowledge-center',
  //     //       isActive: false,
  //     //     },
  //     //     {
  //     //       title: this.en == 'en' ? 'Verify License' : 'التحقق من الترخيص',
  //     //       description:
  //     //         this.en == 'en'
  //     //           ? 'Verify the authenticity of company licenses to ensure they are authorized and compliant with regulations.'
  //     //           : 'التحقق من صحة تراخيص الشركات لضمان أنها مصرح بها ومتوافقة مع اللوائح.',
  //     //       link: '/dashboard/tools/verify-license',
  //     //       isActive: false,
  //     //     },
  //     //   ],
  //     // },
  //     // Future Release
  //     // {
  //     //   name: this.en == 'en' ? 'Establishment Performance' : 'أداء المنشأة',
  //     //   services: [
  //     //     {
  //     //       title: this.en == 'en' ? 'Indicators' : 'المؤشرات',
  //     //       description:
  //     //         this.en == 'en'
  //     //           ? 'Monitor and analyze key performance indicators (KPIs) to evaluate and improve your establishment’s performance.'
  //     //           : 'مراقبة وتحليل مؤشرات الأداء الرئيسية (KPIs) لتقييم وتحسين أداء المنشأة الخاصة بك.',
  //     //       link: '/dashboard/performance/indicators',
  //     //       isActive: false,
  //     //     },
  //     //     {
  //     //       title: this.en == 'en' ? 'KPI Calculators' : 'حاسبة مؤشرات الأداء الرئيسية',
  //     //       description:
  //     //         this.en == 'en'
  //     //           ? 'Use KPI calculators to measure and track the efficiency and effectiveness of your business operations.'
  //     //           : 'استخدام حاسبات مؤشرات الأداء الرئيسية لقياس وتتبع كفاءة وفعالية عمليات عملك.',
  //     //       link: '/dashboard/performance/kpi-calculators',
  //     //       isActive: false,
  //     //     },
  //     //   ],
  //     // },
  //     {
  //       name: this.en == 'en' ? 'Licensing' : 'التراخيص',
  //       services: [
  //         // Future Release
  //         // {
  //         //   title:
  //         //     this.en == 'en' ? 'Water Trading Licensing Request' : 'طلب ترخيص المتاجرة بالمياه',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'Offering projects for desalinated water production stations, purified water production stations, sewage and industrial water treatment stations, and trading in desalinated, purified, and treated water by purchasing it in bulk from the stations and selling it in bulk to the licensee for distribution and retail sales. This does not include offering private and integrated stations.'
  //         //       : 'طرح مشاريع محطات إنتاج المياه المحلاة، ومحطات إنتاج المياه المنقاة، ومحطات معالجة مياه الصرف الصحي والصناعي، والمتاجرة بالمياه المحلاة، والمنقاة، والمعالجة بشرائها بالجملة من المحطات وبيعها بالجملة للمرخص له بالتوزيع والبيع بالتجزئة، ولا يشمل ذلك طرح المحطات الخاصة والمدمجة.',
  //         //   link: '/dashboard/services/water-trading-eservice/service-detail',
  //         //   isActive: false,
  //         // },
  //         {
  //           title:
  //             this.en == 'en'
  //               ? 'Production of Desalinated Water Licensing Request'
  //               : 'طلب ترخيص إنتاج المياه المحلاة',
  //           description:
  //             this.en == 'en'
  //               ? 'Establishing and operating a site-specific desalinated water production station, and selling the desalinated water produced from the station in bulk. This does not include the establishment and operation of private or combined desalination plants.'
  //               : 'إنشاء وتشغيل محطة إنتاج مياه محلاة محددة الموقع، وبيع المياه المحلاة المنتجة من المحطة بالجملة، ولا يشمل ذلك إنشاء وتشغيل محطات التحلية الخاصة أو المدمجة.',
  //           link: '/dashboard/services/desalinated-water-eservice/service-detail',
  //           isActive: false,
  //         },
  //         // {
  //         //   title:
  //         //     this.en == 'en' ? 'Request a Distribute Potable Water License' : 'طلب ترخيص توزيع المياه الصالحة للشرب',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'Practicing the activities of distributing potable water from the filling station (manholes) with tanks and selling it retail.'
  //         //       : 'مزاولة أنشطة توزيع المياه الصالحة للشرب من محطة التعبئة (المناهل) بالصهاريج وبيعها بالتجزئة.',
  //         //   link: '',
  //         //   isActive: false,
  //         // },
  //         {
  //           title:
  //             this.en == 'en'
  //               ? 'Production of Purified Water License Request'
  //               : 'طلب ترخيص إنتاج المياه المنقاة',
  //           description:
  //             this.en == 'en'
  //               ? 'Establishing and operating a site-specific purified water production station, and selling the purified water produced from the station wholesale. This does not include the establishment and operation of private or combined purification stations.'
  //               : 'إنشاء وتشغيل محطة إنتاج مياه منقاة محددة الموقع، وبيع المياه المنقاة المنتجة من المحطة بالجملة، ولا يشمل ذلك إنشاء وتشغيل محطات التنقية الخاصة أو المدمجة.',
  //           link: '/dashboard/services/purified-water-eservice/service-detail',
  //           isActive: true,
  //         },
  //         {
  //           title:
  //             this.en == 'en'
  //               ? 'Strategic Water Storage License Request'
  //               : 'طلب ترخيص تخزين المياه الإستراتيجي',
  //           description:
  //             this.en == 'en'
  //               ? 'Establishing and operating facilities and tanks - within a specific spatial scope - to store water for the purpose of using it in emergency supply situations. This does not include storing water in aquifers, dams or storing water for a purpose other than ensuring stability of supply.'
  //               : 'إنشاء وتشغيل منشآت وخزانات لتخزين المياه لغايات استخدامها في حالات طوارئ الإمداد. ولا يشمل ذلك خزن المياه في الطبقات الجوفية، أو السدود أو خزن المياه لغرض غير ضمان استقرار الإمداد.',
  //           link: '/dashboard/services/water-storage-eservice/service-detail',
  //           isActive: true,
  //         },
  //         // Future Release

  //         {
  //           title:
  //             this.en == 'en'
  //               ? 'Distribution of Desalinated and Purified Water License Request'
  //               : 'طلب ترخيص توزيع المياه المحلاة والمنقاة',
  //           description:
  //             this.en == 'en'
  //               ? 'Establishing and operating facilities, networks and tanks - within a specific spatial scope - to distribute water and sell it retail to consumers for urban or industrial use. This includes purchasing desalinated and purified water in bulk and pumping potable water through integrated stations, and does not include the distribution or retail sale of treated water.'
  //               : 'إنشاء وتشغيل منشآت وشبكات وصهاريج -ضمن نطاق مكاني محدد- لتوزيع المياه وبيعها بالتجزئة على المستهلكين للاستخدام الحضري أو الصناعي. ويشمل ذلك شراء المياه المحلاة والمنقاة بالجملة وضخ المياه الصالحة للشرب من خلال محطات مدمجة. ولا يشمل توزيع المياه المعالجة أو بيعها بالتجزئة.',
  //           link: '/dashboard/services/water-retail-eservice/service-detail',
  //           isActive: false,
  //         },
  //         {
  //           title:
  //             this.en == 'en'
  //               ? 'Collecting and Transmitting of Sewage Wastewater License Request'
  //               : 'طلب ترخيص تجميع ونقل مياه الصرف الصحي',
  //           description:
  //             this.en == 'en'
  //               ? 'Establishing and operating facilities, networks, lines and tanks - within a specific spatial scope - to collect wastewater and transport it to treatment plants or discharge points. This does not include the collection and transportation of industrial wastewater.'
  //               : 'إنشاء وتشغيل منشآت وشبكات وخطوط وصهاريج -ضمن نطاق مكاني محدد- لتجميع مياه الصرف الصحي ونقلها إلى محطات المعالجة أو نقاط التفريغ. ولا يشمل ذلك تجميع ونقل مياه الصرف الصناعي.',
  //           link: '/dashboard/services/sewage-wastewater-eservice/service-detail',
  //           isActive: false,
  //         },
  //         {
  //           title:
  //             this.en == 'en'
  //               ? 'Wastewater Treatment Station License Request'
  //               : 'طلب ترخيص محطة معالجة مياه الصرف الصحي',
  //           description:
  //             this.en == 'en'
  //               ? 'Establishing and operating a site-specific wastewater treatment plant, and selling the treated water produced from the plant in bulk. This does not include the establishment and operation of industrial wastewater treatment plants and private or combined treatment plants.'
  //               : 'إنشاء وتشغيل محطة معالجة مياه صرف صحي محددة الموقع، وبيع المياه المعالجة المنتجة من المحطة بالجملة، ولا يشمل ذلك إنشاء وتشغيل محطات معالجة مياه الصرف الصناعي ومحطات المعالجة الخاصة أو المدمجة.',
  //           link: '/dashboard/services/wastewater-treatment-eservice/service-detail',
  //           isActive: true,
  //         },
  //         {
  //           title:
  //             this.en == 'en'
  //               ? 'Transport and Distribution of Treated Water License Request'
  //               : 'طلب ترخيص نقل وتوزيع المياه المعالجة',
  //           description:
  //             this.en == 'en'
  //               ? 'Establishing and operating facilities, lines, networks and tanks - within a specific spatial scope - to transport, distribute and sell treated wastewater at retail to consumers. This includes purchasing treated wastewater (sanitary or industrial) in bulk, and does not include the transportation and distribution of desalinated or purified water.'
  //               : 'إنشاء وتشغيل منشآت وخطوط وشبكات وصهاريج -ضمن نطاق مكاني محدد- لنقل مياه الصرف المعالجة وتوزيعها وبيعها بالتجزئة على المستهلكين. ويشمل ذلك شراء مياه الصرف (الصحي أو الصناعي) المعالجة بالجملة. ولا يشمل نقل وتوزيع المياه المحلاة أو المنقاة.',
  //           link: '/dashboard/services/treated-water-eservice/service-detail',
  //           isActive: false,
  //         },
  //         // Delete
  //         // {
  //         //   title:
  //         //     this.en == 'en'
  //         //       ? 'Engineering Services and Project Management'
  //         //       : 'الخدمات الهندسية وإدارة المشاريع',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'Engage with our engineering consulting and project management teams to help and guide ideas from the initial stages to a comprehensive and detailed plan that will maximize the benefits of your resources and reduce your project costs.'
  //         //       : 'قم بمشاركة فرق الاستشارات الهندسية وإدارة المشاريع لدينا لمساعدة وتوجيه الأفكار من المراحل الأولوية إلى الخطة الشاملة والمفصلة والتي ستعظم الفوائد من مواردك وتخفض تكاليف مشروعك.',
  //         //   link: 'engineering-eservice',
  //         // },
  //         // {
  //         //   title:
  //         //     this.en == 'en'
  //         //       ? 'Operation and Maintenance Services'
  //         //       : 'خدمات التشغيل والصيانة',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'Our six massive workshops cover all technical aspects ranging from mechanical and electrical to instrumentation and laboratories, all essential functions to keep production systems running and ensure their efficiency, in addition to highly skilled teams to operate the systems.'
  //         //       : 'تغطي ورشنا الستة الضخمة جميع الجوانب الفنية التي تتراوح من الميكانيكية والكهربائية إلى الأجهزة والمعامل والمختبرات جميع الوظائف الضرورية للحفاظ على تشغيل منظومات الإنتاج وضمان كفاءتها، بالإضافة إلى فرق عمل بكفاءات عالية لتشغيل المنظومات.',
  //         //   link: 'operation-maintenance-eservice',
  //         // },
  //         // {
  //         //   title:
  //         //     this.en == 'en'
  //         //       ? 'Research and Consulting Services'
  //         //       : 'الخدمات البحثية والاستشارية',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'Turning ideas into efficient projects is achieved by engaging our research and consulting team, which provides various types of idea and project support in the water sector.'
  //         //       : 'تحويل الأفكار إلى مشاريع ذات كفاءة يتم عن طريق مشاركة فريقنا البحثي والاستشاري الذي يقدم أنواع متنوعة من دعم الأفكار والمشاريع في قطاع المياه.',
  //         //   link: 'research-consulting-eservice',
  //         // },
  //         // {
  //         //   title:
  //         //     this.en == 'en'
  //         //       ? 'Mineral and Salt Extraction from Brine Water'
  //         //       : 'استخراج المعادن والأملاح من مياه الرجيع الملحي',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'Desalination is heading towards investing in the brine water resulting from desalination processes at all its plants. Desalination produces about 4 billion cubic meters of brine solution annually, which presents a valuable investment opportunity due to its high concentrations of salts and minerals.'
  //         //       : 'تتجه التحلية إلى استثمار الرجيع الملحي الخارج من عمليات تحلية المياه في جميع محطاتها، وتنتج التحلية نحو 4 مليارات متر مكعب من المحلول الملحي بشكل سنوي. ويعد المحلول الملحي فرصة استثمارية قيمة نظراً للتراكيز العالية التي يحتويها من الأملاح والمعادن.',
  //         //   link: 'mineral-extraction-eservice',
  //         // },
  //         // {
  //         //   title:
  //         //     this.en == 'en'
  //         //       ? 'Laboratory Services'
  //         //       : 'خدمات المعامل والمختبرات',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'Given the great importance that desalination places on the quality of produced water, its laboratories must be highly specialized and professional. Therefore, desalination has developed human capabilities, equipment, technologies, analytical methods, and administrative systems for its laboratories, which are locally and internationally accredited. Desalination laboratories and facilities are spread across the Kingdom, covering 16 sites along the eastern and western coasts.'
  //         //       : 'نظراً لما توليه التحلية من اهتمام بالغ بجودة المياه المنتجة، كان ولابد أن تكون مختبراتها على قدر عال من التخصصية والاحترافية. لذلك طورت التحلية القدرات البشرية والتجهيزات والتقنيات وطرق التحليل والأنظمة الإدارية لمختبراتها المعتمدة محلياً وعالمياً، وتنتشر مختبرات ومعامل التحلية حول المملكة لتغطي 16 موقعاً ممتدة على الساحلين الشرقي والغربي.',
  //         //   link: 'lab-services-eservice',
  //         // },
  //         // {
  //         //   title:
  //         //     this.en == 'en'
  //         //       ? 'Water and Energy Supply Solutions'
  //         //       : 'حلول إمدادات المياه والطاقة',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'With its extensive experience in seawater desalination, the corporation offers a variety of water supply solutions that meet the needs of its clients at competitive prices. Through its stations and transmission lines spread across the Kingdom of Saudi Arabia, desalination aims to provide its services to all vital and commercial entities. The corporation also provides the construction of fixed and mobile desalination plants and supplies water through its floating stations.'
  //         //       : 'بخبرتها العريقة في مجال تحلية مياه البحر تقدم المؤسسة حلولاً متنوعة لإمدادات المياه تتناسب مع احتياج عملائها وبأسعار تنافسية، فمن خلال محطاتها وخطوط النقل المنتشرة حول المملكة العربية السعودية تسعى التحلية لتقديم خدماتها لجميع الجهات الحيوية والتجارية، كما تقدم المؤسسة خدمات إنشاء محطات التحلية الثابتة والمتنقلة كما توفر المياه من خلال محطاتها العائمة.',
  //         //   link: 'water-energy-eservice',
  //         // },
  //         // {
  //         //   title:
  //         //     this.en == 'en'
  //         //       ? "Compensation for Real Estate Conflicting with the Corporation's Assets"
  //         //       : 'التعويض عن العقارات المتعارضة مع أصول المؤسسة',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'An electronic service that allows owners of private properties conflicting with the projects of the corporation to request compensation for what has been deducted from their properties in favor of the corporation.'
  //         //       : 'خدمة إلكترونية تتيح لملاك العقارات الخاصة المتعارضة مع مشاريع المؤسسة التقدم بطلب تعويضهم عن ما اقتطع من عقاراتهم لصالح المؤسسة',
  //         //   link: 'real-estate-eservice',
  //         // },
  //         // {
  //         //   title:
  //         //     this.en == 'en'
  //         //       ? 'Open Data Request Service'
  //         //       : 'خدمة طلب البيانات المفتوحة',
  //         //   description:
  //         //     this.en == 'en'
  //         //       ? 'A set of data services provided to entities or individuals containing open data or private data sharing services.'
  //         //       : 'هي مجموعة من خدمات البيانات التي يتم توفيرها للجهات أو الأفراد تحتوي على البيانات المفتوحة أو خدمات طلب مشاركة بيانات خاصة.',
  //         //   link: 'open-data-eservice',
  //         // },
  //       ],
  //     },
  //     // Future Release
  //     // {
  //     //   name: this.en == 'en' ? 'Support' : 'الدعم',
  //     //   services: [
  //     //     {
  //     //       title: this.en == 'en' ? 'Business Support' : 'دعم الأعمال',
  //     //       description:
  //     //         this.en == 'en'
  //     //           ? 'Receive support for your business operations and management, including strategic advice and troubleshooting.'
  //     //           : 'الحصول على الدعم لعمليات وإدارة الأعمال الخاصة بك، بما في ذلك النصائح الاستراتيجية وحل المشكلات.',
  //     //       link: '/dashboard/support/business',
  //     //       isActive: false,
  //     //     },
  //     //     {
  //     //       title: this.en == 'en' ? 'Technical Support' : 'الدعم الفني',
  //     //       description:
  //     //         this.en == 'en'
  //     //           ? 'Get technical assistance for resolving technical issues and optimizing your business processes.'
  //     //           : 'الحصول على المساعدة الفنية لحل المشكلات التقنية وتحسين عمليات عملك.',
  //     //       link: '/dashboard/support/technical',
  //     //       isActive: false,
  //     //     },
  //     //     {
  //     //       title: this.en == 'en' ? 'Submit Complaints' : 'تصعيد الشكاوي',
  //     //       description:
  //     //         this.en == 'en'
  //     //           ? 'Submit and track complaints to ensure they are addressed promptly and effectively.'
  //     //           : 'تقديم وتتبع الشكاوى لضمان معالجتها بسرعة وفعالية.',
  //     //       link: '/dashboard/support/complaints',
  //     //       isActive: false,
  //     //     },
  //     //   ],
  //     // },
  //   ];
  // }
}
