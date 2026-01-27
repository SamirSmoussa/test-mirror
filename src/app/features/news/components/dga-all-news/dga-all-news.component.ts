import { Component, OnInit } from '@angular/core';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { NewsItem, NewsService } from '../../services/news.service';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../../core/services/url.service';
import { DgaNewsCardComponent } from '../../../../_shared/dga-components/dga-news-card/dga-news-card.component';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchInputComponent } from '../../../../_shared/_forms/search-input/search-input.component';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { PaginationComponent } from '../../../../_shared/dga-components/components-list/pagination/pagination.component';
import {
  UnifiedPaginationComponent,
  PaginationConfig,
  PaginationEvent,
} from '../../../../_shared/dga-components/unified-pagination/unified-pagination.component';

interface NewsApiResponse {
  hasNext: boolean;
  hasPrevious: boolean;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  items: any[]; // Replace with your actual news item interface
}

@Component({
  standalone: true,
  selector: 'app-dga-all-news',
  templateUrl: './dga-all-news.component.html',
  styleUrls: ['./dga-all-news.component.scss'],
  imports: [
    DgaPageContainerComponent,
    DgaNewsCardComponent,
    NgxPaginationModule,
    PaginationComponent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SearchInputComponent,
    DropdownInputComponent,
    RouterModule,
    UnifiedPaginationComponent,
  ],
})
export class DgaAllNewsComponent implements OnInit {
  // News and display data
  allNews: any[] = []; // All news items from API
  filteredNews: any[] = []; // News items after search filtering
  paginatedCards: any[] = []; // News items for current page

  // Language settings
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

  // Sorting and filtering
  selectedOrder: null | string | undefined = null;
  searchTerm: string = '';
  itemsPerPage: number = 9; // Match the API's default pageSize

  // Pagination configuration for UnifiedPaginationComponent
  paginationConfig: PaginationConfig = {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    itemsPerPage: 9,
    hasNext: false,
    hasPrevious: false,
    language: 'en', // Will be set based on current language
    showPageInfo: true,
    maxVisiblePages: 5,
  };

  // Loading state
  isLoading: boolean = false;

