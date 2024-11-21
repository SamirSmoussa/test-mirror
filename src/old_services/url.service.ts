import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, isPlatformServer, PlatformLocation } from '@angular/common';

@Injectable({
  providedIn: 'root' // This makes the service globally available
})
export class UrlService {
  private _fullUrl: string = '';
  private _fullSwitchUrl: string = '';
  private platformLocation:PlatformLocation;

  constructor(@Inject(PLATFORM_ID) private platformId: Object, platformLocation:PlatformLocation) {
    this.platformLocation=platformLocation;
  }

  set fullUrl(url: string) {
    this._fullUrl = this.conditionalEnsureHttps(url);
  }

  // https://example.com/en/Page/etc
  get fullUrl(): string {
    if (isPlatformBrowser(this.platformId)) {
      return this.conditionalEnsureHttps(window.location.href);
    }
    else if(isPlatformServer(this.platformId)){
      // return new URL(this.conditionalEnsureHttps(this.serverUrl));
      // return new URL(this.Url);
      
      const protocol = this.platformLocation.protocol.replace(':', '');
      if(this.platformLocation.hostname.trim.length==0){
        return 'http://localhost:4000/en/';
      }
          const host = this.platformLocation.hostname;
          const port = this.platformLocation.port ? `:${this.platformLocation.port}` : '';
          const path = this.platformLocation.pathname + this.platformLocation.search;
          return '${protocol}://${host}${port}${path}';
        
    }
    return this._fullUrl;
  }

  // https://example.com/
  get urlWithoutLang(): string {
    const url = this.getUrlObject();
    if (!url) return ''; // If no URL has been set, return an empty string
    return this.conditionalEnsureHttps(url.origin) + '/';
  }

  // https://example.com/en/
  get urlWithoutPath(): string {
    const url = this.getUrlObject();
    if (!url) return ''; // If no URL has been set, return an empty string
    const pathSegments = url.pathname.split('/').filter(segment => segment);
    const languageSegment = pathSegments.length > 0 ? pathSegments[0] : '';
    return this.conditionalEnsureHttps(url.origin) + '/' + languageSegment + '/';
  }

  set fullSwitchUrl(url: string) {
    this._fullSwitchUrl = this.conditionalEnsureHttps(url);
  }

  get fullSwitchUrl(): string {
    if (isPlatformBrowser(this.platformId)) {
      // Implement client-side logic for switch URL if necessary
      // This is an example; modify according to your needs
      return this.conditionalEnsureHttps(this.fullUrl.replace('/en/', '/ar/').replace('/ar/', '/en/'));
    }
    return this._fullSwitchUrl;
  }

  private getUrlObject(): URL | null {
    if (isPlatformBrowser(this.platformId)) {
      return new URL(this.conditionalEnsureHttps(window.location.href));
    } 
    //server side logic
    else if(isPlatformServer(this.platformId)){
      // return new URL(this.conditionalEnsureHttps(this.serverUrl));
      // return new URL(this.Url);
      
      const protocol = this.platformLocation.protocol.replace(':', '');
      if(this.platformLocation.hostname.trim.length==0){
        return new URL(this.conditionalEnsureHttps('http://localhost:4000/en/'));
      }
          const host = this.platformLocation.hostname;
          const port = this.platformLocation.port ? `:${this.platformLocation.port}` : '';
          const path = this.platformLocation.pathname + this.platformLocation.search;
          return new URL(this.conditionalEnsureHttps(`${protocol}://${host}${port}${path}`));
        
    }
    else if (this._fullUrl) {
       return new URL(this._fullUrl);

    }

    return null;
  }

  private conditionalEnsureHttps(url: string | null | undefined): string {
    if (!url) return ''; // Return empty string if url is null or undefined
    if (this.isLocalhost(url)) {
      return url; // Don't change the protocol for localhost
    }
    return this.ensureHttps(url);
  }

  private ensureHttps(url: string): string {
    if (url && url.startsWith('http://')) {
      return url.replace('http://', 'https://');
    }
    return url;
  }

  private isLocalhost(url: string): boolean {
    const localhosts = ['localhost', '127.0.0.1', '::1'];
    try {
      const urlObj = new URL(url);
      return localhosts.includes(urlObj.hostname);
    } catch {
      // If URL parsing fails, assume it's not localhost
      return false;
    }
  }

}