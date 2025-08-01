import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, OnInit, Inject, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { menuItems, MenuItem } from "../../../../_shared/dga-components/dga-navbar/menu-items";
import { from } from "rxjs";

@Component({
  selector: 'app-dga-site-map',
  templateUrl: './dga-site-map.component.html',
  styleUrls: ['./dga-site-map.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent]
})
export class DgaSiteMapComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];

  description: ILocalizedItem = {
    en: 'List of Pages on the Saudi Water Authority Website ',
    ar: 'قائمة الصفحات الموجودة على موقع هيئة المياه السعودية',
  };

  keywords: ILocalizedItem = {
    en: 'Site Map, Pages, Links, Shortcuts',
    ar: 'خريطة الموقع، الصفحات، الروابط، الاختصارات',
  };



  pageName: ILocalizedItem = { en: 'Site Map', ar: 'خريطة الموقع' };

  listSite: any = [];
  morelink = {
    title: 'أخرى',
    titleEn: 'Other',
    url: '',
    children: [
      {
        title: 'أخرى',
        titleEn: 'Other',
        hasTitle: true,
        children: [
          { title: 'الأحكام والسياسات', titleEn: 'Terms and Policies', url: '/terms-and-policies' },
          { title: 'الاستخدام وإخلاء المسؤولية', titleEn: 'Usage and Disclaimer', url: '/use-and-disclaimer' },
          { title: 'سياسة الخصوصية', titleEn: 'Privacy Policy', url: '/privacy-policy' },
          { title: 'حقوق الملكية الفكرية', titleEn: 'Intellectual Property Rights', url: '/intellectual-property-rights' },
          { title: "اتفاقية مستوى الخدمات", titleEn: "Service Level Agreement", url: '/service-level-agreement' },
          { title: "حق الوصول إلى المعلومات", titleEn: "Right to Access Information", url: '/freedom-of-information-overview' },
          { title: "المشاركة المجتمعية", titleEn: "Community Participation", url: '/community-participation' },
          { title: 'كل الأخبار', titleEn: 'All News', url: '/all-news' },
          // { title: 'بوابة التوظيف', titleEn: 'Job Portal', url: 'https://career23.sapsf.com/career?company=salinewate&rcm%5fsite%5flocale=ar%5fSA&', external: true },
          { title: 'بوابة الموظفين', titleEn: 'Employees\' Portal', url: 'https://sts.swcc.gov.sa/adfs/ls/?SAMLRequest=hZLRbtsgFEB%2FxaLPBozd1EFOpGxR1UjtFjXZHvaGgSRI9iXl4nj9%2B9G0U%2FrS9hF0ru45gmYxxAM82qfBYswWiDZE5%2BG7Bxx6GzY2nJy2vx7vZ%2BQQ4xElY0ofjDl1%2BEyV1n6AiNSDsb0CQ7XvGaq%2BE8yZYyLxK5pk6%2BCj17775sA42M%2FIEEB6hQ4lqN6ijFpuFg%2F3UlAu21cI5d12u87XPzdbki2TuQP1on2RxLQHR63p3p8oKqbMDlmHjGSr5Yxs6roV%2FEbzvCjLSV7V0zJXrW7zNp2FmE7Ktr5OKOJgV4BRQZwRwUWV82nOq21RyLKW1TWd8Js%2FJPttA563J0WS%2Fe07wM8zjm%2FNb7AEFJ8PqP8Pc5moXmNT6ziOdCypD3smOC8Yr1iCLOirC11%2BQHPGpy%2B0Qbe%2FIvMmmchzdph%2F8XINe8c2P5Lyarn2ndPP2a0PvYofFxW0ON84k%2B%2FOqBwAj1a7nbOGsHnD3v%2FK%2BT8%3D&RelayState=__HOST-arcacfe1c&SigAlg=http%3A%2F%2Fwww.w3.org%2F2001%2F04%2Fxmldsig-more%23rsa-sha256&Signature=RsWQh2bt%2By7ih8WWkUApZM7sLRUFZh4pXZX7nbGtY2FsG2Zjs6HWHualMwcJJ%2FeEHkzjgQ%2BjIF%2FTgZxh8aYg%2BO%2BgWrWOPEY2h6RQXcRSeXomYTetL8nOVOimTT8aWHTixFxcnk%2BOX8acJBRhH535pGn9sXf1wdK96VnFmUDKGjO6CsM7tv85cSyDZCoaqCxo%2F96vXd3QpJOXddr3h%2BoHqLBRQqL62SHbWOzTzU18kzMyegNuvpuUaAZe9rqj2TrbSQ2PpQ2iIpdITe8w8USUH3MCY9PjPGUWUKXeFK8DrRHHDWZ0Uxk7TTPb8OufqPSjvQz57hoWo6slB6VaVgCLxw%3D%3D', external: true },
          {
            titleEn: 'Accessibility Policy for Digital Platforms and Services',
            title: 'سياسة سهولة الوصول للمنصات والخدمات الرقمية',
            url: '/digital-accessibility-policy',
          }
        ]
      },]

  }

  // list: IMapSiteItem[] = [
  //   {
  //     title: { ar: 'عن الهيئة', en: 'About the Authority' },
  //     data: [
  //       {
  //         content: {
  //           ar: 'نبذة عن الهيئة والتأسيس',
  //           en: 'Overview of the Authority and Establishment',
  //         },
  //         link: '/faq',
  //       },
  //       {
  //         content: { ar: 'مجلس الإدارة', en: 'Board of Directors' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'الهيكل التنظيمي', en: 'Organizational Structure' },
  //         link: '/site-map',
  //       },
  //       { content: { ar: 'المنجزات', en: 'Achievements' }, link: '/site-map' },
  //       {
  //         content: { ar: 'الاستدامة', en: 'Sustainability' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'الأنظمة واللوائح والقرارات',
  //           en: 'Regulations, Rules, and Decisions',
  //         },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'استراتيجيات قطاع المياه', en: 'Water Sector Strategies' },
  //     data: [
  //       {
  //         content: {
  //           ar: 'نبذة عن الهيئة والتأسيس',
  //           en: 'Overview of the Authority and Establishment',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'هيئة المياه ورؤية 2030',
  //           en: 'Water Authority and Vision 2030',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'الإستراتيجية الوطنية للمياه',
  //           en: 'National Water Strategy',
  //         },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'هيئة المياه والمجتمع', en: 'Water Authority and Society' },
  //     data: [
  //       {
  //         content: {
  //           ar: 'هيئة المياه والمجتمع',
  //           en: 'Water Authority and Society',
  //         },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'الجهات التابعة', en: 'Affiliated Entities' },
  //     data: [
  //       {
  //         content: {
  //           ar: 'معهد ابتكار تقنيات المياه والأبحاث',
  //           en: 'Water Technology Innovation and Research Institute',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'أكاديمية المياه',
  //           en: 'Saudi Water Academy',
  //         },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'خدمات الهيئة', en: 'Authority Services' },
  //     data: [
  //       //{
  //       //  content: { ar: 'خدمة تصعيد شكوى', en: 'Escalate Complaint Service' },
  //       //  link: '/site-map',
  //       //},
  //       {
  //         content: {
  //           ar: 'طلب ترخيص خدمات المياه',
  //           en: 'Water Services Licensing Request',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'طلب موعد لمقابلة معالي رئيس الهيئة السعودية للمياه',
  //           en: 'Request an Appointment with the President of the Saudi Water Authority',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'جميع الخدمات', en: 'All Services' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'اتفاقية مستوى الخدمة',
  //           en: 'Service Level Agreement',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'إحصائية كافة الخدمات',
  //           en: 'Statistics for All Services',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'لوحة قياس أداء الخدمات',
  //           en: 'Service Performance Dashboard',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'التكامل الحكومي بين الهيئة والخدمات الحكومية',
  //           en: 'Government Integration Between the Authority and Government Services',
  //         },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'مركز المعلومات', en: 'Information Center' },
  //     data: [
  //       {
  //         content: {
  //           ar: 'الأبحاث والمشاريع الابتكارية',
  //           en: 'Research and Innovation Projects',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'سياسة تبادل البيانات', en: 'Data Exchange Policy' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'البيانات المفتوحة', en: 'Open Data' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'طلب البيانات المفتوحة', en: 'Open Data Request' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'ضوابط الحكومة الرقمية',
  //           en: 'Digital Government Regulations',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence' },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'قطاع المياه', en: 'Water Sector System' },
  //     data: [
  //       {
  //         content: { ar: 'حوكمة قطاع المياه', en: 'Water Sector Governance' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'إنتاج المياه (العام، الخاص)',
  //           en: 'Water Production (Public, Private)',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'شركة نقل وتقنيات المياه',
  //           en: 'Water Transmission and Technology Company',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'شركة المياه الوطنية (NWC)',
  //           en: 'National Water Company (NWC)',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'المؤسسة العامة للري',
  //           en: 'General Irrigation Corporation',
  //         },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'المركز الإعلامي', en: 'Media Center' },
  //     data: [
  //       {
  //         content: {
  //           ar: 'التقويم والمؤتمرات والفعاليات',
  //           en: 'Calendar, Conferences, and Events',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'أخبار الهيئة', en: 'Authority News' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'مكتبة الصور والفيديوهات',
  //           en: 'Photo and Video Library',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'الهوية البصرية', en: 'Visual Identity' },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'تواصل معنا', en: 'Contact Us' },
  //     data: [
  //       {
  //         content: { ar: 'اتصل بالهيئة', en: 'Contact the Authority' },
  //         link: '/site-map',
  //       },
  //       //{
  //       //  content: { ar: 'تصعيد الشكاوى', en: 'Escalate Complaints' },
  //       //  link: '/site-map',
  //       //},
  //       {
  //         content: { ar: 'الأسئلة الشائعة', en: 'Frequently Asked Questions' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'الإبلاغ عن فساد', en: 'Report Corruption' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'تواصل مع معالي الرئيس', en: 'Contact the President' },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'تصفح', en: 'Browse' },
  //     data: [
  //       {
  //         content: { ar: 'الأحكام والسياسات', en: 'Terms and Policies' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'الاستخدام وإخلاء المسؤولية',
  //           en: 'Usage and Disclaimer',
  //         },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: {
  //           ar: 'حقوق الملكية الفكرية',
  //           en: 'Intellectual Property Rights',
  //         },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  //   {
  //     title: { ar: 'روابط مساعدة', en: 'Helpful Links' },
  //     data: [
  //       {
  //         content: { ar: 'بوابة الموظفين', en: 'Employee Portal' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'صفحة التوظيف', en: 'Recruitment Page' },
  //         link: '/site-map',
  //       },
  //       {
  //         content: { ar: 'برنامج تمكين', en: 'Tamkeen Program' },
  //         link: '/site-map',
  //       },
  //     ],
  //   },
  // ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  formatUrl(url: string): string {
    return url.startsWith('/') ? url : '/' + url;
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
    menuItems.map((item: MenuItem) => {
      this.listSite.push(item);
    })

    this.listSite.push(
      this.morelink
    )

  }
}
