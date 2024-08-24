import {
  Directive,
  OnInit,
  PLATFORM_ID,
  TemplateRef,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { User } from '../_models/user';
import { AccountService } from '../_services/account.service';
import { take } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appHasChosenCompanyAndNoRoles]',
  standalone: true,
})
export class HasChosenCompanyAndNoRolesDirective implements OnInit {
  user: User = {} as User;
  private readonly platformId = inject(PLATFORM_ID);

  constructor(
    private viewContainerRef: ViewContainerRef,
    private templateRef: TemplateRef<any>,
    private accountService: AccountService
  ) {}

  ngOnInit(): void {
    this.accountService.currentUser$.pipe(take(1)).subscribe({
      next: (user) => {
        if (user) {
          this.user = user;
          this.updateView();
        }
      },
    });
  }

  private updateView(): void {
    if (isPlatformBrowser(this.platformId)) {
      const hasChosenCompany = !!this.user.chosenCompany;
      const hasNoRoles = !this.user.roles || this.user.roles.length === 0;

      if (hasChosenCompany && hasNoRoles) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainerRef.clear();
      }
    }
  }
}
