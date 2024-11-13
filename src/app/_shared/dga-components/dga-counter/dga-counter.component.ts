
import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dga-counter',
  templateUrl: './dga-counter.component.html',
  styleUrls: ['./dga-counter.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class DgaCounterComponent {

  en = $localize`:@@en:en`;

  init_statics = [
    {
      titleAr: 'التكلفة لتحسين خدمات المياه',
      titleEn: 'The cost of improving water services',
      value: 0.0, // Initial value to display
      target: 35.5, // Target number for this box
      type: null,
      icon: '../../../../assets/images/dga-icons/statistcs1.svg'
    },
    {
      titleAr: 'إجمالي الإنفاق المحلي',
      titleEn: 'Total local expenditure',
      value: 0.0, // Initial value to display
      target: 22.5, // Target number for this box
      type: null,
      icon: '../../../../assets/images/dga-icons/money.svg'
    },
    {
      titleAr: 'نسبة المحتوى المحلي المحققة',
      titleEn: 'Achieved local content ratio',
      value: 0.0, // Initial value to display
      target: 63.3, // Target number for this box
      type: '%',
      icon: '../../../../assets/images/dga-icons/chart-breakout-square.svg'
    },
    {
      titleAr: 'العائد على الناتج المحلي',
      titleEn: 'Return on Gross Domestic Product (GDP)',
      value: 100.0, // Initial value to display
      target: 1.14,  // Target number for this box
      type: null,
      icon: '../../../../assets/images/dga-icons/money.svg'
    }
  ];

  @ViewChild('counterSection') counterSection!: ElementRef; // Reference to the section containing boxes
  observer!: IntersectionObserver;

  ngAfterViewInit(): void {
    const section = this.counterSection.nativeElement;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateNumbers();
            this.observer.disconnect(); // Stop observing after starting the animation
          }
        });
      },
      {
        threshold: 0.5 // Trigger animation when 50% of the section is visible
      }
    );

    if (section) {
      this.observer.observe(section);
    }
  }

  animateNumbers(): void {
    this.init_statics.forEach((item, index) => {
      this.incrementNumber(index, item.target);
    });
  }

  incrementNumber(index: number, target: number): void {
    const duration = 600; // Duration of the animation in milliseconds
    const startTime = performance.now(); // Capture the start time
    const initialValue = this.init_statics[index].value; // Store the initial value

    const animate = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1); // Ensure progress doesn't exceed 1 (100%)

      // Easing function for smooth increment
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);

      // Update the value based on eased progress
      this.init_statics[index].value = initialValue + Math.floor(easedProgress * (target - initialValue));

      // Continue the animation until the progress reaches 1
      if (progress < 1) {
        requestAnimationFrame(animate); // Continue to the next animation frame
      } else {
        this.init_statics[index].value = target; // Ensure final value is set to target
      }
    };

    // Start the animation
    requestAnimationFrame(animate);
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }



}