  // Navigation breadcrumbs
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    { title: { en: 'Media Center', ar: 'المركز الإعلامي' } },
  ];

  // Page title
  pageName: ILocalizedItem = {
    en: 'Saudi Water Authority News',
    ar: 'أخبار الهيئة السعودية للمياه',
  };

  // Forms
  form = this.fb.group({
    search: [''],
  });

  filter = this.fb.group({
    sort: [''],
  });

  // Sort options
  sort = [
    {
      value: 'Descending',
      label: this.en === 'en' ? 'Descending' : 'الأحدث',
    },
    {
      value: 'Ascending',
      label: this.en === 'en' ? 'Ascending' : 'الأقدم',
    },
  ];

  constructor(
    private newsService: NewsService,
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,
  ) {
    // Set pagination language based on current language
    this.paginationConfig.language = this.en === 'en' ? 'en' : 'ar';
  }

  ngOnInit(): void {
    this.loadNewsPage(1);
    this.setMetaTags();
  }

  /**
   * Load news data from API for a specific page
   */
  loadNewsPage(page: number): void {
    this.isLoading = true;
    this.newsService.getAllNewsFromApi(page, this.itemsPerPage).subscribe({
      next: (response: NewsApiResponse) => {
        // console.log(response);
        // Filter items based on language and draft status
        if (response && response.items && response.items.length > 0) {
          // Filter out draft items based on current language
          const filteredItems = response.items.filter((item) => {
            if (this.en === 'en') {
              return item.newsEn && item.newsEn.isDraft == false;
            } else {
              return item.newsAr && item.newsAr.isDraft === false;
            }
          });

          // Update with filtered items
          response.items = filteredItems;
          // console.log(filteredItems);
        }

        // Use the pagination data from the API response
        this.paginatedCards = response.items;

        // Update pagination configuration
        this.updatePaginationConfig({
          currentPage: response.currentPage,
          totalPages: response.totalPages,
          totalCount: response.totalCount,
          itemsPerPage: response.pageSize,
          hasNext: response.hasNext,
          hasPrevious: response.hasPrevious,
        });

        // Store all news for client-side filtering
        if (page === 1) {
          this.allNews = [...response.items];
          this.filteredNews = [...this.allNews];
        }

        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching news:', error);
        this.isLoading = false;
      },
    });
  }

  /**
   * Update pagination configuration
   */
  private updatePaginationConfig(updates: Partial<PaginationConfig>): void {
    this.paginationConfig = {
      ...this.paginationConfig,
      ...updates,
    };
  }

  /**
   * Handle pagination events from UnifiedPaginationComponent
   */
  onPageChange(event: PaginationEvent): void {
    // console.log('Page change event:', event);

    switch (event.action) {
      case 'next':
        this.handleNextPage();
        break;
      case 'previous':
        this.handlePreviousPage();
        break;
      case 'goto':
        this.handleGoToPage(event.page);
        break;
    }
  }

  /**
   * Handle next page navigation
   */
  private handleNextPage(): void {
    if (this.paginationConfig.hasNext) {
      if (this.searchTerm) {
        // For client-side filtering
        this.updatePaginationConfig({
          currentPage: this.paginationConfig.currentPage + 1,
        });
        this.updateCurrentPageData();
      } else {
        // For server-side pagination
        this.loadNewsPage(this.paginationConfig.currentPage + 1);
      }
    }
  }

  /**
   * Handle previous page navigation
   */
  private handlePreviousPage(): void {
    if (this.paginationConfig.hasPrevious) {
      if (this.searchTerm) {
        // For client-side filtering
        this.updatePaginationConfig({
          currentPage: this.paginationConfig.currentPage - 1,
        });
        this.updateCurrentPageData();
      } else {
        // For server-side pagination
        this.loadNewsPage(this.paginationConfig.currentPage - 1);
      }
    }
  }

  /**
   * Handle go to specific page
   */
  private handleGoToPage(page: number): void {
    if (
      page !== this.paginationConfig.currentPage &&
      page >= 1 &&
      page <= this.paginationConfig.totalPages
    ) {
      if (this.searchTerm) {
        // For client-side filtering
        this.updatePaginationConfig({
          currentPage: page,
        });
        this.updateCurrentPageData();
      } else {
        // For server-side pagination
        this.loadNewsPage(page);
      }
    }
  }

  /**
   * Set meta tags for SEO
   */
  setMetaTags(): void {
    const title =
      this.en === 'en'
        ? 'SWA | News Stream'
        : 'الهيئة السعودية للمياه | تدفق الأخبار';
    const description = this.en === 'en' ? 'News Feed' : 'تغذية الأخبار';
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
          ? 'Saudi Water Authority, SWA, News Feed, News Stream'
          : 'الهيئة السعودية للمياه, SWA, تغذية الأخبار, تدفق الأخبار',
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

  /**
   * Update the data for the current page when using client-side filtering
   */
  updateCurrentPageData(): void {
    const startIndex =
      (this.paginationConfig.currentPage - 1) * this.itemsPerPage;
    const endIndex = Math.min(
      startIndex + this.itemsPerPage,
      this.filteredNews.length,
    );
    this.paginatedCards = this.filteredNews.slice(startIndex, endIndex);

    // Update pagination configuration based on filtered data
    this.updatePaginationConfig({
      totalCount: this.filteredNews.length,
      totalPages: Math.ceil(this.filteredNews.length / this.itemsPerPage),
      hasPrevious: this.paginationConfig.currentPage > 1,
      hasNext:
        this.paginationConfig.currentPage <
        Math.ceil(this.filteredNews.length / this.itemsPerPage),
    });
  }

  /**
   * Handle search input - filter news client-side
   */
  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;

    // Check if input element is null or undefined
    if (!inputElement || !inputElement.value) {
      this.loadNewsPage(1);
      return;
    }

    this.searchTerm = inputElement.value || '';

    // If search term is empty, restore original list and reset pagination
    if (!this.searchTerm.trim()) {
      this.searchTerm = '';
      this.filteredNews = [...this.allNews];
      this.updatePaginationConfig({ currentPage: 1 });
      this.updateCurrentPageData();
      return;
    }

    // Filter news based on search term
    const searchTermLower = this.searchTerm.toLowerCase();
    this.filteredNews = this.allNews.filter(
      (item) =>
        item.newsAr.title?.toLowerCase().includes(searchTermLower) ||
        item.newsEn.title?.toLowerCase().includes(searchTermLower),
    );

    // Reset to first page of filtered results
    this.updatePaginationConfig({ currentPage: 1 });
    this.updateCurrentPageData();
  }

  /**
   * Sort news data client-side
   */
  sortData(): void {
    const sortOrder = this.filter.value.sort;

    if (!sortOrder && this.selectedOrder !== null) {
      this.loadNewsPage(1);
    }

    // Return if no change in sort order
    if (this.selectedOrder === sortOrder) return;
    this.selectedOrder = sortOrder;

    // Determine which array to sort (filtered or all)
    let dataToSort = this.searchTerm ? this.filteredNews : this.paginatedCards;

    // Create a new array to trigger change detection
    let sorted = [...dataToSort];

    // Perform sorting
    if (this.selectedOrder === 'Ascending') {
      sorted.sort((a, b) => {
        // Handle dates safely
        const dateA = a.newsDate ? new Date(a.newsDate).getTime() : 0;
        const dateB = b.newsDate ? new Date(b.newsDate).getTime() : 0;
        return dateA - dateB;
      });
    } else if (this.selectedOrder === 'Descending') {
      sorted.sort((a, b) => {
        // Handle dates safely
        const dateA = a.newsDate ? new Date(a.newsDate).getTime() : 0;
        const dateB = b.newsDate ? new Date(b.newsDate).getTime() : 0;
        return dateB - dateA;
      });
    }

    // Update the appropriate array
    if (this.searchTerm) {
      this.filteredNews = sorted;
      this.updateCurrentPageData();
    } else {
      this.paginatedCards = sorted;
    }
  }

  // Legacy methods - can be removed after template is updated
  /**
   * @deprecated Use onPageChange instead
   */
  goToPage(page: number): void {
    this.handleGoToPage(page);
  }

  /**
   * @deprecated Use onPageChange instead
   */
  prevPage(): void {
    this.handlePreviousPage();
  }

  /**
   * @deprecated Use onPageChange instead
   */
  nextPage(): void {
    this.handleNextPage();
  }

  /**
   * @deprecated Use paginationConfig instead
   */
  get startItem(): number {
    return this.paginationConfig.totalCount === 0
      ? 0
      : (this.paginationConfig.currentPage - 1) * this.itemsPerPage + 1;
  }

  /**
   * @deprecated Use paginationConfig instead
   */
  get endItem(): number {
    return Math.min(
      this.startItem + this.itemsPerPage - 1,
      this.paginationConfig.totalCount,
    );
  }

  /**
   * @deprecated Use paginationConfig.hasPrevious instead
   */
  get hasPreviousPage(): boolean {
    return this.paginationConfig.hasPrevious;
  }

  /**
   * @deprecated Use paginationConfig.hasNext instead
   */
  get hasNextPage(): boolean {
    return this.paginationConfig.hasNext;
  }
}
