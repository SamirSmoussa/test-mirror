import { CommonModule } from '@angular/common';
import { Component  } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class ContentComponent {
  

}