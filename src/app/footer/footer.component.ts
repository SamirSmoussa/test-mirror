import { CommonModule, isPlatformBrowser, isPlatformServer } from '@angular/common';
import {
  Component,
  ElementRef,
  Inject,
  InjectionToken,
  Optional,
  PLATFORM_ID,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { DropdownService } from '../../../src/services/dropdown.service';
import { Router, RouterModule } from '@angular/router';
import { UrlService } from '../../../src/services/url.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class FooterComponent {
  currentLang: string = 'ar';
  isBrowser: boolean;
  isServer: boolean;
  en = $localize`:@@en:en`;

  fullUrlWithoutPath = '';
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private urlService: UrlService,
    private router: Router,
    private elRef: ElementRef
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.isServer = isPlatformServer(this.platformId);

    this.fullUrlWithoutPath = this.urlService.urlWithoutPath;

    this.currentLang =
      this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
        'lang'
      );
  }

  // scrollToSection(sectionId: string, offset = 100, event: MouseEvent) {  // Default offset is 100px
  //   event.preventDefault();
  //   this.router.navigateByUrl('/').then(() => {
  //     setTimeout(() => {
  //       const element = document.getElementById(sectionId);
  //       if (element) {
  //         const offsetPosition = element.offsetTop - offset;  // Use the provided offset
  //         if (this.isBrowser) {
  //           window.scrollTo({
  //             top: offsetPosition,
  //             behavior: 'smooth'
  //           });
  //         }

  //       }
  //     }, 0);
  //   });
  // }
}
