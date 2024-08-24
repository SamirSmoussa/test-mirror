import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, inject } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from 'express';
import { ToastrService } from 'ngx-toastr';
import { phoneNumberValidator } from '../../_shared/_forms/custom-validation/phoneNumberValidator';
import { UserModel } from '../../_shared/_models/user-model';
import { AccountService } from '../../_shared/_services/account.service';
import { UsersService } from '../../_shared/_services/users.service';
import { Observable, of } from 'rxjs';
import { User } from '../../_shared/_models/user';
import { TextInputModernComponent } from '../../_shared/_forms/text-input-modern/text-input-modern.component';
import { HasRoleDirective } from '../../_shared/directives/has-role.directive';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';

@Component({
  selector: 'app-dashboard-my-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TextInputModernComponent,
    HasRoleDirective,
    RouterLink,
    TextInputModernComponent2,
  ],
  templateUrl: './dashboard-my-profile.component.html',
  styleUrl: './dashboard-my-profile.component.scss',
})
export class DashboardMyProfileComponent {
  en = $localize`:@@en:en`;

  user: UserModel | undefined;
  validationErrors: string[] | undefined;
  editUserForm: FormGroup;

  currentUser$: Observable<User | null> = of(null);
  currentUser: User | null = null;

  constructor(
    public accountService: AccountService,
    private usersService: UsersService,
    private fb: FormBuilder,
    private toastr: ToastrService
  ) {
    // const path = this.route.snapshot.routeConfig?.path;
    // this.isEditMode = path?.includes('edit') ?? true;

    this.editUserForm = this.fb.group({
      username: [{ value: '', disabled: true }, [Validators.required, Validators.minLength(4)]],
      firstName: ['', [Validators.required, Validators.minLength(4)]],
      lastName: ['', [Validators.required, Validators.minLength(4)]],
      city: [''],
      country: ['', [Validators.required, Validators.minLength(4)]],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      phoneNumber: [{ value: '', disabled: true }, [Validators.required, phoneNumberValidator()]],
      dateOfBirth: [{ value: '', disabled: true }],
    });
  }

  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.accountService.currentUser$.subscribe((user) => {
        this.currentUser = user;
      });
      // this.username = this.route.snapshot.paramMap.get('username') || '';
      this.loadUserData();
    }
  }

  loadUserData() {
    this.usersService.getUser(this.currentUser?.username!).subscribe({
      next: (user: UserModel) => {
        this.user = user;
        // console.log('user', user);
        this.updateForm(user);
      },
      error: (err) => {
        this.validationErrors = err;
      },
    });
  }

  updateForm(user: UserModel) {
    this.editUserForm.patchValue({
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      city: user.city,
      country: user.country,
      dateOfBirth: user.dateOfBirth
        ? new Date(user.dateOfBirth).toISOString().substring(0, 10)
        : null,
    });
  }

  saveUser() {
    const formValue = this.editUserForm.value;

    // Attach the username
    formValue.username = this.user?.username; // Assuming `this.user` contains the current user data
    formValue.phoneNumber = this.user?.phoneNumber;
    formValue.email = this.user?.email;
    formValue.dateOfBirth = this.user?.dateOfBirth;
    formValue.phoneNumber = this.convertArabicDigits(formValue.phoneNumber);

    const saveObservable = this.usersService.updateUser(this.editUserForm?.value);

    saveObservable.subscribe({
      next: () => {
        const message = 'Profile updated successfully';
        this.toastr.success(message);
        this.loadUserData();

        this.editUserForm?.reset(this.user);
      },
      // error: err => {
      //   this.toastr.error('Failed to save user');
      //   this.validationErrors = err;
      // }
    });
  }

  convertArabicDigits(value: string): string {
    const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    let newValue = value
      .split('')
      .map((char) => {
        const index = arabicDigits.indexOf(char);
        return index !== -1 ? index.toString() : char;
      })
      .join('');
    return newValue;
  }
}
