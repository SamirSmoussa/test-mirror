import { Injectable } from '@angular/core';
import { User } from '../_models/user';

export interface ServiceItem {
  title: string;
  description: string;
  link: string;
  isActive: boolean;
}

export interface ServiceCategory {
  name: string;
  services: ServiceItem[];
}

@Injectable({
  providedIn: 'root',
})
export class ServiceCategoriesService {
  getServiceCategories(user: User | null, en: string): ServiceCategory[] {
    return [
      //   {
      //     name: en == 'en' ? 'Manage Establishment' : 'إدارة المنشأة',
      //     services: [
      //       {
      //         title: en == 'en' ? 'Establishment Information' : 'معلومات المنشأة',
      //         description:
      //           en == 'en'
      //             ? 'Access and manage detailed information about your establishment, including historical data and recent updates.'
      //             : 'الوصول وإدارة المعلومات التفصيلية عن منشأتك، بما في ذلك البيانات التاريخية والتحديثات الحديثة.',
      //         link: '/dashboard/establishment/view/' + user?.chosenCompany?.id,
      //         isActive: true,
      //       },
      //       // Future Release
      //       // {
      //       //   title: en == 'en' ? 'Active Licenses' : 'التراخيص النشطة',
      //       //   description:
      //       //     en == 'en'
      //       //       ? 'View and manage all active licenses associated with your establishment, ensuring compliance and renewal reminders.'
      //       //       : 'عرض وإدارة جميع التراخيص النشطة المرتبطة بمنشأتك، وضمان الامتثال وتذكيرات التجديد.',
      //       //   link: '/dashboard/licenses/active',
      //       //   isActive: false,
      //       // },
      //       {
      //         title: en == 'en' ? 'All Requests' : 'جميع الطلبات',
      //         description:
      //           en == 'en'
      //             ? 'Review and track the status of all your submitted requests, including approvals, rejections, and pending actions.'
      //             : 'مراجعة وتتبع حالة جميع الطلبات المقدمة، بما في ذلك الموافقات والرفض والإجراءات المعلقة.',
      //         link: '/dashboard/my-requests',
      //         isActive: true,
      //       },
      //     ],
      //   },
      {
        name: en == 'en' ? 'Business Services' : 'خدمات الأعمال',
        services: [
          {
            title:
              en == 'en'
                ? 'Production of Purified Water License Request'
                : 'طلب ترخيص إنتاج المياه المنقاة',
            description:
              en == 'en'
                ? 'Request a license for establishing and operating a site-specific purified water production station for wholesale distribution.'
                : 'طلب ترخيص لإنشاء وتشغيل محطة إنتاج مياه منقاة محددة الموقع للتوزيع بالجملة.',
            link: '/dashboard/services/purified-water-eservice/service-detail',
            isActive: true,
          },
          {
            title:
              en == 'en'
                ? 'Strategic Water Storage License Request'
                : 'طلب ترخيص تخزين المياه الإستراتيجي',
            description:
              en == 'en'
                ? 'Apply for a license to establish and operate facilities for strategic water storage, aimed at ensuring supply stability.'
                : 'التقدم بطلب للحصول على ترخيص لإنشاء وتشغيل مرافق للتخزين الاستراتيجي للمياه، بهدف ضمان استقرار الإمداد.',
            link: '/dashboard/services/water-storage-eservice/service-detail',
            isActive: true,
          },
          {
            title:
              en == 'en'
                ? 'Wastewater Treatment Station License Request'
                : 'طلب ترخيص محطة معالجة مياه الصرف الصحي',
            description:
              en == 'en'
                ? 'Request authorization for establishing and operating a site-specific wastewater treatment plant for bulk treated water sales.'
                : 'طلب ترخيص لإنشاء وتشغيل محطة معالجة مياه صرف صحي محددة الموقع لبيع المياه المعالجة بالجملة.',
            link: '/dashboard/services/wastewater-treatment-eservice/service-detail',
            isActive: true,
          },
        ],
      },
      {
        name: en == 'en' ? 'Assets Services' : 'خدمات الأصول',
        services: [
          {
            title: en == 'en' ? 'Production Plants' : 'محطات الإنتاج',
            description:
              en == 'en'
                ? 'Access tools for managing and monitoring the operations of water production plants across your facilities.'
                : 'الوصول إلى أدوات إدارة ومراقبة عمليات محطات إنتاج المياه في جميع منشآتك.',
            link: '/dashboard/production-plants',
            isActive: true,
          },
          {
            title: en == 'en' ? 'Treatment Plants' : 'محطات المعالجة',
            description:
              en == 'en'
                ? 'Oversee and manage the operations of wastewater treatment plants, ensuring efficient processing and compliance.'
                : 'الإشراف على وإدارة عمليات محطات معالجة مياه الصرف الصحي، وضمان المعالجة الفعالة والامتثال للوائح.',
            link: '/dashboard/treatment-plants',
            isActive: true,
          },
          {
            title: en == 'en' ? 'Strategic Storage' : 'التخزين الاستراتيجي',
            description:
              en == 'en'
                ? 'Monitor and manage strategic water storage facilities to ensure water security and emergency preparedness.'
                : 'مراقبة وإدارة مرافق التخزين الاستراتيجي للمياه لضمان أمن المياه والاستعداد لحالات الطوارئ.',
            link: '/dashboard/strategic-storages',
            isActive: true,
          },
        ],
      },
      {
        name: en == 'en' ? 'Requests' : 'مركز المعلومات',
        services: [
          {
            title: en == 'en' ? 'Licenses Requests' : 'طلبات التراخيص',
            description:
              en == 'en'
                ? 'View, manage, and track the status of all your submitted license service requests and applications in one place.'
                : 'عرض وإدارة وتتبع حالة جميع طلبات خدمة التراخيص الخاصة بك في مكان واحد.',
            link: '/dashboard/license-requests',
            isActive: true,
          },
        ],
      },
      {
        name: en == 'en' ? 'Information Center' : 'مركز المعلومات',
        services: [
          // {
          //   title: en == 'en' ? 'My Requests' : 'طلباتي',
          //   description:
          //     en == 'en'
          //       ? 'View, manage, and track the status of all your submitted service requests and applications in one place.'
          //       : 'عرض وإدارة وتتبع حالة جميع طلبات الخدمة والتطبيقات المقدمة الخاصة بك في مكان واحد.',
          //   link: '/dashboard/my-requests',
          //   isActive: true,
          // },
          {
            title: en == 'en' ? 'Establishment Info' : 'معلومات المنشأة',
            description:
              en == 'en'
                ? 'Access and update comprehensive information about your establishment, including licenses and compliance details.'
                : 'الوصول إلى وتحديث المعلومات الشاملة عن منشأتك، بما في ذلك التراخيص وتفاصيل الامتثال.',
            link: '/dashboard/establishment/view/' + user?.chosenCompany?.id,
            isActive: true,
          },
          {
            title: en == 'en' ? 'Profile Management' : 'إدارة الملف الشخصي',
            description:
              en == 'en'
                ? 'Manage your user profile settings, update personal information, and configure notification preferences.'
                : 'إدارة إعدادات ملفك الشخصي، وتحديث المعلومات الشخصية، وتكوين تفضيلات الإشعارات.',
            link: '/dashboard/my-profile',
            isActive: true,
          },
        ],
      },
    ];
  }
}
