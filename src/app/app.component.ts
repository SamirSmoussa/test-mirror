import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  TransferState,
  inject,
  makeStateKey,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from './external/home/home.component';
import { NgxSpinner, NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { User } from './_shared/_models/user';
import { AccountService } from './_shared/_services/account.service';
import { BusyService } from './_shared/_services/busy.service';
import { HeaderComponent } from './external/header/header.component';
import { Meta, Title } from '@angular/platform-browser'; // Import Meta and Title services
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router'; // Import router-related services
import { filter, map, mergeMap } from 'rxjs/operators'; // Import RxJS operators

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    HeaderComponent,
    HomeComponent,
    FormsModule,
    NgxSpinnerModule,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  animations: [
    trigger('fade', [
      state('void', style({ opacity: 0 })),
      transition(':enter, :leave', [animate('0.3s ease-in-out')]),
    ]),
    trigger('fadeAnimation', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':leave', [animate('.5s ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class AppComponent implements OnInit {
  en = $localize`:@@en:en`;

  // title = 'SWA';
  private readonly platformId = inject(PLATFORM_ID);
  busyService = inject(BusyService);
  showLogo = true;

  constructor(
    private accountService: AccountService,
    private meta: Meta, // Inject Meta service
    private titleService: Title, // Inject Title service
    private router: Router, // Inject Router
    private activatedRoute: ActivatedRoute // Inject ActivatedRoute
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.setCurrentUser();
      setTimeout(() => {
        this.showLogo = false;
      }, 500);
    }

    this.setupMetaTags();
  }

  setCurrentUser() {
    const userString = localStorage.getItem('user');
    if (!userString) return;
    const user: User = JSON.parse(userString);
    this.accountService.setCurrentUser(user);
  }

  setupMetaTags() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        map(() => this.activatedRoute),
        map((route) => {
          while (route.firstChild) route = route.firstChild;
          return route;
        }),
        filter((route) => route.outlet === 'primary'),
        mergeMap((route) => route.data)
      )
      .subscribe((event) => {
        const title =
          this.en === 'en'
            ? event['title'] || 'Saudi Water Authority'
            : event['titleAr'] || 'الهيئة السعودية للمياه';

        const description =
          this.en === 'en'
            ? event['description'] ||
              'Access services and manage your water-related needs with the Saudi Water Authority.'
            : event['descriptionAr'] ||
              'الوصول إلى الخدمات وإدارة احتياجاتك المتعلقة بالمياه مع الهيئة السعودية للمياه.';

        const keywords =
          this.en === 'en'
            ? event['keywords'] || 'Saudi Water Authority, water services, user portal'
            : event['keywordsAr'] || 'الهيئة السعودية للمياه، خدمات المياه، بوابة المستخدم';

        this.titleService.setTitle(title);
        this.meta.updateTag({ name: 'description', content: description });
        this.meta.updateTag({ name: 'keywords', content: keywords });

        // Open Graph tags
        this.meta.updateTag({ property: 'og:title', content: title });
        this.meta.updateTag({ property: 'og:description', content: description });
        this.meta.updateTag({ property: 'og:url', content: this.router.url });
        this.meta.updateTag({
          property: 'og:locale',
          content: this.en === 'en' ? 'en_US' : 'ar_SA',
        });
        this.meta.updateTag({
          property: 'og:locale:alternate',
          content: this.en === 'en' ? 'ar_SA' : 'en_US',
        });

        // Twitter Card tags
        this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
        this.meta.updateTag({ name: 'twitter:title', content: title });
        this.meta.updateTag({ name: 'twitter:description', content: description });

        // Additional language-specific meta tag
        this.meta.updateTag({ httpEquiv: 'content-language', content: this.en });
      });
  }
}
