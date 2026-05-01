import { env } from 'process';
import { environment } from '../../../../../src/environments/environment';

export interface MenuItem {
  title: string;
  titleEn: string;
  url?: string;
  external?: boolean;
  children?: {
    title: string;
    titleEn: string;
    hasTitle?: boolean;
    url?: string;
    external?: boolean;
    children: {
      title: string;
      titleEn: string;
      url: string;
      external?: boolean;
    }[];
  }[];
}

const cdn = environment.cdnUrl;

// Create the base menu items array
export const menuItems: MenuItem[] = [
  {
    title: 'عن الهيئة',
    titleEn: 'About ',
    url: '',
    children: [
      {
        title: 'عن الهيئة',
        titleEn: 'About the Authority',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'نبذة عن الهيئة والتأسيس',
            titleEn: 'Overview and Establishment of the Authority',
            url: '/about-us',
          },
          {
            title: 'إستراتيجية الهيئة السعودية للمياه',
            titleEn: 'Saudi Water Authority Strategy',
            url: '/swa-strategy',
          },
          {
            title: 'مجلس الإدارة',
            titleEn: 'Board of Directors',
            url: '/board-of-directors',
          },
          {
            title: 'الهيكل التنظيمي',
            titleEn: 'Organizational Structure',
            url: '/organization-structure',
          },
          {
            title: 'الاستدامة',
            titleEn: 'Sustainability',
            url: '/sustainability',
          },
          {
            title: 'الابتكار',
            titleEn: 'Innovation',
            url: '/innovation',
          },
          {
            title: 'الأنظمة واللوائح والقرارات',
            titleEn: 'Regulations, Bylaws and Resolutions',
            url: '/regulations-rules',
          },
          {
            title: 'المحتوى المحلي',
            titleEn: 'Local Content and Strategic Partnerships Deputyship',
            url: '/local-content',
          },
          {
            title: 'علاقات الموردين',
            titleEn: 'Supplier Relations',
            url: '/supplier-relations',
          },
        ],
      },
      {
        title: 'استراتيجيات قطاع المياه',
        titleEn: 'Water Sector Strategies',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'الهيئة ورؤية السعودية 2030',
            titleEn: 'Saudi Water Authority & Saudi Vision 2030',
            url: '/vision',
          },
          {
            title: 'الإستراتيجية الوطنية للمياه',
            titleEn: 'National Water Strategy',
            url: '/water-strategy',
          },
        ],
      },
      {
        title: 'الهيئة السعودية للمياه والمجتمع',
        titleEn: 'Saudi Water Authority and Society',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'الهيئة السعودية للمياه والمجتمع',
            titleEn: 'Saudi Water Authority and Society',
            url: '/community-page',
          },
        ],
      },
      {
        title: 'الجهات التابعة',
        titleEn: 'Affiliated Entities',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'أكاديمية المياه',
            titleEn: 'Water Academy',
            url: '/water-academy',
          },
          {
            title: 'تحلية المياه',
            titleEn: 'Water Desalination',
            url: 'related-sectors/swcc',
          },
          {
            title: 'معهد ابتكار تقنيات المياه والأبحاث المتقدمة',
            titleEn:
              'The Water Technologies Innovation Institute and Research Advancements (WTIIRA)',
            url: '/wtiira',
          },
        ],
      },
    ],
  },

  {
    title: 'خدمات الهيئة',
    titleEn: 'Services',
    url: '/services',
  },

  {
    title: 'مركز المعلومات',
    titleEn: 'Information Center',
    url: '',
    children: [
      {
        title: 'مركز المعلومات',
        titleEn: 'Information Center',
        hasTitle: true,
        url: '',
        children: environment.production
          ? [
            {
              title: 'الأوراق البحثية والتقارير',
              titleEn: 'Research papers and reports',
              url: '/reports',
            },
          ]
          : [
            {
              title: 'الأوراق البحثية والتقارير',
              titleEn: 'Research papers and reports',
              url: '/reports',
            },
            {
              titleEn: 'Consumption Tariff',
              title: 'تعريفة الاستهلاك',
              url: '/consumption-tariff',
            },
          ],
      },
      {
        title: 'البيانات المفتوحة',
        titleEn: 'Open Data',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'لمحة عن البيانات المفتوحة',
            titleEn: 'Overview of Open Data',
            url: '/open-data-overview',
          },
          {
            title: 'مكتبة البيانات المفتوحة',
            titleEn: 'Open Data Library',
            url: '/open-data-library',
          },
          {
            title: 'سياسة البيانات المفتوحة',
            titleEn: 'Open Data Policy',
            url: '/open-data-policy',
          },
        ],
      },
      {
        title: 'مشاركة البيانات',
        titleEn: 'Data Sharing',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'طلب مشاركة البيانات',
            titleEn: 'Request for Data Sharing',
            url: '/open-data-request',
          },
          {
            title: 'طلب بيانات عامة',
            titleEn: 'Public Data Request',
            url: '/public-data-request',
          },

          {
            title: 'مؤشرات منظومة المياه',
            titleEn: 'Water sector dashboard',
            url: '/Dashboards',
          },
        ],
      },
    ],
  },

  {
    title: 'منظومة المياه',
    titleEn: 'Water System',
    url: '',
    children: [
      {
        title: 'منظومة المياه',
        titleEn: 'Water system',
        hasTitle: true,
        children: [
          {
            title: 'حوكمة منظومة المياه',
            titleEn: 'Water System Governance',
            url: '/water-sector-governance',
          },
          {
            title: 'تحليــة الميــاه​',
            titleEn: 'Water Desalination​',
            url: '/related-sectors/swcc',
          },
          {
            title: 'شركة نقل المياه',
            titleEn: 'Water Transmission Company​',
            url: '/related-sectors/wttco',
          },
        ],
      },
      {
        title: '',
        titleEn: '',
        hasTitle: false,
        children: [
          {
            titleEn: 'National Water Company',
            title: 'شركة المياه الوطنية',
            url: '/related-sectors/nwc',
          },

          {
            titleEn: 'Saudi Irrigation Organization',
            title: 'المؤسسة العامة للري',
            url: '/related-sectors/sio',
          },
          {
            titleEn: 'Saudi Water Partnership Company (SWPC)',
            title: 'الشركة السعودية لشراكات المياه',
            url: '/related-sectors/swpc',
          },
          {
            titleEn: 'Maee Center',
            title: 'المركز الوطني لكفاءة وترشيد المياه مائي',
            url: '/related-sectors/maee',
          },
          {
            title: 'الجهات المرخصة',
            titleEn: 'Licensed Entities',
            url: '/licensed-entities',
            external: false,
          },
        ],
      },
    ],
  },

  {
    title: 'المركز الإعلامي',
    titleEn: 'Media Center',
    url: '',
    children: [
      {
        title: 'المركز الإعلامي',
        titleEn: 'Media Center',
        hasTitle: true,
        children: [
          {
            title: 'أخبار الهيئة',
            titleEn: 'Authority News',
            url: '/news',
          },
          {
            title: 'روزنامة الفعاليات',
            titleEn: 'Events Calendar',
            url: '/events',
          },
          {
            title: 'الهوية البصرية',
            titleEn: 'Visual Identity',
            url: cdn + 'Reports/SWA_Brand_Guideline.pdf',
            external: true,
          },
        ],
      },
    ],
  },

  // ...(environment.staging
  //   ? [
  //       {
  //         title: 'علاقات الموردين',
  //         titleEn: 'Supplier Relations',
  //         url: '/supplier-relations',
  //       },
  //     ]
  //   : []),

  // Conditionally add investment opportunities
  // ...(environment.staging
  //   ? [
  //     {
  //       title: 'الفرص الإستثمارية',
  //       titleEn: 'Investment opportunities',
  //       url: '',
  //       children: [
  //         {
  //           title: 'الفرص الإستثمارية',
  //           titleEn: 'Investment opportunities',
  //           hasTitle: true,
  //           children: [
  //             {
  //               title: 'نبذة عن الفرص الإستثمارية',
  //               titleEn: 'About Investment opportunities',
  //               url: '/investment-chances',
  //             },
  //             {
  //               title: 'مجال التوطين',
  //               titleEn: 'Localization opportunities',
  //               url: '/localization-field',
  //             },
  //             //{ title: 'المشاريع' ,titleEn: 'Projects', url: '/investment-Projects' },
  //           ],
  //         },
  //       ],
  //     },
  //   ]
  //   : []),
  {
    title: 'تواصل معنا',
    titleEn: 'Contact Us',
    url: '',
    children: [
      {
        title: 'قنوات التواصل',
        titleEn: 'Communication Channels',
        hasTitle: true,
        children: [
          {
            title: 'تواصل مع الهيئة',
            titleEn: 'Contact SWA',
            url: '/communication-channels',
          },
          { title: 'الأسئلة الشائعة', titleEn: 'FAQs', url: '/faq' },
          {
            title: 'تواصل مع معالي الرئيس',
            titleEn: 'Contact His Excellency the President',
            url: '/request-visit',
          },
          // {
          //     title: 'طلب تصعيد الشكاوى',
          //     titleEn: 'Request to escalate complaints',
          //     url: 'services/escalate-complaints-request',
          //   },
          // {
          //   title: 'استعلام عن المعاملات',
          //   titleEn: 'Inquiries about transactions',
          //   url: '/request-transaction-inquiry',
          // },
        ],
      },
      // {
      //   title: '',
      //   titleEn: '',
      //   hasTitle: false,
      //   children: [
      //     { title: 'تواصل مع معالي الرئيس', titleEn: 'Contact His Excellency the President', url: '/dga-request-visit' }
      //   ]
      // }
    ],
  },
];
