// app.config.ts
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withEnabledBlockingInitialNavigation,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withNoHttpTransferCache } from '@angular/platform-browser';
import {
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { GALLERY_CONFIG, GalleryConfig } from 'ng-gallery';

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
// import { jwtInterceptor } from './_shared/_interceptors/jwt.interceptor';
// import {
//   RECAPTCHA_V3_SITE_KEY,
//   RecaptchaLoaderService,
//   ReCaptchaV3Service,
// } from 'ng-recaptcha-2';
import { environment } from '../environments/environment';
import * as echarts from 'echarts/core';
import { GaugeChart, BarChart } from 'echarts/charts';
import { GridComponent, TooltipComponent, LegendComponent, TitleComponent, MarkLineComponent } from 'echarts/components';
import { provideEchartsCore } from 'ngx-echarts';
import { CanvasRenderer } from 'echarts/renderers';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { loadingInterceptor } from './core/interceptors/loading.interceptor';
import { PageVisitsService } from './core/services/page-visits.service';
import { customHeadersInterceptor } from './core/interceptors/custom-headers.interceptor';

echarts.use([GaugeChart, BarChart, GridComponent, TooltipComponent, LegendComponent, TitleComponent, MarkLineComponent, CanvasRenderer]);

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: GALLERY_CONFIG,
      useValue: {
        autoHeight: true,
        imageSize: 'cover',
      } as GalleryConfig,
    },
    //Will be enabled if required (Recaptcha)
    // {
    //   provide: RECAPTCHA_V3_SITE_KEY,
    //   useValue: environment.recaptchaSiteKey,
    // },
    // ReCaptchaV3Service,
    // RecaptchaLoaderService,
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideClientHydration(withNoHttpTransferCache()),
    provideHttpClient(
      withFetch(),
      withInterceptors([
        errorInterceptor,
        loadingInterceptor,
        customHeadersInterceptor,
      ])
    ),
    provideAnimations(),
    provideToastr({ positionClass: 'toast-bottom-right' }),
    provideAnimationsAsync(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions(),
      withEnabledBlockingInitialNavigation()
    ),
    //This can be moved to component level (But may need to adjust on how it is preloaded before calling the actual component )
    provideEchartsCore({
      echarts,
      // Add this to handle SSR
      globalConfig: {
        renderer: 'canvas',
      },
    } as any),
    PageVisitsService,
  ],
};
