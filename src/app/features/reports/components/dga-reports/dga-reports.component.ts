//dga-reports
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { UrlService } from '../../../../core/services/url.service';
import { IPreviousRoutes } from '../../../../_shared/components/page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { DgaToggleButtonGroupComponent } from "../../../../_shared/dga-components/dga-toggle-button-group/dga-toggle-button-group.component";
import { SearchInputComponent } from "../../../../_shared/_forms/search-input/search-input.component";
import { DgaReportsCardComponent } from "../../../../_shared/dga-components/dga-reports-card/dga-reports-card.component";
import { AiDialogComponent } from "../../../../_shared/dga-components/ai-dialog/ai-dialog.component";
import { UnifiedPaginationComponent, PaginationConfig, PaginationEvent } from '../../../../_shared/dga-components/unified-pagination/unified-pagination.component';
import { ReportsService } from '../../services/reports.service';

@Component({
  selector: 'app-dga-reports',
  templateUrl: './dga-reports.component.html',
  styleUrls: ['./dga-reports.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DgaPageContainerComponent,
    DgaToggleButtonGroupComponent,
    SearchInputComponent,
    DgaReportsCardComponent,
    FormsModule,
    ReactiveFormsModule,
    AiDialogComponent,
    UnifiedPaginationComponent
  ]
})
export class DgaReportsComponent implements OnInit, OnDestroy {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

  // Data arrays
  cardData = this.reportsService.cardData;
  paginatedCards: any[] = [];
  filteredCards: any[] = [];

