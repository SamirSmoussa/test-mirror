import { HttpContextToken } from '@angular/common/http';

export const SKIP_GLOBAL_ERROR_INTERCEPTOR = new HttpContextToken<boolean>(
  () => false
);
