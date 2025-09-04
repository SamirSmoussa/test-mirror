// main.ts
/// <reference types="@angular/localize" />

import '@angular/localize/init';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
// import AOS from 'aos';
import { GaAnalyticsService } from './app/_shared/_services/ga-analytics.service';
import { environment } from './environments/environment';

//This can be called after hydration
// AOS.init();

const bootstrap = async () => {
  try {
    const appRef = await bootstrapApplication(AppComponent, appConfig);

    // Get the analytics service and initialize GA4
    const analyticsService = appRef.injector.get(GaAnalyticsService);
    if (environment.production) {
      analyticsService.initialize('G-BQS9GWVTEZ');
      analyticsService.initialize('G-W84DEBD9E0'); //SWA
    } else if (environment.staging) {
      analyticsService.initialize('G-K6C630W71F');
      analyticsService.initialize('G-NZV83LMJZ7'); //SWA
    }
  } catch (err) {
    console.error(err);
  }
};

bootstrap();
