import {
  Component,
  Input,
  HostListener,
  ElementRef,
  ContentChild,
  TemplateRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tooltip',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tooltip-trigger">
      <ng-content></ng-content>
    </div>
    <div class="tooltip-container" [class.visible]="isVisible">
      <div class="tooltip-content">
        <ng-container *ngIf="tooltipContentTemplate; else inputContent">
          <ng-container *ngTemplateOutlet="tooltipContentTemplate"></ng-container>
        </ng-container>
        <ng-template #inputContent>
          <ng-container *ngIf="isTemplateRef(tooltipContent); else stringContent">
            <ng-container *ngTemplateOutlet="tooltipContent"></ng-container>
          </ng-container>
          <ng-template #stringContent>{{ tooltipContent }}</ng-template>
        </ng-template>
      </div>
      <div class="tooltip-arrow"></div>
    </div>
  `,
  styleUrls: ['./tooltip.component.scss'],
})
export class TooltipComponent {
  @Input() delay = 100; // ms
  @Input() tooltipContent: string | TemplateRef<any> = '';
  @ContentChild('tooltipContent') tooltipContentTemplate!: TemplateRef<any>;

  isVisible = false;
  private timeoutId: number | null = null;

  constructor(private elementRef: ElementRef) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    this.timeoutId = window.setTimeout(() => {
      this.isVisible = true;
    }, this.delay);
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.timeoutId) {
      window.clearTimeout(this.timeoutId);
    }
    this.isVisible = false;
  }

  isTemplateRef(value: any): value is TemplateRef<any> {
    return value instanceof TemplateRef;
  }
}
