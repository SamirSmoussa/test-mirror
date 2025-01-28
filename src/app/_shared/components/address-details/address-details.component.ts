import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { sharedImports } from '../../shared-imports/shared-imports.component';
import { TextInputModernComponent2 } from '../../_forms/text-input-modern2/text-input-modern.component2';
import { IAddressNew } from '../../_models/IAddress.interface';

@Component({
  selector: 'app-address-details',
  standalone: true,
  imports: [sharedImports, FormsModule, ReactiveFormsModule, TextInputModernComponent2],
  templateUrl: './address-details.component.html',
  styleUrl: './address-details.component.scss',
})
export class AddressDetailsComponent implements OnInit {
  @Input() localizedAddress: IAddressNew | null = null;
  @Input() locationDescription: string = '';
  en = $localize`:@@en:en`;
  isDisabled: boolean = true;
  @Input() isEditable: boolean = false;
  @Output() locationDescriptionChange = new EventEmitter<string>();
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      country: [null],
      state: [null],
      province: [null],
      city: [null],
      municipality: [null],
      neighbourhood: [null],
      road: [null],
      postcode: [null],
      locationDescription: [this.locationDescription],
    });

    // Subscribe to locationDescription changes
    this.form.get('locationDescription')?.valueChanges.subscribe((value) => {
      this.locationDescriptionChange.emit(value);
    });
  }

  ngOnInit() {
    this.updateForm();
  }

  ngOnChanges() {
    this.updateForm();
  }

  private updateForm() {
    if (this.localizedAddress) {
      this.form.patchValue({
        country: this.localizedAddress?.country || ' - ',
        state: this.localizedAddress?.state || ' - ',
        province: this.localizedAddress?.province || ' - ',
        city: this.localizedAddress?.city || ' - ',
        municipality: this.localizedAddress?.municipality || ' - ',
        neighbourhood: this.localizedAddress?.neighbourhood || ' - ',
        road: this.localizedAddress?.road || ' - ',
        postcode: this.localizedAddress?.postcode || ' - ',
        locationDescription: this.locationDescription || ' - ',
      });
      this.locationDescriptionChange.emit(this.locationDescription);
    }
  }
}
