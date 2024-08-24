import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccountService } from '../_services/account.service';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';

export const adminGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const toaster = inject(ToastrService);

  return accountService.currentUser$.pipe(
    map((user) => {
      if (!user) return false;
      if (user.roles.includes('Admin') || user.roles.includes('Moderator')) {
        return true;
      } else {
        toaster.error('You cannot enter this area');
        return false;
      }
    })
  );
};

export const hasAnyRoleGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const toaster = inject(ToastrService);

  return accountService.currentUser$.pipe(
    map((user) => {
      if (!user) return false;
      if (user.roles.length > 0) {
        return true;
      } else {
        toaster.error('You need to have at least one role to access this area');
        return false;
      }
    })
  );
};

export const hasNoRolesGuard: CanActivateFn = (route, state) => {
  let en = $localize`:@@en:en`;

  const accountService = inject(AccountService);
  const toaster = inject(ToastrService);
  const router = inject(Router);

  return accountService.currentUser$.pipe(
    map((user) => {
      if (!user) return false;
      if (user.roles.length === 0) {
        return true;
      } else {
        router.navigateByUrl('/auth/account-type');

        toaster.error(
          en == 'en'
            ? 'Admins cannot login as business account'
            : 'لا يمكنك لمدير النظام الدخول كحساب أعمال'
        );
        return false;
      }
    })
  );
};
