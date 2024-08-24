import { CommonModule } from '@angular/common';
import { Component, inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-colors',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './colors.component.html',
  styleUrls: ['./colors.component.scss'],
})
export class ColorsComponent {
  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';

  colorSchemes = [
    { name: 'Brand', prefix: 'brand' },
    { name: 'Gray', prefix: 'gray' },
    { name: 'Success', prefix: 'success' },
    { name: 'Warning', prefix: 'warning' },
    { name: 'Error', prefix: 'error' },
  ];

  shades = [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  gradients = ['primary', 'success', 'warning', 'error'];

  // Hardcoded classes to ensure Tailwind generates them
  allClasses: string[] = [
    'bg-brand-25',
    'bg-brand-50',
    'bg-brand-100',
    'bg-brand-200',
    'bg-brand-300',
    'bg-brand-400',
    'bg-brand-500',
    'bg-brand-600',
    'bg-brand-700',
    'bg-brand-800',
    'bg-brand-900',
    'text-brand-25',
    'text-brand-50',
    'text-brand-100',
    'text-brand-200',
    'text-brand-300',
    'text-brand-400',
    'text-brand-500',
    'text-brand-600',
    'text-brand-700',
    'text-brand-800',
    'text-brand-900',
    'bg-gray-25',
    'bg-gray-50',
    'bg-gray-100',
    'bg-gray-200',
    'bg-gray-300',
    'bg-gray-400',
    'bg-gray-500',
    'bg-gray-600',
    'bg-gray-700',
    'bg-gray-800',
    'bg-gray-900',
    'text-gray-25',
    'text-gray-50',
    'text-gray-100',
    'text-gray-200',
    'text-gray-300',
    'text-gray-400',
    'text-gray-500',
    'text-gray-600',
    'text-gray-700',
    'text-gray-800',
    'text-gray-900',
    'bg-success-25',
    'bg-success-50',
    'bg-success-100',
    'bg-success-200',
    'bg-success-300',
    'bg-success-400',
    'bg-success-500',
    'bg-success-600',
    'bg-success-700',
    'bg-success-800',
    'bg-success-900',
    'text-success-25',
    'text-success-50',
    'text-success-100',
    'text-success-200',
    'text-success-300',
    'text-success-400',
    'text-success-500',
    'text-success-600',
    'text-success-700',
    'text-success-800',
    'text-success-900',
    'bg-warning-25',
    'bg-warning-50',
    'bg-warning-100',
    'bg-warning-200',
    'bg-warning-300',
    'bg-warning-400',
    'bg-warning-500',
    'bg-warning-600',
    'bg-warning-700',
    'bg-warning-800',
    'bg-warning-900',
    'text-warning-25',
    'text-warning-50',
    'text-warning-100',
    'text-warning-200',
    'text-warning-300',
    'text-warning-400',
    'text-warning-500',
    'text-warning-600',
    'text-warning-700',
    'text-warning-800',
    'text-warning-900',
    'bg-error-25',
    'bg-error-50',
    'bg-error-100',
    'bg-error-200',
    'bg-error-300',
    'bg-error-400',
    'bg-error-500',
    'bg-error-600',
    'bg-error-700',
    'bg-error-800',
    'bg-error-900',
    'text-error-25',
    'text-error-50',
    'text-error-100',
    'text-error-200',
    'text-error-300',
    'text-error-400',
    'text-error-500',
    'text-error-600',
    'text-error-700',
    'text-error-800',
    'text-error-900',
    'bg-gradient-gray',
    'bg-gradient-primary',
    'bg-gradient-success',
    'bg-gradient-warning',
    'bg-gradient-error',
  ];

  additionalGradients = [
    { name: 'Primary Diagonal', style: 'linear-gradient(45deg, #0A84FF, #0047A1)' },
    { name: 'Primary Radial', style: 'radial-gradient(circle, #0A84FF, #0047A1)' },
    { name: 'Success Diagonal', style: 'linear-gradient(135deg, #28C76F, #027A48)' },
    { name: 'Warning Diagonal', style: 'linear-gradient(225deg, #FF9F43, #B54708)' },
    { name: 'Error Diagonal', style: 'linear-gradient(315deg, #FF4C51, #B42318)' },
    { name: 'Gray to Brand', style: 'linear-gradient(to right, #667085, #0A84FF)' },
    { name: 'Brand to Success', style: 'linear-gradient(to bottom right, #0A84FF, #28C76F)' },
    { name: 'Warning to Error', style: 'linear-gradient(to top left, #FF9F43, #FF4C51)' },
  ];

  constructor() {
    if (this.isBrowser) {
      this.generateAllClasses();
    }
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.generateAllClasses();
    }
  }

  private generateAllClasses() {
    // Add more classes if needed in future
  }
}
