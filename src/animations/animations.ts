// animations.ts
import { trigger, transition, style, animate } from '@angular/animations';

export const fadeInOutAnimation = trigger('fadeInOut', [
    transition(':enter', [ // ':enter' is alias for 'void => *'
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('100ms ease-out', style({ opacity: 1, transform: 'scale(1)' })),
    ]),
    transition(':leave', [ // ':leave' is alias for '* => void'
        animate('75ms ease-in', style({ opacity: 0, transform: 'scale(0.95)' })),
    ]),
]);