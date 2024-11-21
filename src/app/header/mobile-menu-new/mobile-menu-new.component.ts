import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  ElementRef,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import {
  CommonModule,
  isPlatformBrowser,
  isPlatformServer,
} from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { DropdownService } from '../../../../src/services/dropdown.service';
import { SharedService } from '../../../../src/services/shared.service';
import { UrlService } from '../../../../src/services/url.service';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  selector: 'app-mobile-menu',
  template: `<nav>
    <div
      *ngIf="initialized"
      class="xl:hidden z-[1000] fixed inset-0 bg-white mx-auto max-w-[1500px] px-5 sm:px-4 lg:px-20 text-[var(--dga-green-text-color)] transition-transform duration-300 ease-in-out overflow-hidden flex flex-col"
      [ngClass]="{
        'translate-x-0': isOpen,
        '-translate-x-full': !isOpen,
        'menu-open': isOpen
      }"
    >
      <div
        class="flex  justify-between items-center p-4 border-b-[1.5px] border-[#F9F9F9] relative h-20"
      >
        <div class="flex gap-6">
          <div class="flex gap-2">

         <a
            *ngIf="en == 'en'"
            rel="alternate"
            hreflang="ar"
            href="{{ changeLang('ar') }}"
            class="font-semibold text-base flex flex-row-reverse gap-2 justify-center items-center mb-1 hover:text-[var(--dga-green-text-color)] transition-all duration-150 ease-in-out  text-[#161616]"
            >
            <img
  src="../../../../assets/images/dga-icons/Leading Icon.svg"
  alt="Change language icon"
  width="20"
  height="20"
  loading="lazy"
  class="object-contain"
/>

            العربية

          </a>
          <a
            *ngIf="en == 'ar'"
            rel="alternate"
            hreflang="en"
            href="{{ changeLang('en') }}"
            class="font-semibold flex flex-row-reverse gap-2 justify-center items-center hover:text-[var(--dga-green-text-color)] transition-all duration-150 ease-in-out  text-[#161616]"
            >
            <img
  src="../../../../assets/images/dga-icons/Leading Icon.svg"
  alt="Change language icon"
  width="20"
  height="20"
  loading="lazy"
  class="object-contain"
/>


            EN
          </a>

          </div>


          <!-- Searchbar (Mob Navbar) -->
          <button
            (click)="onOpenOverlay()"
            class=" gap-2 items-center justify-center flex transition-all duration-150 ease-in-out  text-[#161616] font-semibold "
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 17 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="ion:search-outline">
                <path
                  id="Vector"
                  d="M6.91102 2.01348C5.9401 2.01429 4.99122 2.303 4.18438 2.84308C3.37754 3.38317 2.74897 4.15039 2.37816 5.04771C2.00736 5.94503 1.91096 6.93216 2.10118 7.88427C2.29139 8.83638 2.75966 9.7107 3.44678 10.3967C4.1339 11.0826 5.009 11.5495 5.96142 11.7381C6.91384 11.9267 7.90081 11.8287 8.79751 11.4564C9.69422 11.0841 10.4604 10.4542 10.9991 9.64646C11.5379 8.83872 11.825 7.88937 11.8242 6.91845C11.823 5.61651 11.3047 4.36835 10.3834 3.44851C9.46198 2.52867 8.21295 2.01248 6.91102 2.01348Z"
                  stroke="currentColor"
                  stroke-width="1.06182"
                  stroke-miterlimit="10"
                />
                <path
                  id="Vector_2"
                  d="M10.5811 10.582L14.0124 14.0076"
                  stroke="currentColor"
                  stroke-width="1.06182"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                />
              </g>
            </svg>
            {{ en == "en" ? "Search" : "بحث" }}
          </button>


        </div>
        <!-- <img
          src="../../assets/images/logos/swa-logo-dark.svg"
          alt="SWA Logo"
          loading="lazy"
          class="h-16 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
        /> -->
        <button (click)="onClose()" class="p-0 text-[var(--dga-green-text-color)]"   [attr.aria-label]="'mobile bar'"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M2.1 13.3C1.7134 13.6866 1.0866 13.6866 0.7 13.3C0.313401 12.9134 0.313401 12.2866 0.7 11.9L5.6 7L0.7 2.1C0.3134 1.7134 0.313401 1.0866 0.7 0.7C1.0866 0.313401 1.7134 0.313401 2.1 0.7L7 5.6L11.9 0.7C12.2866 0.3134 12.9134 0.313401 13.3 0.7C13.6866 1.0866 13.6866 1.7134 13.3 2.1L8.4 7L13.3 11.9C13.6866 12.2866 13.6866 12.9134 13.3 13.3C12.9134 13.6866 12.2866 13.6866 11.9 13.3L7 8.4L2.1 13.3Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>

      <div class="flex-grow overflow-y-auto mt-2 list-none">
        <!-- Home link -->
        <div
          class="flex items-center py-3 px-4 cursor-pointer text-[var(--dga-green-text-color)]"
        >
          <a
            [routerLink]="['/']"
            (click)="onClose()"
            class="text-base font-semibold"
          >
            {{ en == 'en' ? 'Home' : 'الرئيسية' }}
          </a>
        </div>

        <ng-container *ngFor="let item of menuItems">
          <ng-container
            *ngTemplateOutlet="
              menuItemTemplate;
              context: { item: item, level: 0 }
            "
          ></ng-container>
        </ng-container>
      </div>

    </div>

    <ng-template #menuItemTemplate let-item="item" let-level="level">
      <div class="w-full">
        <ng-container
          *ngIf="item.title || isLastLevel(item); else childrenOnly"
        >
          <div
            class="flex justify-between items-center py-3 px-4 cursor-pointer"
            [ngClass]="{
              'bg-white text-[var(--dga-green-text-color)]': level === 0,
              'bg-gray1-100 text-[var(--dga-green-text-color)]': level > 0,
              'text-[var(--dga-green-text-color)]': level === 1 && item.isOpen
            }"
            (click)="toggleMenuItem(item)"
          >
            <ng-container *ngIf="item.external">
              <a
                *ngIf="isLastLevel(item); else notLastLevel"
                [attr.href]="item.external ? item.url : null"
                [attr.target]="item.external ? '_blank' : null"
                (click)="onClose()"
                class="text-base font-medium text-[var(--dga-green-text-color)] flex items-center w-full"
              >
                <!-- <span *ngIf="isLastLevel(item)" class="mx-2">•</span> -->
                {{ en == 'en' ? item.titleEn : item.title }}
                <ng-container *ngIf="item.url === '/TBD'">
                  <span class="text-sm text-orange-500">dev</span>
                </ng-container>
              </a>
            </ng-container>
            <ng-container *ngIf="!item.external">
              <a
                *ngIf="isLastLevel(item); else notLastLevel"
                [routerLink]="[item.url]"
                (click)="onClose()"
                class="text-base font-medium flex items-center w-full"
              >
                <!-- <span *ngIf="isLastLevel(item)" class="mx-2">•</span> -->
                {{ en == 'en' ? item.titleEn : item.title }}
                <ng-container *ngIf="item.url === '/TBD'">
                  <span class="text-sm text-orange-500">dev</span>
                </ng-container>
              </a>
            </ng-container>

            <ng-template #notLastLevel>
              <span
                class="text-base font-medium flex items-center"
                [ngClass]="{
                  'font-semibold': level === 0,
                  'font-normal': level !== 0
                }">

                {{ en == 'en' ? item.titleEn : item.title }}
              </span>
            </ng-template>
            <svg
              *ngIf="
                !isLastLevel(item) && item.children && item.children.length > 0
              "
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              [ngClass]="{
                'rotate-180 transition-all duration-300': item.isOpen
              }"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </ng-container>
        <ng-template #childrenOnly>
          <ng-container *ngFor="let child of item.children">
            <ng-container
              *ngTemplateOutlet="
                menuItemTemplate;
                context: { item: child, level: level + 1 }
              "
            ></ng-container>
          </ng-container>
        </ng-template>
        <div
          *ngIf="
            item.isOpen &&
            item.children &&
            item.children.length > 0 &&
            !isLastLevel(item)
          "
          [ngClass]="{
            'ps-4': true,
            'text-bright-grey': level === 0,
            '': level > 0
          }"
          [@slideInOut]
        >
          <ng-container *ngFor="let child of item.children">
            <ng-container
              *ngTemplateOutlet="
                menuItemTemplate;
                context: { item: child, level: level + 1 }
              "
            ></ng-container>
          </ng-container>
        </div>
      </div>
    </ng-template>
  </nav> `,
  styles: [
    `
      /* You can add any additional styles here */
    `,
  ],
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ height: 0, opacity: 0 }),
        animate('300ms ease-out', style({ height: '*', opacity: 1 })),
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ height: 0, opacity: 0 })),
      ]),
    ]),
  ],
})
export class MobileMenuComponent implements OnInit {
  @Input() menuItems: MenuItem[] = [];
  @Input() isOpen: boolean = false;
  @Output() closeMenu = new EventEmitter<void>();
  @Output() openOverlay = new EventEmitter<void>();
  en = $localize`:@@en:en`;
  initialized: boolean = false;

  currentLang: string = 'ar';
  fullUrl = '';
  fullUrlWithoutPath = '';
  isBrowser: boolean;
  isServer: boolean;

  constructor(
    private urlService: UrlService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private elRef: ElementRef
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);
    this.fullUrl = this.urlService.fullSwitchUrl;
    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      );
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

    return newFullUrl;
  }

  ngOnInit() {
    // Delay initialization to ensure the menu is hidden on page load
    setTimeout(() => {
      this.initialized = true;
    }, 0);
  }

  toggleMenuItem(item: MenuItem) {
    if (!this.isLastLevel(item)) {
      item.isOpen = !item.isOpen;
    }
  }

  onClose() {
    this.closeMenu.emit();
  }

  isLastLevel(item: MenuItem): boolean {
    return !item.children || item.children.length === 0;
  }
  onOpenOverlay() {
    this.closeMenu.emit();
    this.openOverlay.emit();
  }
}

interface MenuItem {
  title: string;
  titleEn: string;
  url?: string;
  isOpen?: boolean;
  children?: MenuItem[];
}
