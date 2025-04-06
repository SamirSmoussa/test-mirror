// import { isPlatformBrowser } from '@angular/common';
// import { HttpClient } from '@angular/common/http';
// import {
//   Component,
//   Inject,
//   OnInit,
//   PLATFORM_ID,
//   Renderer2,
// } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Meta, Title as TitleService } from '@angular/platform-browser';
// import { ActivatedRoute, Router } from '@angular/router';
// import { validators } from 'sitemap';
// import { SaudiCitiesService } from 'src/app/_shared/_services/saudi-cities.service';
// import { SweetAlertService } from 'src/app/_shared/_services/sweet-alert.service';
// import { UrlService } from 'src/services/url.service';

// @Component({
//   selector: 'app-visit-president',
//   templateUrl: './visit-president.component.html',
//   styleUrls: ['./visit-president.component.scss'],
// })
// export class VisitComponent2 implements OnInit {
//   en = $localize`:@@en:en`;
//   isSmallScreen = false;
//   isBrowser?: boolean;
//   title: string =
//     this.en === 'en' ? 'Suggestion Visit Request Service' : 'خدمة';
//   showLogo = true;
//   serviceData: any[] = [];
//   filterdService: any[] = [];
//   requestType: string = 'feedback';

//   requestTypeOptions = [
//     {
//       value: 'feedback',
//       label:
//         this.en === 'en' ? 'Suggestion Visit Request' : 'طلب زيارة للاقتراح',
//     },
//     {
//       value: 'complaint',
//       label: this.en === 'en' ? 'Complaint Visit Request' : 'طلب زيارة للشكوى',
//     },
//   ];

//   visitType: string = 'On-Site';

//   visitTypeOptions = [
//     {
//       value: 'On-Site',
//       label:
//         this.en === 'en' ? 'President Office (Riyadh)' : 'مكتب الرئيس (الرياض)',
//     },
//     {
//       value: 'Online',
//       label:
//         this.en === 'en'
//           ? 'Online (Microsoft Teams)'
//           : 'عبر الإنترنت (مايكروسوفت تيمز)',
//     },
//   ];

//   form: FormGroup;
//   provinces: { value: string; label: string }[] = [];
//   cities: { value: string; label: string }[] = [];

//   showOnBehalf = false;

//   constructor(
//     @Inject(PLATFORM_ID) private platformId: Object,

//     private fb: FormBuilder,
//     private saudiCitiesService: SaudiCitiesService,
//     private sweetAlertService: SweetAlertService
//   ) {
//     // this.isBrowser = isPlatformBrowser(this.platformId);
//     // if (this.isBrowser) {
//     //   // this.checkScreenSize(window.innerWidth);
//     // }

//     // this.form = this.fb.group({
//     //   requestType: ['feedback', Validators.required],
//     //   requestNumber: [{ value: '', disabled: true }, Validators.required],
//     //   visitType: [{ value: '', disabled: true }, Validators.required],
//     //   identityNumber: [
//     //     '',
//     //     [Validators.required, Validators.pattern(/^[12]\d{9}$/)],
//     //   ],
//     //   agreement: [false, Validators.requiredTrue],
//     //   region: ['', Validators.required],
//     //   city: ['', Validators.required],
//     //   mobileNumber: [
//     //     '',
//     //     [Validators.required, Validators.pattern(/^966\d{9}$/)],
//     //   ],
//     //   interviewTitle: ['', [Validators.required, Validators.maxLength(300)]],
//     //   interviewSubject: ['', [Validators.required, Validators.maxLength(1000)]],
//     //   onBehalf: [false],
//     //   primaryIdentityNumber: ['', Validators.pattern(/^[12]\d{9}$/)],
//     //   primaryMobileNumber: ['', Validators.pattern(/^966\d{9}$/)],
//     //   attachFiles: [null],
//     //   certifyData: [false, Validators.requiredTrue],
//     //   relatedAuthority: [''],
//     //   complaintNumber: [''],
//     //   meetingHeld: [''],
//     //   preferPresence: [''],
//     // });

//     this.form = this.fb.group({
//       requestType: ['feedback', Validators.required],
//       // requestNumber: [{ value: '', disabled: true }, Validators.required],

//       // Main Information
//       firstName: ['', Validators.required],
//       lastName: ['', [Validators.required]],
//       identityNumber: [''],
//       mobileNumber: ['0595399393'],
//       region: [''],
//       city: [''],

