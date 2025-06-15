import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaBreadcrumbComponent } from '../../../_shared/dga-components/dga-breadcrumb/dga-breadcrumb.component';
import { DgaButtonComponent } from '../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../_shared/dga-components/dga-loader/dga-loader.component';
import { DgaSuggestionsComponent } from '../../../_shared/dga-components/dga-suggestions/dga-suggestions.component';
import { ServiceBoxDetailComponent } from '../../../_shared/dga-components/service-box-detail/service-box-detail.component';
import { SkeletonComponent } from '../../../_shared/dga-components/skeleton/skeleton.component';
import { ILocalizedItem } from '../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule,
    RouterModule,
    SkeletonComponent,
    DgaBreadcrumbComponent,
    DgaButtonComponent,
    ServiceBoxDetailComponent,
    DgaSuggestionsComponent,
    DgaLoaderComponent],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent {

  showLogo: boolean = false;
  language: string = $localize`:@@en:en`;

  en = $localize`:@@en:en`;

  // start Meta Data
  description: ILocalizedItem = {
    en: 'This page provides an overview of the communication channels used by the Saudi Water Authority. These channels ensure clear and effective communication with stakeholders.',
    ar: 'تستعرض هذه الصفحة قنوات الاتصال المستخدمة من قبل هيئة المياه السعودية. تضمن هذه القنوات التواصل الواضح والفعال مع الأطراف المعنيه.',
  };
  keywords: ILocalizedItem = {
    en: 'communication channels, transparency, accessibility, stakeholders, water authority',
    ar: 'قنوات الاتصال، الشفافية، سهولة الوصول، الأطراف المعنية، هيئة المياه',
  };
  //end Meta Data


  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Contact Us', ar: ' تواصل معنا' } },

  ];
  pageName: ILocalizedItem = {
    en: 'Communication channels',
    ar: 'قنوات التواصل',
  };




  // Object لتتبع حالة النسخ لكل عنصر
  copiedItems: { [key: string]: boolean } = {};

  // دالة للتحقق من حالة النسخ
  isCopied(itemKey: string): boolean {
    return !!this.copiedItems[itemKey];
  }

  // دالة للحصول على النص المناسب للـ title
  getCopyTitle(itemKey: string): string {
    if (this.isCopied(itemKey)) {
      return this.language === 'en' ? 'Copied!' : 'تم النسخ!';
    }

    const titles: { [key: string]: { en: string, ar: string } } = {
      phone: { en: 'Copy phone', ar: 'نسخ الهاتف' },
      email: { en: 'Copy email', ar: 'نسخ البريد الإلكتروني' },
      address: { en: 'Copy address', ar: 'نسخ العنوان' },
      fax: { en: 'Copy fax', ar: 'نسخ الفاكس' },
      website: { en: 'Copy website', ar: 'نسخ الموقع' }
      // يمكنك إضافة المزيد حسب الحاجة
    };

    return this.language === 'en'
      ? titles[itemKey]?.en || 'Copy'
      : titles[itemKey]?.ar || 'نسخ';
  }

  // دالة النسخ الموحدة
  copyToClipboard(text: string, itemKey: string): void {
    navigator.clipboard.writeText(text).then(() => {
      // تعيين حالة النسخ للعنصر المحدد
      this.copiedItems[itemKey] = true;

      // إعادة تعيين الحالة بعد فترة زمنية
      setTimeout(() => {
        this.copiedItems[itemKey] = false;
      }, 2000);

    }).catch(err => {
      console.error('فشل في النسخ: ', err);
      // يمكنك إضافة إشعار خطأ هنا
    });
  }

  // دالة مساعدة لمسح جميع حالات النسخ (اختيارية)
  clearAllCopiedStates(): void {
    this.copiedItems = {};
  }
}
