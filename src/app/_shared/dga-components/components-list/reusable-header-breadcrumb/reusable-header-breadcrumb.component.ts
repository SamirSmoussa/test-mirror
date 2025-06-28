import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reusable-header-breadcrumb',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reusable-header-breadcrumb.component.html',
  styleUrls: ['./reusable-header-breadcrumb.component.scss']
})
export class ReusableHeaderBreadcrumbComponent {
  @Input() title: string = '';
  @Input() subtitle: string[] = [];
}
