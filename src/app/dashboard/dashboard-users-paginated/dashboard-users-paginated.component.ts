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

@Component({
  selector: 'app-dashboard-users',
  standalone: true,
  imports: [CommonModule, RouterLink, PaginationComponent, DashboardCardComponent],
  templateUrl: './dashboard-users-paginated.component.html',
  styleUrls: ['./dashboard-users-paginated.component.scss']
})
export class DashboardUsersPaginatedComponent {
  users: UserModel[] = [];
  pagination: Pagination | undefined;
  userParams: UserParams | undefined;
  user: User | undefined;
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';

  constructor(private usersService: UsersService, public accountService: AccountService) {
    this.accountService.currentUser$.pipe(take(1)).subscribe({
      next: (user) => {
        this.userParams = new UserParams();
        if (user)
          this.user = user;
      }
    });
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.loadUsers();
    }
  }

  loadUsers() {
    if (!this.userParams) return;
    this.usersService.getUsersPaginated(this.userParams).subscribe({
      next: (response) => {
        if (response.result && response.pagination) {
          this.users = response.result;
          this.pagination = response.pagination;
        }
      }
    });
  }

  loadPreviousPage() {
    if (this.userParams && this.pagination?.currentPage && this.pagination.currentPage > 1) {
      this.userParams.pageNumber--;
      this.loadUsers();
    }
  }

  loadNextPage() {
    if (this.userParams && this.pagination?.currentPage && this.pagination.currentPage < this.pagination.totalPages) {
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
    console.log("this");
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
