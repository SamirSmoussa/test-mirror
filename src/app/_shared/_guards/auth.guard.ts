import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccountService } from '../_services/account.service';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const toastr = inject(ToastrService);
  const router = inject(Router);
  const isBrowser = inject(PLATFORM_ID) === 'browser';

  return accountService.currentUser$.pipe(
    map((user) => {
      if (user) return true;
      if (isBrowser) {
        // toastr.error("You're not logged in");
      }

      router.navigateByUrl('/auth/login');
      return false;
    })
  );
};
