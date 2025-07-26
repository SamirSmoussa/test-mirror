import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, Inject, Input, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { MetaTagsService } from '../../../../_shared/_services/meta-tags.service';

@Component({
  selector: 'app-public-visuals-card',
  standalone: true,
  imports: [DgaButtonComponent, CommonModule, RouterModule],
  templateUrl: './public-visuals-card.component.html',
  styleUrl: './public-visuals-card.component.scss'
})
export class PublicVisualsCardComponent {

  @Input() data: any;
  isBrowser: boolean;

  en = $localize`:@@en:en`

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private elRef: ElementRef,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }


  openLink(link: string) {
    if (this.isBrowser) {
      window.open(link, '_blank');
    }

  }

  getCountdownPercentage(): number {
    const remainingDays = this.getRemainingDays();
    const totalDays = this.getTotalDays();

    if (totalDays === 0) return 0;
    if (remainingDays <= 0) return 0;

    // Calculate percentage of remaining days
    const percentage = (remainingDays / totalDays) * 100;
    return Math.round(Math.min(100, Math.max(0, percentage)));
  }

  // NEW: Get total duration in days
  getTotalDays(): number {
    const start = new Date(this.data.startDate);
    const end = new Date(this.data.endDate);

    const timeDiff = end.getTime() - start.getTime();
    const totalDays = Math.ceil(timeDiff / (1000 * 3600 * 24));

    return Math.max(1, totalDays); // Minimum 1 day to avoid division by zero
  }

  // Your existing methods
  getProgressPercentage(): number {
    const now = new Date();
    const start = new Date(this.data.startDate);
    const end = new Date(this.data.endDate);

    if (now <= start) return 0;
    if (now >= end) return 100;

    const totalDuration = end.getTime() - start.getTime();
    const elapsed = now.getTime() - start.getTime();

    return Math.round((elapsed / totalDuration) * 100);
  }

  getRemainingDays(): number {
    const now = new Date();
    const end = new Date(this.data.endDate);

    if (now >= end) return 0;

    const timeDiff = end.getTime() - now.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    return Math.max(0, daysDiff);
  }

  // Method to determine if number should be displayed outside circle
  shouldShowExternalText(): boolean {
    const days = this.getRemainingDays();
    return days.toString().length > 3; // Show outside for numbers > 999
  }

  // Container class based on layout type
  getContainerClass(): string {
    return 'w-12 h-12'; // Consistent size for both layouts
  }

  // Text container positioning
  getTextContainerClass(): string {
    return 'absolute inset-0 flex flex-col items-center justify-center';
  }

  // Simplified number styling - same for all lengths since you had identical classes
  getNumberClass(): string {
    return 'text-[9px] font-semibold text-gray-700 leading-none';
  }

  // Simplified label styling - same for all lengths since you had identical classes
  getLabelClass(): string {
    return 'text-[9px] font-semibold text-gray-700 leading-none';
  }

  // NEW: Get color based on remaining time percentage
  getProgressColor(): string {
    const percentage = this.getCountdownPercentage();

    if (percentage > 50) {
      return '#1B8354'; // Green - plenty of time
    } else if (percentage > 25) {
      return '#F59E0B'; // Yellow/Orange - moderate time
    } else {
      return '#EF4444'; // Red - little time left
    }
  }

}
