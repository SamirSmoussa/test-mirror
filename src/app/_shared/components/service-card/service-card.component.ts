import {
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { CategoryButtonComponent } from '../buttons/category-button/category-button.component';
import {
  CommonModule,
  isPlatformBrowser,
  isPlatformServer,
} from '@angular/common';
import { UrlService } from '../../../core/services/url.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CategoryButtonComponent, CommonModule, RouterLink],
  selector: 'app-service-card',
  templateUrl: './service-card.component.html',
  styleUrls: ['./service-card.component.scss'],
})
export class ServiceCardComponent {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  currentLang!: string;
  isBrowser!: boolean;
  isServer!: boolean;
  en = $localize`:@@en:en`;
  fullUrlWithoutPath = '';
  lang: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';
  }
  // cards = [
  //   {
  //     id: '20',
  //     serviceTitle: 'Water Services License Request',
  //     serviceTitleAr: 'طلب ترخيص خدمات المياه',
  //     serviceDescription:
  //       'Establishing and operating a site-specific desalinated water production station, and selling the desalinated water ',
  //     serviceDescriptionAr:
  //       'إنشاء وتشغيل محطة إنتاج مياه محلاة محددة الموقع، وبيع المياه المحلاة المنتجة من المحطة بالجملة.',
  //     imgSrc: '../../../assets/images/logos/swa-logo-plain.svg',
  //     serviceType: 'Regulatory service',
  //     serviceTypeAr: 'خدمة تنظيمية',
  //     beneficiaries: ['Business'],
  //     beneficiariesAr: ['الأعمال'],
  //     slug: 'request-license',
  //   },
  //   {
  //     id: '1',
  //     category: 'License',
  //     serviceTitle: 'Water Trading',
  //     serviceTitleAr: 'المتاجرة بالمياه',
  //     serviceDescription:
  //       'Offering projects for desalinated water production stations, purified water production stations, sewage and industrial water treatment stations, ',
  //     serviceDescriptionAr:
  //       'طرح مشاريع محطات إنتاج المياه المحلاة، ومحطات إنتاج المياه المنقاة، ومحطات معالجة مياه الصرف الصحي والصناعي، والمتاجرة بالمياه المحلاة',
  //     imgSrc: '../../../assets/images/logos/swa-logo-plain.svg',
  //     serviceType: 'Regulatory service',
  //     serviceTypeAr: 'خدمة تنظيمية',
  //     beneficiaries: ['Business'],
  //     beneficiariesAr: ['الأعمال'],
  //   },
  //   {
  //     id: '2',
  //     category: 'License',
  //     serviceTitle: 'Production of Desalinated Water',
  //     serviceTitleAr: 'إنتاج المياه المحلاة',
  //     serviceDescription:
  //       'Establishing and operating a site-specific desalinated water production station, and selling the desalinated water produced from the station in bulk. ',
  //     serviceDescriptionAr:
  //       'إنشاء وتشغيل محطة إنتاج مياه محلاة محددة الموقع، وبيع المياه المحلاة المنتجة من المحطة بالجملة، ولا يشمل ذلك إنشاء وتشغيل محطات التحلية الخاصة أو المدمجة.',
  //     imgSrc: '../../../assets/images/logos/swa-logo-plain.svg',
  //     serviceType: 'Regulatory service',
  //     serviceTypeAr: 'خدمة تنظيمية',
  //     beneficiaries: ['Business'],
  //     beneficiariesAr: ['الأعمال'],
  //     applicationMethod:
  //       'Visit Saudi Water Authority website, navigate to the Services section, select License Request, and fill out the form with the required information.',
  //     applicationMethodAr:
  //       'زيارة موقع الهيئة السعودية للمياه ، الدخول إلى قسم الخدمات ، اختيار طلب الترخيص ، وملء النموذج بالمعلومات المطلوبة',
  //     duration: '30 days',
  //     durationAr: '30 يوم',
  //     concernedParties: 'Public',
  //     concernedPartiesAr: 'عام',
  //     contactEmail: 'LCM@WR.GOV.SA',
  //     contactNumber: '81188111',
  //     serviceLink: 'https://e-services.swa.gov.sa/',
  //     slug: 'desalinated-water-eservice',
  //   },
  // ];

  cards = [
    {
      id: '20',
      serviceTitle: 'Water Services License Request',
      serviceTitleAr: 'طلب ترخيص خدمات المياه',
      serviceDescription:
        'Establishing and operating a site-specific desalinated water production station, and selling the desalinated water ',
      serviceDescriptionAr:
        'إنشاء وتشغيل محطة إنتاج مياه محلاة محددة الموقع، وبيع المياه المحلاة المنتجة من المحطة بالجملة.',
      imgSrc: '../../../assets/images/logos/swa-logo-plain.svg',
      serviceType: 'Regulatory service',
      serviceTypeAr: 'خدمة تنظيمية',
      beneficiaries: ['Business'],
      beneficiariesAr: ['الأعمال'],
      slug: 'desalinated-water-eservice',
    },
    //{
    //  id: '18',
    //  serviceTitle: 'Escalating Complaints Request',
    //  serviceTitleAr: 'خدمة تصعيد الشكاوى',
    //  serviceDescription:
    //    'This platform allows all beneficiaries to escalate water and sewage complaints to service providers in case of dissatisfaction with the service.',
    //  serviceDescriptionAr:
    //    'تتيح هذه المنصة لجميع المستفيدين تصعيد شكاوى المياه والصرف الصحي على مقدمي الخدمة في حال عدم الرضا على الخدمة.',
    //  imgSrc: '../../../assets/images/logos/swa-logo-plain.svg',
    //  serviceType: 'Regulatory service',
    //  serviceTypeAr: 'خدمة غير تنظيمية',
    //  beneficiaries: ['Individuals'],
    //  beneficiariesAr: ['الأفراد'],
    //  slug: 'escalating-complaints-eservice',
    //},
  ];

  currentIndex = 0;

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  next() {
    if (this.currentIndex < this.cards.length - 1) {
      this.currentIndex++;
    }
  }
}
