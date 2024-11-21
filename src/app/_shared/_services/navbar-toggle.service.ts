import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NavbarToggleService {

  constructor() { }

  isOpen = new BehaviorSubject<boolean>(false);


  toggle(value?: boolean) {
    this.isOpen.next(value ?? !this.isOpen.value);
  }
  getValue() {

    return this.isOpen.value;

  }

}
