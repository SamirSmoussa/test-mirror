import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule, ReactiveFormsModule, FormBuilder } from "@angular/forms";
import { Meta, Title } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { NgxPaginationModule } from "ngx-pagination";
import { NewsItem, NewsService } from '../../services/news.service';
import { UrlService } from "../../../../core/services/url.service";
import { DropdownInputComponent } from "../../../../_shared/_forms/dropdown-input/dropdown-input.component";
import { SearchInputComponent } from "../../../../_shared/_forms/search-input/search-input.component";
import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaNewsCardComponent } from "../../../../_shared/dga-components/dga-news-card/dga-news-card.component";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";

@Component({
  standalone: true,
  selector: 'app-dga-all-news',
  templateUrl: './dga-all-news-without-pagination.component.html',
  styleUrls: ['./dga-all-news-without-pagination.component.scss'],
  imports: [
    DgaPageContainerComponent,
    DgaNewsCardComponent,
    NgxPaginationModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SearchInputComponent,
    DropdownInputComponent,
    RouterModule]
})
export class DgaAllNewsWithoutPaginationComponent {


  news: any[] = [];
  en = $localize`:@@en:en`;
  selectedOrder: null | string | undefined = null;

  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },

  ];

  pageName: ILocalizedItem = {
    en: 'Saudi Water Authority News',
    ar: 'أخبار الهيئة السعودية للمياه',
  };


  filteredCards: any[] = [];
  pages: number[] = [];
  showDotsBefore: boolean = false;
  showDotsAfter: boolean = false;
  selectedCategory: string = 'الكل';
  hideAnnualReports = true;
  searchTerm: string = '';

  form = this.fb.group({
    search: [''],
  });
  filter = this.fb.group({
    sort: [''],
  });

  sort = [
    {
      value: 'Descending',
      label:
        this.en === 'en' ? 'Descending' : 'تنازلي',
    },
    {
      value: 'Ascending',
      label:
        this.en === 'en'
          ? 'Ascending'
          : 'تصاعدي',
    },
  ];

  filteredList: any[] = [];
  constructor(
    private newsService: NewsService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,

  ) { }

  ngOnInit(): void {
    // Assuming getLatestNews is a method in your NewsService that returns the last 3 news items
    this.newsService.getAllNewsForSEO().subscribe((news) => {
      // Filter news based on current language and draft status
      this.news = news.filter((item: any) => {
        if (this.en === 'en') {
          return item.newsEn?.isDraft === false;
        } else {
          return item.newsAr?.isDraft === false;
        }
      });

      // console.log(this.news);
      this.filteredCards = [...this.news];
    });
    this.setMetaTags();
  }


  setMetaTags() {
    const title =
      this.en === 'en' ? 'SWA | News Digest' : 'الهيئة السعودية للمياه | ملخص الأخبار';
    const description = this.en === 'en' ? 'News Updates' : 'تحديثات الأخبار';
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
          ? 'Saudi Water Authority, SWA, News Feed, News Digest, News Updates'
          : 'الهيئة السعودية للمياه, SWA, تغذية الأخبار, ملخص الأخبار, تحديثات الأخبار',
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

  // Updated applyFilters function to correctly handle news item structure
  applyFilters(): void {
    // If searchTerm is empty, show all news
    if (!this.searchTerm.trim()) {
      this.filteredCards = [...this.news];
      return;
    }

    const searchTermLower = this.searchTerm.toLowerCase();

    // Filter based on the actual structure of news items
    this.filteredCards = this.news.filter((newsItem) => {
      // Check English title
      const enTitleMatch = newsItem.newsEn?.title?.toLowerCase().includes(searchTermLower) || false;

      // Check Arabic title
      const arTitleMatch = newsItem.newsAr?.title?.toLowerCase().includes(searchTermLower) || false;

      // Return true if either title matches
      return enTitleMatch || arTitleMatch;
    });

    // Apply sorting if a sort order is selected
    if (this.selectedOrder) {
      this.applySorting();
    }
  }

  // Updated onSearch function with proper checks
  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;

    // Check if input element exists
    if (!inputElement) {
      return;
    }

    this.searchTerm = inputElement.value || '';
    this.applyFilters();
  }

  // Unified sorting function
  applySorting(): void {
    if (!this.selectedOrder || !this.filteredCards.length) {
      return;
    }

    if (this.selectedOrder === 'Ascending') {
      this.filteredCards.sort((a, b) => {
        // Sort by date (ascending)
        const dateA = a.newsDate ? new Date(a.newsDate).getTime() : 0;
        const dateB = b.newsDate ? new Date(b.newsDate).getTime() : 0;
        return dateA - dateB;
      });
    } else if (this.selectedOrder === 'Descending') {
      this.filteredCards.sort((a, b) => {
        // Sort by date (descending)
        const dateA = a.newsDate ? new Date(a.newsDate).getTime() : 0;
        const dateB = b.newsDate ? new Date(b.newsDate).getTime() : 0;
        return dateB - dateA;
      });
    }
  }

  // Update the sortData function to use the unified sorting logic
  sortData(): void {
    const sortOrder = this.filter.value.sort;

    // Return if no change in sort order
    if (this.selectedOrder === sortOrder) return;

    this.selectedOrder = sortOrder;
    this.applySorting();
  }

}