//       // On Behalf
//       onBehalf: [false],
//       primaryIdentityNumber: [''],
//       primaryMobileNumber: [''],

//       // Information about related entity (complaint against)
//       visitType: ['On-Site', Validators.required],

//       relatedAuthority: [''], // List of National Water Company or Marafiq
//       complaintNumber: [''], // #1234
//       meetingHeld: [''], // Was a meeting held with the related entity? Y/N
//       preferPresence: [''], // Do you prefer the presence of the entity in the meeting? Y/N

//       // Subject and Message
//       interviewTitle: [''],
//       interviewSubject: [''],

//       // File Upload
//       pdfFile: [null],

//       // Confirmation Checkboxes
//       agreement: [false],
//       certifyData: [false],
//     });

//     // this.form.get('requestType')?.valueChanges.subscribe((value) => {
//     //   this.form
//     //     .get('visitType')
//     //     ?.setValue(
//     //       value === 'feedback'
//     //         ? 'Visit to Provide Feedback'
//     //         : 'Visit to File a Complaint'
//     //     );
//     // });

//     // this.onBehalfFieldValidation();
//   }

//   ngOnInit(): void {
//     this.loadLocations();
//     this.setupProvinceChangeListener();
//     this.setupOnBehalfChangeListener();

//     // // Success Message
//     // this.sweetAlertService.successWithRating(
//     //   this.en == 'en'
//     //     ? 'Request Submitted Successfully'
//     //     : 'تم تقديم الطلب بنجاح',
//     //   this.en == 'en'
//     //     ? 'Your visit request #R31 has been received. We will contact you shortly with further details.'
//     //     : 'تم استلام طلب الزيارة رقم #31 الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.'
//     // );

//     // this.sweetAlertService
//     //   .verifyOtp(
//     //     'OTP Verification',
//     //     'Please enter the OTP sent to your device to complete the submission.',
//     //     '0595399393'
//     //   )
//     //   .then(() => {
//     //     console.log('OTP verification completed ---');
//     //     console.log(this.form.value);

//     //     // Proceed with form submission or other actions
//     //     // this.submitForm();

//     //     // If success
//     //     this.sweetAlertService.successWithRating(
//     //       this.en == 'en'
//     //         ? 'Request Submitted Successfully'
//     //         : 'تم تقديم الطلب بنجاح',
//     //       this.en == 'en'
//     //         ? 'Your visit request #R31 has been received. We will contact you shortly with further details.'
//     //         : 'تم استلام طلب الزيارة رقم #31 الخاص بك. سنتواصل معك قريبًا بمزيد من التفاصيل.'
//     //     );
//     //   })
//     //   .catch((error) => {
//     //     console.error('OTP verification failed:', error);
//     //     // Handle the error, maybe show a message to the user
//     //   });
//   }

//   // private checkScreenSize(width: number) {
//   //   this.isSmallScreen = width < 768;
//   // }

//   // onBehalfFieldValidation() {
//   //   this.form.get('onBehalf')?.valueChanges.subscribe((onBehalf) => {
//   //     if (onBehalf) {
//   //       this.form
//   //         .get('primaryIdentityNumber')
//   //         ?.setValidators([
//   //           Validators.required,
//   //           Validators.pattern(/^[12]\d{9}$/),
//   //         ]);
//   //       this.form
//   //         .get('primaryMobileNumber')
//   //         ?.setValidators([
//   //           Validators.required,
//   //           Validators.pattern(/^966\d{9}$/),
//   //         ]);
//   //     } else {
//   //       this.form.get('primaryIdentityNumber')?.clearValidators();
//   //       this.form.get('primaryMobileNumber')?.clearValidators();
//   //     }
//   //     this.form.get('primaryIdentityNumber')?.updateValueAndValidity();
//   //     this.form.get('primaryMobileNumber')?.updateValueAndValidity();
//   //   });
//   // }

//   // onFileChange(event: any) {
//   //   const file = event.target.files[0];
//   //   if (file && file.size > 10485760) {
//   //     // 10 MB size limit
//   //     this.fileError = 'File size must be less than 10 MB';
//   //   } else {
//   //     this.fileError = '';
//   //     this.form.get('attachFiles')?.setValue(file);
//   //   }
//   // }

//   onFileChange(event: any, field: string) {
//     if (event.addedFiles.length > 0) {
//       const file = event.addedFiles[0];
//       this.form.patchValue({
//         [field]: file,
//       });
//       this.form.get(field)?.updateValueAndValidity();
//     }
//   }