  // Filters and search
  selectedCategory: string = 'All';
  hideAnnualReports = true;
  searchTerm: string = '';
  itemsPerPage: number = 9;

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
    maxVisiblePages: 5
  };

  // Dialog state
  isAiDialogOpen = false;
  currentReport: any = null;

  form = this.fb.group({
    search: [''],
  });

  // الفئات المتاحة
  categories = [
    {
      value: 'All',
      label: this.en === 'en' ? 'All' : 'الكل',
    },
    {
      value: this.en === 'en' ? 'Annual Reports' : 'التقارير السنوية',
      label: this.en === 'en' ? 'Annual Reports' : 'التقارير السنوية',
    },
    {
      value: this.en === 'en' ? 'Specialized Reports' : 'التقارير المتخصصة',
      label: this.en === 'en' ? 'Specialized Reports' : 'التقارير المتخصصة',
    },
    {
      value: this.en === 'en' ? 'Research Papers' : 'الأوراق البحثية',
      label: this.en === 'en' ? 'Research Papers' : 'الأوراق البحثية',
    }
  ];

  constructor(
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,
    private reportsService: ReportsService
  ) {
    // Set pagination language based on current language
    this.paginationConfig.language = this.en === 'en' ? 'en' : 'ar';
  }

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Research papers and reports',
    ar: 'الأوراق البحثية والتقارير',
  };

  ngOnInit(): void {
    this.cardData.sort((a, b) => parseInt(b.date) - parseInt(a.date));
    this.filteredCards = this.cardData;
    this.updatePaginationConfig();
    this.updateDisplayedCards();
    this.setMetaTags();
  }

  ngOnDestroy(): void {
    // Ensure scrolling is re-enabled when component is destroyed
    if (this.isAiDialogOpen) {
      document.body.style.overflow = 'auto';
    }
  }

  /**
   * Update pagination configuration
   */
  private updatePaginationConfig(): void {
    const totalPages = Math.ceil(this.filteredCards.length / this.itemsPerPage);

    this.paginationConfig = {
      ...this.paginationConfig,
      totalPages: totalPages,
      totalCount: this.filteredCards.length,
      hasNext: this.paginationConfig.currentPage < totalPages,
      hasPrevious: this.paginationConfig.currentPage > 1
    };
  }

  /**
   * Handle pagination events from UnifiedPaginationComponent
   */
  onPageChange(event: PaginationEvent): void {
    console.log('Page change event:', event);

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
      this.paginationConfig.currentPage++;
      this.updatePaginationConfig();
      this.updateDisplayedCards();
    }
  }

  /**
   * Handle previous page navigation
   */
  private handlePreviousPage(): void {
    if (this.paginationConfig.hasPrevious) {
      this.paginationConfig.currentPage--;
      this.updatePaginationConfig();
      this.updateDisplayedCards();
    }
  }

  /**
   * Handle go to specific page
   */
  private handleGoToPage(page: number): void {
    if (page !== this.paginationConfig.currentPage && page >= 1 && page <= this.paginationConfig.totalPages) {
      this.paginationConfig.currentPage = page;
      this.updatePaginationConfig();
      this.updateDisplayedCards();
    }
  }

  handleAiDialogRequest(data: { report: any, event: MouseEvent }): void {
    console.log("Received");
    this.currentReport = data.report;
    this.isAiDialogOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeAiDialog(): void {
    this.isAiDialogOpen = false;
    this.currentReport = null;
    document.body.style.overflow = 'auto';
  }

  setTitleColor(card: any): string {
    if (
      card.title.trim() ===
      (this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports')
    ) {
      return '#1971E5';
    } else if (
      card.title.trim() ===
      (this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers')
    ) {
      return '#1AD9C7';
    } else if (card.title.trim() === (this.en === 'ar' ? 'أخرىٰ' : 'Other')) {
      return '#5FC8FF';
    } else {
      return '#000000';
    }
  }

  getIconColor(card: any): string {
    const color = this.setTitleColor(card);
    if (color === '#1971E5') {
      return 'invert(42%) sepia(63%) saturate(4263%) hue-rotate(192deg) brightness(100%) contrast(94%)';
    } else if (color === '#1AD9C7') {
      return 'invert(76%) sepia(27%) saturate(670%) hue-rotate(131deg) brightness(96%) contrast(94%)';
    } else if (color === '#214659') {
      return 'invert(14%) sepia(12%) saturate(437%) hue-rotate(153deg) brightness(98%) contrast(95%)';
    } else {
      return '';
    }
  }

  getIconBgColor(card: any): string {
    const color = this.setTitleColor(card);
    if (color === '#1971E5') {
      return '#E8F1FC';
    } else if (color === '#1AD9C7') {
      return '#E8FBF9';
    } else if (color === '#5FC8FF') {
      return '#E8FBF9';
    } else {
      return '';
    }
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.paginationConfig.currentPage = 1; // Reset to first page
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredCards = this.cardData.filter((card) => {
      const matchesCategory =
        this.selectedCategory === 'الكل' ||
        this.selectedCategory === 'All' ||
        card.title.trim() === this.selectedCategory;
      const matchesSearchTerm =
        !this.searchTerm ||
        card.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        card.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesCategory && matchesSearchTerm;
    });

    this.updatePaginationConfig();
    this.updateDisplayedCards();
  }

  toggleAnnualReports() {
    this.hideAnnualReports = !this.hideAnnualReports;
  }

  downloadPDF(fileUrl: string): void {
    window.open(fileUrl, '_blank');
  }

  getTextColorClass(index: number): string {
    const colorClasses = ['text-[#1971E5]', 'text-[#5FC8FF]', 'text-[#1AD9C7]'];
    return colorClasses[index % 3];
  }

  getBorderColorClass(index: number): string {
    const colorClasses = [
      'border-[#1971E5]',
      'border-[#5FC8FF]',
      'border-[#1AD9C7]',
    ];
    return colorClasses[index % 3];
  }

  getImageSrc(index: number): string {
    const images = [
      '../../assets/images/reports/docs-blue.png',
      '../../assets/images/reports/docs-sky.png',
      '../../assets/images/reports/docs-green.png',
    ];
    return images[index % 3];
  }

  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.searchTerm = inputElement?.value || '';
    this.form.get('search')?.setValue(this.searchTerm);

    this.paginationConfig.currentPage = 1; // Reset to first page
    this.applyFilters();
  }

  updateDisplayedCards(): void {
    const start = (this.paginationConfig.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedCards = this.filteredCards.slice(start, end);
  }

  // دالة لتحويل العناوين إلى الفئة المناسبة باللغة الإنجليزية
  getCategoryTitle(title: string): string {
    if (title.toLowerCase().includes('annual reports')) {
      return 'annual reports';
    } else if (title.toLowerCase().includes('Specialized Reports')) {
      return 'Specialized Reports';
    } else if (title.toLowerCase().includes('Research Papers')) {
      return 'Research Papers';
    } else {
      return 'other';
    }
  }

  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | ' + this.pageName.en
        : 'الهيئة السعودية للمياه | ' + this.pageName.ar;
    const description =
      this.en == 'en' ? this.pageName.en : this.pageName.ar;
    const defaultImage =
      this.urlService.urlWithoutLang + 'assets/images/default_meta_image.png';

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      rel: 'canonical',
      href: this.urlService.fullUrl,
    });

    this.metaService.updateTag({
      name: 'keywords',
      content: title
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
  updatePagination(): void {
    // This method is no longer needed with UnifiedPaginationComponent
    console.warn('updatePagination is deprecated. Use updatePaginationConfig instead.');
  }

  /**
   * @deprecated Use paginationConfig instead
   */
  get startItem(): number {
    return this.paginationConfig.totalCount === 0 ? 0 : (this.paginationConfig.currentPage - 1) * this.itemsPerPage + 1;
  }

  /**
   * @deprecated Use paginationConfig instead
   */
  get endItem(): number {
    return Math.min(
      this.startItem + this.itemsPerPage - 1,
      this.filteredCards.length
    );
  }

  /**
   * @deprecated These properties are no longer needed with UnifiedPaginationComponent
   */
  get currentPage(): number {
    return this.paginationConfig.currentPage;
  }

  get totalPages(): number {
    return this.paginationConfig.totalPages;
  }

  get pages(): number[] {
    console.warn('pages property is deprecated. UnifiedPaginationComponent handles this internally.');
    return [];
  }

  get showDotsBefore(): boolean {
    console.warn('showDotsBefore property is deprecated. UnifiedPaginationComponent handles this internally.');
    return false;
  }

  get showDotsAfter(): boolean {
    console.warn('showDotsAfter property is deprecated. UnifiedPaginationComponent handles this internally.');
    return false;
  }
}