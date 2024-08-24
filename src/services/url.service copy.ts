import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
    providedIn: 'root' // This makes the service globally available
})
export class UrlServiceOldDelete {
    private _fullUrl: string = '';
    private _fullSwitchUrl: string = '';

    constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

    set fullUrl(url: string) {
        this._fullUrl = url;
    }


    // https://example.com/en/Page/etc
    get fullUrl(): string {
        if (isPlatformBrowser(this.platformId)) {
            return window.location.href;
        }
        return this._fullUrl;
    }

    // https://example.com/
    get urlWithoutLang(): string {
        const url = this.getUrlObject();
        if (!url) return ''; // If no URL has been set, return an empty string
        return url.origin + '/';
    }

    // https://example.com/en/
    get urlWithoutPath(): string {
        const url = this.getUrlObject();
        if (!url) return ''; // If no URL has been set, return an empty string

        const pathSegments = url.pathname.split('/').filter(segment => segment);
        const languageSegment = pathSegments.length > 0 ? pathSegments[0] : '';
        return url.origin + '/' + languageSegment + '/';
    }

    set fullSwitchUrl(url: string) {
        this._fullSwitchUrl = url;
    }

    get fullSwitchUrl(): string {
        if (isPlatformBrowser(this.platformId)) {
            // Implement client-side logic for switch URL if necessary
            // This is an example; modify according to your needs
            return this.fullUrl.replace('/en/', '/ar/').replace('/ar/', '/en/');
        }
        return this._fullSwitchUrl;
    }

    private getUrlObject(): URL | null {
        if (isPlatformBrowser(this.platformId)) {
            return new URL(window.location.href);
        } else if (this._fullUrl) {
            return new URL(this._fullUrl);
        }
        return null;
    }
}
