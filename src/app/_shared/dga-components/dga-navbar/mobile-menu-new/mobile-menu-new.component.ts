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
            <div class="flex items-center gap-3">
              <!-- Language Switch -->
              <a *ngIf="en == 'en'"
                [href]="changeLang('ar')"
                class="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F8F9FA] hover:bg-[var(--dga-gray-border-color)] text-[var(--dga-black-text-color)] transition-all">
                <img   src="../../../../assets/images/dga-icons/Leading Icon.svg"
                class="w-5 h-5" alt="language" loading="lazy"/>
                <span class="text-sm">العربية</span>
              </a>
              <a *ngIf="en == 'ar'"
                [href]="changeLang('en')"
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
}
