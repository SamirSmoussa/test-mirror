import { Component } from '@angular/core';
import { AuthCardComponent } from '../../_shared/auth-components/auth-card/auth-card.component';
import { RouterOutlet } from '@angular/router';
import { AddEditEstablishmentComponent } from '../../dashboard/dashboard-establishments/add-edit-establishment/add-edit-establishment.component';
import { CommonModule } from '@angular/common';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';

@Component({
  selector: 'app-auth-add-edit-establishment',
  standalone: true,
  imports: [AuthCardComponent, AddEditEstablishmentComponent, CommonModule],
  template: `
    <div
      class="bg-white p-5 md:p-10 rounded-md shadow-md w-[90%] mx-auto"
      [ngStyle]="{ 'box-shadow': '0px 3px 12px 0px rgba(47, 43, 61, 0.14)' }"
    >
      <img class="w-28 mx-auto" src="../../../../assets/Default/Saudi Water Authority Logo.png" alt="swa logo" />

      <app-add-edit-establishment></app-add-edit-establishment>
    </div>
  `,
  styleUrl: './auth-add-edit-establishment.component.scss',
})
export class AuthAddEditEstablishmentComponent {
  en = $localize`:@@en:en`;

  constructor(private sweetAlertService: SweetAlertService) {}

  ngOnInit() {}
}
