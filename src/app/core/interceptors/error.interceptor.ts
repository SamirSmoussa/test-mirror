import { isPlatformBrowser } from '@angular/common';
import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, Observable, throwError } from 'rxjs';
import { DgaToasterService } from '../../_shared/_dga-toaster/services/dga-toaster.service';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';

// This interceptor is used to catch errors from the API and display them to the user.
export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const router = inject(Router);
  const toastr = inject(ToastrService);
  const sweetAlertService = inject(SweetAlertService);

  const dga_toastr = inject(DgaToasterService);
  const en = $localize`:@@en:en`; // Define en as a constant inside the function body

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log('Full error response:', error);
      let title = 'Error';
      let detail = 'Something unexpected went wrong';
      if (error?.error?.error) {
        const errorData = error.error.error;

        // Check for any validation error fields
        if (typeof errorData === 'object') {
          const allErrorMessages = [];

          // Collect all error messages
          for (const field in errorData) {
            if (
              Array.isArray(errorData[field]) &&
              errorData[field].length > 0
            ) {
              allErrorMessages.push(errorData[field][0]);
            }
          }

          // If we found any error messages, join them and display
          if (allErrorMessages.length > 0) {
            const combinedErrorMessage = allErrorMessages.join(' | ');
            sweetAlertService.error(
              en === 'en' ? 'Error' : 'خطأ',
              combinedErrorMessage,
              en === 'en' ? 'OK' : 'موافق'
            );
          }
        }
      }
      if (error?.error) {
        const errorData = error.error;

        // Check for any validation error fields
        if (typeof errorData === 'object') {
          const allErrorMessages = [];

          // Collect all error messages
          for (const field in errorData) {
            if (
              Array.isArray(errorData[field]) &&
              errorData[field].length > 0
            ) {
              allErrorMessages.push(errorData[field][0]);
            }
          }

          // If we found any error messages, join them and display
          if (allErrorMessages.length > 0) {
            const combinedErrorMessage = allErrorMessages.join(' | ');
            sweetAlertService.error(
              en === 'en' ? 'Error' : 'خطأ',
              combinedErrorMessage,
              en === 'en' ? 'OK' : 'موافق'
            );
          }
        }
      }

      if (error?.error?.error?.errors) {
        const errorData = error?.error?.error?.errors;

        // Check for any validation error fields
        if (typeof errorData === 'object') {
          const allErrorMessages = [];

          // Collect all error messages
          for (const field in errorData) {
            if (
              Array.isArray(errorData[field]) &&
              errorData[field].length > 0
            ) {
              allErrorMessages.push(errorData[field][0]);
            }
          }

          // If we found any error messages, join them and display
          if (allErrorMessages.length > 0) {
            const combinedErrorMessage = allErrorMessages.join(' | ');
            sweetAlertService.error(
              en === 'en' ? 'Error' : 'خطأ',
              combinedErrorMessage,
              en === 'en' ? 'OK' : 'موافق'
            );
          }
        }
      }
      if (error?.error?.errors) {
        const errorData = error?.error?.errors;

        // Check for any validation error fields
        if (typeof errorData === 'object') {
          const allErrorMessages = [];

          // Collect all error messages
          for (const field in errorData) {
            if (
              Array.isArray(errorData[field]) &&
              errorData[field].length > 0
            ) {
              allErrorMessages.push(errorData[field][0]);
            }
          }

          // If we found any error messages, join them and display
          if (allErrorMessages.length > 0) {
            const combinedErrorMessage = allErrorMessages.join(' | ');
            sweetAlertService.error(
              en === 'en' ? 'Error' : 'خطأ',
              combinedErrorMessage,
              en === 'en' ? 'OK' : 'موافق'
            );
          }
        }
      }

      if (error) {
        switch (error.status) {
          case 400:
            if (error.error.remainingSeconds) {
              // toastr.error(error.error.detail, error.error.title);
              localStorage.setItem(
                'remainingSeconds',
                error.error.remainingSeconds
              );
              return throwError(() => error);
            }

            if (error.error.errors) {
              const modelStateErrors = Object.values(error.error.errors).flat();
              // dga_toastr.error(modelStateErrors.join(', '), error.error.title);
            } else if (error.error.title && error.error.detail) {
              // Pass through the error object with title and detail intact
              return throwError(() => error);
            } else {
              const title =
                error.error.title || en === 'en'
                  ? 'Bad Request'
                  : 'خطأ في الطلب';
              const detail =
                error.error.detail || en === 'en'
                  ? 'A bad request occurred'
                  : 'يبدو أنك قمت بطلب غير صالح';
              // dga_toastr.error(detail, title);
            }
            break;
          case 401:
            // toastr.error('Unauthorized', error.status.toString());
            title =
              error.error.title || en === 'en' ? 'Unauthorized' : 'غير مصرح لك';
            detail =
              error.error.detail || en === 'en'
                ? 'You are not authorized to access this resource'
                : 'لا يمكنك الوصول لهذا المصدر';

            // toastr.error(detail, title);
            dga_toastr.error(detail, title);

            return throwError(() => error);

            break;
          case 403:
            // dga_toastr.error('Forbidden', error.status.toString());
            // toastr.error('Forbidden', error.status.toString());
            return throwError(() => error);

            break;
          case 429:
            // dga_toastr.error('Forbidden', error.status.toString());
            return throwError(() => error);

            break;
          case 404:
            console.log(error);
            console.log(error.error);

            // Use the title and detail from the error response
            title =
              error.error.title || en === 'en' ? 'Not Found' : 'غير موجود';
            detail =
              error.error.detail || en === 'en'
                ? 'The requested resource was not found'
                : 'لم يتم العثور على المصدر المطلوب';

            // Use toastr to show the error message
            // toastr.error(detail, title);
            // dga_toastr.error(detail, title);

            // Optionally, you can still navigate to a not-found page
            // router.navigateByUrl('/not-found');

            return throwError(() => error);
          case 500:
            // console.log(error.error.title);
            // console.log(error.error.detail);
            // console.log(error.error.status);
            // console.log(error.error.stackTrace);
            return throwError(() => error);
            // const navigationExtras: NavigationExtras = {
            //   state: { error: error.error },
            // };
            // router.navigateByUrl('/server-error', navigationExtras);
            break;
          default:
            const defaultTitle =
              error.error.title || en === 'en' ? 'Error' : 'خطأ في الخادم';
            const defaultDetail =
              error.error.detail || en === 'en'
                ? 'Something unexpected went wrong'
                : 'حدث خطأ غير متوقع';
            if (error.status != 403) {
              console.log(error);
              // dga_toastr.error(defaultDetail, defaultTitle);
            }
        }
      }
      return throwError(() => new Error(error.message));
    })
  );
};
