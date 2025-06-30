import { style } from '@angular/animations';
import {
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  Injectable,
  Injector,
} from '@angular/core';
import Swal from 'sweetalert2';
import { RatingComponent } from '../components/rating/rating.component';
import { RatingDgaComponent } from '../components/rating-dga/rating-dga.component';
import { OTPComponent } from '../components/otp/otp.component';

@Injectable({
  providedIn: 'root',
})
export class SweetAlertService {
  brandColor = '#1B8354';
  dangerColor = '#FF4C51';

  constructor(
    private appRef: ApplicationRef,
    private environmentInjector: EnvironmentInjector
  ) {
    // Set global options
    Swal.mixin({
      confirmButtonColor: '#1B8354',
      cancelButtonColor: '#1B8354',
      customClass: {
        popup: 'my-custom-popup',
        title: 'my-custom-title',
        htmlContainer: 'my-custom-content',
        confirmButton: 'my-custom-confirm-button',
        cancelButton: 'my-custom-cancel-button',
        actions: 'my-custom-actions',
        closeButton: 'my-custom-close-button',
        icon: 'my-custom-icon',
      }



    });
  }


  confirm(
    title: string,
    text: string,
    confirmButtonText: string,
    cancelButtonText: string,
  ) {
    return Swal.fire({
      title: title,
      text: text,
      imageUrl: this.icon['error'],
      customClass: {
        popup: 'my-custom-popup ',
        title: 'my-custom-title',
        htmlContainer: 'my-custom-content',
        confirmButton: 'my-custom-confirm-button',
        cancelButton: 'my-custom-cancel-button',
        actions: 'my-custom-actions',
        closeButton: 'my-custom-close-button',
        icon: 'my-custom-icon',
        image: 'bg-red-50',


      },
      showCancelButton: true,
      confirmButtonText: confirmButtonText,
      cancelButtonText: cancelButtonText,
    });
  }


  icon = {
    success: "../../../assets/images/toast-icon/success.svg",
    error: `../../../assets/images/toast-icon/error.svg`,
    info: "../../../assets/images/toast-icon/info.png",
    warning: "../../../assets/images/toast-icon/warning.png",
    success2: "../../../assets/images/toast-icon/success4.svg",
    link: "../../../assets/images/toast-icon/link.svg",
  }
  alert(title: string, message: string, confirmButtonText: string,
    cancelButtonText: string, type?: string) {
    return Swal.fire({
      title,
      text: message,
      imageUrl: this.icon[type as keyof typeof this.icon],
      imageWidth: 40,
      imageHeight: 40,
      customClass: {
        popup: 'my-custom-popup ',
        title: 'my-custom-title',
        htmlContainer: 'my-custom-content',
        confirmButton: 'my-custom-confirm-button',
        cancelButton: 'my-custom-cancel-button',
        actions: 'my-custom-actions',
        closeButton: 'my-custom-close-button',
        icon: 'my-custom-icon',
        image: type === 'success' ? 'bg-green-50' : type === 'error' ? 'bg-red-50' : type === 'info' ? 'bg-blue-50' : 'bg-yellow-50',


      },
      confirmButtonText: confirmButtonText,
      showCancelButton: true,
      cancelButtonText: cancelButtonText,
      showCloseButton: true,



    });
  }

  confirmDelete(
    title: string,
    text: string,
    confirmButtonText: string,
    cancelButtonText: string
  ) {
    return Swal.fire({
      title: title,
      text: text,
      imageUrl: this.icon['error'],
      customClass: {
        popup: 'my-custom-popup ',
        title: 'my-custom-title',
        htmlContainer: 'my-custom-content',
        confirmButton: 'my-custom-confirm-button',
        cancelButton: 'my-custom-cancel-button',
        actions: 'my-custom-actions',
        closeButton: 'my-custom-close-button',
        icon: 'my-custom-icon',
        image: 'bg-red-50',
      },
      showCancelButton: true,
      confirmButtonText: confirmButtonText,
      cancelButtonText: cancelButtonText,
      confirmButtonColor: this.dangerColor,
    });
  }

