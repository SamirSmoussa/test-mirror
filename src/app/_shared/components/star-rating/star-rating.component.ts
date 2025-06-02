// star-rating.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="star-rating" [class.rtl]="this.lang == 'en'">
      <svg
        *ngFor="let star of [1, 2, 3, 4, 5]"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        class="star"
      >
        <defs>
          <linearGradient 
            [id]="'star-gradient-' + star" 
            [attr.x1]="this.lang == 'en' ? '100%' : '0%'" 
            [attr.x2]="this.lang == 'en' ? '0%' : '100%'"
          >
            <stop
              [attr.offset]="getGrayStopOffset(star) + '%'"
              stop-color="#e0e0e0"
            />
            <stop
              [attr.offset]="getColorStopOffset(star) + '%'"
              [attr.stop-color]="color"
            />
          </linearGradient>
        </defs>
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          [attr.fill]="'url(#star-gradient-' + star + ')'"
        />
      </svg>
    </div>
  `,
  styles: [
    `
      .star-rating {
        display: inline-flex;
        gap: 2px;
      }

      .star-rating.rtl {
        flex-direction: row-reverse;
      }

      .star {
        display: block;
      }
    `,
  ],
})
export class StarRatingComponent {
  @Input() rating: number = 0;
  @Input() color: string = '#ffd700';
  lang = $localize`:@@en:en`;

  getFillPercentage(starNumber: number): number {
    const difference = this.rating - (starNumber - 1);

    if (difference >= 1) {
      return 100;
    } else if (difference > 0) {
      return difference * 100;
    } else {
      return 0;
    }
  }

  getGrayStopOffset(starNumber: number): number {
    const fillPercentage = this.getFillPercentage(starNumber);
    return this.lang == 'en' ? fillPercentage : (100 - fillPercentage);
  }

  getColorStopOffset(starNumber: number): number {
    const fillPercentage = this.getFillPercentage(starNumber);
    return this.lang == 'en' ? fillPercentage : (100 - fillPercentage);
  }
}