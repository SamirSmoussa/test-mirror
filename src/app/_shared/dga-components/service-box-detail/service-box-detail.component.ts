import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-service-box-detail',
  templateUrl: './service-box-detail.component.html',
  styleUrls: ['./service-box-detail.component.scss']
})
export class ServiceBoxDetailComponent {

  @Input() service: any
  language: string = $localize`:@@en:en`

  constructor() { }

  ngOnInit(): void {
    console.log(this.service.category)
  }

}
