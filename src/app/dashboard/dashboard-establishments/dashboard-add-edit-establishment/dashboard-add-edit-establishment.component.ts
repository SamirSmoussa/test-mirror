import { Component } from '@angular/core';
import { AddEditEstablishmentComponent } from '../add-edit-establishment/add-edit-establishment.component';
import { EstablishmentStatusHistoryComponent } from '../establishment-status-history/establishment-status-history.component';

@Component({
  selector: 'app-dashboard-add-edit-establishment',
  standalone: true,
  imports: [AddEditEstablishmentComponent, EstablishmentStatusHistoryComponent],
  templateUrl: './dashboard-add-edit-establishment.component.html',
  styleUrls: ['./dashboard-add-edit-establishment.component.scss'],
})
export class DashboardAddEditEstablishmentComponent {}
