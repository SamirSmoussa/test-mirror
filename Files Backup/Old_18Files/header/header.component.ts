import {
  Component,
  OnInit,
  HostListener,
  ElementRef,
  Inject,
  PLATFORM_ID,
  InjectionToken,
  Optional,
} from '@angular/core';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations'; // Import Angular animation functions
import { Subscription, filter } from 'rxjs';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import {
  CommonModule,
  isPlatformBrowser,
  isPlatformServer,
  PlatformLocation,
} from '@angular/common';
import { fadeInOutAnimation } from '../../animations/animations';
import { DropdownService } from '../../services/dropdown.service';
import { SharedService } from '../../services/shared.service';
import { UrlService } from '../../services/url.service';
// export const FULL_URL = new InjectionToken<string>('fullUrl');

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  animations: [fadeInOutAnimation],
})
export class HeaderComponent implements OnInit {
  currentLang: string = 'ar';
  menuOpen = false;
  isAuthorityRoleMenu = false;
  isRegulatoryMenu = false;
  activeSubMenu = 0;
  mobileMenuOpen = false;
  subscription: Subscription = new Subscription();
  // isScrolled = false;
  isHomeScrolled = false;
  isHomePage = true;
  isBrowser: boolean;
  isServer: boolean;
  openDesktopMenu = true;
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isMedScreen = false;
  isLargeScreen = false;
  isLoaded = false;
  imageSource2: string = '../../assets/images/swa logo.png';
  private platformLocation:PlatformLocation;
  get authoritySection() {
    return this.sharedService.getAuthoritySection();
  }

  setAuthoritySectionTab(number: number) {
    this.sharedService.setAuthoritySection(number);
  }

  get imageSource(): string {
    var defaultImage = '../../assets/images/logos/swa-logo-white.svg';

    // hacky solution
    var isLarge = true;

    if (
      this.isHomePage &&
      !this.isHomeScrolled &&
      !this.mobileMenuOpen &&
      !isLarge
    ) {
      return defaultImage;
    } else if (this.isHomePage && !this.isHomeScrolled && this.mobileMenuOpen) {
      return '../../assets/images/logos/swa-logo-dark.svg';
    } else if (
      this.isHomePage &&
      !this.isHomeScrolled &&
      this.openDesktopMenu &&
      this.en == 'ar'
    ) {
      return '../../assets/images/logos/swa-logo-white.svg';
    } else if (
      this.isHomePage &&
      !this.isHomeScrolled &&
      this.openDesktopMenu &&
      this.en == 'en'
    ) {
      return '../../assets/images/logos/swa-logo-white.svg';
    } else if (this.en == 'ar' || (this.en == 'en' && !isLarge)) {
      return '../../assets/images/logos/swa-logo-dark.svg';
    } else if (this.en == 'en') {
      return '../../assets/images/logos/swa-logo-dark.svg';
    } else {
      return '../../assets/images/logos/swa-logo-dark.svg';
    }
  }

  get imageSourceMobile(): string {
    var defaultImage = '../../assets/images/logos/swa-logo-white.svg';
    // var defaultImage = '../../assets/images/logos/swa-logo-side-dark.svg';

    if (
      this.isHomePage &&
      !this.isHomeScrolled &&
      !this.mobileMenuOpen &&
      !this.isLargeScreen
    ) {
      return defaultImage;
    } else if (this.isHomePage && !this.isHomeScrolled && this.mobileMenuOpen) {
      return '../../assets/images/logos/swa-logo-dark.svg';
    } else if (
      this.isHomePage &&
      !this.isHomeScrolled &&
      this.openDesktopMenu &&
      this.en == 'ar'
    ) {
      return '../../assets/images/logos/swa-logo-white.svg';
    } else if (
      this.isHomePage &&
      !this.isHomeScrolled &&
      this.openDesktopMenu &&
      this.en == 'en'
    ) {
      return '../../assets/images/logos/swa-logo-white.svg';
    } else if (this.en == 'ar' || (this.en == 'en' && !this.isLargeScreen)) {
      return '../../assets/images/logos/swa-logo-dark.svg';
    } else if (this.en == 'en') {
      return '../../assets/images/logos/swa-logo-dark.svg';
    } else {
      return '../../assets/images/logos/swa-logo-white.svg';
    }
  }

