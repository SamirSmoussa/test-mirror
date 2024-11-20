import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-service-box-detail',
  templateUrl: './service-box-detail.component.html',
  styleUrls: ['./service-box-detail.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class ServiceBoxDetailComponent {

  @Input() service: any
  language: string = $localize`:@@en:en`

  constructor() { }

  ngOnInit(): void {
    // console.log(this.service.category)
  }

}
