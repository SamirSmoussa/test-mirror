import { Directive, HostListener, Input } from '@angular/core';
import { GaAnalyticsService } from '../_services/ga-analytics.service';

@Directive({
  selector: '[appEventDirective]',
  standalone: true
})
export class EventDirectiveDirective {

  @Input() trackEvent: string = '';
  @Input() eventParams: Record<string, any> = {};
  
  constructor(private analyticsService: GaAnalyticsService) {}
  
  @HostListener('click')
  onClick(): void {
    if (this.trackEvent) {
      this.analyticsService.trackEvent(this.trackEvent, this.eventParams);
    }
  }

}
