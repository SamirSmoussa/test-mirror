import { Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { ILocalizedItem } from '../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../_shared/components/page-container/IPreviousRoutes.interface';
import { UrlService } from '../../../src/services/url.service';
import { Router, RouterModule } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { PageContainerComponent } from "../_shared/components/page-container/page-container.component";

@Component({
  selector: 'app-watiira-layout',
  templateUrl: './watiira-layout.component.html',
  styleUrls: ['./watiira-layout.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, PageContainerComponent]
})
export class WatiiraLayoutComponent {
  pages = [
    {
      ar: 'نبذة عن المعهد',
      en: 'About the institute',
      route: '../about-institute',
      img: '../../assets/svg/building-4.svg'

    },
    {
      ar: 'مجالات البحث',
      en: 'Research areas',
      route: '../research-areas',
      img: '../../assets/svg/receipt-search.svg'

    },
    {
      ar: 'براءات الاختراع',
      en: 'Patents',
      route: '../patents',
      img: '../../assets/svg/idea.svg'
    },
    {
      ar: 'مختبرات ابتكار تقنيات المياه والأبحاث',
      en: 'Laboratories of the Water Technology Innovation and Research Institute',
      route: '../laborateis-watiira',
      img: '../../assets/svg/glass cup.svg'
    },
    {
      ar: 'المحطة التجريبية',
      en: 'Pilot Plant',
      route: '../pilot-plant',
      img: '../../assets/svg/Vector.svg'
    },


  ]
  en = $localize`:@@en:en`;

  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
    },

  ];
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,


    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef,
    private metaService: Meta,
    private titleService: Title,
  ) {


  }
  pageName: ILocalizedItem = { en: 'Water Technology Innovation and Research', ar: 'ابتكار تقنيات المياه والأبحاث' };
  ngOnInit(): void {
    this.setMetaTags();
  }

  setMetaTags() {
    const title = (this.en === 'en' ? 'SWA | Water Technology Innovation and Research' : 'الهيئة السعودية للمياه | ابتكار تقنيات المياه والأبحاث');
    const description = (this.en === 'en' ? 'Water Technology Innovation and Research Page | SWA' : 'الصفحة ابتكار تقنيات المياه والأبحاث | الهيئة السعودية للمياه');
    const defaultImage = this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);
    this.metaService.updateTag({ rel: 'canonical', href: this.urlService.fullUrl });

    this.metaService.updateTag({ name: 'keywords', content: (this.en === 'en' ? 'Saudi Water Authority, SWA, Water Technology Innovation and Research' : 'الهيئة السعودية للمياه, SWA, ابتكار تقنيات المياه والأبحاث') });
    this.metaService.updateTag({ name: 'description', content: description });

    this.metaService.updateTag({ property: 'twitter:card', content: description });

    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: defaultImage });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:url', content: this.urlService.fullUrl });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: defaultImage });

  }
}
