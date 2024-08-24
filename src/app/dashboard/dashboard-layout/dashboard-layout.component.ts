import { CommonModule } from '@angular/common';
import { Component, PLATFORM_ID, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { Observable, of } from 'rxjs';
import { User } from '../../_shared/_models/user';
import { AccountService } from '../../_shared/_services/account.service';
import { DashboardSidebarMenuService } from '../../_shared/_services/dashboard-sidebar-menu.service';
import { ClickOutsideDirective } from '../../_shared/directives/click-outside.directive';
import { MenuLinkComponent } from './menu-link/menu-link.component';
import { HasRoleDirective } from '../../_shared/directives/has-role.directive';
import { HasNoRoleDirective } from '../../_shared/directives/has-no-role.directive';
import { IsCompanyDirective } from '../../_shared/directives/has-chosen-company.directive';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { MenuItemComponent } from './menu-item/menu-item.component';
import { HasChosenCompanyAndNoRolesDirective } from '../../_shared/directives/has-chosen-company-and-no-roles.directive';
import { HasNoRolesDirective } from '../../_shared/directives/has-no-roles.directive';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterModule,
    CommonModule,
    ClickOutsideDirective,
    MenuLinkComponent,
    HasRoleDirective,
    HasNoRoleDirective,
    IsCompanyDirective,
    MenuItemComponent,
    HasChosenCompanyAndNoRolesDirective,
    HasNoRolesDirective,
  ],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.scss',
})
export class DashboardLayoutComponent {
  id: string | null = null;

  user: User | null = null;
  initials: string = '';
  // of(null) is used to initialize the observable with a null value.
  // currentUser$: Observable<User | null> = of(null);
  en = $localize`:@@en:en`;
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';

  constructor(
    public dashboardSidebarMenuService: DashboardSidebarMenuService,
    public accountService: AccountService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  ngOnInit() {
    this.accountService.currentUser$.subscribe((user) => {
      // console.log('user', user);
      // console.log('roles', user?.roles);
      this.user = user;
      if (user) {
        let islogedinasCompany = user.islogedinasCompany && user.chosenCompany;
        if (islogedinasCompany) {
          let chosenCompanyName = user.chosenCompany.companyNameEnglish;
          this.initials = this.accountService.getInitialsFirstTwoLetters(chosenCompanyName);
        } else {
          this.initials = this.accountService.getInitialsFirstTwoLetters(this.user?.firstName!);
        }
      }
    });

    if (this.isBrowser) {
      this.route.queryParamMap.subscribe((params) => {
        // Access the optional query parameter
        this.id = params.get('id');
        if (this.id) {
          this.loginAsPersonalOrBusiness(this.id);
        }
      });
    }
  }

  loginAsPersonalOrBusiness(companyId: any) {
    let model = {
      companyId: companyId,
    };
    this.accountService.loginAsPersonalOrBusiness(companyId).subscribe({
      next: (res: any) => {
        // console.log('res', res);
        // Shows late, prints before value is recieved.
        // console.log('res of choosen company', res);
      },
    });
  }

  logout() {
    this.accountService.logout();
    this.router.navigateByUrl('/');
  }

  fullUrl = '';

  changeLang(lang: String) {
    let newFullUrl = '' + this.fullUrl;
    if (this.isBrowser) {
      newFullUrl = window.location.href;
      let hostname = window.location.host;

      // Regular expression to match the language part in the URL
      const langRegex = /\/(ar|en)(\/|$)/;

      if (langRegex.test(newFullUrl)) {
        // Replace the existing language segment with the new language
        newFullUrl = newFullUrl.replace(langRegex, `/${lang}$2`);
      } else {
        // If the URL does not contain a language segment, add the new language segment
        if (newFullUrl.endsWith('/')) {
          newFullUrl = hostname + '/' + lang;
        } else {
          newFullUrl = hostname + '/' + lang;
        }
      }
    }

    return newFullUrl;
  }
}
