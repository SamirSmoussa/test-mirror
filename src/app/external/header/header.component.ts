// src/app/header/header.component.ts
import {
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { User } from '../../_shared/_models/user';
import { AccountService } from '../../_shared/_services/account.service';
import { ClickOutsideDirective } from '../../_shared/directives/click-outside.directive';
import { HasRoleDirective } from '../../_shared/directives/has-role.directive';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ClickOutsideDirective,
    RouterModule,
    HasRoleDirective,
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  currentLang: string = 'ar';
  en = $localize`:@@en:en`;
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';

  isActiveToggleMenu: boolean = false;

  model: any = {
    username: 'Ravi',
    password: 'Pa$$w0rd',
  };
  user: User | null = null;

  // of(null) is used to initialize the observable with a null value.
  currentUser$: Observable<User | null> = of(null);

  loggedIn = false;
  mobileMenuOpen = false;
  showDropdown = false;
  activeTab: string = '';

  navigation = [
    { name: this.en == 'en' ? 'Home' : 'الرئيسية', href: '/' },
    { name: this.en == 'en' ? 'E-Services' : 'الخدمات الإلكترونية', href: '/e-servers' },
    { name: this.en == 'en' ? 'Test Secure Files' : 'اختبار الملفات الآمنة', href: '/test-secure-files' },
    { name: this.en == 'en' ? 'Login' : 'تسجيل الدخول', href: '/auth/login' },
  ];
  
  navigationTab = [
    {
      name: this.en == 'en' ? 'About us' : 'من نحن',
      href: '/about-us',
      logoSrc: '../../../assets/dashboard/header-icons/briefcase.svg',
    },
    {
      name: this.en == 'en' ? 'E-Services' : 'الخدمات الإلكترونية',
      href: '/e-services',
      logoSrc: '../../../assets/dashboard/header-icons/file-text.svg',
    },
    {
      name: this.en == 'en' ? 'Guidelines' : 'الإرشادات',
      href: '/guidelines',
      logoSrc: '../../../assets/dashboard/header-icons/book.svg',
    },
    {
      name: this.en == 'en' ? 'FAQs' : 'الأسئلة الشائعة',
      href: '/faqs',
      logoSrc: '../../../assets/dashboard/header-icons/users.svg',
    },
    {
      name: this.en == 'en' ? 'Contact us' : 'اتصل بنا',
      href: '/contact-us',
      logoSrc: '../../../assets/dashboard/header-icons/mail.svg',
    },
  ];
  

  constructor(
    public accountService: AccountService,
    private router: Router,
    private toaster: ToastrService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private elRef: ElementRef
  ) {
    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      );
  }

  ngOnInit() {
    this.setActiveTabFromUrl();
    // this.activeTab = this.navigationTab[0].href;
    this.router.events.subscribe((event: any) => {
      if (event instanceof NavigationEnd) {
        let currentUrl = event.urlAfterRedirects;
        this.activeTab =
          this.navigationTab.find(
            (tab: any) => tab.href === event.urlAfterRedirects
          )?.href || '';
        if (currentUrl.includes('/service-details')) {
          this.activeTab = '/e-services';
        }
      }
    });
    this.accountService.currentUser$.subscribe((user) => {
      this.user = user;
    });
  }

  login() {
    // No need to unsubscripe since the service doing http request.
    this.accountService.login(this.model).subscribe({
      next: () => {
        this.showDropdown = false;
        this.router.navigateByUrl('/users');
      },
      // error: error => this.toaster.error(error.error.message)
    });
  }

  logout() {
    this.accountService.logout();
    this.showDropdown = false;
    this.router.navigateByUrl('/');
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  hideDropdown() {
    this.showDropdown = false;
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

  toggleMenu() {
    this.isActiveToggleMenu = !this.isActiveToggleMenu;
    if (window.innerWidth <= 767 && this.isActiveToggleMenu) {
      (document.querySelector('body') as HTMLElement).style.overflow = 'hidden';
    } else {
      (document.querySelector('body') as HTMLElement).style.overflow = 'unset';
    }
  }

  setActiveTab(tabHref: string) {
    this.isActiveToggleMenu = false;
    this.activeTab = tabHref;
    this.router.navigateByUrl(tabHref);
  }

  setActiveTabFromUrl() {
    const currentUrl = this.router.url.split('?')[0];
    if (currentUrl === '/') {
      this.activeTab = '/about-us';
    } else {
      this.activeTab =
        this.navigationTab.find((tab: any) => tab.href === currentUrl)?.href ||
        '';
    }
  }
}
