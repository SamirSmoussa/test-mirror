import { Component } from '@angular/core';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-dropdowns',
  standalone: true,
  imports: [DropdownComponent],
  templateUrl: './dropdowns.component.html',
  styleUrls: ['./dropdowns.component.scss'],
})
export class DropdownsComponent {
  en = $localize`:@@en:en`;

  // Options for dropdown
  typeOptions = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Personal' },
    { id: 2, name: 'Business' },
  ];

  cityOptions = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Riyadh' },
    { id: 2, name: 'Khobar' },
    { id: 3, name: 'Makkah' },
  ];

  statusOptions = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Active' },
    { id: 2, name: 'Inactive' },
  ];

  selectedType: any = null;
  selectedCity: any = null;
  selectedStatus: any = null;

  // Dashboard card data
  totalUsers: number = 1234;
  businessUsers: number = 567;
  personalUsers: number = 678;
  inactiveUsers: number = 89;

  constructor(private fb: FormBuilder) {}

  onTypeSelected(selectedType: any) {
    this.selectedType = selectedType;
    // this.form.patchValue({ type: selectedType.name });
  }

  onCitySelected(selectedCity: any) {
    this.selectedCity = selectedCity;
    // this.form.patchValue({ city: selectedCity.name });
  }

  onStatusSelected(selectedStatus: any) {
    this.selectedStatus = selectedStatus;
    // this.form.patchValue({ status: selectedStatus.name });
  }

  clearFilter() {
    this.selectedType = null;
    this.selectedCity = null;
    this.selectedStatus = null;
    // this.form.patchValue({ type: '', city: '', status: '' });
  }
}
