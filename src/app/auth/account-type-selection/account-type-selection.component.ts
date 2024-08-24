import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { HasRoleDirective } from '../../_shared/directives/has-role.directive';
import { AccountService } from '../../_shared/_services/account.service';
import { UserModel } from '../../_shared/_models/user-model';

@Component({
  selector: 'app-account-type-selection',
  standalone: true,
  imports: [CommonModule, HasRoleDirective],
  templateUrl: './account-type-selection.component.html',
  styleUrls: ['./account-type-selection.component.scss'],
})
export class AccountTypeSelectionComponent implements OnInit {
  en = $localize`:@@en:en`;
  currentUser: UserModel | null = null;
  currentUserName = '';
  facility = 0;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    private accountService: AccountService
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.loginAsPersonalOrBusiness();
      this.loadCurrentUser();
    }
  }

  private loginAsPersonalOrBusiness(): void {
    this.accountService.loginAsPersonalOrBusiness('0').subscribe({
      next: () => {},
      error: (error) => console.error('Error logging in as personal or business:', error),
    });
  }

  private loadCurrentUser(): void {
    const currentUserStr = localStorage.getItem('user');
    if (currentUserStr) {
      try {
        this.currentUser = JSON.parse(currentUserStr);
        this.facility = this.currentUser?.companies?.length || 0;
        this.currentUserName = this.currentUser
          ? `${this.currentUser.firstName} ${this.currentUser.lastName}`.trim()
          : '';
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }

  logout(): void {
    this.accountService.logout();
    this.router.navigateByUrl('/auth/login');
  }

  navigate(route: string): void {
    this.router.navigateByUrl(route);
  }

  navigateWithId(id: string): void {
    // this.router.navigate(['/dashboard/home'], { queryParams: { id } });
    this.router.navigate(['/dashboard/users']);
  }

  hasAnyRoles(): boolean {
    // console.log('hasAnyRoles', this.currentUser?.roles);
    return (this.currentUser?.roles ?? []).length > 0;
  }
}