  success(title: string, text: string, confirmButtonText: string) {
    return Swal.fire({
      title: title,
      text: text,
      imageUrl: this.icon['success'],
      customClass: {
        popup: 'my-custom-popup ',
        title: 'my-custom-title',
        htmlContainer: 'my-custom-content',
        confirmButton: 'my-custom-confirm-button',
        cancelButton: 'my-custom-cancel-button',
        actions: 'my-custom-actions',
        closeButton: 'my-custom-close-button',
        icon: 'my-custom-icon',
        image: 'bg-green-50',


      },
      confirmButtonText: confirmButtonText,
      showCloseButton: true,

    });
  }

  error(title: string, text: string, confirmButtonText: string) {
    return Swal.fire({
      title: title,
      text: text,
      imageUrl: this.icon['error'],
      customClass: {
        popup: 'my-custom-popup ',
        title: 'my-custom-title',
        htmlContainer: 'my-custom-content',
        confirmButton: 'my-custom-confirm-button',
        cancelButton: 'my-custom-cancel-button',
        actions: 'my-custom-actions',
        closeButton: 'my-custom-close-button',
        icon: 'my-custom-icon',
        image: 'bg-red-50',


      },
      confirmButtonText: confirmButtonText,
      showCloseButton: true,

    });
  }

  warning(title: string, text: string, confirmButtonText: string) {
    return Swal.fire({
      title: title,
      text: text,
      imageUrl: this.icon['warning'],
      customClass: {
        popup: 'my-custom-popup ',
        title: 'my-custom-title',
        htmlContainer: 'my-custom-content',
        confirmButton: 'my-custom-confirm-button',
        cancelButton: 'my-custom-cancel-button',
        actions: 'my-custom-actions',
        closeButton: 'my-custom-close-button',
        icon: 'my-custom-icon',
        image: 'bg-yellow-50',


      },
      confirmButtonText: confirmButtonText,
      showCloseButton: true,

    });
  }

  // Add other methods for different types of alerts as needed

  confirmMap(
    title: string,
    confirmButtonText: string,
    cancelButtonText: string
  ) {
    return Swal.fire({
      title: title,
      imageUrl: this.icon['info'],
      customClass: {
        popup: 'my-custom-popup ',
        title: 'my-custom-title',
        htmlContainer: 'my-custom-content',
        confirmButton: 'my-custom-confirm-button',
        cancelButton: 'my-custom-cancel-button',
        actions: 'my-custom-actions',
        closeButton: 'my-custom-close-button',
        icon: 'my-custom-icon',
        image: 'bg-blue-50',


      },
      showCloseButton: true,
      html: '<div id="swal-map" style="height: 400px;"></div>',
      showCancelButton: true,
      confirmButtonText: confirmButtonText,
      cancelButtonText: cancelButtonText,
      didOpen: () => {
        // The map will be initialized in the component
      },
      willClose: () => {
        // The map will be cleaned up in the component
      },
    });
  }

  // successWithRating(title: string, text: string) {
  //   return new Promise<void>((resolve) => {
  //     Swal.fire({
  //       width: '40rem',
  //       customClass: {
  //         popup: 'my-custom-popup ',
  //         title: 'my-custom-title',
  //         htmlContainer: 'my-custom-content',
  //         confirmButton: 'my-custom-confirm-button',
  //         cancelButton: 'my-custom-cancel-button',
  //         actions: 'my-custom-actions',
  //         closeButton: 'my-custom-close-button',
  //         icon: 'my-custom-icon',
  //         image: 'bg-green-50',


  //       },
  //       imageUrl: this.icon['success'],
  //       title: title,
  //       text: text,
  //       html: `
  //       <p>${text}</p>
  //       <div id="rating-component-container"></div>
  //     `,
  //       showConfirmButton: false,
  //       showCloseButton: true,
  //       didOpen: (modalElement) => {
  //         const containerElement = modalElement.querySelector(
  //           '#rating-component-container'
  //         );
  //         if (containerElement) {
  //           const componentRef = createComponent(RatingComponent, {
  //             environmentInjector: this.environmentInjector,
  //             hostElement: containerElement as HTMLElement,
  //           });

