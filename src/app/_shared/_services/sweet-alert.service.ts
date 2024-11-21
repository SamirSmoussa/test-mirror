import {
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  Injectable,
  Injector,
} from '@angular/core';
import Swal from 'sweetalert2';
import { RatingComponent } from '../components/rating/rating.component';
import { OTPComponent } from '../components/otp/otp.component';

@Injectable({
  providedIn: 'root',
})
export class SweetAlertService {
  brandColor = '#0A84FF';
  dangerColor = '#FF4C51';

  constructor(
    private appRef: ApplicationRef,
    private environmentInjector: EnvironmentInjector
  ) {
    // Set global options
    Swal.mixin({
      confirmButtonColor: '#0A84FF',
      cancelButtonColor: '#0A84FF',
      // Add any other global styles you want
    });
  }

  confirm(
    title: string,
    text: string,
    confirmButtonText: string,
    cancelButtonText: string
  ) {
    return Swal.fire({
      title: title,
      text: text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: confirmButtonText,
      cancelButtonText: cancelButtonText,
      confirmButtonColor: this.brandColor,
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
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: confirmButtonText,
      cancelButtonText: cancelButtonText,
      confirmButtonColor: this.dangerColor,
    });
  }

  success(title: string, text: string, confirmButtonText: string) {
    return Swal.fire({
      icon: 'success',
      title: title,
      text: text,
      confirmButtonText: confirmButtonText,
      confirmButtonColor: this.brandColor,
    });
  }

  error(title: string, text: string, confirmButtonText: string) {
    return Swal.fire({
      icon: 'error',
      title: title,
      text: text,
      confirmButtonText: confirmButtonText,
      confirmButtonColor: this.brandColor,
    });
  }

  warning(title: string, text: string, confirmButtonText: string) {
    return Swal.fire({
      icon: 'warning',
      title: title,
      text: text,
      confirmButtonText: confirmButtonText,
      confirmButtonColor: this.brandColor,
      cancelButtonColor: this.dangerColor,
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
      html: '<div id="swal-map" style="height: 400px;"></div>',
      showCancelButton: true,
      confirmButtonText: confirmButtonText,
      cancelButtonText: cancelButtonText,
      confirmButtonColor: this.brandColor,
      didOpen: () => {
        // The map will be initialized in the component
      },
      willClose: () => {
        // The map will be cleaned up in the component
      },
    });
  }

  successWithRating(title: string, text: string) {
    return new Promise<void>((resolve) => {
      Swal.fire({
        width: '40rem',
        icon: 'success',
        title: title,
        text: text,
        html: `
        <p>${text}</p>
        <div id="rating-component-container"></div>
      `,
        showConfirmButton: false,
        showCancelButton: false,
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
                'Rating:',
                componentRef.instance.rating,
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
