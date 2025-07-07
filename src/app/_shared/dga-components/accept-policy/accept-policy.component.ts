import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-accept-policy',
  templateUrl: './accept-policy.component.html',
  styleUrls: ['./accept-policy.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class AcceptPolicyComponent {
  en = $localize`:@@en:en`;
  isBrowser: boolean;
  acceptPolicyValue: string | null | boolean = true;
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }



  ngAfterViewInit() {
    if (this.isBrowser) {
      const accepted = localStorage.getItem('acceptPolicy') === 'true';

      if (!accepted) {
        setTimeout(() => {
          this.acceptPolicyValue = false; // Show banner after 5s only if not accepted
        }, 10000);
      } else {
        this.acceptPolicyValue = true; // Hide immediately
      }
    }
  }


  acceptPolicy() {
    if (this.isBrowser) {
      localStorage.setItem('acceptPolicy', 'true');
      this.acceptPolicyValue = localStorage.getItem('acceptPolicy');
    }
  }
}
