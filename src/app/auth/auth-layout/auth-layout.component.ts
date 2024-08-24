import { CommonModule } from '@angular/common';
import { Component, PLATFORM_ID, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-laayout',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-laayout.component.scss',
})
export class AuthLaayoutComponent {
  constructor(private router: Router) {}

  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';

  en = $localize`:@@en:en`;
  fullUrl = '';
  ngOnInit() {}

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

  // if https://e-service.swa.gov.sa/ -> https://swa.gov.sa/
  // if https://e-service-swa-tst.swa.gov.sa/ -> https://tst.swa.gov.sa/
  // if https://e-service-swa.atit.sa/ -> https://swa.atit.sa/

  gotoHome() {
    if (this.isBrowser) {
      const currentUrl = window.location.href;
      let homeUrl = 'https://swa.gov.sa/';

      if (currentUrl.includes('e-service.swa.gov.sa')) {
        homeUrl = 'https://swa.gov.sa/';
      } else if (currentUrl.includes('e-services-tst.swa.gov.sa')) {
        homeUrl = 'https://tst.swa.gov.sa/';
      } else if (currentUrl.includes('e-service-swa.atit.sa')) {
        homeUrl = 'https://swa.atit.sa/';
      }

      window.location.href = homeUrl;
    }
  }

  // gotoHome() {
  //   if (this.isBrowser) {
  //     const currentUrl = window.location.href;

  //     // Check if the current page is the login page
  //     if (currentUrl.includes('login')) {
  //       let homeUrl = 'https://swa.gov.sa/';

  //       if (currentUrl.includes('e-service.swa.gov.sa')) {
  //         homeUrl = 'https://swa.gov.sa/';
  //       } else if (currentUrl.includes('e-services-tst.swa.gov.sa')) {
  //         homeUrl = 'https://tst.swa.gov.sa/';
  //       } else if (currentUrl.includes('e-service-swa.atit.sa')) {
  //         homeUrl = 'https://swa.atit.sa/';
  //       }

  //       window.location.href = homeUrl;
  //     } else {
  //       // Go back to the previous page
  //       window.history.back();
  //     }
  //   }
  // }
}
