import { environment } from '../../../environments/environment';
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

export const cdn = environment.cdnUrl
export const menuItems: MenuItem[] = [
  {
    title: 'عن الهيئة',
    titleEn: 'About the Authority',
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
            titleEn: 'About the Authority and Establishment',
            url: '/about-us',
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
            title: 'الأنظمة واللوائح والقرارات',
            titleEn: 'Regulations, Bylaws and Resolutions',
            // url: '/regulations',
            url: '/regulations-rules',
          },
          {
            title: 'المحتوى المحلي',
            titleEn: 'Local Content and Strategic Partnerships Deputyship',
            // url: '/regulations',
            url: '/local-content',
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
            title: 'استراتيجية الهيئة السعودية للمياه',
            titleEn: 'Saudi Water Authority Strategy',
            url: '/swa-strategy',
          },
          {
            title: 'الهيئة ورؤية السعودية 2030',
            titleEn: 'Saudi Water Authority & Saudi Vision 2030',
            url: '/vision',
          },
          {
            title: 'الاستراتيجية الوطنية للمياه',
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
          // {
          //   title: 'مختبر ابتكار تقنيات المياه والأبحاث',
          //   titleEn: 'Water Technology and Innovation Research Center',
          //   url: '/TBD',
          // },
          {
            title: 'أكاديمية المياه',
            titleEn: 'Water Academy',
            url: 'https://www.swacademy.com/ar',
            external: true,
          },

          {
            title: 'تحلية المياه',
            titleEn: 'Water Desalination',
            url: 'https://www.swcc.gov.sa/ar',
            external: true,
          },
        ],
      },
    ],
  },
  ...(environment.staging ? [{
    title: 'مركز المعلومات',
    titleEn: 'Information Center',
    url: '',
    children: [
      {
        title: 'مركز المعلومات',
        titleEn: 'Information Center',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'تقارير قطاع المياه',
            titleEn: 'Water Sector Reports',
            url: '/reports',
          },
          {
            title: 'ابتكار تقنيات المياه والأبحاث',
            titleEn: 'Water Technology Innovation and Research',
            url: '/wtiira',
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
            url: '/open-data-overview'
          }, {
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
            url: '/open-data-request'
          }

        ],
      }, {
        title: 'حرية المعلومات',
        titleEn: 'Freedom of Information',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'لمحة عن حرية المعلومات',
            titleEn: 'Overview of Freedom of Information',
            url: '/freedom-of-information-overview'
          },
          {
            title: 'طلب بيانات عامة',
            titleEn: 'Public Data Request',
            url: '/public-data-request'
          }
        ],
      }

    ],
  },] : [{
    title: 'مركز المعلومات',
    titleEn: 'Information Center',
    url: '',
    children: [
      {
        title: 'مركز المعلومات',
        titleEn: 'Information Center',
        hasTitle: true,
        url: '',
        children: [
          {
            title: 'تقارير قطاع المياه',
            titleEn: 'Water Sector Reports',
            url: '/reports',
          },
          {
            title: 'ابتكار تقنيات المياه والأبحاث',
            titleEn: 'Water Technology Innovation and Research',
            url: '/wtiira',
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
            title: 'تصفح البيانات المفتوحة',
            titleEn: 'Browse Open Data',
            url: '/open-data',
          },
          {
            title: 'طلب البيانات المفتوحة',
            titleEn: 'Request Open Data',
            url: '/request-open-data',
          },
        ],
      },
    ],
  },])

  ,
  {
    title: 'خدمات الهيئة',
    titleEn: 'SWA Services',
    url: '',
    children: [
      {
        title: '',
        titleEn: '',
        hasTitle: false,
        children: [
          {
            title: 'طلب ترخيص خدمات المياه',
            titleEn: 'Request for water services licensing',
            url: '/services/desalinated-water-eservice',
          },
          {
            title: 'حاسبة فاتورة المياه',
            titleEn: 'Water bill calculator',
            url: '/services/water-bill-calculator-details',
          },
          // {
          //   title: 'طلب موعد لمقابلة معالي الرئيس',
          //   titleEn:
          //     'Request an appointment to meet His Excellency the President',
          //   url: '/services/visit-eservice',
          // },

          // {
          //   title: 'جميع الخدمات',
          //   titleEn: 'All services',
          //   url: '/services',
          // },
        ],
      },
      // {
      //   title: '',
      //   titleEn: '',
      //   hasTitle: false,
      //   children: [
      //     //{
      //     //  title: 'خدمة تصعيد الشكاوى',
      //     //  titleEn: 'Complaints escalation service',
      //     //  url: '/services/escalating-complaints-eservice',
      //     //},

      //     // {
      //     //   title: 'احصائية كافة الخدمات',
      //     //   titleEn: 'Statistics of all services',
      //     //   url: '/TBD',
      //     // },
      //     // {
      //     //   title: 'لوحة قياس أداء الخدمات',
      //     //   titleEn: 'Services performance dashboard',
      //     //   url: '/TBD',
      //     // },
      //     // {
      //     //   title: 'التكامل الحكومي بين الهيئة والجهات الحكومية',
      //     //   titleEn:
      //     //     'Government integration between the authority and government agencies',
      //     //   url: '/TBD',
      //     // },
      //   ],
      // },
    ],
  },
  {
    title: 'منظومة قطاع المياه',
    titleEn: 'Water Sector System',
    url: '',
    children: [
      {
        title: '',
        titleEn: '',
        hasTitle: false,
        children: [
          {
            title: 'حوكمة قطاع المياه',
            titleEn: 'Water Sector Governance',
            url: '/water-sector-governance',
          },
          {
            title: 'الإنتاج',
            titleEn: 'Production',
            url: '/related-sectors/swcc',
          },
          {
            // title: 'النقل والخزن',
            title: 'النقل',
            titleEn: 'Transportation',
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
            title: 'التوزيع والمعالجة',
            titleEn: 'Distribution and Treatment',
            url: '/related-sectors/nwc',
          },

          {
            title: 'إعادة الاستخدام',
            titleEn: 'Reuse',
            url: '/related-sectors/sio',
          },
          {
            title: 'تخصيص قطاع المياه',
            titleEn: 'Water Sector Privatization',
            url: '/related-sectors/swpc',
          },
        ],
      },
    ],
  },
  {
    title: 'المركز الاعلامي',
    titleEn: 'Media Center',
    url: '',
    children: [
      {
        title: '',
        titleEn: '',
        hasTitle: false,
        children: [
          // {
          //   title: 'التقويم والمؤتمرات والفعاليات',
          //   titleEn: 'Calendar, Conferences and Events',
          //   url: '/TBD',
          // },
          {
            title: 'أخبار الهيئة',
            titleEn: 'Authority News',
            url: '/news',
          },
        ],
      },
      {
        title: '',
        titleEn: '',
        hasTitle: false,
        children: [
          // {
          //   title: 'مكتبة الصور والفيديو',
          //   titleEn: 'Photo and Video Gallery',d
          //   url: '/TBD',
          // },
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
  {
    title: 'تواصل معنا',
    titleEn: 'Contact Us',
    url: '',
    children: [
      {
        title: '',
        titleEn: '',
        hasTitle: false,
        children: [
          {
            title: 'قنوات التواصل',
            titleEn: 'Communication Channels',
            url: '/communication-channels',
          },

          { title: 'الأسئلة الشائعة', titleEn: 'FAQs', url: '/faq' },
        ],
      },
      {
        title: '',
        titleEn: '',
        hasTitle: false,
        children: [
          {
            title: 'تواصل مع معالي الرئيس',
            titleEn: 'Contact His Excellency the President',
            url: '/request-visit',
          },
        ],
      },
    ],
  },
];
