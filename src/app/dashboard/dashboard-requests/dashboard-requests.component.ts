import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PaginationComponent } from '../../_shared/components/pagination/pagination.component';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from '../../_shared/_services/account.service';
import { LicenseService } from '../../_shared/_services/license.service';
import { User } from '../../_shared/_models/user';
import { LicenseRequestDto } from '../../_shared/_models/license-request';
import { LicenseRequestStatus } from '../../_shared/_models/enums';
import { HasRoleDirective } from '../../_shared/directives/has-role.directive';

@Component({
  selector: 'app-dashboard-requests',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    PaginationComponent,
    DashboardCardComponent,
    DropdownComponent,
    HasRoleDirective,
  ],
  templateUrl: './dashboard-requests.component.html',
  styleUrl: './dashboard-requests.component.scss',
})
export class DashboardRequestsComponent implements OnInit {
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';
  en = $localize`:@@en:en`;
  searchTerm: string = '';
  user: User | null = null;
  companyId: number = 0;
  allRequests: LicenseRequestDto[] | undefined;
  filteredRequests: LicenseRequestDto[] | undefined;
  LicenseRequestStatus = LicenseRequestStatus;
  hide = true;

  // Properties for dashboard cards
  totalRequests: number = 0;
  newRequests: number = 0;
  pendingRequests: number = 0;
  closedRequests: number = 0;
  rejectedRequests: number = 0;
  draftRequests: number = 0;

  constructor(
    private licenseService: LicenseService,
    public accountService: AccountService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    if (this.isBrowser) {
      this.getCurrentCompany();
    }
  }

  loadRequests() {
    this.licenseService.getLicenseRequsts(this.companyId).subscribe({
      next: (response: LicenseRequestDto[]) => {
        this.allRequests = response.filter(
          (request) => request.licenseServiceName != null && request.licenseServiceNameAr != null
        );
        this.filterRequests();
        this.updateDashboardCounts();
      },
      error: (err) => {
        console.error('Failed to load requests', err);
      },
    });
  }

  filterRequests() {
    if (!this.allRequests) return;

    const searchTermLower = this.searchTerm.toLowerCase();
    this.filteredRequests = this.allRequests.filter(
      (request) =>
        request.licenseServiceName?.toLowerCase().includes(searchTermLower) ||
        request.licenseServiceNameAr?.toLowerCase().includes(searchTermLower) ||
        request.company.companyName?.toLowerCase().includes(searchTermLower) ||
        request.company.companyNameEnglish?.toLowerCase().includes(searchTermLower) ||
        this.getStatusString(request.statusId).toLowerCase().includes(searchTermLower)
    );
    this.updateDashboardCounts();
  }

  getStatusString(statusId: number): string {
    switch (statusId) {
      case LicenseRequestStatus.Closed:
        return this.en === 'en' ? 'Approved' : 'مقبول';
      case LicenseRequestStatus.Rejected:
        return this.en === 'en' ? 'Rejected' : 'مرفوض';
      default:
        return this.en === 'en' ? 'Pending' : 'قيد الإجراء';
    }
  }

  updateDashboardCounts() {
    if (this.filteredRequests) {
      this.totalRequests = this.filteredRequests.length;
      this.newRequests = this.filteredRequests.filter(
        (r) => r.statusId === LicenseRequestStatus.New
      ).length;
      this.pendingRequests = this.filteredRequests.filter(
        (r) =>
          r.statusId === LicenseRequestStatus.TechnicalAffairs ||
          r.statusId === LicenseRequestStatus.TariffsAndFinancialCompensation ||
          r.statusId === LicenseRequestStatus.BeneficiariesAffairs ||
          r.statusId === LicenseRequestStatus.UndersecretaryForRegulatoryAffairs
      ).length;
      this.closedRequests = this.filteredRequests.filter(
        (r) => r.statusId === LicenseRequestStatus.Closed
      ).length;
      this.rejectedRequests = this.filteredRequests.filter(
        (r) => r.statusId === LicenseRequestStatus.Rejected
      ).length;
      this.draftRequests = this.filteredRequests.filter(
        (r) => r.statusId === LicenseRequestStatus.Draft
      ).length;
    }
  }

  getCurrentCompany() {
    this.accountService.currentUser$.subscribe((user) => {
      this.user = user;
      if (user) {
        let isloggedinAsCompany = user.islogedinasCompany && user.chosenCompany;
        if (isloggedinAsCompany) {
          this.companyId = user.chosenCompany.id;
          this.loadRequests();
        } else {
          const hasRoles = user.roles.some((role) =>
            [
              'Admin',
              'TechnicalAffairs',
              'TariffsAndFinancialCompensation',
              'BeneficiariesAffairs',
              'UndersecretaryForRegulatoryAffairs',
            ].includes(role)
          );

          if (hasRoles) {
            this.loadRequests();
          }
        }
      }
    });
  }

  getProgressPercentage(statusId: number): number {
    switch (statusId) {
      case LicenseRequestStatus.New:
        return 0;
      case LicenseRequestStatus.TechnicalAffairs:
        return 20;
      case LicenseRequestStatus.TariffsAndFinancialCompensation:
        return 40;
      case LicenseRequestStatus.BeneficiariesAffairs:
        return 60;
      case LicenseRequestStatus.UndersecretaryForRegulatoryAffairs:
        return 80;
      case LicenseRequestStatus.Closed:
        return 100;
      default:
        return 0;
    }
  }
}
