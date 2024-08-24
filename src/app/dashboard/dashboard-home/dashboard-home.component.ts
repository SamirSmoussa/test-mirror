import { trigger, state, style, transition, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DashboardSidebarMenuService } from '../../_shared/_services/dashboard-sidebar-menu.service';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { ActivatedRoute } from '@angular/router';
import { AccountService } from '../../_shared/_services/account.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, DashboardCardComponent],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.scss',
})
export class DashboardHomeComponent {
  en = $localize`:@@en:en`;
  id: string | null = null;

  constructor(
    private toaster: ToastrService,
    public dashboardSidebarMenuService: DashboardSidebarMenuService,
    private route: ActivatedRoute,
    public accountService: AccountService
  ) {}

  // ngOnInit(): void {
  //   this.route.queryParamMap.subscribe((params) => {
  //     // Access the optional query parameter
  //     this.id = params.get('id');
  //     if (this.id) {
  //       this.loginAsPersonalOrBusiness(this.id);
  //     }
  //   });
  // }

  // loginAsPersonalOrBusiness(companyId: any) {
  //   let model = {
  //     companyId: companyId,
  //   };
  //   this.accountService.loginAsPersonalOrBusiness(model).subscribe({
  //     next: (res: any) => {
  //       console.log('res of choosen company', res);
  //     },
  //     error: (error) => this.toaster.error(error.error.message),
  //   });
  // }
}
