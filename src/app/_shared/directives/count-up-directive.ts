import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  Input,
  AfterViewInit,
  OnDestroy,
  Injectable,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { CountUp } from 'countup.js';

@Directive({
  standalone: true,
  selector: '[appCountUp]',
})
@Injectable({
  providedIn: 'root', // This allows the directive to be injected and accessed
})
export class CountUpDirective implements AfterViewInit, OnDestroy {
  @Input() endVal!: number; // Definite assignment assertion
  private countUp!: CountUp; // Definite assignment assertion
  private intersectionObserver!: IntersectionObserver; // Definite assignment assertion
  isBrowser: boolean = false;
  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngAfterViewInit() {
    if (this.isBrowser) {
      this.setupCountUp();
    }
  }

  private setupCountUp() {
    // Determine the number of decimal places by converting the number to a string
    // and checking the length after the decimal point, if any.
    const decimalPlaces = this.endVal.toString().includes('.')
      ? this.endVal.toString().split('.')[1].length
      : 0;

    const options = {
      duration: 4.5,
      separator: ',',
      decimal: '.',
      decimalPlaces: decimalPlaces, // Set decimal places based on the endVal
      startVal: 0,
    };

    this.countUp = new CountUp(this.el.nativeElement, this.endVal, options);

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          this.countUp.start();
        }
      },
      {
        threshold: 0.5, // Adjust threshold based on your needs
      }
    );

    this.intersectionObserver.observe(this.el.nativeElement);
  }

  resetAndStart() {
    this.countUp.reset();
    this.countUp.update(this.endVal); // Update to the latest endVal if it has changed
    this.countUp.start();
  }

  ngOnDestroy() {
    if (this.isBrowser) {
      this.intersectionObserver.disconnect();
    }
  }
}
// function isPlatformBrowser(platformId: Object): boolean {
//     throw new Error('Function not implemented.');
// }
