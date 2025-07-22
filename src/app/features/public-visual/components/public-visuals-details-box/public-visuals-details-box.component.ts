import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Organizational } from '../../services/public-visuals.service';

@Component({
  selector: 'app-public-visuals-details-box',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './public-visuals-details-box.component.html',
  styleUrl: './public-visuals-details-box.component.scss'
})
export class PublicVisualsDetailsBoxComponent {

  @Input() service: Organizational | null | undefined;
  ;
  language: string = $localize`:@@en:en`

  constructor(private router: Router) { }

  ngOnInit(): void {

  }


}
