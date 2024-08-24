import { Injectable } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class MapService {
  private L: any;
  private loadPromise: Promise<void> | null = null;

  constructor() {}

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
}
