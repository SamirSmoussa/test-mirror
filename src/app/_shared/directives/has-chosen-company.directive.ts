// TODO: Delete. use HasChosenCompanyAndNoRolesDirective instead

import {
  Directive,
  Input,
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
  selector: '[appIsCompany]',
  standalone: true,
})
export class IsCompanyDirective implements OnInit {
  @Input() appIsCompany: boolean = true;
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
      if ((this.appIsCompany && hasChosenCompany) || (!this.appIsCompany && !hasChosenCompany)) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainerRef.clear();
      }
    }
  }
}
