import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu-item',
  standalone: true,
  imports: [RouterLink, RouterModule, CommonModule],
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
})
export class MenuItemComponent {
  @Input() link: string = '';
  // @Input() icon: string = '';
  @Input() title: string = '';
  @Input() disabled: boolean = false;

  constructor(private router: Router) {}

  isLinkActive(): boolean {
    return this.router.isActive(this.link, true);
  }
}
