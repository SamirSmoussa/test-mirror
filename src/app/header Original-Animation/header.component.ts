import { Component, OnInit, HostListener, ElementRef, Inject, PLATFORM_ID, InjectionToken, Optional } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations'; // Import Angular animation functions
import { DropdownService } from '../../../src/services/dropdown.service';
import { environment } from '../../../src/environments/environment';
import { Subscription, filter } from 'rxjs';
import { fadeInOutAnimation } from '../../../src/animations/animations';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import { SharedService } from '../../../src/services/shared.service';
import { FormsModule } from '@angular/forms';
export const FULL_URL = new InjectionToken<string>('fullUrl');


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  animations: [fadeInOutAnimation],
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule]
})
export class Header2Component implements OnInit {
  currentLang: string = 'ar';
  menuOpen = false;
  isAuthorityRoleMenu = false;
  isRegulatoryMenu = false;
  activeSubMenu = 0;
  mobileMenuOpen = false;
  subscription: Subscription = new Subscription;
  // isScrolled = false;
  isHomeScrolled = false;
  isHomePage = true;
  isBrowser: boolean;
  isServer: boolean;
  openDesktopMenu = false;
  en = $localize`:@@en:en`;
  isSmallScreen = false;
  isMedScreen = false;
  isLoaded = false;
  imageSource2: string = '../../assets/images/swa logo.png';
  get authoritySection() {
    return this.sharedService.getAuthoritySection();

  }

  setAuthoritySectionTab(number: number) {
    this.sharedService.setAuthoritySection(number);
  }



  get imageSource(): string {
    var defaultImage = '../../assets/images/swa logo.png';
    if (this.isHomePage && !this.isHomeScrolled && !this.mobileMenuOpen && !this.openDesktopMenu) {
      return defaultImage;
    }
    else if (this.isHomePage && !this.isHomeScrolled && this.mobileMenuOpen) {
      return '../../assets/images/swa logo dark.png';
    }
    else if (this.isHomePage && !this.isHomeScrolled && this.openDesktopMenu && this.en == "ar") {
      return '../../assets/images/swa-logo-side-ar.png';
    }
    else if (this.isHomePage && !this.isHomeScrolled && this.openDesktopMenu && this.en == "en") {
      return '../../assets/images/swa-logo-side-en.png';
    }
    else if (this.en == "ar") {

      return '../../assets/images/swa-logo-side-ink-ar.png';
    }
    else if (this.en == "en") {
      // return defaultImage;
      return '../../assets/images/swa-logo-side-ink-ar.png';
    }


    else {
      return '../../assets/images/swa-logo-side-ink-ar.png';
    }
  }

  updateImageSource2(): void {
    if (this.isHomePage && !this.isHomeScrolled && !this.mobileMenuOpen && !this.openDesktopMenu) {
      this.imageSource2 = '../../assets/images/swa logo.png';
    }
    else if (this.isHomePage && !this.isHomeScrolled && this.mobileMenuOpen) {
      this.imageSource2 = '../../assets/images/swa logo dark.png';
    }
    else if (this.isHomePage && !this.isHomeScrolled && this.openDesktopMenu && this.en == "ar") {
      this.imageSource2 = '../../assets/images/swa-logo-side-ar.png';
    }
    else if (this.isHomePage && !this.isHomeScrolled && this.openDesktopMenu && this.en == "en") {
      this.imageSource2 = '../../assets/images/swa-logo-side-en.png';
    }
    else if (this.en == "ar") {
      // setTimeout(() => {
      //   this.imageSource = '../../assets/images/swa-logo-side-ink-ar.png';
      // }, 100); // Set timer for the image change
      this.imageSource2 = '../../assets/images/swa-logo-side-ink-ar.png';

    }
    else if (this.en == "en") {
      this.imageSource2 = '../../assets/images/swa-logo-side-ink-en.png';
    }
    else {
      this.imageSource2 = '../../assets/images/swa-logo-side-ink-ar.png';
    }
  }

  constructor(
    private sharedService: SharedService,
    @Optional() @Inject(FULL_URL) private fullUrl: InjectionToken<string>,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router, private dropdownService: DropdownService, private elRef: ElementRef,) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute('lang');


    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Check if the current route is the Home page
        const url = this.router.url;
        this.isHomePage = url === '/' || url.startsWith('/#');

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



      this.isHomePage = url === '/' ||
        url.startsWith('/#');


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

    this.subscription = this.dropdownService.isOpen$.subscribe(isOpen => {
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
      this.mobileMenuOpen = false
      this.toggleDropdown(0)
    } else {
      this.mobileMenuOpen = true
      this.toggleDropdown(0)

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
    this.openDesktopMenu = !this.openDesktopMenu;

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
      this.openDesktopMenu = !this.openDesktopMenu;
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
      this.openDesktopMenu = false;
    }, 10);
  }

  scrollToSection(sectionId: string, offset = 100) {  // Default offset is 100px
    this.router.navigateByUrl('/').then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetPosition = element.offsetTop - offset;  // Use the provided offset
          if (this.isBrowser) {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }

        }
      }, 0);
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
  }

  @HostListener('window:DOMContentLoaded', ['$event'])
  onLoad(event: any) {
    // Call checkScreenSize once on DOMContentLoaded
    setTimeout(() => {
    }, 2000);

    this.isLoaded = true;

    if (this.isBrowser) {
      this.checkScreenSize(window.innerWidth);
    }
  }

  private checkScreenSize(width: number) {
    this.isSmallScreen = width <= 768;
    this.isMedScreen = width > 768 && width <= 1024;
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

      const threshold = 650;
      const top = 0
      this.isHomeScrolled = window.scrollY > threshold;
      if (window.scrollY > threshold && this.openDesktopMenu) {
        this.openDesktopMenu = false;
        this.dropdownService.toggleDropdown(false);
      }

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


    let newFullUrl = "" + this.fullUrl;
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
