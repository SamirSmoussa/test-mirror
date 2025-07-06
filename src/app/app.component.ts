// app.component.ts
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnInit,
  PLATFORM_ID,
  Renderer2,
  ViewChild,
  inject,
} from '@angular/core';
// import { Meta } from '@angular/platform-browser';
// import { HostListener } from '@angular/core';
// import { NavigationEnd, Router, RouterModule } from '@angular/router';
// import { CommonModule, isPlatformBrowser } from '@angular/common';
// import * as AOS from 'aos';
// import { BusyService } from './core/services/busy.service';
// import {
//   trigger,
//   state,
//   style,
//   transition,
//   animate,
// } from '@angular/animations';
// import { UserwayService } from './_shared/_services/userway.service';
// import { SearchOverlayComponent } from './_shared/components/search-overlay/search-overlay.component';
// import { SearchResultsComponent } from './features/search-results-list/components/search-results/search-results.component';
// import { botConfig } from '../../src/chatbot/config';
// import { environment } from '../../src/environments/environment';
// import { DgaEvaluationPageComponent } from './_shared/dga-components/dga-evaluation-page/dga-evaluation-page.component';
// import { DgaNavbarComponent } from './_shared/dga-components/dga-navbar/dga-navbar.component';
// import { DgaFooterComponent } from './_shared/dga-components/dga-footer/dga-footer.component';
// import { AcceptPolicyComponent } from './_shared/dga-components/accept-policy/accept-policy.component';
// import { PageVisitCounterComponent } from './_shared/components/page-visit-counter/page-visit-counter.component';
// import { DgaLoaderComponent } from './_shared/dga-components/dga-loader/dga-loader.component';
// import { NavigationLoaderService } from './_shared/_services/navigation-loader-service.service';

