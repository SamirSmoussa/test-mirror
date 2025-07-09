
import { HttpInterceptorFn } from '@angular/common/http';

export const platformSourceInterceptor: HttpInterceptorFn = (req, next) => {
  // Skip external APIs
  // const isExternalApi = req.url.includes('api.ipify.org') ||
  //                      !req.url.startsWith('/'); // Skip all absolute URLs

  const isExternalApi = req.url.includes('api.ipify.org');
  
  if (isExternalApi) {
    return next(req); // Send original request without modification
  }
  
  // Add header only for internal requests
  const modifiedReq = req.clone({
    setHeaders: {
      'X-Platform-Source': 'Public-Site'
    }
  });
  return next(modifiedReq);
};