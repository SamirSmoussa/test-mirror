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
} from '../../_shared/_forms/custom-validation/phoneNumberValidator';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { CommonModule } from '@angular/common';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';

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
  ],
  templateUrl: './inputs.component.html',
  styleUrls: ['./inputs.component.scss'],
})
export class InputsComponent {
  en = $localize`:@@en:en`;
  form: FormGroup = new FormGroup({});

  @HostListener('window:beforeunload', ['$event'])
  unloadNotification($event: any) {
    if (this.form.dirty) {
      $event.returnValue = true; // standard way to trigger the browser to ask for confirmation
    }
  }

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initializeForm();
    this.form.valueChanges.subscribe(() => {
      console.log('Form Dirty:', this.form.dirty); // Check if changes set the form to dirty
    });
  }

  initializeForm() {
    this.form = this.fb.group({
      phoneNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          startsWith05(),
          numericOnly(),
        ],
      ],
      password: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(16)]],
      numericInput: ['', [Validators.required]],
      arabicInput: ['', [Validators.required]],
      englishInput: ['', [Validators.required]],
      // type: [''],
      // city: [''],
      // status: [''],
      file: [null],
    });
  }

  onFileChange(event: any) {
    const file = event.addedFiles[0];
    this.form.patchValue({ file: file });
  }
}