//   onSubmit() {
//     if (this.form.valid) {
//       this.form.get('requestType')?.patchValue(this.requestType);
//       this.form.get('visitType')?.patchValue(this.visitType);

//       const phoneNumber = this.form.get('mobileNumber')?.value;

//       this.sweetAlertService
//         .verifyOtp(
//           'OTP Verification',
//           'Please enter the OTP sent to your device to complete the submission.',
//           phoneNumber
//         )
//         .then(() => {
//           console.log('OTP verification completed ---');
//           console.log(this.form.value);
//           // Proceed with form submission or other actions
//         })
//         .catch((error) => {
//           console.error('OTP verification failed:', error);
//           // Handle the error, maybe show a message to the user
//         });
//     }
//   }

//   loadLocations() {
//     const allProvinces = this.saudiCitiesService.getProvinces();
//     this.provinces = allProvinces.map((province) => ({
//       value: province.code,
//       label: this.en === 'en' ? province.nameEn : province.nameAr,
//     }));

//     const allCities = this.saudiCitiesService.getAllCities();
//     this.cities = allCities.map((city) => ({
//       value: city.code,
//       label: this.en === 'en' ? city.nameEn : city.nameAr,
//     }));
//   }

//   setupProvinceChangeListener() {
//     this.form.get('region')?.valueChanges.subscribe((provinceCode) => {
//       this.updateCities(provinceCode);
//     });
//   }

//   setupOnBehalfChangeListener() {
//     this.form.get('onBehalf')?.valueChanges.subscribe((onBehalf) => {
//       const fieldsToUpdate = ['primaryIdentityNumber', 'primaryMobileNumber'];

//       fieldsToUpdate.forEach((fieldName) => {
//         const field = this.form.get(fieldName);
//         if (field) {
//           field.setValue('');
//           field.setValidators(onBehalf ? [Validators.required] : null);
//           field.updateValueAndValidity();
//           field.markAsUntouched();
//         }
//       });
//     });
//   }

//   updateCities(provinceCode: string) {
//     const citiesInProvince =
//       this.saudiCitiesService.getCitiesByProvince(provinceCode);
//     this.cities = citiesInProvince.map((city) => ({
//       value: city.code,
//       label: this.en === 'en' ? city.nameEn : city.nameAr,
//     }));
//     this.form.get('city')?.setValue(''); // Reset city selection
//   }

//   markAsTouched() {
//     this.form.markAllAsTouched();
//   }
// }

// this.form = this.fb.group({
//   // requestNumber: [1],
//   requestType: ['Visit'],
//   requestTypeAr: ['زيارة'],
//   requestStatus: ['Pending'],
//   requestStatusAr: ['قيد الانتظار'],
//   requestCreateDate: [new Date().toISOString()],
//   requestCloseDate: [null],
//   requestSubject: ['Test Meeting Request'],
//   requestMessage: ['This is a test message for a meeting request.'],
//   requestFilePath: [''],
//   requestFile: [null],
//   beneficiaryFirstName: ['John'],
//   beneficiaryLastName: ['Doe'],
//   beneficiaryIdentityNumber: ['1234567890'],
//   beneficiaryMobileNumber: ['0595399393'],
//   beneficiaryRegion: ['Central'],
//   beneficiaryRegionAr: ['الوسطى'],
//   beneficiaryCity: ['Riyadh'],
//   beneficiaryCityAr: ['الرياض'],
//   onBehalf: [false],
//   onBehalfIdentityNumber: [''],
//   onBehalfMobileNumber: [''],
//   complainRelatedAuthorityName: ['Test Authority'],
//   complainRelatedAuthorityNameAr: ['هيئة الاختبار'],
//   complainRelatedAuthorityComplaintNumber: ['COMP-001'],
//   complainRelatedAuthorityMeetingHeld: [false],
//   complainRelatedAuthorityMeetingHeldAr: [false],
//   complainRelatedAuthorityPreferPresence: [true],
//   complainRelatedAuthorityPreferPresenceAr: [true],
//   meetingType: ['In-person'],
//   meetingTypeAr: ['شخصي'],
//   meetingAddress: ['123 Test Street, Riyadh'],
//   meetingAddressAr: ['١٢٣ شارع الاختبار، الرياض'],
//   minutesOfMeeting: [''],
//   meetingInvitations: [''],
//   meetingLink: [''],
//   agreement: [true],
//   certifyData: [true],
// });
