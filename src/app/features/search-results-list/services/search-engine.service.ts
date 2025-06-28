import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface SearchResult {
  route: string;
  title: string;
  description: string;
  snippet: string;

}

@Injectable({
  providedIn: 'root'
})
export class SearchEngineService {
  private baseUrl = environment.searchUrl;

  constructor(private http: HttpClient) { }

  search(term: string): Observable<SearchResult[]> {
    // console.log(`/api/search?term=${encodeURIComponent(term)}`);
    return this.http.get<SearchResult[]>(`${this.baseUrl}/api/search?term=${encodeURIComponent(term)}`);
  }
}
