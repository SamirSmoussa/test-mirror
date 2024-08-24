import { CommonModule } from '@angular/common';
import { Component, PLATFORM_ID, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  CompanyDto,
  CompanyStatus,
  CompanyWithUserDto,
  getFriendlyStatus,
} from '../../_shared/_models/company';
import { AccountService } from '../../_shared/_services/account.service';
import { CompaniesService } from '../../_shared/_services/companies.service';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import { User } from '../../_shared/_models/user';
import { HasRoleDirective } from '../../_shared/directives/has-role.directive';
import Swal from 'sweetalert2';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import { DropdownOptionsService } from '../../_shared/_services/dropdown-options.service';
@Component({
  selector: 'app-dashboard-establishments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    DashboardCardComponent,
    DropdownComponent,
    HasRoleDirective,
  ],
  templateUrl: './dashboard-establishments.component.html',
  styleUrls: ['./dashboard-establishments.component.scss'],
})
export class DashboardEstablishmentsComponent implements OnInit {
  companies: CompanyDto[] = [];
  filteredCompanies: CompanyDto[] = [];
  searchTerm: string = '';
  user: User | null = null;

  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';
  en = $localize`:@@en:en`;

  getFriendlyStatus = getFriendlyStatus;

  totalCompanies: number = 0;
  activeCompanies: number = 0;
  pendingCompanies: number = 0;
  inactiveCompanies: number = 0;

  constructor(
    private companiesService: CompaniesService,
    public accountService: AccountService,
    private sweetAlertService: SweetAlertService,
    public dropdownOptionsService: DropdownOptionsService
  ) {
    if (this.isBrowser) {
      this.loadCompanies();
    }
  }
  ngOnInit() {
    this.accountService.currentUser$.subscribe((user) => {
      this.user = user;
    });
  }

  typeOptions = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Private' },
    { id: 2, name: 'Public' },
  ];

  RegionOptions = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Riyadh' },
    { id: 2, name: 'Khobar' },
    { id: 3, name: 'Makkah' },
  ];

  statusOptions = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Active' },
    { id: 2, name: 'Inactive' },
  ];

  selectedType: any = null;
  selectedRegion: any = null;
  selectedStatus: any = null;

  onTypeSelected(selectedType: any) {
    this.selectedType = selectedType;
    this.filterCompanies();
  }

  onRegionSelected(selectedRegion: any) {
    this.selectedRegion = selectedRegion;
    this.filterCompanies();
  }

  onStatusSelected(selectedStatus: any) {
    this.selectedStatus = selectedStatus;
    this.filterCompanies();
  }

  loadCompanies() {
    this.companiesService.getCompanies().subscribe({
      next: (response: CompanyDto[]) => {
        this.companies = response;
        // console.log('Companies', response);
        this.calculateCompanyStats();
        this.filterCompanies();
      },
      error: (err) => {
        console.error('Failed to load companies', err);
      },
    });
  }

  calculateCompanyStats() {
    this.totalCompanies = this.companies.length;
    this.activeCompanies = this.companies.filter((c) => c.status === CompanyStatus.Active).length;
    this.pendingCompanies = this.companies.filter((c) => c.status === CompanyStatus.Pending).length;
    this.inactiveCompanies = this.companies.filter(
      (c) => c.status === CompanyStatus.Disabled
    ).length;
  }

  filterCompanies() {
    const lowerSearchTerm = this.searchTerm.toLowerCase();
    // console.log('Filtering companies', this.companies);
    this.filteredCompanies = this.companies.filter((companyWithUser) => {
      const company = companyWithUser;
      const matchesType =
        !this.selectedType ||
        this.selectedType.name === 'All' ||
        company.memberType === this.selectedType.name;
      const matchesStatus = !this.selectedStatus || this.selectedStatus.name === 'All';

      const matchesSearch =
        !this.searchTerm ||
        (company.companyName && company.companyName.toLowerCase().includes(lowerSearchTerm)) ||
        (company.companyNameEnglish &&
          company.companyNameEnglish.toLowerCase().includes(lowerSearchTerm)) ||
        (company.commercialRegisterNumber &&
          company.commercialRegisterNumber.toLowerCase().includes(lowerSearchTerm));

      return matchesType && matchesStatus && matchesSearch;
    });
  }

  clearFilter() {
    this.selectedType = null;
    this.selectedRegion = null;
    this.selectedStatus = null;
    this.searchTerm = '';
    this.filterCompanies();
  }

  // deleteCompany(companyId: number) {
  //   this.companiesService.deleteCompany(companyId).subscribe({
  //     next: () => {
  //       this.loadCompanies();
  //     },
  //   });
  // }

  deleteCompany(companyId: number) {
    this.sweetAlertService
      .confirmDelete(
        this.en == 'en' ? 'Are you sure?' : 'هل أنت متأكد؟',
        this.en == 'en'
          ? "You won't be able to revert this!"
          : 'لن تتمكن من التراجع عن هذا الإجراء!',
        this.en == 'en' ? 'Yes, delete it!' : 'نعم، احذفها!',
        this.en == 'en' ? 'Cancel' : 'إلغاء'
      )
      .then((result) => {
        if (result.isConfirmed) {
          this.companiesService.deleteCompany(companyId).subscribe({
            next: () => {
              this.loadCompanies();
              this.sweetAlertService.success(
                this.en == 'en' ? 'Deleted!' : 'تم الحذف!',
                this.en == 'en' ? 'The company has been deleted.' : 'تم حذف الشركة.',
                this.en == 'en' ? 'OK' : 'حسناً'
              );
            },
            error: (error) => {
              console.error('Error deleting company:', error);
              this.sweetAlertService.error(
                this.en == 'en' ? 'Error!' : 'خطأ!',
                this.en == 'en'
                  ? 'There was an error deleting the company.'
                  : 'حدث خطأ أثناء حذف الشركة.',
                this.en == 'en' ? 'OK' : 'حسناً'
              );
            },
          });
        }
      });
  }
}
