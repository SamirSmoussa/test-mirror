import { Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { UrlService } from '../../../../core/services/url.service';
import { Router, RouterModule } from '@angular/router';
import { ICardWithContent } from '../../../../_shared/_models/ICard.interface';
import { Meta, Title } from '@angular/platform-browser';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { DgaNewsCardComponent } from "../../../../_shared/dga-components/dga-news-card/dga-news-card.component";
import { ContentComponent } from '../../../../_shared/dga-components/components-list/content/content.component';

@Component({
  selector: 'app-dga-community-page',
  templateUrl: './dga-community-page.component.html',
  styleUrls: ['./dga-community-page.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, ContentComponent, DgaPageContainerComponent, DgaNewsCardComponent]
})
export class DgaCommunityPageComponent {
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  language: string = $localize`:@@en:en`;

  en = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About the Authority', ar: 'عن الهيئة' }
    },
  ];

  pageName: ILocalizedItem = { en: 'The Authority and Community', ar: 'الهيئة السعودية للمياه والمجتمع' };


  fullUrlWithoutPath = '';
  lang: any;
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: Meta,
    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef,
    private titleService: Title

  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';
  }
  ngOnInit() {
    this.setMetaTags();
  }


  setMetaTags() {
    const title = this.en === 'en' ? 'SWA | The Authority and Community' : 'الهيئة السعودية للمياه | الهيئة السعودية للمياه والمجتمع';
    const description = this.en === 'en' ? 'The Authority and Community' : 'الهيئة السعودية للمياه والمجتمع';
    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';
    // const imageUrl = this.urlService.urlWithoutLang + 'assets/images/مسؤوليتنا-الاجتماعية.jpeg';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({ rel: 'canonical', href: this.urlService.fullUrl });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Authority, Community'
          : 'الهيئة السعودية للمياه, SWA, الهيئة السعودية للمياه والمجتمع',
    });

    this.metaService.updateTag({ name: 'description', content: description });

    // Set Open Graph meta tags
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    // Set Twitter card meta tags
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });
  }

  cardsData = [
    {
      title: 'Pilgrims Service Program',
      titleAr: 'برنامج خدمة حجاج بيت الله الحرام',
      content: {
        en: 'More than 3 billion liters of fresh water were pumped during the Hajj season of 1445 AH - 2024 AD, in recognition of the great reward of providing water. At the Saudi Water Authority, we take pride in our services to the pilgrims of the Sacred House of Allah during the Hajj seasons. We dedicate our capabilities and efforts to them, as it is an honorable duty that Allah has bestowed upon us, and a responsibility we take pride in fulfilling as we rush to meet it.',
        ar: 'ضخ أكثر من 3 مليار لتر من المياه العذبة خلال موسم حج عام 1445هـ - 2024م استشعاراً لعظيم أجر سقيا الماء؛ نعتز في الهيئة السعودية للمياه بخدماتنا لحجاج بيت الله الحرام  بمواسم الحج، ونسخر إمكاناتنا، وجهودنا لهم، وهو واجب شرفنا الله به، ومسؤولية نفخر بتنفيذها، ونسارع الخطى نحوها.'
      },
      imageUrl: 'assets/images/local-auth/برنامج خدمة حجاج بيت الله.webp',
    },
    {
      title: 'Empowerment Program',
      titleAr: 'برنامج تمكين',
      content: {
        en: 'The Saudi Water Authority attracts national talents to prepare them for promising job opportunities, believing that the core of building, developing, and advancing societies lies in investing in the knowledge of its individuals to achieve social, environmental, and economic development. The fourth edition of the Empowerment Program targets fifteen key tracks, most notably artificial intelligence and data, sustainability and environment, research and innovation, cybersecurity, and supply chains.',
        ar: 'تستقطب الهيئة السعودية للمياه الكفاءات الوطنية، لتأهيلهم للفرص الوظيفية الواعدة، إيماناً بأن النواة الأساسية في تكوين المجتمعات، وتطويرها، ونهضتها، هو الاستثمار في معرفة أفرادها لتحقيق التنمية الاجتماعية، والبيئية، والاقتصادية. ويستهدف برنامج تمكين في نسخته الرابعة خمسة عشر مساراً أساسياً، من أبرزها الذكاء الاصطناعي والبيانات، والاستدامة والبيئة، والأبحاث والابتكار، والأمن السيبراني، وسلاسل الإمداد.'
      },
      imageUrl: 'assets/images/local-auth/برنامج-تمكين.webp',
    },

    {
      title: 'Volunteer Program',
      titleAr: 'برنامج العمل التطوعي',
      content: {
        en: 'As part of the contribution to spreading the culture of volunteer work and achieving the goal of one million volunteers annually within the objectives of Saudi Vision 2030, the Saudi Water Authority provides volunteer opportunities across various administrative regions to instill this culture in different age groups, raising awareness of each individual’s responsibility through volunteer work to develop their community. The satisfaction rate of volunteers in the authority’s volunteer opportunities is 99.97%.',
        ar: 'من منطلق المساهمة في نشر ثقافة العمل التطوعي، وتحقيق هدف المليون متطوع سنوياً ضمن مستهدفات رؤية السعودية 2030م، تقوم الهيئة السعودية للمياه بتوفير فرص تطوعية للمجتمع في مختلف المناطق الإدارية بهدف  ترسيخ هذه الثقافة لدى مختلف الفئات العمرية، لرفع مستوى الوعي حول مسؤولية كل فرد بدوره التطوعي نحو تنمية مجتمعه. 99.97% نسبة رضا المتطوعين في الفرص التطوعية الخاصة بالهيئة.'
      },
      imageUrl: '/assets/images/برنامج العمل التطوعي.webp',
    },
  ];
}
