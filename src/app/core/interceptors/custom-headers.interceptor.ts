import { HttpInterceptorFn } from '@angular/common/http';

export const customHeadersInterceptor: HttpInterceptorFn = (req, next) => {
  // Skip external APIs
  const isExternalApi =
    req.url.includes('api.ipify.org') || !req.url.startsWith('/'); // Skip all absolute URLs

  if (isExternalApi) {
    return next(req); // Send original request without modification
  }
  const language = $localize`:@@en:en`;

  const modifiedReq = req.clone({
    setHeaders: {
      'X-Platform-Source': 'Public-Site',
      'Accept-Language': language,
    },
  });

  return next(modifiedReq);
};
