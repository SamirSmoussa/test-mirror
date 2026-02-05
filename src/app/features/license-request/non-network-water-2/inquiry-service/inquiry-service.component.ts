import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { IPreviousRoutes } from '../../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../../_shared/_models/ILocalizedItem.interface';
import { DgaPageContainerComponent } from '../../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { DropdownInputComponent } from '../../../../_shared/_forms/dropdown-input/dropdown-input.component';
import { TextInputModernTempComponent } from '../../../../_shared/_forms/text-input-modern-temp/text-input-modern-temp.component';
import { DgaButtonComponent } from '../../../../_shared/dga-components/dga-button/dga-button.component';
import { DgaLoaderComponent } from '../../../../_shared/dga-components/dga-loader/dga-loader.component';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-inquiry-service',
  standalone: true,
  imports: [
    DgaPageContainerComponent,
    CommonModule,
    ReactiveFormsModule,
    DropdownInputComponent,
    TextInputModernTempComponent,
    DgaButtonComponent,
    DgaLoaderComponent,
  ],
  templateUrl: './inquiry-service.component.html',
})
export class InquiryServiceComponent {
  private arabicRegex = /^[\u0600-\u06FF]$/;

  baseUrl = environment.apiUrl;
  showLoadingLogo = false;
  showModal = false;
  isSearchByPlate = false;
  en = $localize`:@@en:en`;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Inquiry about Non-Network Water License (Tanker)',
    ar: 'الاستعلام عن رخص المياه اللاشبكية (صهريج)',
  };

  headerContent: ILocalizedItem = {
    en: 'This service allows individuals and establishments to easily inquire and verify non-network water (tanker) licenses by searching for the vehicle serial number or request/license number, displaying the license status.',
    ar: 'تتيح هذه الخدمة للأفراد والمنشآت الاستعلام والتحقق من رخص المياه اللاشبكية (صهريج) بسهولة، عبر البحث الرقم التسلسلي للمركبة أو رقم الطلب/الرخصة، مع عرض حالة الترخيص.',
  };

  //  ============== Form =================
  form!: FormGroup;

  searchTypes: { value: number; label: string }[] = [
    { value: 1, label: 'رقم الرخصة' },
    { value: 2, label: 'رقم الطلب' },
    { value: 3, label: 'الرقم التسلسلي' },
    { value: 4, label: 'رقم اللوحة' },
  ];

  searchTypesEn: { value: number; label: string }[] = [
    { value: 1, label: 'Licence Number' },
    { value: 2, label: 'Request Number' },
    { value: 3, label: 'Sequanse Number' },
    { value: 4, label: 'Plate Number' },
  ];

  patterns: any = {
    1: /^[a-zA-Z0-9-]{8,}$/,
    2: /^[a-zA-Z0-9-]{8,}$/,
    3: /^[a-zA-Z0-9-]{8,}$/,
    4: /^[0-9]{1,4}$/,
  };

  // patterns: any = {
  //   1: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  //   2: /^01[0-2,5]\d{8}$/,
  //   3: /^[a-zA-Z0-9_]{3,20}$/,
  // };

  valuePlaceholder: string = '';

  placeholders: any = {
    en: {
      1: 'Enter licence number',
      2: 'Enter request number',
      3: 'Enter sequence number',
      4: 'Enter plate number',
    },
    ar: {
      1: 'ادخل رقم الرخصة',
      2: 'ادخل رقم الطلب',
      3: 'ادخل الرقم التسلسلي',
      4: 'ادخل رقم اللوحة',
    },
  };

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.form = this.fb.group({
      type: [null, Validators.required],
      value: [{ value: '', disabled: true }],
    });

    this.form.get('type')?.valueChanges.subscribe((type) => {
      const valueControl = this.form.get('value');

      valueControl?.reset();
      valueControl?.enable();
      valueControl?.setValidators([
        Validators.required,
        Validators.pattern(this.patterns[type]),
      ]);
      valueControl?.updateValueAndValidity();

      this.valuePlaceholder =
        this.en === 'en'
          ? this.placeholders.en[type]
          : this.placeholders.ar[type];
    });
  }

  // --------- license status --------
  active = false;
  inactive = false;
  pending = false;

  noData = false;
  errorMessage = '';

  licenseData: any = null;

  // licenseActivityId: string = '';
  // requestNumber: string = '';
  // tankData: string = '';
  // TransportPlateNumber: string = '';
  // licenseNumber: string = '';

  licenseTextMap: any = {
    1: 'مياه صالحة للشرب',
    2: 'مياه غير صالحة للشرب',
    3: 'مياه معالجة',
    4: 'تجميع مياه الصرف',
  };
  ngOnInit() {
    this.form.get('type')?.valueChanges.subscribe((type) => {
      this.handlePlateFields(type);
    });
  }

  handlePlateFields(type: number) {
    const isVehicle = type === 4;

    if (isVehicle) {
      const letterValidators = [
        Validators.required,
        Validators.max(1),
        Validators.pattern(this.arabicRegex),
      ];

      this.isSearchByPlate = true;

      this.form.addControl('letter1', this.fb.control('', letterValidators));
      this.form.addControl('letter2', this.fb.control('', letterValidators));
      this.form.addControl('letter3', this.fb.control('', letterValidators));
    } else {
      this.isSearchByPlate = false;
      this.form.removeControl('letter1');
      this.form.removeControl('letter2');
      this.form.removeControl('letter3');
    }

    this.form.updateValueAndValidity();
  }

  resetStatus() {
    this.active = false;
    this.inactive = false;
    this.pending = false;
    this.noData = false;
  }

  submit() {
    if (this.form.invalid) return;

    this.resetStatus();
    this.showLoadingLogo = true;

    let body = null;

    if (this.form.value.type === 4) {
      const plateNumber = `${this.form.value.value} ${this.form.value.letter3} ${this.form.value.letter2} ${this.form.value.letter1}`;

      body = {
        searchField: this.form.value.type,
        searchValue: plateNumber,
      };
    } else {
      body = {
        searchField: this.form.value.type,
        searchValue: this.form.value.value,
      };
    }

    console.log(body);
    this.http
      .post<any>(
        this.baseUrl + '/api/NonNetworkWaterLicenseAutomation/search',
        body,
      )
      .subscribe({
        next: (res) => {
          this.showLoadingLogo = false;
          this.showModal = true;
          // لا توجد بيانات
          if (!res || res.status == null) {
            this.noData = true;
            this.errorMessage =
              this.en === 'en'
                ? 'No data found or invalid number'
                : 'لا توجد بيانات أو الرقم المدخل غير صحيح';
            return;
          }

          // بيانات عامة
          // this.licenseActivityId = res.licenseActivityId;
          // this.tankData = res.tankerSequenceNumber;
          // this.requestNumber = res.requestNumber;
          // this.TransportPlateNumber = res.transportPlateNumber;
          this.licenseData = res;

          // الحالة حسب status
          switch (res.status) {
            case 1:
              this.pending = true;
              break;
            case 2:
              this.inactive = true;
              break;
            case 3:
              this.active = true;
              break;
            case 4:
              this.pending = true;
              break;
            default:
              this.noData = true;
              this.errorMessage =
                this.en === 'en'
                  ? 'Unknown license status'
                  : 'حالة الترخيص غير معروفة';
          }
        },
        error: () => {
          this.showLoadingLogo = false;
          this.showModal = true;
          this.noData = true;
          this.errorMessage =
            this.en === 'en'
              ? 'There is no license or request with the current inputs.'
              : 'لا يتوفر ترخيص أو طلب مرتبط بالمدخلات الحالية.';
        },
      });
  }

  closeModal() {
    this.showModal = false;
  }

  handleKeyDown(event: KeyboardEvent, controllerName: string) {
    // 1. Allow functional keys (Backspace, Tab, etc.)
    if (event.key.length !== 1) return;

    // 2. Stop the browser's default behavior immediately
    event.preventDefault();

    const newChar = event.key;

    // 3. Run your Validation Logic here
    // Only proceed if the character is Arabic (or whatever your criteria is)
    const arabicRegex = /[\u0600-\u06FF]/;
    if (!arabicRegex.test(newChar)) {
      console.log('Invalid character blocked');
      return;
    }

    // 4. Manual Replacement
    const input = event.target as HTMLInputElement;
    input.value = newChar; // Visual update
    this.form.get(controllerName)?.setValue(newChar); // Form update
    this.form.get(controllerName)?.markAsDirty();
  }
  forceSelect(event: Event) {
    // event.currentTarget is the <app-text-input-modern-temp>
    const host = event.currentTarget as HTMLElement;
    const input = host.querySelector('input');

    if (input) {
      // Timeout ensures the browser has finished positioning the cursor
      // before we tell it to select everything
      setTimeout(() => {
        input.select();
      }, 0);
    }
  }

  limitTextInputLengthBasedOnType() {
    const type = this.form.get('type')?.value;
    switch (type) {
      case 1:
        return this.validateInput(event, 'string', 8);
      case 2:
        return this.validateInput(event, 'string', 16);
      case 3:
        this.validateInput(event, 'number', 12);
        break;
      case 4:
        return this.validateInput(event, 'number', 4);
      default:
        return this.validateInput(event, 'string', 8);
    }
  }

  validateInput(
    event: any,
    type: 'arabic' | 'number' | 'string',
    limit: number,
  ) {
    const nextChar = event.data;
    const currentVal = event.target.value;

    if (!nextChar) return; // Allow deletion

    let regex: RegExp;

    switch (type) {
      case 'arabic': {
        regex = /^[\u0600-\u06FF]$/;
        break;
      }
      case 'number': {
        regex = /^[0-9]$/;
        break;
      }
      default: {
        regex = /^[a-zA-Z0-9-]$/;
      }
    }

    // Strict rejection
    if (!regex.test(nextChar) || currentVal.length >= limit) {
      event.preventDefault();
    }
  }

  formatPlateNumber(plateNumber: string): string {
    const parts = plateNumber.trim().split(' ');

    if (parts.length !== 4) return plateNumber; // Invalid format

    const [numbers, letter3, letter2, letter1] = parts;

    return `${numbers} ${letter3} ${letter2} ${letter1} `;
  }
}
