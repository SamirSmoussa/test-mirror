import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UrlService } from '../../core/services/url.service';
import { VideoBannerComponent } from "../../_shared/components/video-banner/video-banner.component";

@Component({
  selector: 'app-sla',
  templateUrl: './sla.component.html',
  styleUrls: ['./sla.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, VideoBannerComponent]
})
export class SlaComponent {
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isBrowser?: boolean;
  ServiceLevelAgreement = "Saudi Water Authority (SWA) is keen to improve the quality of services provided in portal, and in accordance with the government’s instructions to achieve client satisfaction, the SWA is working to extend swift and user-friendly e-services through the SWA Service Portal, electronic channels, and apps for mobile devices, recognizing that this time does not include completing the missing information in case the customer does not provide all required information, as well as the time to be taken by a third party, such as the government authorities, if the applications require such processing. This list will be continually updated to include all e-services.";
  ServiceLevelAgreementAr = "تحرص الهيئة السعودية للمياه على الارتقاء بجودة الخدمات المقدمة لزوار الموقع سواء من (الأفراد او القطاع الخاص)، عبر تسخير التقنية لأتمتة الخدمات الإلكترونية وكذلك الأجهزة الذكية بأسهل وأسرع الطرق، علماً بأن هذا الزمن لا يشمل استكمال النواقص في حال لم يقدم العميل كافة المعلومات المطلوبة، كما لا يشمل الزمن المستغرق في معالجة الطلب من قبل طرف ثالث في حال استدعى طبيعة الطلب ذلك وسيتم إضافة كافة الخدمات الإلكترونية تباعاً إلى هذه القائمة.";
  PrivacyConfidentiality = "The management of SWA portal is committed to protecting the privacy of all portal users and visitors in order to deliver the highest possible quality of service to all beneficiaries, as outlined in its Privacy and confidentiality of information";
  PrivacyConfidentialityAr = "تضع بوابة الهيئة السعودية للمياه سرية معلومات مستخدميها وزوارها على رأس قائمة الأولويات، وتبذل إدارة البوابة كل جهودها لتقديم خدمات ذات جودة عالية لكل المستفيدين من خلال سياسة الخصوصية وسرية المعلومات.";

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient,
    private activeRoute: ActivatedRoute,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width < 768;
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? "SLA"
        : "إتفاقية مستوى الخدمة";
    const description =
      this.en === 'en'
        ? "Service Level Agreement"
        : "إتفاقية مستوى الخدمة";

    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';


    // Set the page title
    this.titleService.setTitle(title);

    // Set basic meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, ' + "SLA"
          : 'الهيئة السعودية للمياه, SWA,  ' + "إتفاقية مستوى الخدمة",
    });
    this.metaService.updateTag({
      name: 'description',
      content: description,
    });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({
      property: 'og:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    // Set Twitter card meta tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.metaService.updateTag({
      name: 'twitter:url',
      content: this.urlService.fullUrl,
    });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });
  }
}
