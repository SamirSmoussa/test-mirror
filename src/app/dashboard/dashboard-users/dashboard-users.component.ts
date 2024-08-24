import { CommonModule } from '@angular/common';
import { Component, PLATFORM_ID, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { PaginationComponent } from '../../_shared/components/pagination/pagination.component';
import { Pagination } from '../../_shared/_models/pagination';
import { User } from '../../_shared/_models/user';
import { UserModel } from '../../_shared/_models/user-model';
import { UserParams } from '../../_shared/_models/userParams';
import { AccountService } from '../../_shared/_services/account.service';
import { UsersService } from '../../_shared/_services/users.service';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import { FormControl, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard-users',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    PaginationComponent,
    DashboardCardComponent,
    DropdownComponent,
  ],
  templateUrl: './dashboard-users.component.html',
  styleUrls: ['./dashboard-users.component.scss'],
})
export class DashboardUsersComponent {
  users: UserModel[] = [];
  filteredUsers: UserModel[] = [];
  searchTerm: string = '';

  pagination: Pagination | undefined;
  userParams: UserParams | undefined;
  user: User | undefined;
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';
  en = $localize`:@@en:en`;
  test = 'test';

  totalUsers: number = 0;
  businessUsers: number = 0;
  personalUsers: number = 0;
  inactiveUsers: number = 0;

  constructor(private usersService: UsersService, public accountService: AccountService) {
    this.accountService.currentUser$.pipe(take(1)).subscribe({
      next: (user) => {
        this.userParams = new UserParams();
        if (user) this.user = user;
      },
    });
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.loadUsers();
    }
  }

  typeOptions = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Personal' },
    { id: 2, name: 'Business' },
  ];

  cityOptions = [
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
  selectedCity: any = null;
  selectedStatus: any = null;

  onTypeSelected(selectedType: any) {
    this.selectedType = selectedType;
    this.filterUsers();
  }

  onCitySelected(selectedCity: any) {
    this.selectedCity = selectedCity;
    this.filterUsers();
  }

  onStatusSelected(selectedStatus: any) {
    this.selectedStatus = selectedStatus;
    this.filterUsers();
  }

  loadUsers() {
    this.usersService.getUsers().subscribe({
      next: (response) => {
        console.log(response);
        this.users = response;
        this.updateUserCounts();
        this.filterUsers();
      },
    });
  }

  updateUserCounts() {
    this.totalUsers = this.users.length;
    this.businessUsers = this.users.filter((user) => user.accountType === 'Business').length;
    this.personalUsers = this.users.filter((user) => user.accountType === 'Personal').length;
    this.inactiveUsers = this.users.filter((user) => !user.isActive).length;
  }
  filterUsers() {
    const lowerSearchTerm = this.searchTerm.toLowerCase();

    this.filteredUsers = this.users.filter((user) => {
      const matchesType =
        !this.selectedType ||
        this.selectedType.name === 'All' ||
        user.accountType === this.selectedType.name;
      const matchesStatus =
        !this.selectedStatus ||
        this.selectedStatus.name === 'All' ||
        (this.selectedStatus.name === 'Active' ? user.isActive : !user.isActive);
      const matchesCity =
        !this.selectedCity ||
        this.selectedCity.name === 'All' ||
        user.city === this.selectedCity.name;

      const matchesSearch =
        !this.searchTerm ||
        (user.username && user.username.toLowerCase().includes(lowerSearchTerm)) ||
        (user.firstName && user.firstName.toLowerCase().includes(lowerSearchTerm)) ||
        (user.lastName && user.lastName.toLowerCase().includes(lowerSearchTerm)) ||
        (user.email && user.email.toLowerCase().includes(lowerSearchTerm)) ||
        (user.phoneNumber && user.phoneNumber.toLowerCase().includes(lowerSearchTerm)) ||
        (user.nationalOrIqamaID &&
          user.nationalOrIqamaID.toLowerCase().includes(lowerSearchTerm)) ||
        (user.country && user.country.toLowerCase().includes(lowerSearchTerm)) ||
        (user.city && user.city.toLowerCase().includes(lowerSearchTerm)) ||
        (user.accountType && user.accountType.toLowerCase().includes(lowerSearchTerm)) ||
        (lowerSearchTerm === 'active' && user.isActive) ||
        (lowerSearchTerm === 'inactive' && !user.isActive);

      return matchesType && matchesStatus && matchesCity && matchesSearch;
    });
  }

  // onCardClick(filterType: string) {
  //   switch (filterType) {
  //     case 'total':
  //       this.clearFilter();
  //       break;
  //     case 'business':
  //       this.selectedType = { id: 2, name: 'Business' };
  //       break;
  //     case 'personal':
  //       this.selectedType = { id: 1, name: 'Personal' };
  //       break;
  //     case 'inactive':
  //       this.selectedStatus = { id: 2, name: 'Inactive' };
  //       break;
  //   }
  //   this.filterUsers();
  // }

  clearFilter() {
    this.selectedType = null;
    this.selectedCity = null;
    this.selectedStatus = null;
    this.searchTerm = '';
    this.filterUsers();
  }

  loadPreviousPage() {
    if (this.userParams && this.pagination?.currentPage && this.pagination.currentPage > 1) {
      this.userParams.pageNumber--;
      this.loadUsers();
    }
  }

  loadNextPage() {
    if (
      this.userParams &&
      this.pagination?.currentPage &&
      this.pagination.currentPage < this.pagination.totalPages
    ) {
      this.userParams.pageNumber++;
      this.loadUsers();
    }
  }

  setPage(page: number) {
    if (!this.userParams) return;
    this.userParams.pageNumber = page;
    this.loadUsers();
  }

  onPageClick(page: number | string): void {
    if (typeof page === 'number') {
      this.setPage(page);
    }
  }

  pagesArray(): (number | string)[] {
    console.log('this');
    if (!this.pagination) return [];

    const totalPages = this.pagination.totalPages;
    const currentPage = this.pagination.currentPage;

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [];

    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, '...', totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
    }

    return pages;
  }
}
