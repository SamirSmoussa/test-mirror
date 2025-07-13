import { Component, Input, OnInit, OnDestroy, SimpleChanges } from '@angular/core'; // ✅ Add OnDestroy
import { StarRatingComponent } from '../../components/star-rating/star-rating.component';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RatingService } from '../../_services/rating.service';
import { RatingEventService } from '../../_services/rating-event.service';
import { takeUntil } from 'rxjs/operators'; // ✅ Import from operators
import { Subject } from 'rxjs'; // ✅ Add Subject import

@Component({
  selector: 'app-dga-service-rating',
  templateUrl: './dga-service-rating.component.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    StarRatingComponent
  ],
})
export class DgaServiceRatingComponent implements OnInit, OnDestroy { // ✅ Add OnDestroy
  en = $localize`:@@en:en`;
  
  @Input() serviceFullUrl: string = '';
  @Input() isService: boolean = false;
  @Input() slug?: string; 

  // Statistics
  totalRatings: number = 0;
  averageRating: number = 0;
  lastUpdate: Date | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private ratingService: RatingService,
    private ratingEventService: RatingEventService
  ) { }

  ngOnInit() {
    this.getRatingsCounts();
    this.subscribeToRatingUpdates();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['serviceFullUrl'] && !changes['serviceFullUrl'].firstChange) {
      this.getRatingsCounts();
    }
  }
  
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getRatingsCounts(): void {
    if (this.slug) {
      this.getRatingsCountsBySlug(this.slug);
    } else {
      this.getRatingsCountsByFullUrl();
    }
  }

  getRatingsCountsByFullUrl(): void {
    this.ratingService.getRatingsCounts(this.serviceFullUrl).subscribe({
      next: (res) => {
        this.totalRatings = res.totalRatings;
        this.averageRating = res.averageRating;
        this.lastUpdate = res.latestRating;
      },
      error: () => { },
      complete: () => { },
    });
  }

  getRatingsCountsBySlug(slug: string): void {
    this.ratingService.getRatingsCountsBySlug(slug).subscribe({
      next: (res) => {
        this.totalRatings = res.totalRatings;
        this.averageRating = res.averageRating;
        this.lastUpdate = res.latestRating;
      },
      error: () => { },
      complete: () => { },
    });
  }

  private subscribeToRatingUpdates(): void {
    this.ratingEventService.onRatingUpdate()
      .pipe(takeUntil(this.destroy$)) 
      .subscribe(updatedServiceUrl => {
        if (this.isUrlMatch(updatedServiceUrl, this.serviceFullUrl)) {
          this.getRatingsCounts();
        }
      });
  }

  // Method to compare URLs (handles different formats)
  private isUrlMatch(url1: string, url2: string): boolean {
    // Handle empty/null URLs
    if (!url1 || !url2) return false;

    // Normalize URLs for comparison (remove protocol/domain, convert to lowercase)
    const normalize = (url: string): string => {
      return url
        .replace(/^https?:\/\/[^\/]+/, '') // Remove protocol and domain
        .toLowerCase()                     // Convert to lowercase
        .replace(/\/$/, '');              // Remove trailing slash
    };

    const normalizedUrl1 = normalize(url1);
    const normalizedUrl2 = normalize(url2);

    return normalizedUrl1 === normalizedUrl2;
  }
}