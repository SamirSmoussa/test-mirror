
import { HttpInterceptorFn } from '@angular/common/http';

export const platformSourceInterceptor: HttpInterceptorFn = (req, next) => {
  const modifiedReq = req.clone({
    setHeaders: {
      'X-Platform-Source': 'Public-Site'
    }
  });

  return next(modifiedReq);
};