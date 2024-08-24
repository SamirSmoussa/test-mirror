import { Component, HostListener } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  startsWith05,
  numericOnly,
} from '../../../_shared/_forms/custom-validation/phoneNumberValidator';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { CommonModule } from '@angular/common';
import { DropdownComponent } from '../../../_shared/components/dropdown/dropdown.component';
import { FileDropzoneComponent } from '../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { FileDisplayComponent } from '../../../_shared/_forms/file-display/file-display.component';
import { SaudiCitiesService } from '../../../_shared/_services/saudi-cities.service';
import { DropdownInputComponent } from '../../../_shared/_forms/dropdown-input/dropdown-input.component';

@Component({
  selector: 'app-inputs',
  standalone: true,
  imports: [
    TextInputModernComponent2,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DropdownComponent,
    FileDropzoneComponent,
    FileDisplayComponent,
    DropdownInputComponent,
  ],
  templateUrl: './inputs.component.html',
  styleUrl: './inputs.component.scss',
})
export class InputsComponent {
  en = $localize`:@@en:en`;
  form: FormGroup = new FormGroup({});

  provinces: { value: string; label: string }[] = [];
  cities: { value: string; label: string }[] = [];

  @HostListener('window:beforeunload', ['$event'])
  unloadNotification($event: any) {
    if (this.form.dirty) {
      $event.returnValue = true; // standard way to trigger the browser to ask for confirmation
    }
  }

  constructor(private fb: FormBuilder, private saudiCitiesService: SaudiCitiesService) {}

  ngOnInit() {
    this.initializeForm();
    // this.form.valueChanges.subscribe(() => {
    //   console.log('Form Dirty:', this.form.dirty); // Check if changes set the form to dirty
    // });
    this.loadLocations();
  }
  initializeForm() {
    this.form = this.fb.group({
      text: [''],
      email: [''],
      password: [''],
      number: [''],
      phoneNumber: [''],
      arabicText: [''],
      englishText: [''],
      date: [''],
      province: ['', [Validators.required]],
      city: [''],
    });
  }

  markAsTouched() {
    this.form.markAllAsTouched();
  }
  submit() {
    console.log('Form Value:', this.form.value);
  }
  loadLocations() {
    const allProvinces = this.saudiCitiesService.getProvinces();
    this.provinces = allProvinces.map((province) => ({
      value: province.code,
      label: this.en === 'en' ? province.nameEn : province.nameAr,
    }));

    const allCities = this.saudiCitiesService.getAllCities();
    this.cities = allCities.map((city) => ({
      value: city.code,
      label: this.en === 'en' ? city.nameEn : city.nameAr,
    }));
  }

  onFileChange(event: any) {
    const file = event.addedFiles[0];
    this.form.patchValue({ file: file });
  }

  onDelete() {
    console.log('Delete action triggered');
  }

  onFileAction(event: { action: 'view' | 'download'; fileName: string }) {
    console.log('File action triggered:', event);
    if (event.action === 'download') {
      const url = event.fileName.endsWith('.pdf')
        ? 'https://pdfobject.com/pdf/sample.pdf'
        : 'https://picsum.photos/800/600';
      window.open(url, '_blank');
    }
    // The 'view' action is handled by the FileDisplayComponent itself
  }
}
