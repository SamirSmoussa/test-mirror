import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-dashboard-card-small',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-card-small.component.html',
  animations: [
    trigger('rotate', [
      state('running', style({ transform: 'rotate(360deg)' })),
      transition('* => running', [
        animate('2s linear', style({ transform: 'rotate(360deg)' }))
      ])
    ])
  ]
})

export class DashboardCardSmallComponent {
  @Input() title: string = '';
  @Input() value: string = '';
  @Input() percentage: string = '';
  @Input() iconColor: string = '';
  @Input() iconBg: string = '';
  @Input() percentageClass: string = '';
  @Input() description: string = '';
  @Input() underlineColor: string = '';
  @Input() isRounded: boolean = true;
  @Input() link: string = '#';
  @Input() cardId: string = '';
  @Input() selectedCardId: string = '';

  @Output() cardClick = new EventEmitter<string>();

  get isSelected(): boolean {
    return this.cardId === this.selectedCardId;
  }

  onCardClick() {
    this.cardClick.emit(this.cardId);
  }

}