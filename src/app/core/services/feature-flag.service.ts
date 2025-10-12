import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Feature,
  IFeatureFlag,
} from '../../_shared/_models/IFeature-flag.interface';

// TODO: Cause error 404 Not Found even if disabled

// @Injectable({
//     providedIn: 'root',
// })
// export class FeatureFlagService {
//     baseUrl = environment.apiUrl;
//     isProduction = environment.production;

//     private apiUrl = `${environment.apiUrl}/Feature`;

//     constructor(private http: HttpClient) {
//         if (!this.isProduction) {
//             this.apiUrl = `https://e-services-swa-api.atit.sa/api/Feature`;
//             // this.apiUrl = `http://localhost:5000/api/Feature`;
//         }
//     }

//     getAllFeatureFlags(): Observable<IFeatureFlag[]> {
//         return this.http.get<IFeatureFlag[]>(`${this.apiUrl}/all`);
//     }

//     getFeatureFlag(feature: Feature): Observable<IFeatureFlag> {
//         return this.http.get<IFeatureFlag>(`${this.apiUrl}/${feature}`);
//     }

//     isFeatureEnabled(feature: Feature): Observable<boolean> {
//         return this.http.get<boolean>(`${this.apiUrl}/isEnabled/${feature}`);
//     }

//     enableFeature(feature: Feature): Observable<IFeatureFlag> {
//         return this.http.post<IFeatureFlag>(`${this.apiUrl}/enable/${feature}`, {});
//     }

//     disableFeature(feature: Feature): Observable<IFeatureFlag> {
//         return this.http.post<IFeatureFlag>(`${this.apiUrl}/disable/${feature}`, {});
//     }
// }
