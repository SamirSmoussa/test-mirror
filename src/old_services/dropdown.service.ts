import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class DropdownService {
    private isOpen = new BehaviorSubject<boolean>(false);

    isOpen$ = this.isOpen.asObservable();

    toggleDropdown(open?: boolean) {
        // console.log("toggleDropdown");
        if (open !== undefined) {
            this.isOpen.next(open);
            // console.log("in");
        } else {
            this.isOpen.next(!this.isOpen.value);
            // console.log("out?");
        }
    }
}