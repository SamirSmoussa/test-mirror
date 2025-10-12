// system-maintenance.guard.ts
import { inject, Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
// import { FeatureFlagService } from '../services/feature-flag.service';
import { Feature } from '../../_shared/_models/IFeature-flag.interface';
import { catchError, finalize, map, Observable, of } from 'rxjs';

// TODO: Cause error 404 Not Found even if disabled
// @Injectable({ providedIn: 'root' })
// export class SystemMaintenanceGuard implements CanActivate {
//     featureService = inject(FeatureFlagService);

//     constructor(private router: Router) { }

//     canActivate(): Observable<boolean | UrlTree> {
//         return this.featureService.isFeatureEnabled(Feature.SystemMaintenance).pipe(
//             map((isEnabled) => {
//                 if (isEnabled) {
//                     return this.router.createUrlTree(['/system-maintenance']);
//                 }
//                 return true;
//             }),
//             catchError((err) => {
//                 console.error('Error fetching feature flag:', err);
//                 // default allow navigation if API fails
//                 return of(true);
//             })
//         );
//     }
// }
