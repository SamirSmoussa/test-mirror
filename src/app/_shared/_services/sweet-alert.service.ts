import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class SweetAlertService {
  brandColor = '#0A84FF';
  dangerColor = '#FF4C51';

  constructor() {
    // Set global options
    Swal.mixin({
      confirmButtonColor: '#0A84FF',
      cancelButtonColor: '#0A84FF',
      // Add any other global styles you want
    });
  }

  confirm(title: string, text: string, confirmButtonText: string, cancelButtonText: string) {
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

  confirmDelete(title: string, text: string, confirmButtonText: string, cancelButtonText: string) {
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
    });
  }

  warning(title: string, text: string, confirmButtonText: string) {
    return Swal.fire({
      icon: 'warning',
      title: title,
      text: text,
      confirmButtonText: confirmButtonText,
    });
  }

  // Add other methods for different types of alerts as needed

  confirmMap(title: string, confirmButtonText: string, cancelButtonText: string) {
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
}
