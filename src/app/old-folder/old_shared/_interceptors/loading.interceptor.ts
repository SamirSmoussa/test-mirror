import { HttpInterceptorFn } from '@angular/common/http';
import { Inject, inject } from '@angular/core';
import { delay, finalize } from 'rxjs';
import { BusyService } from '../../core/services/busy.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const busyService = inject(BusyService);

  // Causing change detication error without setTimeout
  setTimeout(() => {
    busyService.showLoadingLogo();
  }, 0);

  // return next(req).pipe(
  //   delay(1000),
  //   finalize(() => {
  //     busyService.hideLoadingLogo();
  //   })
  // );
  return next(req).pipe(
    delay(0),
    finalize(() => {
      busyService.hideLoadingLogo();
    })
  );
};
