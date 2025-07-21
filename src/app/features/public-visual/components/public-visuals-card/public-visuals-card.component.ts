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

  openLink(link: string) {
    if (this.isBrowser) {
      window.open(link, '_blank');
    }

  }


  // Method to determine if number should be displayed outside circle
  shouldShowExternalText(): boolean {
    const days = this.getRemainingDays();
    return days.toString().length > 3; // Show outside for numbers > 999
  }

  // Container class based on layout type
  getContainerClass(): string {
    if (this.shouldShowExternalText()) {
      return 'w-12 h-12'; // Just circle without text overlay
    }
    return 'w-12 h-12'; // Normal size with overlay
  }

  // Text container positioning
  getTextContainerClass(): string {
    const days = this.getRemainingDays();
    const dayLength = days.toString().length;



    return 'absolute inset-0 flex flex-col items-center justify-center';
  }

  // Number styling based on length
  getNumberClass(): string {
    const days = this.getRemainingDays();
    const dayLength = days.toString().length;

    if (dayLength === 1) {
      return 'text-sm font-semibold text-gray-700';
    } else if (dayLength === 2) {
      return 'text-xs font-semibold text-gray-700';
    } else if (dayLength === 3) {
      return 'text-[9px] font-semibold text-gray-700 leading-none';
    }

    return 'text-[8px] font-semibold text-gray-700 leading-none';
  }

  // Label styling based on context
  getLabelClass(): string {
    const days = this.getRemainingDays();
    const dayLength = days.toString().length;

    if (dayLength === 1) {
      return 'text-[14px] text-gray-600';
    } else if (dayLength === 2) {
      return 'text-[12px] text-gray-600';
    } else if (dayLength === 3) {
      return 'text-[10px] text-gray-600 leading-none';
    }

    return 'text-[8px] text-gray-600 leading-none';
  }
}