  //           this.appRef.attachView(componentRef.hostView);

  //           const originalSubmit = componentRef.instance.submit.bind(
  //             componentRef.instance
  //           );
  //           componentRef.instance.submit = () => {
  //             originalSubmit(); // Call the original submit method
  //             console.log(
  //               'Rating:',
  //               componentRef.instance.rating,
  //               'Feedback:',
  //               componentRef.instance.feedback
  //             );
  //             Swal.close();
  //             resolve();
  //           };

  //           componentRef.instance.close = () => {
  //             Swal.close();
  //             resolve();
  //           };

  //           Swal.getPopup()?.addEventListener('swal2-hide', () => {
  //             this.appRef.detachView(componentRef.hostView);
  //             componentRef.destroy();
  //           });
  //         }
  //       },
  //     });
  //   });
  // }

  successWithRating(title: string, text: string) {
    return new Promise<void>((resolve) => {
      Swal.fire({
        width: '40rem',
        customClass: {
          popup: 'my-custom-popup ',
          title: 'my-custom-title',
          htmlContainer: 'my-custom-content',
          confirmButton: 'my-custom-confirm-button',
          cancelButton: 'my-custom-cancel-button',
          actions: 'my-custom-actions',
          closeButton: 'my-custom-close-button',
          icon: 'my-custom-icon',
          image: 'bg-green-50',
        },
        imageUrl: this.icon['success'],
        title: title,
        text: text,
        html: `
          <p>${text}</p>
          <div id="rating-component-container"></div>
        `,
        showConfirmButton: false,
        showCloseButton: true,
        didOpen: (modalElement) => {
          const containerElement = modalElement.querySelector(
            '#rating-component-container'
          );
          if (containerElement) {
            const componentRef = createComponent(RatingComponent, {
              environmentInjector: this.environmentInjector,
              hostElement: containerElement as HTMLElement,
            });
            this.appRef.attachView(componentRef.hostView);
            
            const originalSubmit = componentRef.instance.submit.bind(
              componentRef.instance
            );
            
            componentRef.instance.submit = () => {
              originalSubmit(); // Call the original submit method
              console.log(
                'Experience Rating:',
                componentRef.instance.rating,
                'Application Process Rating:',
                componentRef.instance.applicationRating,
                'Feedback:',
                componentRef.instance.feedback
              );
              Swal.close();
              resolve();
            };
            
            componentRef.instance.close = () => {
              Swal.close();
              resolve();
            };
            
            Swal.getPopup()?.addEventListener('swal2-hide', () => {
              this.appRef.detachView(componentRef.hostView);
              componentRef.destroy();
            });
          }
        },
      });
    });
  }