  fullUrl = '';
  fullUrlWithoutPath = '';
  constructor(
    private sharedService: SharedService,
    // @Optional() @Inject(FULL_URL) private fullUrl2: InjectionToken<string>,
    private urlService: UrlService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private dropdownService: DropdownService,
    private elRef: ElementRef,
    platformLocation:PlatformLocation
  ) {
    this.platformLocation=platformLocation;
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);
    this.fullUrl = this.urlService.fullSwitchUrl;
    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      );

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        // Check if the current route is the Home page
        const url = this.router.url;

        this.isHomePage =
          url === '/' ||
          url.startsWith('/#') ||
          url.startsWith('/services') ||
          url.startsWith('/service/') ||
          url.startsWith('/board-of-directors') ||
          url.startsWith('/tamkeen');

        if (this.isHomePage) {
          // Perform the desired action here, for example:
          // console.log('User is on the Home page');
          this.isHomeisNotScrolled();
        } else {
          // If it's not the home page, you can handle it here
          // console.log('User is NOT on the Home page');
        }
      });

    this.router.events.subscribe(() => {
      // Check if the current route is the Home page
      const url = this.router.url;
      // this.isHomePage = url === '/' || url === '/home' ||
      //   url.includes('/en/home') && url.endsWith('home') ||
      //   url.startsWith('/ar') && url.endsWith('home') ||
      //   url === '/en' || url === '/ar';

      this.isHomePage =
        url === '/' ||
        url.startsWith('/#') ||
        url.startsWith('/services') ||
        url.startsWith('/service/') ||
        url.startsWith('/board-of-directors') ||
        url.startsWith('/tamkeen');

      // Check if the URL ends with any fragment after a home page route
      const hasHomeFragment = url.match(/\/(en|ar)?(\/home)?(#\w+)/);

      // enforcing scrolled style (white background and dark text) on non-Home pages
      if (!this.isHomePage) {
        // this.isScrolled = true;
        this.isHomeScrolled = false;
        // this.dropdownService.toggleDropdown(false);
        this.openDesktopMenu = true;
      }

      // Reset State
      this.toggleDropdown(0);
    });
  }

  ngOnInit(): void {
    // if (this.isServer) console.log(this.host + "yes");
    // if (this.isServer) console.log(this.serverFullUrl + "aaa");

    this.subscription = this.dropdownService.isOpen$.subscribe((isOpen) => {
      this.menuOpen = isOpen;
    });

    // Call checkScreenSize once on component initialization
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  toggleDropdown(number: number = 0) {
    // If same menu clicked, close all
    if (number == this.activeSubMenu) {
      this.dropdownService.toggleDropdown(false);
      this.activeSubMenu = 0;
      this.isAuthorityRoleMenu = false;
      this.isRegulatoryMenu = false;
    }
    // Default close all
    else if (number == 0) {
      this.dropdownService.toggleDropdown(false);
      this.activeSubMenu = 0;
      this.isAuthorityRoleMenu = false;
      this.isRegulatoryMenu = false;
      // Close mobile menu when scrolling to AuthorityRoleSection
      this.mobileMenuOpen = false;
    }
    // Authority Role Sub-Menu
    else if (number == 1) {
      this.dropdownService.toggleDropdown(true);
      this.activeSubMenu = number;
      this.isAuthorityRoleMenu = true;
      this.isRegulatoryMenu = false;
    }
    // Regulatory Role Sub-Menu
    else if (number == 2) {
      this.dropdownService.toggleDropdown(true);
      this.activeSubMenu = number;
      this.isAuthorityRoleMenu = false;
      this.isRegulatoryMenu = true;
    }
  }

  closeDropdown() {
    setTimeout(() => {
      this.dropdownService.toggleDropdown(false);
      // this.toggleDropdown(0)
    }, 100);
  }

  toggleMobileMenu() {
    // this.openDesktopMenu = !this.openDesktopMenu;
    // this.mobileMenuOpen = !this.mobileMenuOpen;
    if (this.mobileMenuOpen) {
      this.mobileMenuOpen = false;
      this.toggleDropdown(0);
    } else {
      this.mobileMenuOpen = true;
      this.toggleDropdown(0);
    }
    // if (this.mobileMenuOpen) {
    //   // this.isScrolled = true;

    // } else {
    //   if (this.isBrowser) {
    //     this.onWindowScroll();
    //   }
    // }
  }

  toggleDesktopMenu() {
    // this.openDesktopMenu = !this.openDesktopMenu;

    if (this.openDesktopMenu) {
      // this.isScrolled = true;
    } else {
      if (this.isBrowser) {
        this.onWindowScroll();
      }
    }
  }

  toggleMenu() {
    const isMobile = window.innerWidth <= 768; // assuming 768px as the breakpoint for mobile screens
    if (isMobile) {
      this.mobileMenuOpen = !this.mobileMenuOpen;
      if (this.mobileMenuOpen) {
        // Code specific to mobile menu open
      } else {
        if (this.isBrowser) {
          this.onWindowScroll();
        }
      }
    } else {
      // this.openDesktopMenu = !this.openDesktopMenu;
      if (this.openDesktopMenu) {
        // Code specific to desktop menu open
      } else {
        if (this.isBrowser) {
          this.onWindowScroll();
        }
      }
    }
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }

  isHomeisNotScrolled() {
    setTimeout(() => {
      this.isHomePage = true;
      this.isHomeScrolled = false;
      // this.openDesktopMenu = false;
    }, 10);
  }

  scrollToSection(sectionId: string, event: MouseEvent, offset = 100) {
    // Default offset is 100px
    event.preventDefault();
    this.router.navigateByUrl('/').then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetPosition = element.offsetTop - offset; // Use the provided offset
          if (this.isBrowser) {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            });
          }
        }
      }, 0);
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  @HostListener('window:DOMContentLoaded', ['$event'])
  onLoad(event: any) {
    // Call checkScreenSize once on DOMContentLoaded
    setTimeout(() => {}, 2000);

    this.isLoaded = true;

    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width <= 768;
    this.isMedScreen = width > 768 && width <= 1024;
    this.isLargeScreen = width >= 1024;
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (!this.elRef.nativeElement.contains(event.target)) {
      // this.dropdownService.toggleDropdown(false);
      this.toggleDropdown(0);
    }
  }

  // @HostListener('window:scroll', [])
  // onWindowScroll() {
  //   const threshold = 800;
  //   this.isScrolled = window.scrollY > threshold;
  // }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.isHomePage) {
      const threshold = 350;
      const top = 0;
      this.isHomeScrolled = window.scrollY > threshold;
      // if (window.scrollY > threshold && this.openDesktopMenu) {
      //   // this.openDesktopMenu = false;
      //   this.dropdownService.toggleDropdown(false);
      // }

      if (window.scrollY > 600 && window.scrollY < 700 && this.menuOpen) {
        // this.dropdownService.toggleDropdown(false);
        this.toggleDropdown(0);
      }
      // this.isScrolled = window.scrollY > threshold;
    } else {
      // enforcing scrolled style (white background and dark text) on non-Home pages
      if (this.isHomePage) {
        // this.dropdownService.toggleDropdown(false);
        this.toggleDropdown(0);
      }
    }
  }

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
    else if(this.isServer){
      
      const protocol = this.platformLocation.protocol.replace(':', '');
      //if hostname is blank return the default address
      if(this.platformLocation.hostname.trim.length==0){
        return 'http://localhost:4000/en/';
      }
          const host = this.platformLocation.hostname;
          const port = this.platformLocation.port ? `:${this.platformLocation.port}` : '';
          const path = this.platformLocation.pathname + this.platformLocation.search;
          newFullUrl=`${protocol}://${host}${port}${path}`;
          const langRegex = /\/(ar|en)(\/|$)/;
          if (langRegex.test(newFullUrl)) {
            // Replace the existing language segment with the new language
            newFullUrl = newFullUrl.replace(langRegex, `/${lang}$2`);
          } 
          else {
            // If the URL does not contain a language segment, add the new language segment
            if (newFullUrl.endsWith('/')) {
              newFullUrl = `${protocol}://${host}${port}` + '/' + lang;
            } else {
              newFullUrl = `${protocol}://{${host}${port}` + '/' + lang;
            }
          }
        
    }

    return newFullUrl;
  }
}
