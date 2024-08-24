import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccountService } from '../_services/account.service';
import { ToastrService } from 'ngx-toastr';
import { map } from 'rxjs';

// List of allowed roles
const allowedRoles = [
  'SteeringCommittee',
  'UndersecretaryForRegulatoryAffairs',
  'SystemsAndCommitteeSecretariat',
  'LicensingAndComplianceMonitoring',
  'TechnicalAffairs',
  'TariffsAndFinancialCompensation',
  'BeneficiariesAffairs',
  'ServiceProviders',
  'Admin',
  //   'Business',
  //   'Citizen',
  'Manager',
];

export const dashboardGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const toastr = inject(ToastrService);
  const router = inject(Router);

  return accountService.currentUser$.pipe(
    map((user) => {
      if (!user) {
        router.navigateByUrl('/auth/account-type');
        return false;
      }

      const hasAllowedRole = user.roles.some((role) => allowedRoles.includes(role));
      const hasChosenCompany = !!user.chosenCompany;

      if (hasAllowedRole || hasChosenCompany) {
        return true;
      } else {
        toastr.error('You cannot enter this area');
        router.navigateByUrl('/auth/account-type');

        return false;
      }
    })
  );
};
