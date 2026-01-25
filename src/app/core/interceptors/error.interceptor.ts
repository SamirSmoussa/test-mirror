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
import { SKIP_GLOBAL_ERROR_INTERCEPTOR } from './skip-error-interceptor.context';

// This interceptor is used to catch errors from the API and display them to the user.
export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  if (req.context.get(SKIP_GLOBAL_ERROR_INTERCEPTOR)) {
    return next(req);
  }
  const router = inject(Router);
  const toastr = inject(ToastrService);
  const sweetAlertService = inject(SweetAlertService);
  function isJsonString(str: string): boolean {
    try {
      JSON.parse(str);
      return true;
    } catch (e) {
      return false;
    }
  }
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
            // coop error
            if (error.error?.RequesterIdentityId) {
              console.log(error.error?.RequesterIdentityId);
              sweetAlertService.error(
                en === 'en' ? 'Error' : 'خطأ',
                error.error?.RequesterIdentityId[0],
                en === 'en' ? 'OK' : 'موافق'
              );
              break;
            }

            try {
              // Handle rate limiting errors first
              if (error.error.remainingSeconds) {
                localStorage.setItem(
                  'remainingSeconds',
                  error.error.remainingSeconds
                );
                return throwError(() => error);
              }

              // Handle validation errors (detail format)
              if (error.error.detail) {
                let validationErrors;

                // Check if detail is already an object or a JSON string
                if (typeof error.error.detail === 'string') {
                  try {
                    validationErrors = JSON.parse(error.error.detail);
                  } catch (jsonError) {
                    // If JSON parsing fails, treat as plain string
                    sweetAlertService.error(
                      en === 'en'
                        ? error.error.title || 'Error'
                        : error.error.title || 'خطأ',
                      error.error.detail,
                      en === 'en' ? 'OK' : 'موافق'
                    );

                    break;
                  }
                } else {
                  validationErrors = error.error.detail;
                }

                if (validationErrors && typeof validationErrors === 'object') {
                  const errorMessages: string[] = [];

                  // Extract all error messages
                  Object.values(validationErrors).forEach((messages: any) => {
                    if (Array.isArray(messages)) {
                      console.log('Validation messages:', messages);
                      errorMessages.push(...messages);
                    }
                  });

                  if (errorMessages.length > 0) {
                    const finalMessage = errorMessages.join('\n');
                    dga_toastr.error(
                      en === 'en' ? 'Error' : 'خطأ',
                      finalMessage
                    );

                    break;
                  }
                }
              }

              // Handle model state errors (errors format)
              if (error.error.errors) {
                const modelStateErrors = Object.values(
                  error.error.errors
                ).flat() as string[];
                if (modelStateErrors.length > 0) {
                  const errorMessage = modelStateErrors.join('\n');
                  dga_toastr.error(en === 'en' ? 'Error' : 'خطأ', errorMessage);
                  break;
                }
              }

              // Handle specific title and detail errors that should be passed through
              if (
                error.error.title &&
                error.error.detail &&
                typeof error.error.detail === 'string' &&
                !isJsonString(error.error.detail)
              ) {
                return throwError(() => error);
              }

              // Default fallback for other 400 errors
              const title =
                error.error.title ||
                (en === 'en' ? 'Bad Request' : 'خطأ في الطلب');
              const detail =
                error.error.detail ||
                (en === 'en'
                  ? 'A bad request occurred'
                  : 'يبدو أنك قمت بطلب غير صالح');

              sweetAlertService.error(
                en === 'en' ? 'Error' : 'خطأ',
                typeof detail === 'string' ? detail : JSON.stringify(detail),
                en === 'en' ? 'OK' : 'موافق'
              );
            } catch (parseError) {
              console.error('Error parsing 400 response:', parseError);

              // Fallback error handling
              sweetAlertService.error(
                en === 'en' ? 'Error' : 'خطأ',
                error.error?.title ||
                  error.message ||
                  (en === 'en' ? 'An error occurred' : 'حدث خطأ'),
                en === 'en' ? 'OK' : 'موافق'
              );
            }
            // if (error.error) {
            //   const errorResponse = error.error;

            //   sweetAlertService.error(
            //     errorResponse.title,
            //     errorResponse.detail,
            //     en === 'en' ? 'OK' : 'موافق'

            //   )

            // }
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
