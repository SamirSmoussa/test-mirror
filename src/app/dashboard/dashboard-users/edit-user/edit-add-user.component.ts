import { Component, Inject, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterUserModel, UserModel } from '../../../_shared/_models/user-model';
import { UsersService } from '../../../_shared/_services/users.service';
import { TextInputModernComponent } from '../../../_shared/_forms/text-input-modern/text-input-modern.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthCardComponent } from '../../../_shared/auth-components/auth-card/auth-card.component';
import { ToastrService } from 'ngx-toastr';
import { phoneNumberValidator } from '../../../_shared/_forms/custom-validation/phoneNumberValidator';
import { AccountService } from '../../../_shared/_services/account.service';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';

@Component({
  selector: 'app-edit-add-user',
  standalone: true,
  imports: [
    TextInputModernComponent,
    CommonModule,
    ReactiveFormsModule,
    AuthCardComponent,
    RouterLink,
    TextInputModernComponent2,
  ],
  templateUrl: './edit-add-user.component.html',
  styleUrls: ['./edit-add-user.component.scss'],
})
export class EditAddUserComponent implements OnInit {
  en = $localize`:@@en:en`;

  username: string = '';
  user: UserModel | undefined;
  roles: {
    id: number;
    name: string;
    description: string;
    friendlyName: string;
    checked: boolean;
  }[] = [];
  validationErrors: string[] | undefined;
  editUserForm: FormGroup;
  isEditMode: boolean = false;
  isViewMode: boolean = false;

