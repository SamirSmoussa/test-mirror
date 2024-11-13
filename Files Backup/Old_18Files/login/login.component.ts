import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  en = $localize`:@@en:en`;

  submissionMessage: string = '';
  submissionError: boolean = false;
  isLoading: boolean = false;
  myForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private metaService: Meta,
    private titleService: Title
  ) {
    this.myForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(
            '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$'
          ),
        ],
      ],
    });

    this.myForm.valueChanges.subscribe(console.log);
  }

  ngOnInit() {
    this.setMetaTags();
  }

  get email() {
    return this.myForm.get('email');
  }

  get password() {
    return this.myForm.get('password');
  }

  get myFormControl() {
    return this.myForm.controls;
  }

  onSubmit() {
    console.log('Submitting');
    if (this.myForm.valid) {
      alert('Failed to login, Invalid credentials.');
      this.myForm.reset();
      // console.table(this.myForm.value);
    } else {
      this.myForm.markAllAsTouched(); // Ensure all fields are touched to show errors
    }
  }

  setMetaTags() {
    // const siteUrl = 'https://swa.atit.sa/';
    const siteUrl = 'https://swa.gov.sa/';
    this.titleService.setTitle(
      this.en === 'en' ? 'SWA | Login' : 'الهيئة السعودية للمياه | تسجيل دخول'
    );
    this.metaService.updateTag({
      name: 'keywords',
      content:
        this.en === 'en'
          ? 'Saudi Water Authority, SWA'
          : 'الهيئة السعودية للمياه, SWA',
    });
    this.metaService.updateTag({
      name: 'description',
      content: this.en === 'en' ? 'Login Page' : 'تسجيل دخول',
    });
    this.metaService.updateTag({
      property: 'og:image',
      content: siteUrl + 'assets/images/default_meta_image.png',
    });
  }
}
