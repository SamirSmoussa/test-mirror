// company-pending-for-edit.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CompaniesService } from '../_services/companies.service';
import { CompanyStatus } from '../_models/company';
import { ToastrService } from 'ngx-toastr';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export const companyPendingForEditGuard: CanActivateFn = (route, state) => {
  const companiesService = inject(CompaniesService);
  const router = inject(Router);
  const toaster = inject(ToastrService);

  const companyId = route.paramMap.get('companyId');
  if (!companyId) {
    // router.navigate(['/dashboard/establishments']);
    return false;
  }

  return companiesService.getCompanyById(+companyId).pipe(
    map((company) => {
      if (company.company.status === CompanyStatus.SentForEdit) {
        return true;
      } else {
        toaster.error('You cannot edit this establishment at this time');
        // router.navigate(['/dashboard/establishments']);
        return false;
      }
    }),
    catchError(() => {
      toaster.error('An error occurred while checking the company status');
      //   router.navigate(['/dashboard/establishments']);
      return of(false);
    })
  );
};
