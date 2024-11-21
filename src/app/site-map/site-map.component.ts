import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { IMapSiteItem } from './IMapSiteItem.interface';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { MenuItem, menuItems } from '../header/menu-items';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { MetaTagsService } from '../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { PageContainerComponent } from "../_shared/components/page-container/page-container.component";

@Component({
  selector: 'app-site-map',
  templateUrl: './site-map.component.html',
  styleUrls: ['./site-map.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent]
})
export class SiteMapComponent implements OnInit {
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

  menuItems: MenuItem[] = menuItems;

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
  //           ar: 'الاستراتيجية الوطنية للمياه',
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
  //           ar: 'الأكاديمية السعودية للمياه',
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
  //     title: { ar: 'منظومة قطاع المياه', en: 'Water Sector System' },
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

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );
  }
}
