import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { UrlService } from '../../../../core/services/url.service';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'appdga--organization-structure',
  templateUrl: './dga-organization-structure.component.html',
  styleUrls: ['./dga-organization-structure.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent],
})
export class DgaOrganizationStructureComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  cdn = environment.cdnUrl;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'About SWA', ar: 'عن الهيئة' },
      // link: { path: '/home', fragment: 'aboutSWASection' },
    },
  ];

  headerContent: ILocalizedItem = {
    en: 'The Saudi Water Authority has evolved its organizational structure to meet the demands of the water sector, achieving integration across its regulatory, operational, and strategic functions.',
    ar: 'طورت الهيئة هيكلها التنظيمي بما يستجيب لمتطلبات قطاع المياه، ويحقق التكامل بين وظائفها التنظيمية والتشغيلية والاستراتيجية.',
  };

  pageName: ILocalizedItem = {
    en: 'Organizational Structure​',
    ar: 'الهيكل التنظيمي',
  };

  description: ILocalizedItem = {
    en: 'Organizational Structure​ - Saudi Water Authority Website ',
    ar: 'الهيكل التنظيمي  - الهيئة المياه السعودية',
  };
  keywords: ILocalizedItem = {
    en: 'Site Map, Pages, Links, Shortcuts',
    ar: 'خريطة الموقع، الصفحات، الروابط، الاختصارات',
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private urlService: UrlService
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

  toAbsoluteUrl(relativePath: string): string {
    try {
      const baseUrl = this.urlService.urlWithoutLang;
      var url = new URL(relativePath, baseUrl).href;
      return url;
    } catch (error) {
      console.error('Failed to construct URL:', error);
      return '';
    }
  }
}
