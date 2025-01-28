import { Injectable } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MapService {
  private L: any;
  private loadPromise: Promise<void> | null = null;

  constructor(private http: HttpClient) {}

  async loadLeaflet(): Promise<void> {
    if (!this.loadPromise) {
      this.loadPromise = new Promise<void>(async (resolve) => {
        if (!this.L) {
          const L = await import('leaflet');
          this.L = L.default;
        }
        resolve();
      });
    }
    return this.loadPromise;
  }

  isLeafletLoaded(): boolean {
    return !!this.L;
  }

  getLeaflet(): any {
    return this.L;
  }

  // Get location details using reverse geocoding by coordinates
  getLocationDetails(lon: number, lat: number, language: string): Promise<any> {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=${language}`;
    return this.http.get(url).toPromise();
  }
  // Get location details using reverse geocoding by coordinates
  getLocationDetailsNew(lon: number, lat: number, language: string): Observable<any> {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=${language}`;
    return this.http.get(url);
  }

  // Search location by name (forward geocoding)
  searchLocation(query: string, language: string): Promise<any> {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
      query,
    )}&accept-language=${language}&addressdetails=1&limit=5`;
    return this.http.get(url).toPromise();
  }
}
