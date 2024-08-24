import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu-link',
  standalone: true,
  imports: [RouterLink, RouterModule, CommonModule],
  templateUrl: './menu-link.component.html',
  styleUrl: './menu-link.component.scss',
})
export class MenuLinkComponent {
  @Input() routerLink: string = '';
  @Input() text: string = '';
  @Input() exact: boolean = false;
  @Input() disabled: boolean = false;

  constructor(private router: Router) {}

  get linkClass(): string {
    return 'group flex gap-x-3 rounded-md p-2 text-[15px] font-normal leading-6 text-gray-600 hover:bg-side-menu-active-background2 hover:bg-opacity-10 hover:text-side-menu-active-text transition-all duration-200 ease-in-out';
  }

  get disabledLinkClass(): string {
    return 'group flex gap-x-3 rounded-md p-2 text-[15px] font-normal leading-6 text-gray-400 opacity-50 cursor-not-allowed';
  }

  preventNavigation(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
  }
}
