import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, OnInit, Inject, PLATFORM_ID, ElementRef, HostListener } from "@angular/core";
import { RouterModule } from "@angular/router";
import { Router } from "@angular/router";
import { UrlService } from "../../core/services/url.service";
import { ICardWithContent } from "../../_shared/_models/ICard.interface";
import { ILocalizedItem } from "../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../_shared/_services/meta-tags.service";
import { NewsCardsComponent } from "../../_shared/components/news-cards/news-cards.component";
import { ContentComponent } from "../../components-list/content/content.component";

@Component({
  selector: 'app-homeNew',
  templateUrl: './homeNew.component.html',
  styleUrls: ['./homeNew.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, NewsCardsComponent, ContentComponent]
})
export class HomeNewComponent implements OnInit {
  currentLang: string;
  delayHideFullText: boolean = false;
  isBrowser: boolean;
  language = $localize`:@@en:en`;
  en: string = $localize`:@@en:en`;
  isSmallScreen = false;
  isTabletScreen = false;
  is2kScreen = false;
  is4kScreen = false;

  fullUrlWithoutPath = '';
  showContent = false;

  pageName: ILocalizedItem = { en: 'Home', ar: ' الرئيسية' };
  keywords: ILocalizedItem = {
    en: 'Saudi Water Authority, SWA',
    ar: 'الهيئة السعودية للمياه, SWA',
  };
  description: ILocalizedItem = {
    en: 'Home Page | Saudi Water Authority',
    ar: 'الصفحة الرئيسية | الهيئة السعودية للمياه',
  };

  // About Authority Section data
  aboutAuthority: ILocalizedItem = {
    en: 'About SWA',
    ar: 'عـن الهيئة',
  };

  aboutAuthorityArticle: ILocalizedItem = {
    en: 'The Saudi Water Authority regulate activities and services related to water operations, oversees them, and develops methodologies that contribute to achieving the objectives of the National Water Strategy in line with the aspirations of Saudi Vision 2030',
    ar: 'تنظم الهيئة السعودية للميـــاه الأعمال والخدمات المتعلقة بأنشطة المياه، والرقابة عليها، وتطوير أساليبها، بما يسهم في تحقيق أهداف الاستراتيجية الوطنية للمياه وفقًا لتطلعات رؤية السعودية 2030م',
  };

  // Roles Section Data
  authorityRoles: ILocalizedItem = {
    en: 'SWA Roles',
    ar: 'أدوار الهيئة',
  };
  cardsData: ICardWithContent[] = [
    {
      title: {
        en: 'Beneficiaries Protection',
        ar: 'حماية المستفيدين',
      },
      content: {
        en: 'Protect beneficiaries by regulating water resources and ensuring their sustainable use, while monitoring the quality of services provided. It also works to raise community awareness about the importance of water conservation and offers various communication channels for receiving complaints and feedback.',
        ar: 'حماية المستفيدين من خلال تنظيم الموارد المائية وضمان استخدامها المستدام، ومراقبة جودة الخدمات المقدمة. كما تعمل على توعية المجتمع بأهمية المحافظة على المياه وتتيح قنوات التواصل المختلفة لاستقبال الشكاوى والملاحظات',
      },
      // img: '/assets/images/home-page/card3.webp',
      // img: '/assets/images/home-page/card4.webp',
      img: 'https://swa-cdn.swa.gov.sa/images/home-page/card4.webp',
    },
    {
      title: {
        en: 'Supervising the Implementation of Strategic Directions',
        ar: 'الإشراف على تنفيذ التوجهات الاستراتيجية',
      },
      content: {
        en: 'Integration with national strategies, programmes to localise the water sector industry and raise the percentage of local content, programmes to apply environmental, social and quality of life standards, and programmes to enhance research, innovation and international cooperation for water solutions',
        ar: 'التكامل مع الاستراتيجيات الوطنية، وبرامج توطين صناعة قطاع المياه ورفع نسبة المحتوى المحلي، وبرامج تطبيق المعاير البيئية والاجتماعية وجودة الحياة، وبرامج تعزيز البحث والابتكار والتعاون الدولي لحلول المياه',
      },
      // img: '/assets/images/home-page/card3.webp',
      img: 'https://swcc-cdn.swcc.gov.sa/swa/card3.webp',
    },
    {
      title: { en: 'Water Sector Regulation', ar: 'تنظيم قطاع المياه' },
      content: {
        en: 'Issuing licenses, permits, and guidelines related to entities and operational assets, defining specifications and quality standards for water and related services.',
        ar: 'إصدار التراخيص والتصاريح والأدلة المرتبطة بالجهات والأصول التشغيلية، وتحديد مواصفات وضوابط جودة المياه والخدمات المرتبطة بها، وتنظيم الاتفاقيات التجارية في قطاع المياه.',
      },
      // img: '/assets/images/home-page/card1.webp',
      img: 'https://swcc-cdn.swcc.gov.sa/swa/card1.webp',
    },
    {
      title: {
        en: 'Water Security Planning and Management',
        ar: 'تخطيط وإدارة الأمن المائي',
      },
      content: {
        en: 'Integrating water supply chain projects and services and maximizing benefits, ensuring the availability of water security requirements and developing the necessary plans and programs for that, monitoring and analyzing data and measuring the performance of services and projects',
        ar: 'تكامل مشاريع وخدمات سلسلة الإمداد المائي وتعظيم المنافع، وضمان توفر متطلبات الأمن المائي ووضع الخطط والبرامج اللازمة لذلك، ومراقبة وتحليل البيانات وقياس أداء الخدمات والمشاريع',
      },
      // img: '/assets/images/home-page/card2.webp',
      img: 'https://swcc-cdn.swcc.gov.sa/swa/card2.webp',
    },
  ];
  // Services Section Data
  servicesTitle: ILocalizedItem = { en: 'Services', ar: 'أبرز الخدمات' };

  a1: ILocalizedItem = { en: '', ar: '' };
  s2: ILocalizedItem = { en: '', ar: '' };
  constructor(
    private urlService: UrlService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private router: Router,
    private el: ElementRef
  ) {
    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;
    let lang =
      this.el.nativeElement.ownerDocument.documentElement.getAttribute('lang');
    this.currentLang = lang;

    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize(event.target.innerWidth);
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width < 768;
    this.isTabletScreen = width >= 768 && width <= 1192;
    this.is2kScreen = width >= 1920 && width < 2740;
    this.is4kScreen = width >= 2740;
  }
  isBot: boolean = false;
  isNormalUser: boolean = false;

  ngOnInit() {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );

    if (this.isBrowser) {
      setTimeout(() => {
        this.showContent = true;
      }, 1700); // 1000ms = 1 second
    }
  }

  scrollToSection(sectionId: string, offset = 100) {
    // Default offset is 100px
    this.router.navigateByUrl('/').then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetPosition = element.offsetTop - offset; // Use the provided offset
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
