// mobile-menu.component.ts
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { animate, style, transition, trigger } from '@angular/animations';

// Interfaces
interface SubMenuItem {
  title: string;
  titleEn: string;
  url: string;
  external?: boolean;
}

interface ChildMenuItem {
  title: string;
  titleEn: string;
  hasTitle?: boolean;
  url?: string;
  external?: boolean;
  children: SubMenuItem[];
}

interface MenuItem {
  title: string;
  titleEn: string;
  url?: string;
  external?: boolean;
  children?: ChildMenuItem[];
  isOpen?: boolean;
}

@Component({
  selector: 'app-mobile-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  animations: [
    trigger('slideMenu', [
      transition(':enter', [
        style({ transform: 'translateX({{ direction }})' }),
        animate('300ms linear', style({ transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        style({ transform: 'translateX(0)' }),
        animate('300ms linear', style({ transform: 'translateX({{ direction }})' }))
      ])
    ])
  ],
  template: `
    <nav>
      <!-- Mobile Menu Overlay -->
      <div *ngIf="initialized"
      class="2xl:hidden fixed inset-0 z-[1000] transition-all duration-300 ease-in-out"
    [ngClass]="{
      'bg-black/40 opacity-100 pointer-events-auto': isOpen,
      'bg-black/0 opacity-0 pointer-events-none': !isOpen
    }"
    (click)="onClose()">

        <!-- Menu Container -->
        <div *ngIf="isOpen"
        [@slideMenu]="getSlideAnimation()"
        class="absolute inset-y-0 start-0 w-[85%] max-w-[400px] bg-white shadow-xl"
        (click)="$event.stopPropagation()">

          <!-- Header -->
          <div class="flex justify-between items-center p-4 border-b border-[var(--dga-gray-border-color)]">
            <!-- Language & Search -->
            <div class="flex items-stretch gap-3">
              <!-- Language Switch -->
              <a *ngIf="en == 'en'"
                [href]="changeLang('ar')"
                (click)="saveLang('ar')"
                class="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F8F9FA] hover:bg-[var(--dga-gray-border-color)] text-[var(--dga-black-text-color)] transition-all">
                <img   src="../../../../assets/images/dga-icons/Leading Icon.svg"
                class="w-5 h-5" alt="language" loading="lazy"/>
                <span class="text-sm">العربية</span>
              </a>
              <a *ngIf="en == 'ar'"
                [href]="changeLang('en')"
                (click)="saveLang('en')"
                class="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F8F9FA] hover:bg-[var(--dga-gray-border-color)] text-[var(--dga-black-text-color)] transition-all">
                <img src="../../../../assets/images/dga-icons/Leading Icon.svg" class="w-5 h-5" alt="language" loading="lazy"/>
                <span class="text-sm">EN</span>
              </a>

              <!-- Search -->
              <button (click)="onOpenOverlay()"

                    class="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F8F9FA] hover:bg-[var(--dga-gray-border-color)] text-[var(--dga-black-text-color)] transition-all">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span class="text-sm">{{ en == "en" ? "Search" : "بحث" }}</span>
              </button>
              <button (click)="redirectToEservice()"

                    class="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F8F9FA] hover:bg-[var(--dga-gray-border-color)] text-[var(--dga-black-text-color)] transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.19416 14.8369C9.74816 12.7209 14.2525 12.7207 17.8065 14.8369C17.9227 14.9061 18.0659 14.9875 18.2283 15.0791C18.9412 15.4812 20.0195 16.089 20.7576 16.8115C21.2193 17.2634 21.6574 17.8593 21.7371 18.5889C21.8219 19.3647 21.4835 20.0924 20.8045 20.7393C19.6331 21.8553 18.2273 22.75 16.409 22.75H7.59064C5.77245 22.7499 4.36654 21.8553 3.19514 20.7393C2.51633 20.0924 2.17777 19.3646 2.26252 18.5889C2.34227 17.8593 2.78132 17.2634 3.24299 16.8115C3.98115 16.0891 5.05859 15.4812 5.77131 15.0791C5.93392 14.9874 6.07788 14.9062 6.19416 14.8369ZM17.0389 16.126C13.9578 14.2914 10.0429 14.2915 6.96174 16.126C6.79389 16.2259 6.60946 16.3302 6.41682 16.4395C5.70421 16.8437 4.87191 17.316 4.29182 17.8838C3.93175 18.2363 3.77829 18.5273 3.75373 18.752C3.73429 18.9303 3.77984 19.2242 4.23029 19.6533C5.26607 20.6401 6.31831 21.2499 7.59064 21.25H16.409C17.6815 21.25 18.7345 20.6402 19.7703 19.6533C20.2206 19.2243 20.2654 18.9303 20.2459 18.752C20.2214 18.5273 20.068 18.2363 19.7078 17.8838C19.1277 17.316 18.2954 16.8437 17.5828 16.4395C17.3903 16.3302 17.2066 16.2259 17.0389 16.126ZM11.9998 1.25C14.8993 1.25 17.2498 3.6005 17.2498 6.5C17.2498 9.39949 14.8993 11.75 11.9998 11.75C9.10033 11.75 6.74982 9.39949 6.74982 6.5C6.74982 3.6005 9.10033 1.25 11.9998 1.25ZM11.9998 2.75C9.92876 2.75 8.24982 4.42893 8.24982 6.5C8.24982 8.57107 9.92876 10.25 11.9998 10.25C14.0709 10.25 15.7498 8.57107 15.7498 6.5C15.7498 4.42893 14.0709 2.75 11.9998 2.75Z" fill="#161616"/>
                </svg>
                
              </button>
            </div>

            <!-- Close Button -->
            <button (click)="onClose()"
                    class="p-2 rounded-lg hover:bg-[var(--dga-gray-border-color)] text-[var(--dga-black-text-color)] transition-all">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Menu Items -->
          <div class="overflow-y-auto py-4 h-[calc(100vh-4rem)] " >

          <div [routerLink]="'/'" class="flex cursor-pointer group justify-between items-center border-b-2 border-[var(--dga-gray-border-color)] p-3  transition-all duration-200">
              <div class=" text-[16px] w-[90%] py-2 rounded-md   group-active:bg-[var(--bg-gray-card-active)] font-semibold text-[var(--dga-black-text-color)] transition-all duration-300 ease-in-out"
              [ngClass]="{'bg-[var(--bg-gray-card-active)]': isRouteActive('/')}">
              <a [routerLink]="'/'"
     (click)="onClose()"
     routerLinkActive="text-[#194F82] font-medium"
     class="text-[16px] cursor-pointer relative font-semibold text-[var(--dga-black-text-color)] group-hover:underline group-hover:ps-4  block transition-all duration-300 ease-in-out"
     [ngClass]="{'font-semibold  ps-4 text-[var(--navbar-bg-color-active)]': isRouteActive('/')}">
     {{ en == 'en' ? 'Home' : 'الرئيسية' }}
     <div class="absolute bottom-0 start-0 w-[6px] h-full group-hover:block rounded-full group-hover:bg-gray-400 group-active:bg-[var(--dga-black-text-color)] hidden"
     [ngClass]="{'block bg-[var(--navbar-bg-color-active)]': isRouteActive('/'), 'hidden': !isRouteActive('/')}"></div>
     </a>
              </div>

</div>

            <ng-container *ngFor="let item of menuItems">
              <ng-container *ngTemplateOutlet="menuItemTemplate; context: { item: item, level: 0 }">
              </ng-container>
            </ng-container>
          </div>
        </div>
      </div>

      <!-- Menu Item Template -->
      <ng-template #menuItemTemplate let-item="item" let-level="level">
        <div class="">


          <!-- Parent Item -->
          <div class="flex group cursor-pointer justify-between items-center border-b-2 border-[var(--dga-gray-border-color)] p-3  transition-all duration-200"
              (click)="toggleMenuItem(item)" [routerLink]="item.url !== '' ? item.url : null">

            <!-- Title -->
            <div class="flex w-full  items-center gap-3">

              <span *ngIf="item.url == ''" class="text-[16px] font-semibold text-[var(--dga-black-text-color)]">
                {{ en == 'en' ? item.titleEn : item.title }}
              </span>
              <div *ngIf="item.url !== ''" class="w-[calc(100%-10%)] p-2 rounded-md   text-[16px] active:bg-[var(--bg-gray-card-active)] transition-all duration-200  font-semibold text-[var(--dga-black-text-color)]"
              [ngClass]="{'rounded-lg w-[90%] group-active:bg-[var(--bg-gray-card-active)] transition-all bg-[var(--bg-gray-card-active)]': isRouteActive(item.url)}">



              <a [routerLink]="item.url"
     (click)="onClose()"
     routerLinkActive="text-[#194F82] font-medium"
     class="text-[16px] cursor-pointer relative font-semibold text-[var(--dga-black-text-color)] group-hover:underline group-hover:ps-4  block transition-all duration-300 ease-in-out"
     [ngClass]="{'font-semibold  ps-4 text-[var(--navbar-bg-color-active)]': isRouteActive(item.url)}">
     {{ en == 'en' ? item.titleEn : item.title }}
     <div class="absolute bottom-0 start-0 w-[6px] h-full group-hover:block rounded-full group-hover:bg-gray-400 group-active:bg-[var(--dga-black-text-color)] hidden"
     [ngClass]="{'block bg-[var(--navbar-bg-color-active)]': isRouteActive(item.url), 'hidden': !isRouteActive(item.url)}"></div>
     </a>



</div>

            </div>

            <!-- Arrow -->
            <svg *ngIf="item.children?.length"
                class="w-5 h-5 text-[var(--dga-black-text-color)] transition-transform duration-200"
                [ngClass]="{'rotate-180': item.isOpen}"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          <!-- Children -->
          <div *ngIf="item.isOpen && item.children?.length"
              [@slideInOut]
              class=" ps-4  border-b-2 border-[var(--dga-gray-border-color)]">
            <ng-container *ngFor="let child of item.children">
              <!-- Section Title -->
              <div *ngIf="child.hasTitle"
                  class="px-2 py-3 text-sm font-bold text-[var(--dga-green-text-color)]">
                {{ en == 'en' ? child.titleEn : child.title }}
              </div>

              <!-- Child Items -->
              <ng-container *ngFor="let subItem of child.children">
                <div [routerLink]="[subItem.url]" class=" group cursor-pointer">
                <div class="p-3  rounded-lg w-[90%] group-active:bg-[var(--bg-gray-card-active)] transition-all"
                    [ngClass]="{'bg-[var(--bg-gray-card-active)]': isRouteActive(subItem.url)}">



                  <!-- Internal Link -->

                    <a *ngIf="!subItem.external"
                    [routerLink]="[subItem.url]"
     (click)="onClose()"
     routerLinkActive="text-[#194F82] font-medium"
     class="text-[16px] cursor-pointer relative font-semibold text-[var(--dga-black-text-color)] group-hover:underline group-hover:ps-4  block transition-all duration-300 ease-in-out"
     [ngClass]="{'font-semibold  ps-4 text-[var(--navbar-bg-color-active)]': isRouteActive(subItem.url)}">
     {{ en == 'en' ? subItem.titleEn : subItem.title }}
     <div class="absolute bottom-0 start-0 w-[6px] h-full group-hover:block rounded-full group-hover:bg-gray-400 group-active:bg-[var(--dga-black-text-color)] hidden"
     [ngClass]="{'block bg-[var(--navbar-bg-color-active)]': isRouteActive(subItem.url), 'hidden': !isRouteActive(subItem.url)}"></div>
     </a>

                  <!-- External Link -->
                  <a *ngIf="subItem.external"
                    [href]="subItem.url"
                    target="_blank"
                    class="text-sm text-[var(--dga-black-text-color)] transition-colors flex items-center gap-2">
                    {{ en == 'en' ? subItem.titleEn : subItem.title }}
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
                </div>

              </ng-container>
            </ng-container>
          </div>
        </div>
      </ng-template>
    </nav>
  `
})
export class MobileMenuComponent implements OnInit {
  @Input() isOpen = false;
  @Input() menuItems: MenuItem[] = [];
  @Output() openOverlay = new EventEmitter<void>();
  @Output() closeMenu = new EventEmitter<void>();

  initialized = false;
  en = $localize`:@@en:en`;

  dirAr = 'translateX(100%)'

  constructor(private router: Router) { }

  ngOnInit() {
    this.initialized = true;
  }

  toggleMenuItem(item: MenuItem): void {
    item.isOpen = !item.isOpen;
  }

  isRouteActive(url: string): boolean {
    if (!url) return false;

    // For home page, keep exact matching
    if (url === '/') {
      return this.router.url === '/';
    }

    return this.router.isActive(url, {
      paths: 'subset', // This will match parent routes
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored'
    });
  }

  isActiveRoute(route: string): boolean {

    return this.router.url === route;
  }


  // isRouteActive(menuItem: any): boolean {
  //   console.log(menuItem);
  //   // Check if the current route matches the parent URL exactly or starts with it
  //   if (menuItem.url && this.router.url.startsWith(menuItem.url)) {
  //     return true;
  //   }

  //   if (menuItem.url === 'services/escalate-complaints-request') {

  //     return false
  //   }

  //   // Recursively check child items
  //   if (menuItem.children) {
  //     return menuItem.children.some((child: any) => this.isRouteActive(child));
  //   }

  //   return false; // Not active if no match found
  // }

  onClose(): void {
    this.isOpen = false;
    this.closeMenu.emit();
  }

  changeLang(lang: string): string {
    return `/${lang}${this.router.url}`;
  }

  // ========== save lang in cookie ==========
  saveLang(lang: string) {
    const days = 365;
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();

    document.cookie = `swa_user_language=${lang}; ${expires}; path=/; domain=.swa.gov.sa; SameSite=Lax`;
  }

  onOpenOverlay() {
    this.closeMenu.emit();
    this.openOverlay.emit();
  }

  getSlideAnimation() {
    const direction = this.en === 'en' ? '-100%' : '100%';
    return {
      value: '',
      params: { direction }
    };
  }

  redirectToEservice() {
    window.open('https://e-services.swa.gov.sa/ar/auth/login');
  }
}
