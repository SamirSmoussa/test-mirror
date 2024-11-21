import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { BusyService } from '../../../src/services/busy.service';
import { delay, finalize } from 'rxjs';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const busyService = inject(BusyService);

  // Causing change detection error without setTimeout
  setTimeout(() => {
    busyService.showLoadingLogo();
  }, 0);

  return next(req).pipe(
    // delay(1000),
    finalize(() => {
      busyService.hideLoadingLogo();
    })
  );
};
