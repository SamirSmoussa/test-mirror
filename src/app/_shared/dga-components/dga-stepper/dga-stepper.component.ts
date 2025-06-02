import { Component, Input } from '@angular/core';
import {
  trigger,
  transition,
  style,
  animate,
  query,
  stagger
} from '@angular/animations';
import { CommonModule } from '@angular/common';

interface Step {
  title: string;
  subtitle: string;
}

@Component({
  selector: 'app-dga-stepper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dga-stepper.component.html',
  styleUrls: ['./dga-stepper.component.scss'],
  animations: [
    trigger('stepAnimation', [
      transition(':enter', [
        query('.step-item', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(150, [
            animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('circleScale', [
      transition('* => completed', [
        animate('300ms ease-out', style({ transform: 'scale(1.1)' })),
        animate('200ms ease-in', style({ transform: 'scale(1)' }))
      ])
    ]),
    trigger('lineGrow', [
      transition(':enter', [
        style({ height: '0' }),
        animate('500ms 200ms ease-out', style({ height: '*' }))
      ])
    ])
  ]
})
export class StepperComponent {
  @Input() steps: Step[] = [];
  @Input() currentStep = 1;

  calcOffset(): number {
    const progress = this.currentStep / this.steps.length;
    return 283 * (1 - progress);
  }
}
