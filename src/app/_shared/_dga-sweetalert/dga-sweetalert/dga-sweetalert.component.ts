// app/shared/custom-alert/custom-alert.component.ts
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-custom-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="isVisible"
      class="fixed inset-0 z-[1060] overflow-y-auto"
      [@fadeAnimation]
    >
      <!-- Overlay -->
      <div class="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>

      <!-- Alert Content -->
      <div class="flex min-h-full items-center justify-center p-4">
        <div
          class="relative transform overflow-hidden rounded-xl bg-white text-center shadow-xl transition-all w-full max-w-md"
          [@slideAnimation]
        >
          <!-- Icon -->
          <div class="p-6">
            <div class="mx-auto flex h-24 w-24 items-center justify-center rounded-full"
                 [ngClass]="getIconContainerClass()">
              <i [class]="getIconClass()" class="text-4xl"></i>
            </div>

            <!-- Title -->
            <h3 class="mt-4 text-lg font-semibold text-gray-900">
              {{title}}
            </h3>

            <!-- Message -->
            <p class="mt-2 text-sm text-gray-600" *ngIf="message">
              {{message}}
            </p>

            <!-- Actions -->
            <div class="mt-6 flex gap-3 justify-center">
              <button
                *ngIf="showConfirm"
                (click)="onConfirm()"
                class="px-6 py-2.5 rounded-lg text-white font-medium text-sm transition-colors"
                [ngClass]="getConfirmButtonClass()"
              >
                {{confirmText}}
              </button>

              <button
                *ngIf="showCancel"
                (click)="onCancel()"
                class="px-6 py-2.5 rounded-lg bg-gray-100 text-gray-700 font-medium text-sm hover:bg-gray-200 transition-colors"
              >
                {{cancelText}}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  animations: [
    trigger('fadeAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('150ms ease-out', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('150ms ease-in', style({ opacity: 0 }))
      ])
    ]),
    trigger('slideAnimation', [
      transition(':enter', [
        style({ transform: 'translateY(-10px)', opacity: 0 }),
        animate('150ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ])
  ]
})
export class CustomAlertComponent {
  @Input() isVisible = false;
  @Input() type: 'success' | 'error' | 'warning' | 'info' = 'success';
  @Input() title = '';
  @Input() message = '';
  @Input() showConfirm = true;
  @Input() showCancel = false;
  @Input() confirmText = 'OK';
  @Input() cancelText = 'Cancel';

  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  getIconContainerClass(): string {
    const baseClass = 'bg-opacity-10';
    switch (this.type) {
      case 'success': return `${baseClass} bg-green-500`;
      case 'error': return `${baseClass} bg-red-500`;
      case 'warning': return `${baseClass} bg-yellow-500`;
      case 'info': return `${baseClass} bg-blue-500`;
      default: return `${baseClass} bg-gray-500`;
    }
  }

  getIconClass(): string {
    const baseClass = 'pi';
    switch (this.type) {
      case 'success': return `${baseClass} pi-check-circle text-green-500`;
      case 'error': return `${baseClass} pi-times-circle text-red-500`;
      case 'warning': return `${baseClass} pi-exclamation-triangle text-yellow-500`;
      case 'info': return `${baseClass} pi-info-circle text-blue-500`;
      default: return `${baseClass} pi-info-circle text-gray-500`;
    }
  }

  getConfirmButtonClass(): string {
    switch (this.type) {
      case 'success': return 'bg-green-500 hover:bg-green-600';
      case 'error': return 'bg-red-500 hover:bg-red-600';
      case 'warning': return 'bg-yellow-500 hover:bg-yellow-600';
      case 'info': return 'bg-blue-500 hover:bg-blue-600';
      default: return 'bg-gray-500 hover:bg-gray-600';
    }
  }

  onConfirm(): void {
    this.confirm.emit();
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
