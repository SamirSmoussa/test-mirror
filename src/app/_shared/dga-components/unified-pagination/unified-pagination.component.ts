import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PaginationConfig {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  itemsPerPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
  language?: 'en' | 'ar';
  showPageInfo?: boolean;
  maxVisiblePages?: number;
}

export interface PaginationEvent {
  page: number;
  action: 'next' | 'previous' | 'goto';
}

@Component({
  selector: 'app-unified-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Pagination -->
    <div class="bg-white z-50 mt-10 overflow-hidden" *ngIf="config.totalPages > 0">
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center items-start gap-4 px-2">

        <!-- Page Information -->
        <div
          *ngIf="config.showPageInfo !== false"
          class="text-[#B2B2B2] text-sm sm:text-[16px] font-medium order-2 sm:order-1">
          {{ config.language === "ar" ? "إظهار" : "Showing" }} {{ startItem }}
          {{ config.language === "ar" ? "إلى" : "to" }} {{ endItem }}
          {{ config.language === "ar" ? "من" : "of" }} {{ config.totalCount }}
          {{ config.language === "ar" ? "ملف" : "items" }}
        </div>

        <!-- Pagination Controls -->
        <div class="flex justify-center items-center order-1 sm:order-2 w-full sm:w-auto">

          <!-- Mobile View (hidden on md+) -->
          <div class="flex md:hidden items-center gap-1 w-full justify-center max-w-full overflow-x-auto">

            <!-- Previous Button -->
            <button
              (click)="onPrevious()"
              class="px-3 py-2 hover:bg-gray-200 text-black disabled:text-gray-400 disabled:cursor-not-allowed rounded border border-transparent focus:border-black flex-shrink-0 min-w-[44px] text-center transition-all duration-200"
              [disabled]="!config.hasPrevious"
              [attr.aria-label]="config.language === 'ar' ? 'الصفحة السابقة' : 'Previous page'">
              &lt;
            </button>

            <!-- Current page and nearby pages only -->
            <ng-container *ngIf="config.currentPage > 1">
              <button
                (click)="onGoToPage(config.currentPage - 1)"
                class="px-3 py-2 hover:bg-gray-200 text-black transition-all duration-300 rounded relative border border-transparent focus:border-black flex-shrink-0 min-w-[44px] text-center">
                {{ config.currentPage - 1 }}
              </button>
            </ng-container>

            <!-- Current Page -->
            <button
              class="px-3 py-2 text-black transition-all duration-300 rounded relative border border-transparent font-semibold flex-shrink-0 min-w-[44px] text-center bg-gray-100"
              [attr.aria-current]="'page'"
              [attr.aria-label]="(config.language === 'ar' ? 'الصفحة الحالية' : 'Current page') + ' ' + config.currentPage">
              {{ config.currentPage }}
              <span class="absolute bottom-0 left-0 right-0 h-[4px] rounded-full w-[80%] mx-auto bg-[var(--dga-primary-btn-color)]"></span>
            </button>

            <ng-container *ngIf="config.currentPage < config.totalPages">
              <button
                (click)="onGoToPage(config.currentPage + 1)"
                class="px-3 py-2 hover:bg-gray-200 text-black transition-all duration-300 rounded relative border border-transparent focus:border-black flex-shrink-0 min-w-[44px] text-center">
                {{ config.currentPage + 1 }}
              </button>
            </ng-container>

            <!-- Last Page (if not adjacent) -->
            <ng-container *ngIf="config.totalPages > 1 && config.currentPage < config.totalPages - 1">
              <!-- <span *ngIf="config.currentPage < config.totalPages - 1" class="px-2 text-gray-400">...</span> -->
              <button
                (click)="onGoToPage(config.totalPages)"
                class="px-3 py-2 hover:bg-gray-200 text-black transition-all duration-300 rounded relative border border-transparent focus:border-black flex-shrink-0 min-w-[44px] text-center"
                [ngClass]="{ 'font-semibold': config.currentPage === config.totalPages }">
                {{ config.totalPages }}
                <span *ngIf="config.currentPage === config.totalPages"
                  class="absolute bottom-0 left-0 right-0 h-[4px] rounded-full w-[80%] mx-auto bg-[var(--dga-primary-btn-color)]"></span>
              </button>
            </ng-container>

            <!-- Next Button -->
            <button
              (click)="onNext()"
              class="px-3 py-2 hover:bg-gray-200 text-black disabled:text-gray-400 disabled:cursor-not-allowed rounded border border-transparent focus:border-black flex-shrink-0 min-w-[44px] text-center transition-all duration-200"
              [disabled]="!config.hasNext"
              [attr.aria-label]="config.language === 'ar' ? 'الصفحة التالية' : 'Next page'">
              &gt;
            </button>
          </div>

          <!-- Desktop View (hidden on mobile) -->
          <div class="hidden md:flex items-center overflow-x-auto scrollbar-hide max-w-full">

            <!-- Previous Button -->
            <button
              (click)="onPrevious()"
              class="px-2 sm:px-4 py-2 hover:bg-gray-200 text-black disabled:text-gray-400 disabled:cursor-not-allowed rounded border border-transparent focus:border-black flex-shrink-0 min-w-[40px] text-center transition-all duration-200"
              [disabled]="!config.hasPrevious"
              [attr.aria-label]="config.language === 'ar' ? 'الصفحة السابقة' : 'Previous page'">
              &lt;
            </button>

            <!-- First Page -->
            <button
              (click)="onGoToPage(1)"
              class="px-2 sm:px-4 py-2 hover:bg-gray-200 text-black transition-all duration-300 rounded relative border border-transparent focus:border-black flex-shrink-0 min-w-[40px] text-center"
              [ngClass]="{ 'font-semibold': config.currentPage === 1 }"
              [attr.aria-current]="config.currentPage === 1 ? 'page' : null">
              1
              <span *ngIf="config.currentPage === 1"
                class="absolute bottom-0 left-0 right-0 h-[4px] rounded-full w-[80%] mx-auto bg-[var(--dga-primary-btn-color)]"></span>
            </button>

            <!-- Dots (before current) -->
            <button *ngIf="showDotsBefore"
              class="hidden lg:block px-2 sm:px-3 py-2 text-black text-center rounded border border-transparent focus:border-black flex-shrink-0"
              disabled
              aria-hidden="true">
              ...
            </button>

            <!-- Page Numbers -->
            <div class="flex overflow-x-auto scrollbar-hide">
              <button
                *ngFor="let page of visiblePages"
                (click)="onGoToPage(page)"
                class="px-2 sm:px-4 py-2 hover:bg-gray-200 text-black transition-all duration-300 rounded relative border border-transparent focus:border-black flex-shrink-0 min-w-[40px] text-center"
                [ngClass]="{ 'font-semibold': config.currentPage === page }"
                [attr.aria-current]="config.currentPage === page ? 'page' : null">
                {{ page }}
                <span *ngIf="config.currentPage === page"
                  class="absolute bottom-0 left-0 right-0 h-[4px] rounded-full w-[80%] mx-auto bg-[var(--dga-primary-btn-color)]"></span>
              </button>
            </div>

            <!-- Dots (after current) -->
            <span *ngIf="showDotsAfter"
              class="hidden lg:block px-2 sm:px-4 py-2 text-black text-center flex-shrink-0 min-w-[40px]"
              aria-hidden="true">
              ...
            </span>

            <!-- Last Page -->
            <button
              *ngIf="config.totalPages > 1"
              (click)="onGoToPage(config.totalPages)"
              class="px-2 sm:px-4 py-2 hover:bg-gray-200 text-black transition-all duration-300 rounded relative border border-transparent focus:border-black flex-shrink-0 min-w-[40px] text-center"
              [ngClass]="{ 'font-semibold': config.currentPage === config.totalPages }"
              [attr.aria-current]="config.currentPage === config.totalPages ? 'page' : null">
              {{ config.totalPages }}
              <span *ngIf="config.currentPage === config.totalPages"
                class="absolute bottom-0 left-0 right-0 h-[4px] rounded-full w-[80%] mx-auto bg-[var(--dga-primary-btn-color)]"></span>
            </button>

            <!-- Next Button -->
            <button
              (click)="onNext()"
              class="px-2 sm:px-4 py-2 hover:bg-gray-200 text-black disabled:text-gray-400 disabled:cursor-not-allowed rounded border border-transparent focus:border-black flex-shrink-0 min-w-[40px] text-center transition-all duration-200"
              [disabled]="!config.hasNext"
              [attr.aria-label]="config.language === 'ar' ? 'الصفحة التالية' : 'Next page'">
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Hide scrollbar for Chrome, Safari and Opera */
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }

    /* Hide scrollbar for IE, Edge and Firefox */
    .scrollbar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    /* Mobile responsive improvements */
    @media (max-width: 767px) {
      .min-w-\\[44px\\] {
        min-width: 44px;
        min-height: 44px;
      }

      .gap-1 {
        gap: 0.25rem;
      }
    }

    /* Tablet improvements */
    @media (min-width: 768px) and (max-width: 1023px) {
      .hidden.lg\\:block {
        display: block !important;
      }
    }

    /* Extra responsive breakpoint */
    @media (min-width: 1024px) {
      .lg\\:block {
        display: block !important;
      }
    }

    /* Touch device improvements */
    @media (hover: none) and (pointer: coarse) {
      button {
        min-height: 44px;
        min-width: 44px;
      }
    }

    /* Focus improvements */
    button:focus-visible {
      outline: 2px solid #3b82f6;
      outline-offset: 2px;
    }

    /* Prevent layout shift */
    .pagination-container {
      min-height: 40px;
    }

    /* RTL support */
    [dir="rtl"] button {
      direction: rtl;
    }
  `]
})
export class UnifiedPaginationComponent implements OnChanges {
  @Input() config: PaginationConfig = {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    itemsPerPage: 10,
    hasNext: false,
    hasPrevious: false,
    language: 'en',
    showPageInfo: true,
    maxVisiblePages: 5
  };

  @Output() pageChange = new EventEmitter<PaginationEvent>();

  // Computed properties
  visiblePages: number[] = [];
  showDotsBefore: boolean = false;
  showDotsAfter: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['config']) {
      this.updatePaginationDisplay();
    }
  }

  /**
   * Calculate starting item number for pagination display
   */
  get startItem(): number {
    return this.config.totalCount === 0 ? 0 : (this.config.currentPage - 1) * this.config.itemsPerPage + 1;
  }

  /**
   * Calculate ending item number for pagination display
   */
  get endItem(): number {
    return Math.min(this.startItem + this.config.itemsPerPage - 1, this.config.totalCount);
  }

  /**
   * Update the displayed page numbers
   */
  private updatePaginationDisplay(): void {
    this.visiblePages = [];
    const maxVisible = this.config.maxVisiblePages || 5;
    const half = Math.floor(maxVisible / 2);

    let startPage = Math.max(2, this.config.currentPage - half);
    let endPage = Math.min(this.config.totalPages - 1, this.config.currentPage + half);

    // Adjust for edge cases
    if (this.config.currentPage <= half + 1) {
      endPage = Math.min(this.config.totalPages - 1, maxVisible);
    }

    if (this.config.currentPage > this.config.totalPages - half) {
      startPage = Math.max(2, this.config.totalPages - maxVisible + 1);
    }

    // Generate page array (excluding first and last page)
    for (let i = startPage; i <= endPage; i++) {
      if (i !== 1 && i !== this.config.totalPages) {
        this.visiblePages.push(i);
      }
    }

    this.showDotsBefore = startPage > 2;
    this.showDotsAfter = endPage < this.config.totalPages - 1;
  }

  /**
   * Handle previous page navigation
   */
  onPrevious(): void {
    if (this.config.hasPrevious) {
      this.pageChange.emit({
        page: this.config.currentPage - 1,
        action: 'previous'
      });
    }
  }

  /**
   * Handle next page navigation
   */
  onNext(): void {
    if (this.config.hasNext) {
      this.pageChange.emit({
        page: this.config.currentPage + 1,
        action: 'next'
      });
    }
  }

  /**
   * Handle go to specific page
   */
  onGoToPage(page: number): void {
    if (page !== this.config.currentPage && page >= 1 && page <= this.config.totalPages) {
      this.pageChange.emit({
        page: page,
        action: 'goto'
      });
    }
  }
}
