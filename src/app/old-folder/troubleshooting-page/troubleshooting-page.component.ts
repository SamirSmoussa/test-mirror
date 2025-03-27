import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-troubleshooting-page',
  templateUrl: './troubleshooting-page.component.html',
  styleUrls: ['./troubleshooting-page.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class TroubleshootingPageComponent {

}
