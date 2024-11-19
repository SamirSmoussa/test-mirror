import { Component, OnInit } from '@angular/core';
import { EServicesService } from '../_shared/EServices.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Service {
  serviceTitle: string;
  slug: string;
  // Add other properties as needed
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'app-services2',
  styleUrls: ['./services2.component.scss'],
  template: `
    <br />
    <br />
    <br />
    <br />
    <br />
    <h1>Services</h1>
    <ul *ngIf="services.length > 0">
      <li *ngFor="let service of services">
        <a [routerLink]="['/services2', service.slug]">{{
          service.serviceTitle
        }}</a>
      </li>
    </ul>
    <p *ngIf="services.length === 0">Loading services...</p>
  `,
})
export class Services2Component implements OnInit {
  services: Service[] = [];

  constructor(private apiService: EServicesService) {}

  ngOnInit(): void {
    this.apiService.getEservice2().subscribe(
      (data: Service[]) => {
        this.services = data;
      },
      (error) => {
        console.error('Error fetching services:', error);
        // Handle error (e.g., show error message to user)
      }
    );
  }
}