  // custom design and content for complaint service
  successWithRatingCustom(title: string, text: string, lang: string) {
    return new Promise<void>((resolve) => {
      const isArabic = lang === 'ar';

      const contentHtml = isArabic ? `
        <ul style="margin-top: 20px; margin-bottom: 20px; padding-right: 20px; line-height: 1.6; list-style-type: disc;">
          <li style="margin-bottom: 12px;">يمكنك متابعة حالة الشكوى في أي وقت من خلال خدمة <a href="services/inquiry-complaints" target="_blank" class="link-DGA" style="text-decoration: none;">الاستعلام عن شكوى</a> <img src="${this.icon['link']}" alt="link" style="display: inline; width: 16px; height: 15px; margin-left: 4px;"></li>
          <li>لمزيد من الدعم أو الاستفسارات، يمكنك التواصل معنا عبر الحساب الرسمي لخدمة المستفيدين <a href="https://x.com/swa_care" target="_blank" class="link-DGA" style="text-decoration: none;">@swa_care</a> <img src="${this.icon['link']}" alt="link" style="display: inline; width: 16px; height: 15px; margin-left: 4px;"></li>
        </ul>
      ` : `
        <ul style="margin-top: 20px; margin-bottom: 20px; padding-left: 20px; line-height: 1.6; list-style-type: disc;">
          <li style="margin-bottom: 12px;">You can track the complaint status at any time through the <a href="services/inquiry-complaints" target="_blank" class="link-DGA" style="text-decoration: none;">complaint inquiry service</a> <img src="${this.icon['link']}" alt="link" style="display: inline; width: 16px; height: 15px; margin-right: 4px;"></li>
          <li>For more support or inquiries, you can contact us through the official beneficiaries service account <a href="https://x.com/swa_care" target="_blank" class="link-DGA" style="text-decoration: none;">@swa_care</a> <img src="${this.icon['link']}" alt="link" style="display: inline; width: 16px; height: 15px; margin-right: 4px;"></li>
        </ul>
      `;

      Swal.fire({
        width: '35rem',
        customClass: {
          popup: 'my-custom-popup dga-popup',
          title: 'my-custom-title',
          htmlContainer: 'my-custom-content',
          confirmButton: 'my-custom-confirm-button',
          cancelButton: 'my-custom-cancel-button',
          actions: 'my-custom-actions',
          closeButton: 'my-custom-close-button complaint-dga',
          icon: 'my-custom-icon',
          image: 'bg-green-50 complaint-rating-icon',
        },
        imageUrl: this.icon['success2'],
        title: title,
        text: text,
        html: `
          <p>${text}</p>
            
          ${contentHtml}

          <div id="rating-dga-component-container"></div>
        `,
        showConfirmButton: false,
        showCloseButton: true,
        didOpen: (modalElement) => {
          const containerElement = modalElement.querySelector(
            '#rating-dga-component-container'
          );
          if (containerElement) {
            const componentRef = createComponent(RatingDgaComponent, {
              environmentInjector: this.environmentInjector,
              hostElement: containerElement as HTMLElement,
            });
            this.appRef.attachView(componentRef.hostView);
            
            const originalSubmit = componentRef.instance.submit.bind(
              componentRef.instance
            );
            
            componentRef.instance.submit = () => {
              originalSubmit(); // Call the original submit method
              console.log(
                'Experience Rating:',
                componentRef.instance.rating,
                'Application Process Rating:',
                componentRef.instance.applicationRating,
                'Feedback:',
                componentRef.instance.feedback
              );
              Swal.close();
              resolve();
            };
            
            componentRef.instance.close = () => {
              Swal.close();
              resolve();
            };
            
            Swal.getPopup()?.addEventListener('swal2-hide', () => {
              this.appRef.detachView(componentRef.hostView);
              componentRef.destroy();
            });
          }
        },
      });
    });
  }

  // Add this method to your SweetAlertService class
  verifyOtp(title: string, text: string, phoneNumber: string) {
    return new Promise<void>((resolve, reject) => {
      Swal.fire({
        width: '40rem',
        title: title,
        text: text,
        html: `
          <p>${text}</p>
          <div id="otp-component-container"></div>
        `,
        showConfirmButton: false,
        showCancelButton: false,
        didOpen: (modalElement) => {
          const containerElement = modalElement.querySelector(
            '#otp-component-container'
          );
          if (containerElement) {
            const componentRef = createComponent(OTPComponent, {
              environmentInjector: this.environmentInjector,
              hostElement: containerElement as HTMLElement,
            });

            this.appRef.attachView(componentRef.hostView);

            // Set the phone number
            componentRef.instance.phoneNumber = phoneNumber;

            componentRef.instance.onVerificationComplete = () => {
              Swal.close();
              resolve();
            };

            componentRef.instance.onVerificationFailed = (error: string) => {
              // Optionally handle verification failure
              console.error('OTP verification failed:', error);
              // You can choose to reject here or let the user try again
              // reject(error);
            };

            Swal.getPopup()?.addEventListener('swal2-hide', () => {
              this.appRef.detachView(componentRef.hostView);
              componentRef.destroy();
            });
          }
        },
      });
    });
  }
}
