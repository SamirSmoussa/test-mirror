import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-events-box-detail',
  standalone: true,
  imports: [],
  templateUrl: './events-box-detail.component.html',
  styleUrl: './events-box-detail.component.scss',
})
export class EventsBoxDetailComponent {
  @Input() eventData: any;
  language: string = $localize`:@@en:en`;
}
