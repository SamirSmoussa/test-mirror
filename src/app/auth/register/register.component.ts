import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { response } from 'express';
import { ToastrService } from 'ngx-toastr';
import { Route, Router } from '@angular/router';
import { TextInputComponent } from '../../_shared/_forms/text-input/text-input.component';
import { AccountService } from '../../_shared/_services/account.service';
import { TextInputModernComponent } from '../../_shared/_forms/text-input-modern/text-input-modern.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, TextInputComponent, TextInputModernComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent implements OnInit {
  @Output() cancelRegister = new EventEmitter();
  en = $localize`:@@en:en`;

  validationErrors: string[] | undefined;

  registerFrom: FormGroup = new FormGroup({});

  constructor(
    private accountService: AccountService,
    private toaster: ToastrService,
    private fb: FormBuilder,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm() {
    // using new FormGroup
    // this.registerFrom = new FormGroup({
    //   username: new FormControl('', [Validators.required, Validators.minLength(4), Validators.maxLength(8)]),
    //   password: new FormControl('', [Validators.required, Validators.minLength(4), Validators.maxLength(8)]),
    //   confirmPassword: new FormControl('', [Validators.required, this.matchValues('password')]),
    // })

    // using FormBuilder
    this.registerFrom = this.fb.group({
      gender: ['male'],
      username: ['', [Validators.required, Validators.minLength(4)]],
      dateOfBirth: ['', [Validators.required]],
      city: ['', [Validators.required]],
      country: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(16)]],
      confirmPassword: ['', [Validators.required, this.matchValues('password')]],
    });

    // trigger the confirm password field validation when the password value changes
    this.registerFrom.controls['password'].valueChanges.subscribe({
      next: () => {
        this.registerFrom.controls['confirmPassword'].updateValueAndValidity();
      },
    });
  }

  // custom validator to match the password with confirm password fields
  matchValues(matchTo: string): ValidatorFn {
    return (control: AbstractControl) => {
      return control?.value === control?.parent?.get(matchTo)?.value ? null : { isMatching: true };
    };
  }

  register() {
    const dob = this.getDateOnly(this.registerFrom.get('dateOfBirth')?.value);
    const values = { ...this.registerFrom.value, dateOfBirth: dob };
    console.log(values);
    this.accountService.register(values).subscribe({
      next: () => {
        // cancel the form
        // this.cancel();

        this.router.navigateByUrl('/users');
      },
      error: (error) => {
        // this.toaster.error(error.error.message)
        this.validationErrors = error;
        console.log(error);
      },
    });
  }

  private getDateOnly(dob: string | undefined) {
    if (!dob) return;
    let theDob = new Date(dob);
    return new Date(theDob.setMinutes(theDob.getMinutes() - theDob.getTimezoneOffset())).toISOString().slice(0, 10);
  }

  cancel() {
    this.cancelRegister.emit(false);
  }
}