  activateDeactivateAccount: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public accountService: AccountService,
    private usersService: UsersService,
    private fb: FormBuilder,
    private toastr: ToastrService
  ) {
    const path = this.route.snapshot.routeConfig?.path;
    this.isEditMode = path?.includes('edit') ?? true;
    this.isViewMode = path?.includes('view') ?? false;

    this.editUserForm = this.fb.group({
      username: [
        { value: '', disabled: this.isEditMode },
        [Validators.required, Validators.minLength(4)],
      ],
      firstName: ['', [Validators.required, Validators.minLength(4)]],
      lastName: ['', [Validators.required, Validators.minLength(4)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, phoneNumberValidator()]],
      city: [''],
      country: ['', [Validators.required, Validators.minLength(4)]],
      dateOfBirth: [''],
      password: [
        { value: '', disabled: this.isEditMode },
        [Validators.required, Validators.minLength(4)],
      ],
    });

    this.activateDeactivateAccount = this.fb.group({
      confirm: [false, Validators.requiredTrue],
    });
  }

  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      if (this.isEditMode || this.isViewMode) {
        this.username = this.route.snapshot.paramMap.get('username') || '';
        this.loadUserData();
        this.loadRoles();
      } else {
        this.loadRoles();
      }
    }
  }

  loadUserData() {
    this.usersService.getUser(this.username).subscribe({
      next: (user: UserModel) => {
        console.log('User:', user);
        this.user = user;
        this.updateForm(user);
        this.loadUserRoles();
      },
      error: (err) => {
        this.validationErrors = err;
      },
    });
  }

  loadRoles() {
    this.usersService.getRoles().subscribe({
      next: (roles) => {
        this.roles = roles.map((role) => ({
          ...role,
          checked: false,
          description: this.getRoleDescription(role.name),
          friendlyName: this.getFriendlyRoleName(role.name),
        }));
        if (this.isEditMode || this.isViewMode) {
          this.loadUserRoles();
        }
      },
      error: (error) => {
        console.error('Error fetching roles', error);
      },
    });
  }

  getRoleDescription(roleName: string): string {
    switch (roleName) {
      case 'SteeringCommittee':
        return this.en == 'en'
          ? 'Responsible for guiding and overseeing the project.'
          : 'مسؤول عن توجيه ومراقبة المشروع.';
      case 'UndersecretaryForRegulatoryAffairs':
        return this.en == 'en'
          ? 'Manages regulatory affairs and compliance.'
          : 'يدير الشؤون التنظيمية والامتثال.';
      case 'SystemsAndCommitteeSecretariat':
        return this.en == 'en'
          ? 'Oversees systems and committee secretariat activities.'
          : 'يشرف على الأنظمة وأنشطة أمانة اللجان.';
      case 'LicensingAndComplianceMonitoring':
        return this.en == 'en'
          ? 'Monitors licensing and compliance activities.'
          : 'يراقب أنشطة الترخيص والامتثال.';
      case 'TechnicalAffairs':
        return this.en == 'en'
          ? 'Handles technical affairs and operations.'
          : 'يتولى الشؤون الفنية والعمليات.';
      case 'TariffsAndFinancialCompensation':
        return this.en == 'en'
          ? 'Manages tariffs and financial compensation matters.'
          : 'يدير قضايا التعريفة والتعويض المالي.';
      case 'BeneficiariesAffairs':
        return this.en == 'en'
          ? "Responsible for handling beneficiaries' affairs."
          : 'مسؤول عن التعامل مع شؤون المستفيدين.';
      case 'ServiceProviders':
        return this.en == 'en'
          ? 'Manages relations with service providers.'
          : 'يدير العلاقات مع مقدمي الخدمة.';
      case 'Admin':
        return this.en == 'en'
          ? 'Has full access to all system features and settings.'
          : 'يتمتع بوصول كامل إلى جميع ميزات النظام والإعدادات.';
      case 'Business':
        return this.en == 'en'
          ? 'Manages business-related activities and operations.'
          : 'يدير الأنشطة والعمليات المتعلقة بالأعمال.';
      case 'Citizen':
        return this.en == 'en'
          ? 'Has access to personal user features and settings.'
          : 'يتمتع بالوصول إلى ميزات وإعدادات المستخدم الشخصية.';
      case 'Manager':
        return this.en == 'en'
          ? 'Oversees and manages departmental operations and staff.'
          : 'يشرف ويدير العمليات والموظفين في القسم.';

      default:
        return '';
    }
  }

  getFriendlyRoleName(roleName: string): string {
    switch (roleName) {
      case 'SteeringCommittee':
        return this.en == 'en' ? 'Steering Committee' : 'اللجنة التوجيهية';
      case 'UndersecretaryForRegulatoryAffairs':
        return this.en == 'en'
          ? 'Undersecretary for Regulatory Affairs'
          : 'وكيل الوزارة للشؤون التنظيمية';
      case 'SystemsAndCommitteeSecretariat':
        return this.en == 'en' ? 'Systems and Committee Secretariat' : 'الأنظمة وأمانة اللجان';
      case 'LicensingAndComplianceMonitoring':
        return this.en == 'en'
          ? 'Licensing and Compliance Monitoring'
          : 'التراخيص ومراقبة الالتزام';
      case 'TechnicalAffairs':
        return this.en == 'en' ? 'Technical Affairs' : 'الشؤون الفنية';
      case 'TariffsAndFinancialCompensation':
        return this.en == 'en' ? 'Tariffs and Financial Compensation' : 'التعريفة والمقابل المالي';
      case 'BeneficiariesAffairs':
        return this.en == 'en' ? 'Beneficiaries Affairs' : 'شؤون المستفيدين';
      case 'ServiceProviders':
        return this.en == 'en' ? 'Service Providers' : 'مقدمي الخدمة';
      case 'Admin':
        return this.en == 'en' ? 'Admin' : 'مشرف';
      case 'Business':
        return this.en == 'en' ? 'Business' : 'الأعمال';
      case 'Citizen':
        return this.en == 'en' ? 'Citizen' : 'مواطن';
      case 'Manager':
        return this.en == 'en' ? 'Manager' : 'مدير';

      default:
        return roleName;
    }
  }

  loadUserRoles() {
    if (this.user && this.roles.length) {
      this.roles.forEach((role) => {
        role.checked = !!this.user?.roles.includes(role.name);
      });
    }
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
    if (this.isViewMode) {
      return;
    }
    const formValue = this.editUserForm.value;

    formValue.phoneNumber = this.convertArabicDigits(formValue.phoneNumber);
    console.log(this.editUserForm?.value);

    if (this.isEditMode) {
      // Attach the username
      formValue.username = this.user?.username; // Assuming `this.user` contains the current user data
    }

    const saveObservable = this.isEditMode
      ? this.usersService.updateUser(this.editUserForm?.value)
      : this.usersService.addUser(formValue as RegisterUserModel); // Use RegisterUserModel for add

    saveObservable.subscribe({
      next: () => {
        const message = this.isEditMode
          ? 'Profile updated successfully'
          : 'User added successfully';
        this.toastr.success(message);
        if (this.isEditMode) {
          this.loadUserData();
        } else {
          this.router.navigate(['/dashboard/users']);
        }
        this.editUserForm?.reset(this.user);
      },
      // error: err => {
      //   this.toastr.error('Failed to save user');
      //   this.validationErrors = err;
      // }
    });
  }

  toggleUserStatus() {
    this.usersService.toggleUserStatus(this.username, !this.user?.isActive!).subscribe({
      next: () => {
        this.activateDeactivateAccount.reset();
        this.toastr.success('User status updated successfully');
        this.loadUserData();
      },
    });
  }

  updateRoles() {
    const selectedRoles = this.roles.filter((role) => role.checked).map((role) => role.name);
    this.usersService.updateUserRoles(this.username, selectedRoles).subscribe({
      next: () => {
        this.toastr.success('Roles updated successfully');
        this.loadUserData();
      },
      error: (err) => {
        this.toastr.error('Failed to update roles');
        this.validationErrors = err;
      },
    });
  }

  onRoleChange(event: any, roleName: string) {
    const role = this.roles.find((r) => r.name === roleName);
    if (role) {
      role.checked = event.target.checked;
    }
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
