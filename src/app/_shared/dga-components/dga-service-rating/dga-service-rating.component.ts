import { Component, Input, OnInit } from '@angular/core';
import { StarRatingComponent } from '../../components/star-rating/star-rating.component';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PageVisitCounterComponent } from '../../components/page-visit-counter/page-visit-counter.component';
import { RatingService } from '../../_services/rating.service';

@Component({
  selector: 'app-dga-service-rating',
  templateUrl: './dga-service-rating.component.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    StarRatingComponent,
    PageVisitCounterComponent
  ],
})
export class DgaServiceRatingComponent implements OnInit {
  en = $localize`:@@en:en`;

  @Input() serviceFullUrl: string = '';
  @Input() isService: boolean = false;

  // Statistics
  totalRatings: number = 0;
  averageRating: number = 0;
  lastUpdate: Date | null = null;

  constructor(private ratingService: RatingService
  ) { }

  ngOnInit() {
    this.getRatingsCounts();
  }

  getRatingsCounts(): void {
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

}
