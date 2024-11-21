import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dashboard-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-card.component.html',
  styleUrls: ['./dashboard-card.component.scss'],
})
export class DashboardCardComponent {
  @Input() title: string = '';
  @Input() value: string = '';
  @Input() percentage: string = '';
  @Input() iconColor: string = '';
  @Input() iconBg: string = '';
  @Input() percentageClass: string = '';
  @Input() description: string = '';
  @Input() isRounded: boolean = true;
  // @Input() link: string = '#';
}
