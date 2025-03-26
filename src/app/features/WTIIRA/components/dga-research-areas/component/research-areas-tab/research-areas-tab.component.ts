import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-research-areas-tab',
  templateUrl: './research-areas-tab.component.html',
  styleUrls: ['./research-areas-tab.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class ResearchAreasTabComponent {

}
