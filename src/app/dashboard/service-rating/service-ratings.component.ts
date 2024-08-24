import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { RatingService } from '../../_shared/_services/rating.service';

interface UrlStatistic {
  url: string;
  averageRating: number;
  totalRatings: number;
  uniqueUsers: number;
  thisMonthAverage: number;
  lastMonthAverage: number;
  ratings: {
    id: number;
    value: number;
    feedback: string;
    userIp: string;
    submissionDate: string;
  }[];
}

@Component({
  selector: 'app-service-ratings',
  standalone: true,
  imports: [CommonModule, FormsModule, DashboardCardComponent],
  templateUrl: './service-ratings.component.html',
  styleUrls: ['./service-ratings.component.scss'],
})
export class ServiceRatingsComponent implements OnInit {
  en = $localize`:@@en:en`;
  searchTerm: string = '';
  urlStatistics: UrlStatistic[] = [];
  filteredStatistics: UrlStatistic[] = [];
  currentPage = 1;
  pageSize = 10;
  totalPages = 0;

  totalRatings: number = 0;
  totalUniqueRatings: number = 0;
  averageRatingThisMonth: number = 0;
  averageRatingLastMonth: number = 0;

  constructor(private ratingService: RatingService) {}

  ngOnInit(): void {
    this.loadRatings();
  }

  loadRatings(): void {
    this.ratingService.getUrlRatingStatistics(this.currentPage, this.pageSize).subscribe({
      next: (response) => {
        this.urlStatistics = response.urlStatistics;
        this.totalPages = response.totalPages;
        this.filterStatistics();
        this.updateDashboardCounts();
      },
      error: (error) => console.error('Error fetching ratings:', error),
    });
  }

  filterStatistics(): void {
    if (!this.urlStatistics) return;

    const searchTermLower = this.searchTerm.toLowerCase();
    this.filteredStatistics = this.urlStatistics.filter((stat) =>
      stat.url.toLowerCase().includes(searchTermLower)
    );
    this.updateDashboardCounts();
  }

  updateDashboardCounts(): void {
    if (this.filteredStatistics.length > 0) {
      this.totalRatings = this.filteredStatistics.reduce((sum, stat) => sum + stat.totalRatings, 0);
      this.totalUniqueRatings = this.filteredStatistics.reduce(
        (sum, stat) => sum + stat.uniqueUsers,
        0
      );

      let sumThisMonth = 0;
      let countThisMonth = 0;
      let sumLastMonth = 0;
      let countLastMonth = 0;

      this.filteredStatistics.forEach((stat) => {
        if (stat.thisMonthAverage != null) {
          sumThisMonth += stat.thisMonthAverage * stat.totalRatings;
          countThisMonth += stat.totalRatings;
        }
        if (stat.lastMonthAverage != null) {
          sumLastMonth += stat.lastMonthAverage * stat.totalRatings;
          countLastMonth += stat.totalRatings;
        }
      });

      this.averageRatingThisMonth = countThisMonth > 0 ? sumThisMonth / countThisMonth : 0;
      this.averageRatingLastMonth = countLastMonth > 0 ? sumLastMonth / countLastMonth : 0;
    }
  }
}
