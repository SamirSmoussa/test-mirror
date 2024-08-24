import {
  Component,
  ElementRef,
  Inject,
  OnInit,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { HostListener } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import * as AOS from 'aos';
import {
  trigger,
  state,
  style,
  transition,
  animate,
} from '@angular/animations';
import { UserwayService } from './_shared/_services/userway.service';
import { BusyService } from '../services/busy.service';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { PrivacyComponent } from './privacy/privacy.component';

@Component({
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, PrivacyComponent],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  animations: [
    trigger('fade', [
      state(
        'void',
        style({
          opacity: 0,
        })
      ),
      transition(':enter, :leave', [animate('0.3s ease-in-out')]),
    ]),
  ],
})
export class AppComponent implements OnInit {
  // title = 'الهيئة السعودية للمياه';
  dropdownOpen = false;
  isBrowser: boolean;
  busyService = inject(BusyService);

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.dropdownOpen = false;
    }
  }
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
    private metaService: Meta,
    private elementRef: ElementRef // private userwayService: UserwayService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        // Check if the navigation is not triggered by anchor scrolling
        if (!event.urlAfterRedirects.includes('#')) {
          if (this.isBrowser) {
            window.scrollTo(0, 0);
          }
        }
      }

      if (this.isBrowser) {
        setTimeout(() => {
          AOS.refresh();
        }, 100);
      }
    });
  }

  ngOnInit() {
    // this.addMetaTags();

    if (this.isBrowser) {
      setTimeout(() => {
        AOS.init();
      }, 100);
    }

    // this.router.events.subscribe(event => {
    //   AOS.refresh();
    // });

    // if (isPlatformBrowser(this.platformId)) {
    //   this.userwayService.loadUserway('bottom-right');
    // }
  }

  ngOnChanges() {
    // console.log(`ngOnChanges - data is `);
  }

  // ngDoCheck() {
  //   console.log("ngDoCheck")
  // }

  ngAfterContentInit() {
    // console.log("ngAfterContentInit");
  }

  // ngAfterContentChecked() {
  //   console.log("ngAfterContentChecked");
  // }

  ngAfterViewInit() {
    // console.log("ngAfterViewInit");
  }

  // ngAfterViewChecked() {
  //   console.log("ngAfterViewChecked");
  // }

  // ngOnDestroy() {
  //   console.log("ngOnDestroy");
  // }

  addMetaTags() {
    this.metaService.addTags([
      {
        name: 'keywords',
        content: 'Saudi Water Authority',
      },
      {
        name: 'description',
        content: 'TBD',
      },
      { name: 'robots', content: 'index, follow' },
    ]);
  }
}
