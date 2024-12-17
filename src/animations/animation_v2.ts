import {
  Directive,
  ElementRef,
  Input,
  OnInit,
  PLATFORM_ID,
  Inject,
} from '@angular/core';
import { AnimationBuilder, style, animate } from '@angular/animations';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[fadeIn]',
  standalone: true,
})
export class FadeInDirective implements OnInit {
  @Input() delay = 0; // Base delay in milliseconds
  @Input() duration = 600; // Animation duration
  @Input() repeat = false; // Whether to repeat on scroll
  @Input() itemIndex = 0; // For staggered animations
  @Input() staggerDelay = 200; // Delay increment for staggered animations

  private observer!: IntersectionObserver;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef,
    private builder: AnimationBuilder,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.setupInitialStyles(); // Hide element initially
      this.initObserver();
    }
  }

  /**
   * Initialize IntersectionObserver for scroll-based animations.
   */
  private initObserver(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.playAnimation();
            if (!this.repeat) this.observer.unobserve(this.el.nativeElement); // Stop observing
          } else if (this.repeat) {
            this.resetAnimation();
          }
        });
      },
      { threshold: 0.2 }
    );

    this.observer.observe(this.el.nativeElement);
  }

  /**
   * Plays the fade-in animation with translateY effect and staggered delay.
   */
  private playAnimation(): void {
    const totalDelay = this.delay + this.itemIndex * this.staggerDelay;

    const animation = this.builder.build([
      style({ opacity: 0, transform: 'translateY(20px)' }),
      animate(
        `${this.duration}ms ${totalDelay}ms ease-out`,
        style({ opacity: 1, transform: 'translateY(0)' })
      ),
    ]);

    const player = animation.create(this.el.nativeElement);
    player.play();
  }

  /**
   * Resets the animation styles for repeatability.
   */
  private resetAnimation(): void {
    this.el.nativeElement.style.opacity = '0';
    this.el.nativeElement.style.transform = 'translateY(20px)';
  }

  /**
   * Sets the initial hidden state of the element.
   */
  private setupInitialStyles(): void {
    this.el.nativeElement.style.opacity = '0';
    this.el.nativeElement.style.transform = 'translateY(20px)';
  }
}


@Directive({
  selector: '[textFadeIn]',
  standalone: true,
})
export class FancyFadeInDirective implements OnInit {
  @Input() delay = 0; // Animation delay
  @Input() duration = 800; // Animation duration
  @Input() repeat = false; // Repeat animation

  private observer!: IntersectionObserver;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef,
    private builder: AnimationBuilder,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.resetAnimation();

      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.playAnimation();
            if (!this.repeat) this.observer.unobserve(this.el.nativeElement);
          } else if (this.repeat) {
            this.resetAnimation();
          }
        },
        { threshold: 0.1 }
      );

      this.observer.observe(this.el.nativeElement);
    }
  }

  private playAnimation(): void {
    const animation = this.builder.build([
      style({ opacity: 0, transform: 'translateY(30px) scale(0.95)' }),
      animate(
        `${this.duration}ms ${this.delay}ms cubic-bezier(0.25, 1, 0.5, 1)`,
        style({ opacity: 1, transform: 'translateY(0) scale(1)' })
      ),
    ]);

    const player = animation.create(this.el.nativeElement);
    player.play();
  }

  private resetAnimation(): void {
    this.el.nativeElement.style.opacity = '0';
    this.el.nativeElement.style.transform = 'translateY(30px) scale(0.95)';
  }
}

