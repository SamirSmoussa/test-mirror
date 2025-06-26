import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-service-box-detail',
  templateUrl: './service-box-detail.component.html',
  styleUrls: ['./service-box-detail.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class ServiceBoxDetailComponent {

  @Input() service: any
  language: string = $localize`:@@en:en`

  param: string = '';
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.param = this.getLastPathSegment(this.router.url);
    console.log('Original param:', this.param);

    // Check if param matches any known categories
    if (!this.isValidCategory(this.param)) {
      const lowerParam = this.param.toLowerCase();

      if (lowerParam.includes('complaint')) {
        this.param = 'complaint';
        console.log('Param set to complaint:', this.param);
      } else {
        this.param = 'service';
        console.log('Param set to default:', this.param);
      }
    }
  }

  private isValidCategory(param: string): boolean {
    const lowerParam = param.toLowerCase();

    return (
      lowerParam.includes('bill') ||
      lowerParam.includes('calculator') ||
      lowerParam.includes('quality') ||
      lowerParam.includes('index') ||
      lowerParam.includes('open') ||
      lowerParam.includes('visit') ||
      lowerParam.includes('data')
    );
  }

  private getLastPathSegment(url: string): string {
    // Remove query parameters and fragments if any
    const cleanUrl = url.split('?')[0].split('#')[0];

    // Split by '/' and filter out empty strings
    const segments = cleanUrl.split('/').filter(segment => segment.length > 0);

    // Return the last segment, or empty string if no segments
    return segments.length > 0 ? segments[segments.length - 1] : '';
  }
}
