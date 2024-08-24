import { Directive, Input, OnInit, PLATFORM_ID, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { User } from '../_models/user';
import { AccountService } from '../_services/account.service';
import { take } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appHasNoRole]', // *appHasNoRole="['Admin', 'Thing']"
  standalone: true
})
export class HasNoRoleDirective implements OnInit {
  @Input() appHasNoRole: string[] = [];
  user: User = {} as User;
  private readonly platformId = inject(PLATFORM_ID);

  constructor(
    private viewContainerRef: ViewContainerRef,
    private templateRef: TemplateRef<any>,
    private accountService: AccountService
  ) { }

  ngOnInit(): void {
    this.accountService.currentUser$.pipe(take(1)).subscribe({
      next: user => {
        if (user) {
          this.user = user;
        }
      }
    });
    if (isPlatformBrowser(this.platformId)) {
      if (this.user.roles.every(role => !this.appHasNoRole.includes(role))) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainerRef.clear();
      }
    }
  }
}
