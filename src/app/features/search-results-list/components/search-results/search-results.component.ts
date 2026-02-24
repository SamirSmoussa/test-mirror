import { CommonModule, isPlatformBrowser, isPlatformServer } from "@angular/common";
import { Component, AfterViewInit, ViewChild, ElementRef, Inject, PLATFORM_ID } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Meta, Title } from "@angular/platform-browser";
import { RouterModule, ActivatedRoute } from "@angular/router";
import { Router } from "@angular/router";
import { switchMap } from "rxjs";
import { SearchInputComponent } from "../../../../_shared/_forms/search-input/search-input.component";

import { DgaLoaderComponent } from "../../../../_shared/dga-components/dga-loader/dga-loader.component";
import { UrlService } from "../../../../core/services/url.service";
import { NewsItem, NewsService } from "../../../news/services/news.service";
import { SearchEngineService, SearchResult } from "../../services/search-engine.service";
import { SearchDataService } from "../../services/search-data.service";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { IPreviousRoutes } from "../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { DropdownComponent } from "../../../../_shared/components/dropdown/dropdown.component";

type Translator = {
  [key: string]: string;
};

@Component({
  standalone: true,
  selector: 'app-search-results',
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.scss'],
  imports: [CommonModule, RouterModule, FormsModule, DgaLoaderComponent, SearchInputComponent, DgaPageContainerComponent, DropdownComponent],


})
export class SearchResultsComponent implements AfterViewInit {
  @ViewChild('searchInput') searchInput!: ElementRef;
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  en = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
  ];
  pageName: ILocalizedItem = {
    en: ' Search Results',
    ar: 'نتائج البحث',
  };
  apiResult!: NewsItem[];
  searchText!: string;
  searchResults: SearchResult[] = [
    //Uncomment to debug
    // {
    //   "route": "/ar/about-us",
    //   "title": "الهيئة السعودية للمياه معلومات عنا",
    //   "description": "الصفحة معلومات عنا الهيئة السعودية للمياه",
    //   "snippet": "الرئيسية عن الهيئة نبذة عن الهيئة والتأسيس نبذة عن الهيئة والتأسيس نبذة عـن الهيئة الهيئة السعودية للمياه هي الجهة المختصة في المملكة بكافة شؤون منظومة المياه على المستوى الاشرافي والتنظيمي والدعم الاستراتيجي ل..."
    // },
    // {
    //   "route": "/ar/news/26",
    //   "title": "الهيئة السعودية للمياه مؤتمر الهيئة السعودية للمياه",
    //   "description": "الهيئة السعودية للمياه تعلن موعد النسخة الثالثة من مؤتمر الابتكار في قطاع المياه",
    //   "snippet": "الرئيسية المركز الإعلامي أخبار الهيئة السعودية للمياه الهيئة السعودية للمياه تعلن موعد النسخة الثالثة من مؤتمر الابتكار في قطاع المياه الهيئة السعودية للمياه تعلن موعد النسخة الثالثة من مؤتمر الابتكار في قطاع ا..."
    // },
    // {
    //   "route": "/ar/news/35",
    //   "title": "الهيئة السعودية للمياه الهيئة السعودية للمياه تحصد جا",
    //   "description": "الهيئة السعودية للمياه تحصد جائزتين عالميتين في إدارة المشاريع ضمن جوائز PMI PMO Global Awards",
    //   "snippet": "الرئيسية المركز الإعلامي أخبار الهيئة السعودية للمياه الهيئة السعودية للمياه تحصد جائزتين عالميتين في إدارة المشاريع ضمن جوائز PMI PMO Global Awards الهيئة السعودية للمياه تحصد جائزتين عالميتين في إدارة المشاري..."
    // }
  ];

  showLogo = false;

  searchQuery: string = '';

  translator: Translator = {
    home: 'الرئيسية',
    news: 'أخبار',
    services: 'خدمات',
    sla: 'اتفاقية مستوى الخدمة',
    'site-map': 'خريطة الموقع',
    faq: 'الأسئلة الشائعة',
    reports: 'التقارير',
    'media-center': 'المركز الإعلامي',
    pages: 'صفحة',
  };

  categoryFilterOptions: string[] = [];
  selectedCategory: string = 'all';
  filteredResults: SearchResult[] = [];
  categoryDropdownOptions: { name: string; value: string }[] = [];
  selectedCategoryOption?: { name: string; value: string };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private elRef: ElementRef,
    private searchDataService: SearchDataService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private newsService: NewsService,
    private route: ActivatedRoute,
    private searchEngineService: SearchEngineService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';
  }
  ngAfterViewInit(): void {
    this.focusInput();
  }
  private focusInput() {
    // Use setTimeout to ensure the DOM is ready
    setTimeout(() => {
      if (this.searchInput?.nativeElement) {
        this.searchInput.nativeElement.focus();
      }
    }, 100);
  }

  ngOnInit() {
    // this.searchDataService.searchResults$.subscribe(results => {
    //   if (results) {
    //     this.searchQuery = results.query;
    //     this.searchResults=results.res;//Uncomment this

    //     // console.log(this.searchQuery);
    //     // console.log("results");
    //     // console.log(this.searchQuery);
    //     // Assuming the API returns an array of results with a title property
    //     // If not, you'll need to adjust this based on the actual API response
    //     // console.log(results.id);
    //     // for(const id of results.id){
    //     //   for(const obj of this.apiResult){
    //     //     if(id==obj.id){
    //     //       // this.result.push(obj);
    //     //       // console.log(id);
    //     //       this.result.push(obj);
    //     //     }
    //     //   }
    //     // }

    //     // this.searchResults = results.results.map((item: any) => ({ title: item }));
    //   }
    // });
    if (this.isBrowser) {
      this.route.queryParams
        .pipe(
          switchMap((params) => {
            const searchTerm = params['term'];
            this.searchQuery = searchTerm;
            return this.searchEngineService.search(searchTerm);
          })
        )
        .subscribe(
          (results) => {
            this.searchResults = results;
            this.showLogo = false;
            this.applyCategoryFilter();
          },
          (error) => {
            console.error('Error fetching search results:', error);
          }
        );
    }

    this.setMetaTags();
  }

  onCategorySelect(category: string) {
    this.selectedCategory = category;
    this.applyCategoryFilter();
  }

  onCategoryDropdownSelect(option: { name: string; value: string }) {
    this.selectedCategoryOption = option;
    this.onCategorySelect(option.value);
  }

  private applyCategoryFilter() {
    this.filteredResults = this.searchResults.filter((res) => {
      if (!res.title || res.title.trim().length === 0) return false;
      if (!this.checkUrlCompatibility(res.route)) return false;
      if (this.selectedCategory === 'all') return true;
      return this.extractSubTagFromRoute(res.route) === this.selectedCategory;
    });

    const categoriesSet = new Set<string>();
    for (const res of this.searchResults) {
      if (!res.title || res.title.trim().length === 0) continue;
      if (!this.checkUrlCompatibility(res.route)) continue;
      categoriesSet.add(this.extractSubTagFromRoute(res.route));
    }
    this.categoryFilterOptions = Array.from(categoriesSet);

    this.categoryDropdownOptions = [
      {
        name: this.en === 'en' ? 'All categories' : 'كل التصنيفات',
        value: 'all',
      },
      ...this.categoryFilterOptions.map((c) => ({ name: c, value: c })),
    ];
  }

  removeLanguageSuffix(str: string): string {
    const regex = /\/(?:en|ar)/g;
    return str.replace(regex, '');
  }

  checkUrlCompatibility(url: string): boolean {
    // Comment to debug
    if (url.includes('/' + this.en)) {
      return true;
    } else if (url.includes('/Reports')) {
      return true;
    } else if (url.includes('/api')) {
      return true;
    } else if (url.includes('/patent')) {
      return true;
    }
    return false;
    //  return true;//uncomment to debug
  }

  checkIfResultsFound(): boolean {
    let flag = 0;
    for (const res of this.searchResults) {
      if (
        res.title &&
        res.title.trim().length > 0 &&
        this.checkUrlCompatibility(res.route)
      ) {
        flag = 1;
      }
    }
    if (flag == 0) return false;
    return true;
  }

  extractSubTagFromRoute(url: string): string {
    const pattern = /\/(?:en|ar|Reports)\/([^/]+)\/?/;
    const match = url.match(pattern);

    if (url.includes('/Reports/')) {
      if (this.en === 'ar') {
        return this.translator['reports'];
      } else {
        return 'reports';
      }
    }

    if (url.includes('/api')) {
      if (this.en === 'ar') {
        return this.translator['pages'];
      } else {
        return 'pages';
      }
    }

    if (this.en === 'ar') {
      const temp = match ? match[1] : '';

      for (const [key, value] of Object.entries(this.translator)) {
        if (key.toLowerCase() === temp) {
          return this.translator[temp];
        }
      }
      return this.translator['pages'];
    }
    for (const [key, value] of Object.entries(this.translator)) {
      if (key.toLowerCase() === (match ? match[1] : '')) {
        return match ? match[1] : '';
      }
    }
    return 'pages';
  }

  refineSnippet(snippet: string): string {
    //Dummy function
    //   const phrasesToRemove: string[] = [ "Beta Version", "Your browser does not support the video tag",
    //      "browser does not support the video tag","does not support the video tag", "support the video tag",
    //      "Please ensure Javascript is enabled for purposes of", "ensure Javascript is enabled for purposes of",
    //     "Javascript is enabled for purposes of", "Javacript", '<a href="https://userway.org>"',
    //     'href="https://userway.org>"', '"https://userway.org>"', "</a>", "0 Visitors liked the content of the page out of 0",
    //      "0 Visitors", "<a", 'href="https://userway.org">website'];
    //   let result: string = snippet;
    //   for (const phrase of phrasesToRemove) {
    //     result = result.replace(phrase, " ");
    // }
    // return result.trim();
    return snippet;
  }

  refineTitle(title: string): string {
    const prefixesToRemove = [
      'SWA |',
      'Saudi Water Authority |',
      'الهيئة السعودية للمياه',
      '|',
    ];
    let result = title;
    for (const prefix of prefixesToRemove) {
      if (result.startsWith(prefix)) {
        result = result.slice(prefix.length);
      }
    }
    result = result.replace(/\|/g, '');
    return result.trim();
  }

  removePrefixFromUrl(url: string): string {
    return url.slice(3);
  }

  removePostFixFromUrl(url: string): string {
    const openDataString = '/open-data/';
    const openDataIndex = url.indexOf(openDataString);
    if (openDataIndex !== -1) {
      return openDataString;
    }
    return url;
  }

  search() {
    if (this.searchText.length >= 1) {
      this.router.navigate(['/search'], {
        queryParams: { term: this.searchText },
      });
      this.searchText = '';
    }
  }

  setMetaTags() {
    const title =
      this.en === 'en' ? 'SWA | Search' : 'الهيئة السعودية للمياه | بحث';
    const description = this.en === 'en' ? 'Search' : 'بحث';
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    // Set the page title
    this.titleService.setTitle(title);

    // Update the canonical URL
    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    // Set keywords meta tags
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA, Search'
          : 'الهيئة السعودية للمياه, SWA, بحث',
    });

    this.metaService.updateTag({ name: 'description', content: description });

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
    this.metaService.updateTag({
      name: 'twitter:image',
      content: defaultImage,
    });
  }
}
