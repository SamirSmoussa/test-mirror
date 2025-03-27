import { Component } from '@angular/core';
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
    RouterModule]
})
export class DgaAllNewsComponent {


  news: NewsItem[] = [];
  en = $localize`:@@en:en`;
  selectedOrder: null | string | undefined = null;

  language: string = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Media Center', ar: 'المركز الاعلامي' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Saudi Water Authority News',
    ar: 'أخبار الهيئة السعودية للمياه',
  };



  currentPage: number = 1;
  itemsPerPage: number = 9;
  totalPages!: number;
  paginatedCards: any[] = [];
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
    this.newsService.getAllNews().subscribe((news) => {
      this.news = news;
    });

    this.filteredCards = this.news;
    this.totalPages = Math.ceil(this.filteredCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();
    this.setMetaTags();
  }


  setMetaTags() {
    const title =
      this.en === 'en' ? 'SWA | News Stream' : 'الهيئة السعودية للمياه | تدفق الأخبار';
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

  updatePagination(): void {
    this.pages = [];
    const half = Math.floor(5 / 2);
    let startPage = Math.max(2, this.currentPage - half);
    let endPage = Math.min(this.totalPages - 1, this.currentPage + half);

    if (this.currentPage <= half + 1) {
      endPage = Math.min(this.totalPages - 1, 5);
    }

    if (this.currentPage > this.totalPages - half) {
      startPage = Math.max(2, this.totalPages - 5 + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      this.pages.push(i);
    }

    this.showDotsBefore = startPage > 2;
    this.showDotsAfter = endPage < this.totalPages - 1;
  }



  updateDisplayedCards(): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedCards = this.filteredCards.slice(start, end);
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePagination();
    this.updateDisplayedCards();
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
      this.updateDisplayedCards();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
      this.updateDisplayedCards();
    }
  }

  get startItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endItem(): number {
    return Math.min(
      this.startItem + this.itemsPerPage - 1,
      this.filteredCards.length
    );
  }


  applyFilters(): void {
    this.filteredCards = this.news.filter((card) => {
      return (
        card.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        card.titleAr.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    });

    this.totalPages = Math.ceil(this.filteredCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();
  }

  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.searchTerm = inputElement?.value || '';
    this.currentPage = 1; // Reset to the first page
    this.applyFilters();
  }

  sortNews() {
    const sortOrder = this.filter.value.sort;

    // If selectedOrder is already applied or is null, set selectedOrder
    if (this.selectedOrder === sortOrder) return;
    this.selectedOrder = sortOrder;

    // Sort based on selectedOrder
    if (this.selectedOrder === 'Descending') {
      this.filteredCards.sort((a, b) => {
        if (a.title > b.title) {
          return -1;
        }
        if (a.title < b.title) {
          return 1;
        }
        return 0;
      });
    } else if (this.selectedOrder === 'Ascending') {
      this.filteredCards.sort((a, b) => {
        if (a.title < b.title) {
          return -1;
        }
        if (a.title > b.title) {
          return 1;
        }
        return 0;
      });
    }
  }

  sortData() {
    const sortOrder = this.filter.value.sort;

    // If selectedOrder is already applied or is null, set selectedOrder
    if (this.selectedOrder === sortOrder) return;
    this.selectedOrder = sortOrder;
    if (this.selectedOrder == 'Ascending') {

      this.filteredCards.sort((a, b) => {
        if (a.dateEn < b.dateEn) {
          return -1;
        }
        if (a.dateEn > b.dateEn) {
          return 1;
        }
        return 0;
      });

    } else if (this.selectedOrder == 'Descending') {

      this.filteredCards.sort((a, b) => {
        if (a.dateEn > b.dateEn) {
          return -1;
        }
        if (a.dateEn < b.dateEn) {
          return 1;
        }
        return 0;
      });

    }

    this.totalPages = Math.ceil(this.filteredCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();

  }


}
