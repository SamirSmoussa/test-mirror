import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { FilterElementPipe } from '../../../_shared/directives/filter-ngfor.pipe';

@Component({
  selector: 'app-buttons',
  standalone: true,
  imports: [CommonModule, FilterElementPipe],
  templateUrl: './buttons.component.html',
  styleUrls: ['./buttons.component.scss'],
})
export class ButtonsComponent {
  constructor(private sanitizer: DomSanitizer) {}

  standardButtons = [
    { label: 'Button', class: 'btn btn-primary btn-sm' },
    { label: 'Button', class: 'btn btn-primary btn-md' },
    { label: 'Button', class: 'btn btn-primary btn-lg' },
    { label: 'Button', class: 'btn btn-success btn-sm' },
    { label: 'Button', class: 'btn btn-success btn-md' },
    { label: 'Button', class: 'btn btn-success btn-lg' },
    { label: 'Button', class: 'btn btn-warning btn-sm' },
    { label: 'Button', class: 'btn btn-warning btn-md' },
    { label: 'Button', class: 'btn btn-warning btn-lg' },
    { label: 'Button', class: 'btn btn-error btn-sm' },
    { label: 'Button', class: 'btn btn-error btn-md' },
    { label: 'Button', class: 'btn btn-error btn-lg' },
    { label: 'Button', class: 'btn btn-disabled btn-sm' },
    { label: 'Button', class: 'btn btn-disabled' },
    { label: 'Button', class: 'btn btn-disabled btn-lg' },
  ];

  standardIconButtons = [
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Button'
      ),
      class: 'btn btn-primary btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Button'
      ),
      class: 'btn btn-primary btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Button'
      ),
      class: 'btn btn-primary btn-with-icon btn-lg',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Button'
      ),
      class: 'btn btn-success btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Button'
      ),
      class: 'btn btn-success btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Button'
      ),
      class: 'btn btn-success btn-with-icon btn-lg',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> Button'
      ),
      class: 'btn btn-warning btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> Button'
      ),
      class: 'btn btn-warning btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> Button'
      ),
      class: 'btn btn-warning btn-with-icon btn-lg',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg> Button'
      ),
      class: 'btn btn-error btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg> Button'
      ),
      class: 'btn btn-error btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg> Button'
      ),
      class: 'btn btn-error btn-with-icon btn-lg',
    },

    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Button'
      ),
      class: 'btn btn-disabled btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Button'
      ),
      class: 'btn btn-disabled btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Button'
      ),
      class: 'btn btn-disabled btn-with-icon btn-lg',
    },
  ];

  outlinedButtons = [
    { label: 'Button', class: 'btn btn-outlined-primary btn-sm' },
    { label: 'Button', class: 'btn btn-outlined-primary btn-md' },
    { label: 'Button', class: 'btn btn-outlined-primary btn-lg' },
    { label: 'Button', class: 'btn btn-outlined-success btn-sm' },
    { label: 'Button', class: 'btn btn-outlined-success btn-md' },
    { label: 'Button', class: 'btn btn-outlined-success btn-lg' },
    { label: 'Button', class: 'btn btn-outlined-warning btn-sm' },
    { label: 'Button', class: 'btn btn-outlined-warning btn-md' },
    { label: 'Button', class: 'btn btn-outlined-warning btn-lg' },
    { label: 'Button', class: 'btn btn-outlined-error btn-sm' },
    { label: 'Button', class: 'btn btn-outlined-error btn-md' },
    { label: 'Button', class: 'btn btn-outlined-error btn-lg' },
  ];

  gradientButtons = [
    { label: 'Button', class: 'btn btn-gradient-primary btn-sm' },
    { label: 'Button', class: 'btn btn-gradient-primary btn-md' },
    { label: 'Button', class: 'btn btn-gradient-primary btn-lg' },
    { label: 'Button', class: 'btn btn-gradient-success btn-sm' },
    { label: 'Button', class: 'btn btn-gradient-success btn-md' },
    { label: 'Button', class: 'btn btn-gradient-success btn-lg' },
    { label: 'Button', class: 'btn btn-gradient-warning btn-sm' },
    { label: 'Button', class: 'btn btn-gradient-warning btn-md' },
    { label: 'Button', class: 'btn btn-gradient-warning btn-lg' },
    { label: 'Button', class: 'btn btn-gradient-error btn-sm' },
    { label: 'Button', class: 'btn btn-gradient-error btn-md' },
    { label: 'Button', class: 'btn btn-gradient-error btn-lg' },
  ];

  specialButtons = [
    { label: 'Button', class: 'btn btn-primary btn-rounded btn-sm' },
    { label: 'Button', class: 'btn btn-primary btn-rounded btn-md' },
    { label: 'Button', class: 'btn btn-primary btn-rounded  btn-lg' },

    { label: 'Button', class: 'btn btn-primary btn-rounded animate-pulse btn-sm' },
    { label: 'Button', class: 'btn btn-primary btn-rounded animate-pulse btn-md' },
    { label: 'Button', class: 'btn btn-primary btn-rounded animate-pulse btn-lg' },
  ];

  iconsButtons = [
    // Primary (Next) buttons
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        'Button <svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>'
      ),
      class: 'btn btn-gradient-primary btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        'Button <svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>'
      ),
      class: 'btn btn-gradient-primary btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        'Button <svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>'
      ),
      class: 'btn btn-gradient-primary btn-with-icon btn-lg',
    },

    // Success (Submit) buttons
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Button'
      ),
      class: 'btn btn-gradient-success btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Button'
      ),
      class: 'btn btn-gradient-success btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Button'
      ),
      class: 'btn btn-gradient-success btn-with-icon btn-lg',
    },

    // Warning buttons
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> Button'
      ),
      class: 'btn btn-gradient-warning btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> Button'
      ),
      class: 'btn btn-gradient-warning btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> Button'
      ),
      class: 'btn btn-gradient-warning btn-with-icon btn-lg',
    },

    // Error buttons
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg> Button'
      ),
      class: 'btn btn-gradient-error btn-with-icon btn-sm',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg> Button'
      ),
      class: 'btn btn-gradient-error btn-with-icon btn-md',
    },
    {
      label: this.sanitizer.bypassSecurityTrustHtml(
        '<svg class="inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg> Button'
      ),
      class: 'btn btn-gradient-error btn-with-icon btn-lg',
    },
  ];
}
