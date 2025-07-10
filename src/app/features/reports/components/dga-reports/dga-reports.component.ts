//dga-reports
import { Component, OnInit } from '@angular/core';
// import { FooterComponent } from '../footer/footer.component';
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
import { ReportsService } from '../../services/reports.service';

@Component({
  selector: 'app-dga-reports',
  templateUrl: './dga-reports.component.html',
  styleUrls: ['./dga-reports.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, DgaPageContainerComponent, DgaToggleButtonGroupComponent, SearchInputComponent, DgaReportsCardComponent, FormsModule, ReactiveFormsModule, AiDialogComponent]
})
export class DgaReportsComponent implements OnInit {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;

  currentPage: number = 1;
  itemsPerPage: number = 9;
  totalPages!: number;
  paginatedCards: any[] = [];
  filteredCards: any[] = [];
  pages: number[] = [];
  showDotsBefore: boolean = false;
  showDotsAfter: boolean = false;
  selectedCategory: string = 'All';
  hideAnnualReports = true;
  searchTerm: string = '';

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
    }, {
      value: this.en === 'en' ? 'Guides' : 'الإرشادات',
      label: this.en === 'en' ? 'Guides' : 'الإرشادات',
    },
  ];
  // categories!: Category[];
  // cardData!: ReportsData[];
  cardData = this.reportsService.cardData
  constructor(
    private metaService: Meta,
    private titleService: Title,
    private urlService: UrlService,
    private fb: FormBuilder,
    private reportsService: ReportsService

  ) {

  }

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
      // link: { path: '/home', fragment: 'aboutSWASection' },
    },
  ];
  pageName: ILocalizedItem = {
    en: 'Saudi Water Authority Reports',
    ar: 'تقارير قطاع المياه',
  };

  handleAiDialogRequest(data: { report: any, event: MouseEvent }): void {
    console.log("Received");
    this.currentReport = data.report;
    this.isAiDialogOpen = true;

    document.body.style.overflow = 'hidden';
  }

  // Handle closing AI dialog
  closeAiDialog(): void {
    this.isAiDialogOpen = false;
    this.currentReport = null;

    document.body.style.overflow = 'auto';
  }

  ngOnInit(): void {
    this.cardData.sort((a, b) => parseInt(b.date) - parseInt(a.date));

    this.filteredCards = this.cardData;
    this.totalPages = Math.ceil(this.filteredCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();
    this.setMetaTags();
  }

  setTitleColor(card: any): string {
    if (
      card.title.trim() ===
      (this.en === 'ar' ? 'التقارير المتخصصة' : 'Specialized Reports')
    ) {
      return '#1971E5'; // اللون الأزرق للتقارير المتخصصة
    } else if (
      card.title.trim() ===
      (this.en === 'ar' ? 'الأوراق البحثية' : 'Research Papers')
    ) {
      return '#1AD9C7'; // اللون المناسب للأوراق البحثية
    } else if (card.title.trim() === (this.en === 'ar' ? 'أخرىٰ' : 'Other')) {
      return '#5FC8FF'; // اللون المناسب للأخرى
    } else {
      return '#000000'; // اللون الافتراضي (الأسود)
    }
  }

  getIconColor(card: any): string {
    const color = this.setTitleColor(card);
    if (color === '#1971E5') {
      return 'invert(42%) sepia(63%) saturate(4263%) hue-rotate(192deg) brightness(100%) contrast(94%)'; // لون أزرق
    } else if (color === '#1AD9C7') {
      return 'invert(76%) sepia(27%) saturate(670%) hue-rotate(131deg) brightness(96%) contrast(94%)'; // لون سماوي
    } else if (color === '#214659') {
      return 'invert(14%) sepia(12%) saturate(437%) hue-rotate(153deg) brightness(98%) contrast(95%)'; // لون رمادي
    } else {
      return ''; // فلتر افتراضي (بدون تغيير)
    }
  }

  getIconBgColor(card: any): string {
    const color = this.setTitleColor(card);
    if (color === '#1971E5') {
      return '#E8F1FC'; // لون أزرق
    } else if (color === '#1AD9C7') {
      return '#E8FBF9'; // لون سماوي
    } else if (color === '#5FC8FF') {
      return '#E8FBF9'; // لون رمادي
    } else {
      return ''; // فلتر افتراضي (بدون تغيير)
    }
  }

  // فلترة البطاقات بناءً على الفئة المختارة
  filterCards(): void {
    if (
      this.selectedCategory.toLowerCase() ===
      (this.en == 'ar' ? 'الكل' : 'All').toLowerCase()
    ) {
      this.paginatedCards = this.cardData; // عرض جميع البطاقات
    } else {
      this.paginatedCards = this.cardData.filter((card) => {
        return (
          card.title.trim().toLowerCase() ===
          this.selectedCategory.trim().toLowerCase()
        );
      });
    }

    this.totalPages = Math.ceil(this.paginatedCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();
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

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.currentPage = 1; // Reset to first page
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

    this.totalPages = Math.ceil(this.filteredCards.length / this.itemsPerPage);
    this.updatePagination();
    this.updateDisplayedCards();

  }

  toggleAnnualReports() {
    this.hideAnnualReports = !this.hideAnnualReports;
  }

  downloadPDF(fileUrl: string): void {
    window.open(fileUrl, '_blank'); // تحميل ملف PDF في نافذة جديدة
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
  //fix it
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

  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.searchTerm = inputElement?.value || '';
    this.form.get('search')?.setValue(this.searchTerm);

    this.currentPage = 1; // Reset to first page
    this.applyFilters();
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


  setMetaTags() {
    const title =
      this.en === 'en'
        ? 'SWA | Reports'
        : 'الهيئة السعودية للمياه | تقارير قطاع المياه';
    const description = this.en === 'en' ? 'Reports' : 'تقارير قطاع المياه';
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
          ? 'Saudi Water Authority, SWA, Reports'
          : 'الهيئة السعودية للمياه, SWA, تقارير',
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
  ngOnDestroy(): void {
    // Ensure scrolling is re-enabled when component is destroyed
    if (this.isAiDialogOpen) {
      document.body.style.overflow = 'auto';
    }
  }
}
