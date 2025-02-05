import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  HostListener,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { debounceTime, Subject } from 'rxjs';

export interface SearchResult {
  id: string | number;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  value?: any;
}

@Component({
  selector: 'app-search-dropdown',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-dropdown.component.html',
})
export class SearchDropdown {
  en = $localize`:@@en:en`;

  @Input() placeholder = 'Search...';
  @Input() minChars = 2;
  @Input() debounceTime = 300;
  @Input() loading = false;
  @Input() results: SearchResult[] = [];
  @Input() noResultsMessage = 'No results found';
  @Input() disabled = false;

  @Output() search = new EventEmitter<string>();
  @Output() resultSelect = new EventEmitter<SearchResult>();
  @Output() clear = new EventEmitter<void>();

  @ViewChild('searchInput') searchInput!: ElementRef;

  isOpen = false;
  searchTerm = '';
  highlightedIndex = -1;
  private searchSubject = new Subject<string>();

  constructor(private cdr: ChangeDetectorRef) {
    // Setup debounced search
    this.searchSubject.pipe(debounceTime(this.debounceTime)).subscribe((term) => {
      if (term.length >= this.minChars) {
        this.search.emit(term);
      }
    });
  }

  onInputChange(hasOptions: boolean = false): void {
    if (this.searchTerm.length >= this.minChars) {
      !hasOptions && this.searchSubject.next(this.searchTerm);
      this.isOpen = true;
    } else {
      this.isOpen = false;
      this.results = [];
      if (this.searchTerm.length === 0) {
        this.clear.emit();
      }
    }
  }

  onResultClick(result: SearchResult): void {
    this.resultSelect.emit(result);
    // this.closeDropdown();
    // this.searchTerm = '';
    this.cdr.detectChanges();
  }

  closeDropdown(): void {
    this.isOpen = false;
    this.highlightedIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const clickedInside = this.searchInput.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.closeDropdown();
    } else {
      this.onInputChange(true);
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    if (this.disabled) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.isOpen) {
          this.isOpen = true;
        }
        this.highlightedIndex = Math.min(this.highlightedIndex + 1, this.results.length - 1);
        break;

      case 'ArrowUp':
        event.preventDefault();
        this.highlightedIndex = Math.max(this.highlightedIndex - 1, -1);
        break;

      case 'Enter':
        event.preventDefault();
        if (this.highlightedIndex >= 0 && this.results[this.highlightedIndex]) {
          this.onResultClick(this.results[this.highlightedIndex]);
        }
        break;

      case 'Escape':
        this.closeDropdown();
        break;
    }
  }

  clearSearch(event: Event): void {
    event.stopPropagation();
    this.searchTerm = '';
    this.results = [];
    this.closeDropdown();
    this.clear.emit();
    this.searchInput.nativeElement.focus();
  }
}
