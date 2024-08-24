import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AccountService } from '../../_shared/_services/account.service';
import { User } from '../../_shared/_models/user';
import { AuthCardComponent } from '../../_shared/auth-components/auth-card/auth-card.component';
import { Company, getFriendlyStatus } from '../../_shared/_models/company';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';

@Component({
  selector: 'app-accout-type-details',
  standalone: true,
  imports: [CommonModule, RouterLink, AuthCardComponent],
  templateUrl: './accout-type-details.component.html',
  styleUrl: './accout-type-details.component.scss',
})
export class AccoutTypeDetailsComponent {
  en = $localize`:@@en:en`;
  user: User | null = null;
  getFriendlyStatus = getFriendlyStatus;
  profileName: string = '';
  // companies: Company[] = [];
  constructor(
    private sweetAlertService: SweetAlertService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    public accountService: AccountService
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // this.sweetAlertService.success(
      //   this.en == 'en' ? 'Success!' : 'تم بنجاح!',
      //   this.en == 'en' ? `Company added successfully.` : `تم إضافة المنشأة بنجاح.`,
      //   this.en == 'en' ? 'OK' : 'حسناً'
      // );
    }

    // logs out as company
    this.accountService.loginAsPersonalOrBusiness('0').subscribe({
      next: (res: any) => {},
    });

    // Fetch user
    this.accountService.currentUser$.subscribe((user) => {
      this.user = user;
    });

    // if (isPlatformBrowser(this.platformId)) {
    //   let currentUserStr = localStorage.getItem('user');
    //   if (currentUserStr) {
    //     try {
    //       let currentUser: any = JSON.parse(currentUserStr);

    //       if (currentUser.companies.length) {
    //         this.companies = currentUser.companies;
    //       }
    //     } catch (error) {
    //       console.error('Error parsing user data:', error);
    //     }
    //   }
    // }
  }

  navigate(route: string) {
    this.router.navigateByUrl(route);
  }

  abbreviateProfileName(profileName: string): string {
    if (!profileName) return '';
    const words = profileName.split(' ');
    const abbreviation = words.map((word) => word.charAt(0)).join('');
    return abbreviation.toUpperCase();
  }

  navigateWithId(company: Company): void {
    // console.log('company');
    // console.log(company.status);
    // If Status Requires Info update
    if (company.status === 2) {
      this.router.navigate([`/auth/${company.id}/establishment/edit`]);
    }

    // If Status Active - login as company
    if (company.status === 1) {
      this.accountService.loginAsPersonalOrBusiness(company.id.toString()).subscribe({
        next: () => {
          // console.log(this.user);
          // Shows late, prints before value is recieved.
          this.router.navigate(['/dashboard/services']);
        },
      });
    }
    // Navigate with query parameter
    // this.router.navigate(['/dashboard/services'], { queryParams: { id: id } });
  }
}
