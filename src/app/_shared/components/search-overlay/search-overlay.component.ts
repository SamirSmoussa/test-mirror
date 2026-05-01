import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NewsItem, NewsService } from '../../../features/news/services/news.service';

import { SearchInputComponent } from '../../_forms/search-input/search-input.component';
import { DgaButtonComponent } from '../../dga-components/dga-button/dga-button.component';
import { NavbarToggleService } from '../../_services/navbar-toggle.service';
import { SearchEngineService, SearchResult } from '../../../features/search-results-list/services/search-engine.service';
import { debounceTime, distinctUntilChanged, switchMap, catchError } from 'rxjs/operators';
import { of, Subject } from 'rxjs';

// export interface NewsSearchProps {
//   id: number;
//   shortTitle: string;
//   shortTitleAr: string;
//   title: string;
//   titleAr: string;
//   //imageUrl: string;
//   //contentImageUrl: string;
//   //location: string;
//   //dateEn: string;
//   //date: string;
//   //readTime: string;
//   content: string;
//   contentAr: string;
// }

@Component({
  standalone: true,
  selector: 'app-search-overlay',
  templateUrl: './search-overlay.component.html',
  styleUrls: ['./search-overlay.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    SearchInputComponent,
    DgaButtonComponent,
    ReactiveFormsModule,
  ],
})
export class SearchOverlayComponent {
  @ViewChild('searchInput') searchInput!: ElementRef;
  @Output() closeOverlay = new EventEmitter<void>();
  en = $localize`:@@en:en`;
  isOpen!: boolean;
  currentLang!: string;
  searchText: string | null | undefined = null;
  apiResult: SearchResult[] = [];
  dynamicSuggestions: SearchResult[] = [];
  form = this.fb.group({
    search: [''],
  });

  Suggestions = [
    { title: 'About the authority', titleAr: 'عن الهيئة', route: '/about-us' },
    { title: 'All Services', titleAr: 'جميع الخدمات', route: '/services' },

    {
      title: 'Authority and society',
      titleAr: 'الهيئة والمجتمع',
      route: '/community-page',
    },
    {
      title: 'Contact Us',
      titleAr: 'اتصل بنا',
      route: '/communication-channels',
    },
  ];
  // searchResults: SearchResult[] = []; // To optimise the search
  // searchTerms = new Subject<string>();

  constructor(
    private elRef: ElementRef,
    private router: Router,
    private fb: FormBuilder,
    private NavbarToggle: NavbarToggleService,
    private searchEngineService: SearchEngineService
  ) {
    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      ) || 'ar';

    this.NavbarToggle.isOpen.subscribe((isOpen) => {
      this.isOpen = isOpen;
    });

    this.setupSearchSubscription();
  }

  setupSearchSubscription() {
    this.form.get('search')?.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term: string | null) => {
        if (!term || term.trim().length < 2) {
          return of([]);
        }
        return this.searchEngineService.search(term).pipe(
          catchError(() => of([]))
        );
      })
    ).subscribe((results: SearchResult[]) => {
      this.dynamicSuggestions = results;
    });
  }

  onSuggestionClick(suggestion: SearchResult) {
    this.close();
    // Navigate to search results page with the suggestion title as the search term
    // Or if the suggestion has a specific route, we could use that, but requirements say "take him to the search result page"
    this.router.navigate(['/search'], {
      queryParams: { term: suggestion.title },
    });
    this.form.patchValue({ search: '' });
    this.dynamicSuggestions = [];
  }

  open() {
    this.NavbarToggle.toggle(true);

    this.isOpen = this.NavbarToggle.getValue();
  }

  close() {
    this.NavbarToggle.isOpen.subscribe((isOpen) => {
      this.isOpen = isOpen;
    });
    // this.isOpen = false || this.NavbarToggle.getValue();
    this.NavbarToggle.toggle(false);
    this.dynamicSuggestions = [];
    this.closeOverlay.emit();
  }

  private focusInput() {
    if (this.isOpen && this.searchInput?.nativeElement) {
      this.searchInput.nativeElement.focus();
    }
  }

  //Subscribes to the searchEngineService
  search() {
    this.searchText = this.form.value.search;
    // const mockSearchText=this.searchText.toString();
    if (this.searchText !== null && this.searchText !== undefined && this.searchText.trim() !== '') {
      //Not used anymore
      // this.searchEngineService.search(this.searchText).subscribe({
      //   next: (results) => {
      //     this.apiResult= results;
      //     // console.log('Search results: in overlay');
      //     // console.log(mockSearchText);
      //     this.searchDataService.setSearchResults({query: mockSearchText, res: this.apiResult});
      //     this.close(); //Uncomment this
      //     this.router.navigate(['/','search-results']);// Uncomment this
      //   },
      //   error: (error) => {
      //     console.error('Error fetching search results:', error);
      //   }
      // });
      this.close();
      this.router.navigate(['/search'], {
        queryParams: { term: this.searchText },
      });
      this.form.patchValue({ search: '' });
      this.searchText = '';
      this.dynamicSuggestions = [];
    }
  }

  suggestionRoute(route: string): void {
    this.close();
    this.router.navigate([route]);
  }
}
