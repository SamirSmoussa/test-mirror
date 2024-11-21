import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    constructor(private router: Router) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
        const isAuthenticated = false; // Your actual authentication logic here

        if (!isAuthenticated) {
            // Extract the language prefix from the current URL
            const urlSegments = state.url.split('/');
            const languagePrefix = urlSegments.length > 1 ? `/${urlSegments[1]}` : '';

            // Redirect to the login page with the correct language prefix
            if (environment.production || environment.staging) {
                this.router.navigate([`/login`]);

            } else {
                this.router.navigate([`${languagePrefix}/login`]);

            }
            return false;
        }
        return true;
    }
}