interface botpressEvent {
  type: string;
  name: string;
  message: string;
}
@Component({
  standalone: true,
  imports: [
    // CommonModule,
    // RouterModule,
    // DgaNavbarComponent,
    // SearchOverlayComponent,
    // DgaEvaluationPageComponent,
    // DgaFooterComponent,
    // AcceptPolicyComponent,
    // PageVisitCounterComponent,
    // DgaLoaderComponent
  ],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  // animations: [
  //   trigger('fade', [
  //     state(
  //       'void',
  //       style({
  //         opacity: 0,
  //       })
  //     ),
  //     transition(':enter, :leave', [animate('0.3s ease-in-out')]),
  //   ]),
  // ],
})
export class AppComponent {
//   currentLang: string = 'ar';
//   isInitialLoad = true;
//   @ViewChild(SearchOverlayComponent) searchOverlay!: SearchOverlayComponent;

//   openSearchOverlay() {
//     this.searchOverlay.open();
//   }

//   onCloseOverlay() {
//     // console.log('Search overlay closed');
//   }

//   // title = 'الهيئة السعودية للمياه';
//   dropdownOpen = false;
//   isBrowser: boolean;
//   busyService = inject(BusyService);
//   // @ViewChild('evaluationSection') evaluationSection!: EvaluationPageComponent;

//   // Add navigation loader service
//   navigationLoaderService = inject(NavigationLoaderService);

//   @ViewChild('evaluationSection')
//   evaluationSection!: DgaEvaluationPageComponent;

//   @HostListener('document:click', ['$event'])
//   clickOutside(event: Event) {
//     if (!this.elementRef.nativeElement.contains(event.target)) {
//       this.dropdownOpen = false;
//     }
//   }
//   constructor(
//     @Inject(PLATFORM_ID) private platformId: Object,
//     private router: Router,
//     private metaService: Meta,
//     private elementRef: ElementRef,
//     private userwayService: UserwayService,
//     private elRef: ElementRef
//   ) {
//     this.currentLang =
//       this.elRef.nativeElement.ownerDocument.documentElement.getAttribute(
//         'lang'
//       ) || 'ar';
//     this.isBrowser = isPlatformBrowser(this.platformId);

//     this.router.events.subscribe((event) => {
//       if (event instanceof NavigationEnd) {
//         // Check if the navigation is not triggered by anchor scrolling
//         if (!event.urlAfterRedirects.includes('#')) {
//           if (this.canShowEvaluationSection && !!this.evaluationSection) {
//             this.evaluationSection.reset();
//             this.evaluationSection.getUserIp();
//             this.evaluationSection.getReasons();
//             this.evaluationSection.getEvaluationCounts();
//           }

//           if (this.isBrowser) {
//             window.scrollTo(0, 0);
//           }
//         }
//       }

//       if (this.isBrowser) {
//         setTimeout(() => {
//           // AOS.refresh();
//         }, 100);

//         // Update UserWay widget visibility on route change
//         this.updateUserWayWidgetVisibility();
//       }
//     });
//     // this.userwayService.loadScript();
//   }

//   ngOnInit() {
// //     if (this.isBrowser) {
// //       localStorage.removeItem('botpress-webchat');
// //       let initialBpLoad = true;
// //       const lang = this.currentLang;
// //       let botDescription = '';
// //       let botName = '';
// //       let composerPlaceholder = '';
// //       if (lang === 'ar') {
// //         botDescription =
// //           'سيساعدك روبوت الهيئة السعودية للمياه الذكي "نهلة" في تقديم المعلومات وإرشادك خلال الموقع الإلكتروني.';
// //         botName = 'نهلة - روبوت الهيئة السعودية للمياه';
// //         composerPlaceholder = 'إبدأ المحادثة الذكية';
// //       } else if (lang === 'en') {
// //         botDescription =
// //           'The SWA\'s chatbot "Nahla" will help you provide information and guide you through the website.';
// //         botName = 'Nahla - SWA Chatbot';
// //         composerPlaceholder = 'Please type your message here.';
// //       }

// //       function initializeBotpress() {
// //         let flag = false;
// //         return new Promise<void>((resolve, reject) => {
// //           // Add 4 second delay before initializing Botpress
// //           setTimeout(() => {
// //             fetch(botConfig.themeStyle)
// //               .then((response) => response.json())
// //               .then((data) => {
// //                 window.botpress.init({
// //                   // theme: data,
// //                   clientId: environment.clientId,
// //                   botId: environment.botId,
// //                   // style: botConfig.BotStyle,
// //                   configuration: {
// //                     botAvatar: botConfig.BotAvatar,
// //                     botDescription: `${botDescription}`,
// //                     botName: `${botName}`,
// //                     composerPlaceholder: `${composerPlaceholder}`,
// //                   },
// //                 });

// //                 const removeSpinner = window.botpress
// //                   .webchatIframe as HTMLIFrameElement;

// //                 if (lang === 'ar') {
// //                   const iframe = window.botpress
// //                     .webchatIframe as HTMLIFrameElement;

// //                   if (iframe) {
// //                     const iframeDocument =
// //                       iframe.contentDocument || iframe.contentWindow?.document;

// //                     if (iframeDocument) {
// //                       // console.log(iframeDocument.body);
// //                       iframeDocument.body.setAttribute('dir', 'rtl');

// //                       const styleElement =
// //                         iframeDocument.createElement('style');

// //                       const cssText = `
// //                     [data-direction="outgoing"] .bpMessageBlocksBubble {
// //                     background-color: #1b8354 !important;
// //                     }

// //                     button.bpMessageBlocksButton {
// //                     background-color: #1b8354;
// //                     color: #F4F9F6;
// //                     }

// //                     button.bpComposerButtonContainer {
// //                     color: #1b8354;
// //                     }

// //                     button.bpMessageBlocksButton:hover{
// //                     background-color: #166b45;
// //                     color: #F4F9F6;
// //                     }

// //                     button.bpComposerButtonContainer:hover {
// //                     color: #166b45;
// //                     }

// //             .bpHeaderContentTitle {
// //              text-align: right;
// //              }

// //              .bpHeaderContentDescription {
// //              text-align: right;
// //              }

// //              .bpModalDialogTitleText {
// //              visibility: hidden;
// //              }

// //             .bpModalDialogContent > p {
// //               font-size: 0;
// //               color: transparent;
// //               position: relative;
// //             }

// //             .bpModalDialogContent > p::after {
// //              content: "هل أنت متأكد من رغبتك في إعادة بدء محادثة؟";
// //              position: absolute;
// //              top: 50%;
// //              transform: translateY(-50%);
// //              font-size: 16px;
// //              color: #333;
// //              white-space: pre-wrap;
// //              word-break: break-word;
// //               }

// //             button.bpModalDialogNewConversationButton{
// //             background-color: #1b8354;
// //             }

// //             button.bpModalDialogNewConversationButton:hover{
// //             background-color: #166b45;
// //             }

// //             .bpModalDialogNewConversationButton {
// //             font-size:0;
// //             }

// //             .bpModalDialogNewConversationButton::after {
// //              content: "إعادة تشغيل";
// //              font-size:16;
// //              }

// //             .bpHeaderContentActionsIcons:focus{
// //             outline-color: #1b8354;
// //             }

// //             .bpModalDialogTitleCloseIcon:focus{
// //             outline-color: #1b8354;
// //             }
// //         `;

// //                       styleElement.type = 'text/css';
// //                       styleElement.appendChild(
// //                         iframeDocument.createTextNode(cssText)
// //                       );

// //                       iframeDocument.head.appendChild(styleElement);
// //                     } else {
// //                       console.log('Unable to access iframe document');
// //                     }
// //                   } else {
// //                     console.log('Botpress iframe not found');
// //                   }
// //                 } else {
// //                   const iframe = window.botpress
// //                     .webchatIframe as HTMLIFrameElement;

// //                   if (iframe) {
// //                     const iframeDocument =
// //                       iframe.contentDocument || iframe.contentWindow?.document;

// //                     if (iframeDocument) {
// //                       const styleElement =
// //                         iframeDocument.createElement('style');

// //                       const cssText = `

// //          [data-direction="outgoing"] .bpMessageBlocksBubble {
// //          background-color: #1b8354 !important;
// //          }

// //           button.bpMessageBlocksButton {
// //           background-color: #1b8354;
// //           color: #F4F9F6;
// //           }

// //           button.bpComposerButtonContainer {
// //           color: #1b8354;
// //           }

// //           button.bpMessageBlocksButton:hover{
// //           background-color: #166b45;
// //           color: #F4F9F6;
// //           }

// //            button.bpComposerButtonContainer:hover {
// //            color: #166b45;
// //           }

// //             button.bpModalDialogNewConversationButton{
// //             background-color: #1b8354;
// //             }

// //             button.bpModalDialogNewConversationButton:hover{
// //             background-color: #166b45;
// //             }

// //             .bpHeaderContentActionsIcons:focus{
// //             outline-color: #1b8354;
// //             }

// //             .bpModalDialogTitleCloseIcon:focus{
// //             outline-color: #1b8354;
// //             }
// //         `;

// //                       styleElement.type = 'text/css';
// //                       styleElement.appendChild(
// //                         iframeDocument.createTextNode(cssText)
// //                       );

// //                       iframeDocument.head.appendChild(styleElement);
// //                     } else {
// //                       console.log('Unable to access iframe document');
// //                     }
// //                   } else {
// //                     console.log('Botpress iframe not found');
// //                   }
// //                 }

// //                 const fab = document.querySelector('iframe[name="fab"]');
// //                 if (fab) {
// //                   fab.setAttribute('style', 'visibility:hidden');
// //                 }
// //                 window.botpress.on('*', function (event: botpressEvent) {
// //                   if (flag == false) {
// //                     innerResolve();
// //                   }
// //                   flag = true;
// //                   // console.log(event);
// //                   if (event.type === 'conversation') {
// //                     // console.log(event);
// //                     if (initialBpLoad == false) {
// //                       setTimeout(() => {
// //                         // console.log('conversation');
// //                         window.botpress.sendEvent({ typ: 'text', text: lang });
// //                       }, 1);
// //                       // console.log('New conversation');
// //                     }
// //                     // console.log('Received');
// //                   }
// //                   window.botpress.on('webchat:opened', () => {
// //                     if (initialBpLoad) {
// //                       // console.log('Opened');
// //                       window.botpress.sendEvent({ typ: 'text', text: lang });
// //                       // console.log('opened');
// //                       initialBpLoad = false;
// //                     }
// //                   });
// //                   window.botpress.on('message', () => {
// //                     // console.log('Message received');

// //                     if (removeSpinner) {
// //                       const spinnerDocument =
// //                         removeSpinner.contentDocument ||
// //                         removeSpinner.contentWindow?.document;

// //                       const spinnerElement =
// //                         spinnerDocument?.body.firstElementChild
// //                           ?.firstElementChild?.firstElementChild
// //                           ?.firstElementChild?.nextElementSibling
// //                           ?.firstElementChild;
// //                       if (spinnerElement) {
// //                         spinnerElement.remove();
// //                       }
// //                     }
// //                   });
// //                 });
// //                 function innerResolve(): void {
// //                   resolve();
// //                 }
// //               })
// //               .catch((e) => {
// //                 console.error('Error initializing Botpress:', e);
// //                 reject(e);
// //               });
// //           }, 4000); // 4 second delay
// //         });
// //       }

// //       async function dummy() {
// //         if (!environment.production) {
// //         }
// //         await initializeBotpress();
// //         const log = window.botpress.webchatIframe as HTMLIFrameElement;
// //         // console.log(log);
// //         if (log) {
// //           const logDocument =
// //             log.contentDocument || log.contentWindow?.document;
// //           if (logDocument) {
// //             const targetElement =
// //               logDocument.body.firstElementChild?.firstElementChild
// //                 ?.firstElementChild?.firstElementChild?.nextElementSibling;
// //             if (targetElement) {
// //               // Loading spinner HTML
// //               const spinnerHTML = `
// //               <div style="position: fixed; inset: 0; background-opacity: 0.2; z-index: 50; display: flex; align-items: center; justify-content: center; position: absolute;">
// //         <svg width="30vw" height="10vh" viewBox="0 0 793 724" fill="none" xmlns="http://www.w3.org/2000/svg" style="animation: fadeInOut 2s ease-in-out infinite">
// // <path d="M719.765 405.013C637.688 490.366 524.018 546.431 394.919 544.72C385.508 544.72 376.412 543.289 367.875 540.671C354.371 536.516 342.195 529.29 332.154 519.865C315.921 504.609 305.25 483.524 303.536 459.926C303.361 457.726 303.256 455.492 303.256 453.223C303.256 441.284 308.399 424.318 316.201 405.328C311.268 414.264 263.337 512.429 247.523 649.099C256.165 657.232 267.255 665.541 281.809 673.849C298.253 683.24 319.139 692.63 345.939 701.777C366.161 708.689 389.741 715.461 417.346 721.989C463.247 728.308 456.25 720.034 469.929 688.197C471.714 684.043 473.848 679.504 476.472 674.547C481.09 665.82 487.038 657.896 494.105 651.123C501.137 644.351 509.324 638.731 518.315 634.611C555.296 617.61 606.025 611.536 653.851 602.425C714.377 590.87 770.25 574.498 787.533 524.961C790.682 515.85 791.976 506.145 792.081 496.51C792.746 428.647 762.133 433.814 719.765 405.013Z" fill="#00349C"/>
// // <path d="M367.875 540.633C354.37 536.479 342.195 529.253 332.154 519.828C343.944 537.212 386.767 616.072 469.964 688.195C471.748 684.041 473.882 679.502 476.506 674.545C481.125 665.818 487.072 657.894 494.139 651.121C501.172 644.349 509.358 638.728 518.35 634.609C555.33 617.608 606.06 611.534 653.886 602.423C499.422 607.834 377.881 545.975 367.875 540.633Z" fill="#094ABD"/>
// // <path d="M303.256 453.228C303.256 441.289 308.399 424.323 316.201 405.333C311.268 414.269 263.337 512.434 247.523 649.104C256.165 657.237 267.255 665.546 281.809 673.854C298.253 683.245 319.139 692.635 345.939 701.781C303.781 594.715 304.095 489.15 303.501 459.896C303.361 457.731 303.256 455.497 303.256 453.228Z" fill="#1971E5"/>
// // <path d="M469.929 688.237C386.732 616.114 343.909 537.219 332.119 519.87C315.885 504.614 305.214 483.529 303.5 459.93C304.095 489.184 303.78 594.75 345.938 701.816C366.16 708.728 389.741 715.501 417.345 722.029C463.247 728.347 456.249 720.039 469.929 688.237Z" fill="#1D62CE"/>
// // <path d="M718.265 404.005C703.466 393.672 687.862 379.778 673.133 358.414C660.608 340.261 647.173 322.771 632.549 306.294C626.636 299.627 620.584 293.133 614.251 286.815C587.662 260.249 550.892 225.41 508.279 189.244C429.315 122.183 330.374 50.4446 239.516 17.9441C215.095 9.21681 191.27 3.28224 168.599 1.08295C155.374 -0.208686 142.604 -0.453081 130.464 0.943288C113.076 2.93311 101.6 18.7819 102.51 36.2365C102.86 43.742 98.7316 49.9209 91.9093 55.8904C87.4661 59.8002 81.8334 63.6053 75.5709 67.6199C68.1538 72.3675 60.7718 78.9653 53.7046 86.8199C186.127 93.1036 311.307 140.475 394.889 262.029C394.889 262.029 438.691 329.23 465.735 387.423C477.841 413.431 486.587 437.623 486.587 453.227C486.587 473.579 479.905 492.395 468.639 507.581C467.415 509.222 466.155 510.792 464.826 512.363C455.869 522.906 444.569 531.389 431.729 537.009C429.42 538.022 427.076 538.929 424.697 539.732C415.356 542.944 405.35 544.689 394.924 544.689C523.987 546.435 637.657 490.336 719.77 404.983C719.28 404.668 718.79 404.354 718.265 404.005Z" fill="#5FC8FF"/>
// // <path d="M431.761 537.01C429.452 538.023 427.108 538.93 424.729 539.733C415.387 542.945 405.381 544.69 394.956 544.69C524.019 546.436 637.689 490.337 719.801 404.984C719.311 404.634 718.787 404.32 718.297 403.971C703.498 393.638 687.894 379.744 673.165 358.38C660.64 340.227 647.205 322.737 632.581 306.26C596.93 409.836 530.107 497.598 431.761 537.01Z" fill="#0091F5"/>
// // <path d="M468.669 507.585C467.444 509.226 466.184 510.797 464.855 512.367C455.899 522.91 444.598 531.393 431.758 537.013C530.104 497.601 596.927 409.874 632.578 306.298C626.666 299.631 620.613 293.138 614.281 286.819C587.691 260.253 550.921 225.414 508.308 189.248C533.708 312.233 525.381 434.939 468.669 507.585Z" fill="#11A2F7"/>
// // <path d="M465.768 387.423C477.873 413.431 486.62 437.623 486.62 453.227C486.62 473.579 479.937 492.395 468.672 507.581C525.384 434.9 533.746 312.229 508.311 189.244C429.347 122.183 330.407 50.4448 239.548 17.9443C403.248 173.151 459.05 363.092 465.768 387.423Z" fill="#3CB0F9"/>
// // <path d="M53.737 86.8254C33.1302 109.726 15.1124 143.693 6.12097 177.066C-2.90543 210.648 -2.76539 243.568 13.2232 263.85C16.372 267.83 19.5557 272.019 22.8094 276.383C29.9815 286.017 37.3636 296.49 44.8856 307.626C44.8856 307.661 44.8856 307.661 44.8856 307.661C60.1395 330.317 75.9532 355.592 91.4521 381.424C101.493 398.181 111.464 415.182 121.05 431.868C135.22 456.549 148.619 480.532 160.55 502.071C169.786 518.722 220.866 624.113 247.525 649.178C263.339 512.474 311.235 414.344 316.203 405.407C341.463 344.141 394.921 262.07 394.921 262.07C311.34 140.446 186.159 93.0742 53.737 86.8254Z" fill="url(#paint0_linear_2008_948)"/>
// // <path d="M394.923 262.026C367.005 282.902 246.373 356.211 160.552 502.027C169.788 518.679 220.868 624.07 247.527 649.135C263.341 512.43 311.237 414.3 316.205 405.364C341.465 344.063 394.923 262.026 394.923 262.026Z" fill="#62C0F9"/>
// // <path d="M394.851 261.965C391.388 259.068 268.762 158.075 6.12109 177.066C15.1125 143.693 33.1303 109.726 53.7371 86.8254C186.124 93.0742 311.34 140.411 394.851 261.965Z" fill="#90D4FA"/>
// // <path d="M394.854 261.953C393.91 261.15 384.148 253.121 365.151 242.194C283.249 141.272 168.774 100.149 47.9673 93.6554C49.8215 91.2816 51.7806 88.9776 53.7399 86.7783C186.127 93.062 311.342 140.399 394.854 261.953Z" fill="url(#paint1_linear_2008_948)"/>
// // <path d="M394.919 262.026C372.283 270.544 228.35 285.66 91.4849 381.381C101.526 398.137 111.497 415.138 121.083 431.825C135.252 456.506 148.652 480.488 160.582 502.027C246.368 356.211 367.035 282.902 394.919 262.026Z" fill="#6EC5FA"/>
// // <path d="M22.8433 276.34C30.0154 285.975 37.3975 296.448 44.9195 307.584C44.9195 307.619 44.9195 307.619 44.9195 307.619C60.1734 330.275 75.9871 355.549 91.4859 381.382C228.351 285.661 372.319 270.51 394.92 262.027C394.92 262.027 235.349 228.794 22.8433 276.34Z" fill="#7BCAFA"/>
// // <path d="M394.918 262.03C394.918 262.03 272.572 157.826 6.15271 177.061C-2.8737 210.644 -2.73365 243.564 13.255 263.846C16.4037 267.825 19.5874 272.014 22.8411 276.378C235.347 228.797 394.918 262.03 394.918 262.03Z" fill="#85CFFA"/>
// // <path d="M303.26 453.228C303.26 454.275 303.295 455.357 303.365 456.405C286.746 499.168 264.25 569.545 254.314 655.038C251.935 653.048 249.661 651.058 247.562 649.103C263.341 512.399 311.272 414.269 316.24 405.333C308.368 424.323 303.26 441.289 303.26 453.228Z" fill="url(#paint2_linear_2008_948)"/>
// // <path d="M719.801 405.011C637.689 490.364 524.019 546.463 394.956 544.683C405.346 544.683 415.387 542.937 424.729 539.691C427.108 538.888 429.487 537.98 431.761 536.968C538.608 526.704 641.887 472.141 713.259 400.368C714.693 401.415 716.862 402.986 718.262 403.929C718.752 404.348 719.276 404.697 719.801 405.011Z" fill="url(#paint3_linear_2008_948)"/>
// // <path d="M417.447 378.81C416.153 378.321 414.893 377.868 413.634 377.449C414.264 378.182 414.858 378.915 415.453 379.648C416.992 381.568 418.462 383.558 419.826 385.583C423.045 390.365 425.844 395.497 428.223 400.908C430.497 406.179 432.351 411.73 433.786 417.559L433.926 418.118L425.459 420.212L421.261 421.26L421.121 420.701C417.587 406.249 410.975 393.716 401.424 383.383V461.685L401.179 461.859C399.255 463.291 397.26 464.827 395.266 466.432L394.986 466.677L394.671 466.432C392.642 464.827 390.683 463.256 388.759 461.859L388.514 461.685V383.348C378.963 393.647 372.35 406.214 368.817 420.666L368.677 421.225L364.303 420.143L356.012 418.118L356.152 417.559C357.621 411.52 359.58 405.795 361.959 400.384C364.338 394.973 367.172 389.876 370.461 385.059C371.72 383.244 373.05 381.428 374.414 379.718C375.009 378.95 375.639 378.217 376.269 377.484C374.974 377.903 373.68 378.356 372.35 378.88C362.099 382.825 350.799 389.213 338.659 397.94L337.644 398.674C340.723 391.901 344.326 384.326 348.595 375.948C353.983 372.876 359.266 370.257 364.408 368.093C365.633 367.569 366.857 367.081 368.047 366.627C370.531 365.684 372.945 364.881 375.324 364.183C369.936 361.53 364.164 359.331 358.216 357.62C359.65 354.967 361.12 352.279 362.659 349.486C363.324 348.3 363.989 347.113 364.618 345.926C373.12 348.579 381.132 352.14 388.479 356.433C388.479 350.813 389.773 343.692 390.963 337.373L394.776 319.744C394.811 319.534 395.091 319.534 395.091 319.744L398.87 337.373C400.094 343.692 401.389 350.848 401.389 356.433C408.736 352.14 416.748 348.614 425.214 345.926C425.879 347.113 426.509 348.265 427.174 349.452C428.713 352.244 430.182 354.932 431.617 357.585C425.669 359.296 419.931 361.495 414.543 364.113C416.887 364.812 419.267 365.615 421.716 366.522C422.87 366.976 424.06 367.43 425.249 367.919C426.159 368.303 427.104 368.721 428.048 369.14C432.351 371.06 436.76 373.295 441.203 375.843C445.471 384.256 449.11 391.796 452.153 398.569L451.209 397.871C439.069 389.143 427.733 382.755 417.447 378.81Z" fill="#003EB1"/>
// // <path d="M468.667 452.787C468.562 456.836 468.142 460.851 467.408 464.761C446.871 464.028 429.972 468.147 417.098 477.084C416.363 477.607 415.593 478.131 414.788 478.724C412.199 480.644 409.366 482.913 406.357 485.357C405.727 485.846 405.132 486.369 404.502 486.893C416.398 496.039 429.692 504.732 443.057 506.826C438.999 510.317 434.626 513.319 429.972 515.833C417.272 511.295 405.447 502.986 394.881 494.643C384.315 502.986 372.49 511.26 359.825 515.798C355.207 513.284 350.834 510.282 346.775 506.791C360.07 504.662 373.33 496.005 385.19 486.858C384.56 486.335 383.931 485.846 383.301 485.322C380.327 482.879 377.458 480.609 374.869 478.689C374.1 478.096 373.33 477.572 372.595 477.049C359.755 468.147 342.927 464.028 322.425 464.726C321.69 460.816 321.27 456.801 321.166 452.752C344.676 451.774 364.304 456.627 379.522 467.135C381.342 468.426 383.266 469.857 385.295 471.428C387.884 473.453 390.578 475.652 393.377 477.887C393.412 477.887 393.412 477.922 393.447 477.922C393.937 478.306 394.391 478.689 394.881 479.073C395.301 478.689 395.791 478.306 396.246 477.922C396.281 477.887 396.281 477.887 396.316 477.852C399.115 475.583 401.809 473.383 404.398 471.393C406.427 469.823 408.351 468.356 410.17 467.065C425.424 456.627 445.086 451.809 468.667 452.787Z" fill="#003EB1"/>
// // <defs>
// // <linearGradient id="paint0_linear_2008_948" x1="0.125799" y1="367.968" x2="394.929" y2="367.968" gradientUnits="userSpaceOnUse">
// // <stop offset="0.0148" stop-color="#07DDB9"/>
// // <stop offset="0.8218" stop-color="#04B7EF"/>
// // </linearGradient>
// // <linearGradient id="paint1_linear_2008_948" x1="176.955" y1="58.6935" x2="257.413" y2="275.195" gradientUnits="userSpaceOnUse">
// // <stop offset="0.2245" stop-color="#A1E7FF"/>
// // <stop offset="1" stop-color="#A1E7FF" stop-opacity="0"/>
// // </linearGradient>
// // <linearGradient id="paint2_linear_2008_948" x1="224.918" y1="615.417" x2="369.712" y2="410.047" gradientUnits="userSpaceOnUse">
// // <stop offset="0.2848" stop-color="#A1E7FF"/>
// // <stop offset="1" stop-color="#A1E7FF" stop-opacity="0"/>
// // </linearGradient>
// // <linearGradient id="paint3_linear_2008_948" x1="709.39" y1="425.733" x2="408.648" y2="556.489" gradientUnits="userSpaceOnUse">
// // <stop offset="0.31" stop-color="#A1E7FF"/>
// // <stop offset="1" stop-color="#A1E7FF" stop-opacity="0"/>
// // </linearGradient>
// // </defs>
// // </svg>
// //     </div>
// //     <style>


// //         @keyframes fadeInOut {
// //             0%, 100% { opacity: 0.2; }
// //             50% { opacity: 1; }
// //         }

// //        .bpMessageListMarqueeAvatarContainer{
// //              visibility:hidden;
// //         }

// //                   @keyframes spin {
// //           0% { transform: rotate(0deg); }
// //           100% { transform: rotate(360deg); }
// //           }
// //     </style>
// //           <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
// //           <div style="width: 50px; height: 50px; border: 5px solid #f3f3f3; border-top: 5px solid #1b8354; border-radius: 50%; animation: spin 1s linear infinite;"></div>
// //           </div>
// //           `;

// //               // Add the spinner HTML to the target element
// //               targetElement.innerHTML += spinnerHTML;
// //             }
// //           }
// //         }

// //         // setTimeout(() => {
// //         //   const spinnerElement =
// //         //     log.contentDocument?.body.firstElementChild?.firstElementChild
// //         //       ?.firstElementChild?.firstElementChild?.nextElementSibling
// //         //       ?.firstElementChild;
// //         //   if (spinnerElement) {
// //         //     spinnerElement.remove();
// //         //   }
// //         // }, 10000);

// //         // console.log(window.botpress);
// //         // console.log(window.botpress.webchatIframe);
// //       }
// //       dummy();

// //       // window.botpress.on('customEvent', (event: botpressEvent) => {
// //       //   if (event.name === 'desalinated') {
// //       //     this.router.navigate(['/services/desalinated-water-eservice']);
// //       //     // console.log(event.message);
// //       //   }
// //       //   if (event.name === 'visit-president') {
// //       //     this.router.navigate(['/services/visit-eservice']);
// //       //     // console.log(event.message);
// //       //   }
// //       //   if (event.name === 'patents') {
// //       //     this.router.navigate(['/patents']);
// //       //     // console.log(event.message);
// //       //   }
// //       //   if (event.name === 'news') {
// //       //     this.router.navigate(['/news']);
// //       //     // console.log(event.message);
// //       //   }
// //       // });
// //       window.botpress.on('customEvent', (event: botpressEvent) => {
// //         this.router.navigate([event.name]);
// //       });

// //       // window.botpress.on('customEvent', (event: botpressEvent) => {
// //       //   if (event.name === 'triggerRestart') {
// //       //     window.botpress.sendEvent({ typ: 'text', text: lang });
// //       //     //  console.log('event sent');
// //       //   }
// //       // });
// //     }
// //     // this.addMetaTags();
// //     // if (this.isBrowser) {
// //     //   setTimeout(() => {
// //     //     AOS.init();
// //     //   }, 100);
// //     // }

// //     // UserWay widget initial visibility logic
// //     if (this.isBrowser) {
// //       // Ensure the UserWay widget is loaded, then update its visibility
// //       setTimeout(() => {
// //         this.updateUserWayWidgetVisibility();
// //       }, 0); // Adjust the delay as necessary
// //     }

//     // this.router.events.subscribe(event => {
//     //   AOS.refresh();
//     // });

//     // if (isPlatformBrowser(this.platformId)) {
//     //   this.userwayService.loadUserway('bottom-right');
//     // }
//   }

//   ngOnChanges() {
//     // console.log(`ngOnChanges - data is `);
//   }

//   // ngDoCheck() {
//   //   console.log("ngDoCheck")
//   // }

//   ngAfterContentInit() {
//     // console.log("ngAfterContentInit");
//   }

//   // ngAfterContentChecked() {
//   //   console.log("ngAfterContentChecked");
//   // }

//   ngAfterViewInit() {
//     // console.log("ngAfterViewInit");
//         if (this.isBrowser) {
//       setTimeout(() => {
//         // AOS.init();
//       }, 100);

//           if (this.isBrowser) {
//       localStorage.removeItem('botpress-webchat');
//       let initialBpLoad = true;
//       const lang = this.currentLang;
//       let botDescription = '';
//       let botName = '';
//       let composerPlaceholder = '';
//       if (lang === 'ar') {
//         botDescription =
//           'سيساعدك روبوت الهيئة السعودية للمياه الذكي "نهلة" في تقديم المعلومات وإرشادك خلال الموقع الإلكتروني.';
//         botName = 'نهلة - روبوت الهيئة السعودية للمياه';
//         composerPlaceholder = 'إبدأ المحادثة الذكية';
//       } else if (lang === 'en') {
//         botDescription =
//           'The SWA\'s chatbot "Nahla" will help you provide information and guide you through the website.';
//         botName = 'Nahla - SWA Chatbot';
//         composerPlaceholder = 'Please type your message here.';
//       }

//       function initializeBotpress() {
//         let flag = false;
//         return new Promise<void>((resolve, reject) => {
//           // Add 4 second delay before initializing Botpress
//           setTimeout(() => {
//             fetch(botConfig.themeStyle)
//               .then((response) => response.json())
//               .then((data) => {
//                 window.botpress.init({
//                   // theme: data,
//                   clientId: environment.clientId,
//                   botId: environment.botId,
//                   // style: botConfig.BotStyle,
//                   configuration: {
//                     botAvatar: botConfig.BotAvatar,
//                     botDescription: `${botDescription}`,
//                     botName: `${botName}`,
//                     composerPlaceholder: `${composerPlaceholder}`,
//                   },
//                 });

//                 const removeSpinner = window.botpress
//                   .webchatIframe as HTMLIFrameElement;

//                 if (lang === 'ar') {
//                   const iframe = window.botpress
//                     .webchatIframe as HTMLIFrameElement;

//                   if (iframe) {
//                     const iframeDocument =
//                       iframe.contentDocument || iframe.contentWindow?.document;

//                     if (iframeDocument) {
//                       // console.log(iframeDocument.body);
//                       iframeDocument.body.setAttribute('dir', 'rtl');

//                       const styleElement =
//                         iframeDocument.createElement('style');

//                       const cssText = `
//                     [data-direction="outgoing"] .bpMessageBlocksBubble {
//                     background-color: #1b8354 !important;
//                     }

//                     button.bpMessageBlocksButton {
//                     background-color: #1b8354;
//                     color: #F4F9F6;
//                     }

//                     button.bpComposerButtonContainer {
//                     color: #1b8354;
//                     }

//                     button.bpMessageBlocksButton:hover{
//                     background-color: #166b45;
//                     color: #F4F9F6;
//                     }

//                     button.bpComposerButtonContainer:hover {
//                     color: #166b45;
//                     }

//             .bpHeaderContentTitle {
//              text-align: right;
//              }

//              .bpHeaderContentDescription {
//              text-align: right;
//              }

//              .bpModalDialogTitleText {
//              visibility: hidden;
//              }

//             .bpModalDialogContent > p {
//               font-size: 0;
//               color: transparent;
//               position: relative;
//             }

//             .bpModalDialogContent > p::after {
//              content: "هل أنت متأكد من رغبتك في إعادة بدء محادثة؟";
//              position: absolute;
//              top: 50%;
//              transform: translateY(-50%);
//              font-size: 16px;
//              color: #333;
//              white-space: pre-wrap;
//              word-break: break-word;
//               }

//             button.bpModalDialogNewConversationButton{
//             background-color: #1b8354;
//             }

//             button.bpModalDialogNewConversationButton:hover{
//             background-color: #166b45;
//             }

//             .bpModalDialogNewConversationButton {
//             font-size:0;
//             }

//             .bpModalDialogNewConversationButton::after {
//              content: "إعادة تشغيل";
//              font-size:16;
//              }

//             .bpHeaderContentActionsIcons:focus{
//             outline-color: #1b8354;
//             }

//             .bpModalDialogTitleCloseIcon:focus{
//             outline-color: #1b8354;
//             }
//         `;

//                       styleElement.type = 'text/css';
//                       styleElement.appendChild(
//                         iframeDocument.createTextNode(cssText)
//                       );

//                       iframeDocument.head.appendChild(styleElement);
//                     } else {
//                       console.log('Unable to access iframe document');
//                     }
//                   } else {
//                     console.log('Botpress iframe not found');
//                   }
//                 } else {
//                   const iframe = window.botpress
//                     .webchatIframe as HTMLIFrameElement;

//                   if (iframe) {
//                     const iframeDocument =
//                       iframe.contentDocument || iframe.contentWindow?.document;

//                     if (iframeDocument) {
//                       const styleElement =
//                         iframeDocument.createElement('style');

//                       const cssText = `

//          [data-direction="outgoing"] .bpMessageBlocksBubble {
//          background-color: #1b8354 !important;
//          }

//           button.bpMessageBlocksButton {
//           background-color: #1b8354;
//           color: #F4F9F6;
//           }

//           button.bpComposerButtonContainer {
//           color: #1b8354;
//           }

//           button.bpMessageBlocksButton:hover{
//           background-color: #166b45;
//           color: #F4F9F6;
//           }

//            button.bpComposerButtonContainer:hover {
//            color: #166b45;
//           }

//             button.bpModalDialogNewConversationButton{
//             background-color: #1b8354;
//             }

//             button.bpModalDialogNewConversationButton:hover{
//             background-color: #166b45;
//             }

//             .bpHeaderContentActionsIcons:focus{
//             outline-color: #1b8354;
//             }

//             .bpModalDialogTitleCloseIcon:focus{
//             outline-color: #1b8354;
//             }
//         `;

//                       styleElement.type = 'text/css';
//                       styleElement.appendChild(
//                         iframeDocument.createTextNode(cssText)
//                       );

//                       iframeDocument.head.appendChild(styleElement);
//                     } else {
//                       console.log('Unable to access iframe document');
//                     }
//                   } else {
//                     console.log('Botpress iframe not found');
//                   }
//                 }

//                 const fab = document.querySelector('iframe[name="fab"]');
//                 if (fab) {
//                   fab.setAttribute('style', 'visibility:hidden');
//                 }
//                 window.botpress.on('*', function (event: botpressEvent) {
//                   if (flag == false) {
//                     innerResolve();
//                   }
//                   flag = true;
//                   // console.log(event);
//                   if (event.type === 'conversation') {
//                     // console.log(event);
//                     if (initialBpLoad == false) {
//                       setTimeout(() => {
//                         // console.log('conversation');
//                         window.botpress.sendEvent({ typ: 'text', text: lang });
//                       }, 1);
//                       // console.log('New conversation');
//                     }
//                     // console.log('Received');
//                   }
//                   window.botpress.on('webchat:opened', () => {
//                     if (initialBpLoad) {
//                       // console.log('Opened');
//                       window.botpress.sendEvent({ typ: 'text', text: lang });
//                       // console.log('opened');
//                       initialBpLoad = false;
//                     }
//                   });
//                   window.botpress.on('message', () => {
//                     // console.log('Message received');

//                     if (removeSpinner) {
//                       const spinnerDocument =
//                         removeSpinner.contentDocument ||
//                         removeSpinner.contentWindow?.document;

//                       const spinnerElement =
//                         spinnerDocument?.body.firstElementChild
//                           ?.firstElementChild?.firstElementChild
//                           ?.firstElementChild?.nextElementSibling
//                           ?.firstElementChild;
//                       if (spinnerElement) {
//                         spinnerElement.remove();
//                       }
//                     }
//                   });
//                 });
//                 function innerResolve(): void {
//                   resolve();
//                 }
//               })
//               .catch((e) => {
//                 console.error('Error initializing Botpress:', e);
//                 reject(e);
//               });
//           }, 4000); // 4 second delay
//         });
//       }

//       async function dummy() {
//         if (!environment.production) {
//         }
//         await initializeBotpress();
//         const log = window.botpress.webchatIframe as HTMLIFrameElement;
//         // console.log(log);
//         if (log) {
//           const logDocument =
//             log.contentDocument || log.contentWindow?.document;
//           if (logDocument) {
//             const targetElement =
//               logDocument.body.firstElementChild?.firstElementChild
//                 ?.firstElementChild?.firstElementChild?.nextElementSibling;
//             if (targetElement) {
//               // Loading spinner HTML
//               const spinnerHTML = `
//               <div style="position: fixed; inset: 0; background-opacity: 0.2; z-index: 50; display: flex; align-items: center; justify-content: center; position: absolute;">
//         <svg width="30vw" height="10vh" viewBox="0 0 793 724" fill="none" xmlns="http://www.w3.org/2000/svg" style="animation: fadeInOut 2s ease-in-out infinite">
// <path d="M719.765 405.013C637.688 490.366 524.018 546.431 394.919 544.72C385.508 544.72 376.412 543.289 367.875 540.671C354.371 536.516 342.195 529.29 332.154 519.865C315.921 504.609 305.25 483.524 303.536 459.926C303.361 457.726 303.256 455.492 303.256 453.223C303.256 441.284 308.399 424.318 316.201 405.328C311.268 414.264 263.337 512.429 247.523 649.099C256.165 657.232 267.255 665.541 281.809 673.849C298.253 683.24 319.139 692.63 345.939 701.777C366.161 708.689 389.741 715.461 417.346 721.989C463.247 728.308 456.25 720.034 469.929 688.197C471.714 684.043 473.848 679.504 476.472 674.547C481.09 665.82 487.038 657.896 494.105 651.123C501.137 644.351 509.324 638.731 518.315 634.611C555.296 617.61 606.025 611.536 653.851 602.425C714.377 590.87 770.25 574.498 787.533 524.961C790.682 515.85 791.976 506.145 792.081 496.51C792.746 428.647 762.133 433.814 719.765 405.013Z" fill="#00349C"/>
// <path d="M367.875 540.633C354.37 536.479 342.195 529.253 332.154 519.828C343.944 537.212 386.767 616.072 469.964 688.195C471.748 684.041 473.882 679.502 476.506 674.545C481.125 665.818 487.072 657.894 494.139 651.121C501.172 644.349 509.358 638.728 518.35 634.609C555.33 617.608 606.06 611.534 653.886 602.423C499.422 607.834 377.881 545.975 367.875 540.633Z" fill="#094ABD"/>
// <path d="M303.256 453.228C303.256 441.289 308.399 424.323 316.201 405.333C311.268 414.269 263.337 512.434 247.523 649.104C256.165 657.237 267.255 665.546 281.809 673.854C298.253 683.245 319.139 692.635 345.939 701.781C303.781 594.715 304.095 489.15 303.501 459.896C303.361 457.731 303.256 455.497 303.256 453.228Z" fill="#1971E5"/>
// <path d="M469.929 688.237C386.732 616.114 343.909 537.219 332.119 519.87C315.885 504.614 305.214 483.529 303.5 459.93C304.095 489.184 303.78 594.75 345.938 701.816C366.16 708.728 389.741 715.501 417.345 722.029C463.247 728.347 456.249 720.039 469.929 688.237Z" fill="#1D62CE"/>
// <path d="M718.265 404.005C703.466 393.672 687.862 379.778 673.133 358.414C660.608 340.261 647.173 322.771 632.549 306.294C626.636 299.627 620.584 293.133 614.251 286.815C587.662 260.249 550.892 225.41 508.279 189.244C429.315 122.183 330.374 50.4446 239.516 17.9441C215.095 9.21681 191.27 3.28224 168.599 1.08295C155.374 -0.208686 142.604 -0.453081 130.464 0.943288C113.076 2.93311 101.6 18.7819 102.51 36.2365C102.86 43.742 98.7316 49.9209 91.9093 55.8904C87.4661 59.8002 81.8334 63.6053 75.5709 67.6199C68.1538 72.3675 60.7718 78.9653 53.7046 86.8199C186.127 93.1036 311.307 140.475 394.889 262.029C394.889 262.029 438.691 329.23 465.735 387.423C477.841 413.431 486.587 437.623 486.587 453.227C486.587 473.579 479.905 492.395 468.639 507.581C467.415 509.222 466.155 510.792 464.826 512.363C455.869 522.906 444.569 531.389 431.729 537.009C429.42 538.022 427.076 538.929 424.697 539.732C415.356 542.944 405.35 544.689 394.924 544.689C523.987 546.435 637.657 490.336 719.77 404.983C719.28 404.668 718.79 404.354 718.265 404.005Z" fill="#5FC8FF"/>
// <path d="M431.761 537.01C429.452 538.023 427.108 538.93 424.729 539.733C415.387 542.945 405.381 544.69 394.956 544.69C524.019 546.436 637.689 490.337 719.801 404.984C719.311 404.634 718.787 404.32 718.297 403.971C703.498 393.638 687.894 379.744 673.165 358.38C660.64 340.227 647.205 322.737 632.581 306.26C596.93 409.836 530.107 497.598 431.761 537.01Z" fill="#0091F5"/>
// <path d="M468.669 507.585C467.444 509.226 466.184 510.797 464.855 512.367C455.899 522.91 444.598 531.393 431.758 537.013C530.104 497.601 596.927 409.874 632.578 306.298C626.666 299.631 620.613 293.138 614.281 286.819C587.691 260.253 550.921 225.414 508.308 189.248C533.708 312.233 525.381 434.939 468.669 507.585Z" fill="#11A2F7"/>
// <path d="M465.768 387.423C477.873 413.431 486.62 437.623 486.62 453.227C486.62 473.579 479.937 492.395 468.672 507.581C525.384 434.9 533.746 312.229 508.311 189.244C429.347 122.183 330.407 50.4448 239.548 17.9443C403.248 173.151 459.05 363.092 465.768 387.423Z" fill="#3CB0F9"/>
// <path d="M53.737 86.8254C33.1302 109.726 15.1124 143.693 6.12097 177.066C-2.90543 210.648 -2.76539 243.568 13.2232 263.85C16.372 267.83 19.5557 272.019 22.8094 276.383C29.9815 286.017 37.3636 296.49 44.8856 307.626C44.8856 307.661 44.8856 307.661 44.8856 307.661C60.1395 330.317 75.9532 355.592 91.4521 381.424C101.493 398.181 111.464 415.182 121.05 431.868C135.22 456.549 148.619 480.532 160.55 502.071C169.786 518.722 220.866 624.113 247.525 649.178C263.339 512.474 311.235 414.344 316.203 405.407C341.463 344.141 394.921 262.07 394.921 262.07C311.34 140.446 186.159 93.0742 53.737 86.8254Z" fill="url(#paint0_linear_2008_948)"/>
// <path d="M394.923 262.026C367.005 282.902 246.373 356.211 160.552 502.027C169.788 518.679 220.868 624.07 247.527 649.135C263.341 512.43 311.237 414.3 316.205 405.364C341.465 344.063 394.923 262.026 394.923 262.026Z" fill="#62C0F9"/>
// <path d="M394.851 261.965C391.388 259.068 268.762 158.075 6.12109 177.066C15.1125 143.693 33.1303 109.726 53.7371 86.8254C186.124 93.0742 311.34 140.411 394.851 261.965Z" fill="#90D4FA"/>
// <path d="M394.854 261.953C393.91 261.15 384.148 253.121 365.151 242.194C283.249 141.272 168.774 100.149 47.9673 93.6554C49.8215 91.2816 51.7806 88.9776 53.7399 86.7783C186.127 93.062 311.342 140.399 394.854 261.953Z" fill="url(#paint1_linear_2008_948)"/>
// <path d="M394.919 262.026C372.283 270.544 228.35 285.66 91.4849 381.381C101.526 398.137 111.497 415.138 121.083 431.825C135.252 456.506 148.652 480.488 160.582 502.027C246.368 356.211 367.035 282.902 394.919 262.026Z" fill="#6EC5FA"/>
// <path d="M22.8433 276.34C30.0154 285.975 37.3975 296.448 44.9195 307.584C44.9195 307.619 44.9195 307.619 44.9195 307.619C60.1734 330.275 75.9871 355.549 91.4859 381.382C228.351 285.661 372.319 270.51 394.92 262.027C394.92 262.027 235.349 228.794 22.8433 276.34Z" fill="#7BCAFA"/>
// <path d="M394.918 262.03C394.918 262.03 272.572 157.826 6.15271 177.061C-2.8737 210.644 -2.73365 243.564 13.255 263.846C16.4037 267.825 19.5874 272.014 22.8411 276.378C235.347 228.797 394.918 262.03 394.918 262.03Z" fill="#85CFFA"/>
// <path d="M303.26 453.228C303.26 454.275 303.295 455.357 303.365 456.405C286.746 499.168 264.25 569.545 254.314 655.038C251.935 653.048 249.661 651.058 247.562 649.103C263.341 512.399 311.272 414.269 316.24 405.333C308.368 424.323 303.26 441.289 303.26 453.228Z" fill="url(#paint2_linear_2008_948)"/>
// <path d="M719.801 405.011C637.689 490.364 524.019 546.463 394.956 544.683C405.346 544.683 415.387 542.937 424.729 539.691C427.108 538.888 429.487 537.98 431.761 536.968C538.608 526.704 641.887 472.141 713.259 400.368C714.693 401.415 716.862 402.986 718.262 403.929C718.752 404.348 719.276 404.697 719.801 405.011Z" fill="url(#paint3_linear_2008_948)"/>
// <path d="M417.447 378.81C416.153 378.321 414.893 377.868 413.634 377.449C414.264 378.182 414.858 378.915 415.453 379.648C416.992 381.568 418.462 383.558 419.826 385.583C423.045 390.365 425.844 395.497 428.223 400.908C430.497 406.179 432.351 411.73 433.786 417.559L433.926 418.118L425.459 420.212L421.261 421.26L421.121 420.701C417.587 406.249 410.975 393.716 401.424 383.383V461.685L401.179 461.859C399.255 463.291 397.26 464.827 395.266 466.432L394.986 466.677L394.671 466.432C392.642 464.827 390.683 463.256 388.759 461.859L388.514 461.685V383.348C378.963 393.647 372.35 406.214 368.817 420.666L368.677 421.225L364.303 420.143L356.012 418.118L356.152 417.559C357.621 411.52 359.58 405.795 361.959 400.384C364.338 394.973 367.172 389.876 370.461 385.059C371.72 383.244 373.05 381.428 374.414 379.718C375.009 378.95 375.639 378.217 376.269 377.484C374.974 377.903 373.68 378.356 372.35 378.88C362.099 382.825 350.799 389.213 338.659 397.94L337.644 398.674C340.723 391.901 344.326 384.326 348.595 375.948C353.983 372.876 359.266 370.257 364.408 368.093C365.633 367.569 366.857 367.081 368.047 366.627C370.531 365.684 372.945 364.881 375.324 364.183C369.936 361.53 364.164 359.331 358.216 357.62C359.65 354.967 361.12 352.279 362.659 349.486C363.324 348.3 363.989 347.113 364.618 345.926C373.12 348.579 381.132 352.14 388.479 356.433C388.479 350.813 389.773 343.692 390.963 337.373L394.776 319.744C394.811 319.534 395.091 319.534 395.091 319.744L398.87 337.373C400.094 343.692 401.389 350.848 401.389 356.433C408.736 352.14 416.748 348.614 425.214 345.926C425.879 347.113 426.509 348.265 427.174 349.452C428.713 352.244 430.182 354.932 431.617 357.585C425.669 359.296 419.931 361.495 414.543 364.113C416.887 364.812 419.267 365.615 421.716 366.522C422.87 366.976 424.06 367.43 425.249 367.919C426.159 368.303 427.104 368.721 428.048 369.14C432.351 371.06 436.76 373.295 441.203 375.843C445.471 384.256 449.11 391.796 452.153 398.569L451.209 397.871C439.069 389.143 427.733 382.755 417.447 378.81Z" fill="#003EB1"/>
// <path d="M468.667 452.787C468.562 456.836 468.142 460.851 467.408 464.761C446.871 464.028 429.972 468.147 417.098 477.084C416.363 477.607 415.593 478.131 414.788 478.724C412.199 480.644 409.366 482.913 406.357 485.357C405.727 485.846 405.132 486.369 404.502 486.893C416.398 496.039 429.692 504.732 443.057 506.826C438.999 510.317 434.626 513.319 429.972 515.833C417.272 511.295 405.447 502.986 394.881 494.643C384.315 502.986 372.49 511.26 359.825 515.798C355.207 513.284 350.834 510.282 346.775 506.791C360.07 504.662 373.33 496.005 385.19 486.858C384.56 486.335 383.931 485.846 383.301 485.322C380.327 482.879 377.458 480.609 374.869 478.689C374.1 478.096 373.33 477.572 372.595 477.049C359.755 468.147 342.927 464.028 322.425 464.726C321.69 460.816 321.27 456.801 321.166 452.752C344.676 451.774 364.304 456.627 379.522 467.135C381.342 468.426 383.266 469.857 385.295 471.428C387.884 473.453 390.578 475.652 393.377 477.887C393.412 477.887 393.412 477.922 393.447 477.922C393.937 478.306 394.391 478.689 394.881 479.073C395.301 478.689 395.791 478.306 396.246 477.922C396.281 477.887 396.281 477.887 396.316 477.852C399.115 475.583 401.809 473.383 404.398 471.393C406.427 469.823 408.351 468.356 410.17 467.065C425.424 456.627 445.086 451.809 468.667 452.787Z" fill="#003EB1"/>
// <defs>
// <linearGradient id="paint0_linear_2008_948" x1="0.125799" y1="367.968" x2="394.929" y2="367.968" gradientUnits="userSpaceOnUse">
// <stop offset="0.0148" stop-color="#07DDB9"/>
// <stop offset="0.8218" stop-color="#04B7EF"/>
// </linearGradient>
// <linearGradient id="paint1_linear_2008_948" x1="176.955" y1="58.6935" x2="257.413" y2="275.195" gradientUnits="userSpaceOnUse">
// <stop offset="0.2245" stop-color="#A1E7FF"/>
// <stop offset="1" stop-color="#A1E7FF" stop-opacity="0"/>
// </linearGradient>
// <linearGradient id="paint2_linear_2008_948" x1="224.918" y1="615.417" x2="369.712" y2="410.047" gradientUnits="userSpaceOnUse">
// <stop offset="0.2848" stop-color="#A1E7FF"/>
// <stop offset="1" stop-color="#A1E7FF" stop-opacity="0"/>
// </linearGradient>
// <linearGradient id="paint3_linear_2008_948" x1="709.39" y1="425.733" x2="408.648" y2="556.489" gradientUnits="userSpaceOnUse">
// <stop offset="0.31" stop-color="#A1E7FF"/>
// <stop offset="1" stop-color="#A1E7FF" stop-opacity="0"/>
// </linearGradient>
// </defs>
// </svg>
//     </div>
//     <style>


//         @keyframes fadeInOut {
//             0%, 100% { opacity: 0.2; }
//             50% { opacity: 1; }
//         }

//        .bpMessageListMarqueeAvatarContainer{
//              visibility:hidden;
//         }

//                   @keyframes spin {
//           0% { transform: rotate(0deg); }
//           100% { transform: rotate(360deg); }
//           }
//     </style>
//           <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
//           <div style="width: 50px; height: 50px; border: 5px solid #f3f3f3; border-top: 5px solid #1b8354; border-radius: 50%; animation: spin 1s linear infinite;"></div>
//           </div>
//           `;

//               // Add the spinner HTML to the target element
//               targetElement.innerHTML += spinnerHTML;
//             }
//           }
//         }

//         // setTimeout(() => {
//         //   const spinnerElement =
//         //     log.contentDocument?.body.firstElementChild?.firstElementChild
//         //       ?.firstElementChild?.firstElementChild?.nextElementSibling
//         //       ?.firstElementChild;
//         //   if (spinnerElement) {
//         //     spinnerElement.remove();
//         //   }
//         // }, 10000);

//         // console.log(window.botpress);
//         // console.log(window.botpress.webchatIframe);
//       }
//       // dummy();

//       // window.botpress.on('customEvent', (event: botpressEvent) => {
//       //   if (event.name === 'desalinated') {
//       //     this.router.navigate(['/services/desalinated-water-eservice']);
//       //     // console.log(event.message);
//       //   }
//       //   if (event.name === 'visit-president') {
//       //     this.router.navigate(['/services/visit-eservice']);
//       //     // console.log(event.message);
//       //   }
//       //   if (event.name === 'patents') {
//       //     this.router.navigate(['/patents']);
//       //     // console.log(event.message);
//       //   }
//       //   if (event.name === 'news') {
//       //     this.router.navigate(['/news']);
//       //     // console.log(event.message);
//       //   }
//       // });
//       window.botpress.on('customEvent', (event: botpressEvent) => {
//         this.router.navigate([event.name]);
//       });

//       // window.botpress.on('customEvent', (event: botpressEvent) => {
//       //   if (event.name === 'triggerRestart') {
//       //     window.botpress.sendEvent({ typ: 'text', text: lang });
//       //     //  console.log('event sent');
//       //   }
//       // });
//     }
//     // this.addMetaTags();
//     // if (this.isBrowser) {
//     //   setTimeout(() => {
//     //     AOS.init();
//     //   }, 100);
//     // }

//     // UserWay widget initial visibility logic
//     // if (this.isBrowser) {
//     //   // Ensure the UserWay widget is loaded, then update its visibility
//     //   setTimeout(() => {
//     //     this.updateUserWayWidgetVisibility();
//     //   }, 0); // Adjust the delay as necessary
//     // }
//     }
//   }

//   // ngAfterViewChecked() {
//   //   console.log("ngAfterViewChecked");
//   // }

//   // ngOnDestroy() {
//   //   console.log("ngOnDestroy");
//   // }

//   addMetaTags() {
//     this.metaService.addTags([
//       {
//         name: 'keywords',
//         content: 'Saudi Water Authority',
//       },
//       {
//         name: 'description',
//         content: 'TBD',
//       },
//       { name: 'robots', content: 'index, follow' },
//     ]);
//   }

//   get canShowEvaluationSection(): boolean {
//     let excludedRoutes: string[] = ['/tamkeen', '/404', '/', '/home'];

//     return excludedRoutes.find((r) => r == this.router.url) == null;
//   }

//   showScrollUpButton = false;

//   @HostListener('window:scroll', [])
//   onWindowScroll(): void {
//     const yOffset = window.pageYOffset || document.documentElement.scrollTop;

//     // Scroll-to-top button logic
//     this.showScrollUpButton = yOffset > 300; // Show button after scrolling 300px

//     // Update UserWay widget visibility based on scroll position
//     this.updateUserWayWidgetVisibility();
//   }

//   private updateUserWayWidgetVisibility(): void {
//     if (!this.isBrowser) {
//       return;
//     }

//     const yOffset = window.pageYOffset || document.documentElement.scrollTop;
//     const userwayElement = document.querySelector('.uwy');
//     const userway_check_on = document.querySelector('.userway_check_on');

//     const style = document.createElement('style');
//     style.textContent = `

//     @keyframes fadeInUp {
//     from {
//       opacity: 0;
//       bottom: -20px;
//     }
//     to {
//       opacity: 1;
//       bottom: 20px;
//       visibility: visible;
//     }
//   }

//   @keyframes fadeOutDown {
//     from {
//       opacity: 1;
//       bottom: 20px;
//     }
//     to {
//       opacity: 0;
//       bottom: -20px;
//     }
//   }
// `;
//     document.head.appendChild(style);

//     const fab = document.querySelector('iframe[name="fab"]');

//     //bpFabContainer Size to 3.7rem
//     const fab2 = document.querySelector(
//       'iframe[name="fab"]'
//     ) as HTMLIFrameElement;
//     if (fab2) {
//       const fab2Icon = fab2.contentDocument || fab2.contentWindow?.document;
//       if (fab2Icon) {
//         const bpFabContainerElement =
//           fab2Icon.body.firstElementChild?.firstElementChild;
//         if (bpFabContainerElement) {
//           bpFabContainerElement.setAttribute(
//             'style',
//             'width: 54px; height: 54px; background-color: #1b8354;'
//           );
//           // bot icon color
//         }
//       }
//     }

//     if (userwayElement) {
//       // console.log("Userway Element present");
//       if (
//         this.router.url !== '/' &&
//         this.router.url !== '/home' &&
//         this.router.url !== '/dga-home'
//       ) {
//         // console.log("True");
//         // Show the widget by default on other pages
//         userwayElement.classList.add('show');
//         userwayElement.classList.remove('pointer-events-none');
//         if (fab) {
//           fab.setAttribute(
//             'style',
//             'visibility: visible;bottom: -20px; animation: fadeInUp 0.5s ease-in-out forwards;'
//           );
//           this.isInitialLoad = false;
//         }
//         // fab.setAttribute('style', 'visibility:hidden;');
//       } else {
//         // On '/' and '/home', show the widget only after scrolling 300px
//         // if (yOffset > 0) {
//         userwayElement.classList.add('show');
//         userwayElement.classList.remove('pointer-events-none');
//         if (fab) {
//           fab.setAttribute(
//             'style',
//             'visibility: visible; bottom: -20px; animation: fadeInUp 0.4s ease-in-out forwards;'
//           );
//           this.isInitialLoad = false;
//         }
//         // }
//         //  else {
//         //   userwayElement.classList.remove('show');
//         //   userwayElement.classList.add('pointer-events-none');
//         //   if (fab && !this.isInitialLoad) {
//         //     fab.setAttribute(
//         //       'style',
//         //       'visibility: visible; bottom: -20px; animation: fadeOutDown 0.4s ease-in-out forwards;'
//         //     );
//         //   } else if (fab) {
//         //     // On initial load, just hide the widget without animation
//         //     fab.setAttribute('style', 'visibility: hidden; animation: none');
//         //   }
//         // }
//       }
//     } else {
//       // console.log("Userway element missing");
//       // If the widget is not yet loaded, try again after a short delay
//       setTimeout(() => {
//         this.updateUserWayWidgetVisibility();
//       }, 20000);
//     }
//   }

//   scrollToTop(): void {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   }
}

//Change Test
