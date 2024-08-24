import { Component } from '@angular/core';
import { AddEditEstablishmentComponent } from '../add-edit-establishment/add-edit-establishment.component';
import { EstablishmentStatusHistoryComponent } from '../establishment-status-history/establishment-status-history.component';

@Component({
  selector: 'app-dashboard-view-establishment',
  standalone: true,
  imports: [AddEditEstablishmentComponent, EstablishmentStatusHistoryComponent],
  templateUrl: './dashboard-view-establishment.component.html',
  styleUrl: './dashboard-view-establishment.component.scss',
})
export class DashboardViewEstablishmentComponent {}
