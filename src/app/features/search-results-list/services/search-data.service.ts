import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchDataService {
  private searchResultsSource = new BehaviorSubject<any>(null);
  searchResults$ = this.searchResultsSource.asObservable();

  setSearchResults(results: any) {
    this.searchResultsSource.next(results);
  }
}
