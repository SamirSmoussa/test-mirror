import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class SharedService {
    private authoritySection = 0;

    getAuthoritySection(): number {
        return this.authoritySection;
    }

    setAuthoritySection(number: number): void {
        this.authoritySection = number;
    }
}
