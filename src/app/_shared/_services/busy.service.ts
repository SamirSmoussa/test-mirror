import { Injectable } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class BusyService {
  isLoading = false;

  showLoadingLogo() {
    this.isLoading = true;
  }

  hideLoadingLogo() {
    this.isLoading = false;
  }
}

// busyRequestCount = 0;
// constructor(private spinnerService: NgxSpinnerService) { }

// budy() {
//   this.busyRequestCount++;
//   this.spinnerService.show(undefined, {
//     type: 'ball-circus',
//     bdColor: 'rgba(255,255,255,0)',
//     color: '#333333'
//   });
// }

// idle() {
//   this.busyRequestCount--;
//   if (this.busyRequestCount <= 0) {
//     this.busyRequestCount = 0;
//     this.spinnerService.hide();
//   }
// }


