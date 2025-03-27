import { Injectable } from '@angular/core';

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
