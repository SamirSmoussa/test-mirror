import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { LicenseService } from '../../_shared/_services/license.service';
import { AccountService } from '../../_shared/_services/account.service';
import { ToastrService } from 'ngx-toastr';
import { User } from '../../_shared/_models/user';
import { LicenseDto } from '../../_shared/_models/license';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PaginationComponent } from '../../_shared/components/pagination/pagination.component';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { HasRoleDirective } from '../../_shared/directives/has-role.directive';

@Component({
  selector: 'app-dashboard-licenses',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PaginationComponent, DashboardCardComponent, HasRoleDirective],
  templateUrl: './dashboard-licenses.component.html',
  styleUrls: ['./dashboard-licenses.component.css']
})
export class DashboardLicensesComponent implements OnInit {
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';
  en = $localize`:@@en:en`;
  searchTerm: string = '';
  user: User | null = null;
  companyId: number = 0;
  licenses: LicenseDto[] | undefined;
  hide = true;

  constructor(
    private licenseService: LicenseService,
    public accountService: AccountService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    if (this.isBrowser) {
      this.loadLicenses();
    }
  }

  loadLicenses() {
    this.licenseService.getLicenses().subscribe({
      next: (response: LicenseDto[]) => {
        this.licenses = response;
      },
      error: (err) => {
        console.error('Failed to load requests', err);
      },
    });
  }
}
