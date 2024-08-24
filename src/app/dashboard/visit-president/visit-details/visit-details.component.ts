import { Component, ElementRef, inject, OnInit, PLATFORM_ID, QueryList, SimpleChanges, ViewChildren } from '@angular/core';
import { AddEditEstablishmentComponent } from '../../dashboard-establishments/add-edit-establishment/add-edit-establishment.component';
import { EstablishmentStatusHistoryComponent } from '../../dashboard-establishments/establishment-status-history/establishment-status-history.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { FileDisplayComponent } from '../../../_shared/_forms/file-display/file-display.component';
import { FileDropzoneComponent } from '../../../_shared/_forms/file-dropzone/file-dropzone.component';
import { TextInputModernComponent } from '../../../_shared/_forms/text-input-modern/text-input-modern.component';
import { TextInputModernComponent2 } from '../../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { HasRoleDirective } from '../../../_shared/directives/has-role.directive';
import { TruncatePipe } from '../../../_shared/directives/truncate.pipe';
import { ActivatedRoute, Router } from '@angular/router';

import { CompanyStatus, STATUS_OPTIONS, STATUS_OPTIONS_Action } from '../../../_shared/_models/company';
import { SweetAlertService } from '../../../_shared/_services/sweet-alert.service';
import { VisitPresidentRequest } from '../../../_shared/_models/visit-president-request';
import { VisitPresidentService } from '../../../_shared/_services/visit-president.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-visit-details',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    TextInputModernComponent,
    TextInputModernComponent2,
    NgxDropzoneModule,
    FileDropzoneComponent,
    ReactiveFormsModule,
    CommonModule,
    TruncatePipe,
    FileDisplayComponent,
    HasRoleDirective
  ],

  templateUrl: './visit-details.component.html',
  styleUrl: './visit-details.component.scss'
})
export class VisitDetailsComponent implements OnInit {

  private readonly platformId = inject(PLATFORM_ID);

  timeOptions: string[] = [];
  EditedMinutesOfMeeting?: string;
  EditedMeetingAddress?: string;
  translatedRequestType?: string;
  translatedRequestStatus?: string;
  selectedStatus: string = '';
  selectedStatusAr: string = '';
  currentStatus!: CompanyStatus;
  statusUpdateForm?: FormGroup;
  statusOptionsAction = STATUS_OPTIONS_Action; // different lables for the same status
  statusOptions = STATUS_OPTIONS;

  en = $localize`:@@en:en`;
  isViewMode: boolean = true;
  isEditMode: boolean = false;
  username: string | null = null;

  // requests: VisitPresidentRequest[] = [];
  uId: number | 0 = 0;
  uRequest: VisitPresidentRequest = {
    requestType: '',
    requestTypeAr: '',
    requestNumber: undefined,
    requestStatus: '',
    requestStatusAr: '',
    requestCreateDate: new Date().toISOString(),
    requestCloseDate: undefined,
    beneficiaryIdentityNumber: '',
    beneficiaryRegion: '',
    beneficiaryRegionAr: '',
    beneficiaryCity: '',
    beneficiaryCityAr: '',
    beneficiaryMobileNumber: '',
    requestSubject: '',
    requestMessage: '',
    onBehalfIdentityNumber: undefined,
    onBehalfMobileNumber: undefined,
    onBehalf: false,
    requestFilePath: '',
    requestFile: undefined,
    complainRelatedAuthorityName: '',
    complainRelatedAuthorityNameAr: '',
    complainRelatedAuthorityComplaintNumber: undefined,
    complainRelatedAuthorityMeetingHeld: false,
    complainRelatedAuthorityPreferPresence: false,
    beneficiaryFirstName: '',
    beneficiaryLastName: '',
    meetingType: '',
    meetingTypeAr: '',
    meetingAddress: '',
    meetingAddressAr: '',
    minutesOfMeeting: '',
    meetingInvitations: '',
    meetingLink: ''
  };


  viewForm!: FormGroup;
  viewVisit: VisitPresidentRequest | undefined;
  visitForm!: FormGroup;
  visit: VisitPresidentRequest | undefined;
  visitId: number | undefined;
  rejectReason: string = '';
  emailInvitation: string[] = [''];
  newEmail: string = '';
  meetingDate: string = '';
  meetingTime: string = '';
  meetingDay: string = '';
  cancelReason: string = '';


  // Formatted strings for the template
  formattedRequestNumber: string = '';
  formattedBeneficiaryIdentityNumber: string = '';
  formattedBeneficiaryMobileNumber: string = '';
  formattedOnBehalfIdentityNumber: string = '';
  formattedOnBehalfMobileNumber: string = '';
  formattedComplainRelatedAuthorityComplaintNumber: string = '';
  formattedRequestCreateDate: string = '';
  formattedRequestCloseDate: string = '';
  formattedComplainRelatedAuthorityMeetingHeld: string = '';
  formattedComplainRelatedAuthorityPreferPresence: string = '';

  // Request variables
  requestType: string = '';
  requestTypeAr: string = '';
  requestNumber: number = 0;
  requestStatus: string = '';
  requestStatusAr: string = '';
  requestCreateDate: Date = new Date();
  requestCloseDate: Date | null = null;
  beneficiaryIdentityNumber: number = 0;
  beneficiaryRegion: string = '';
  beneficiaryRegionAr: string = '';
  beneficiaryCity: string = '';
  beneficiaryCityAr: string = '';
  beneficiaryMobileNumber: number = 0;
  requestSubject: string = '';
  requestMessage: string = '';
  onBehalfIdentityNumber: number | null = null;
  onBehalfMobileNumber: number | null = null;
  OnBehalf: boolean = false;
  requestFilePath: string = '';
  requestFile: File | null = null;
  complainRelatedAuthorityName: string = '';
  complainRelatedAuthorityNameAr: string = '';
  complainRelatedAuthorityComplaintNumber: number | null = null;
  complainRelatedAuthorityMeetingHeld: boolean = false;
  complainRelatedAuthorityMeetingHeldAr: boolean = false;
  complainRelatedAuthorityPreferPresence: boolean = false;
  complainRelatedAuthorityPreferPresenceAr: boolean = false;
  beneficiaryFirstName: string = '';
  beneficiaryLastName: string = '';
  meetingType: string = '';
  meetingTypeAr: string = '';
  meetingAddress: string = '';
  meetingAddressAr: string = '';
  minutesOfMeeting: string = '';
  meetingInvitations: string = '';
  meetingLink: string = '';


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private visitPresidentService: VisitPresidentService,
    private sweetAlertService: SweetAlertService,
  ) {
    const path = this.route.snapshot.routeConfig?.path;
    this.username = this.route.snapshot.paramMap.get('username');

    this.visitForm = this.fb.group({
      requestType: [this.requestType ?? ''],
      requestTypeAr: [this.requestTypeAr ?? ''],
      requestNumber: [this.requestNumber],
      requestStatus: [this.requestStatus ?? ''],
      requestStatusAr: [this.requestStatusAr ?? ''],
      requestCreateDate: [this.requestCreateDate],
      requestCloseDate: [this.requestCloseDate ?? null],
      requestSubject: [this.requestSubject ?? ''],
      requestMessage: [this.requestMessage ?? ''],
      requestFilePath: [this.requestFilePath ?? ''],
      // requestFile: [null], // Files are handled differently, you may need a custom approach

      beneficiaryFirstName: [this.beneficiaryFirstName ?? ''],
      beneficiaryLastName: [this.beneficiaryLastName ?? ''],
      beneficiaryIdentityNumber: [this.beneficiaryIdentityNumber],
      beneficiaryMobileNumber: [this.beneficiaryMobileNumber],
      beneficiaryRegion: [this.beneficiaryRegion ?? ''],
      beneficiaryRegionAr: [this.beneficiaryRegionAr ?? ''],
      beneficiaryCity: [this.beneficiaryCity ?? ''],
      beneficiaryCityAr: [this.beneficiaryCityAr ?? ''],

      OnBehalf: [this.OnBehalf ?? false], // Ensure a default value of false if not set
      onBehalfIdentityNumber: [this.onBehalfIdentityNumber ?? null],
      onBehalfMobileNumber: [this.onBehalfMobileNumber ?? null],

      complainRelatedAuthorityName: [this.complainRelatedAuthorityName ?? ''],
      complainRelatedAuthorityNameAr: [this.complainRelatedAuthorityNameAr ?? ''],
      complainRelatedAuthorityComplaintNumber: [this.complainRelatedAuthorityComplaintNumber ?? null],
      complainRelatedAuthorityMeetingHeld: [this.complainRelatedAuthorityMeetingHeld ?? false],
      complainRelatedAuthorityMeetingHeldAr: [this.complainRelatedAuthorityMeetingHeldAr ?? false],
      complainRelatedAuthorityPreferPresence: [this.complainRelatedAuthorityPreferPresence ?? false],
      complainRelatedAuthorityPreferPresenceAr: [this.complainRelatedAuthorityPreferPresenceAr ?? false],

      meetingType: [this.meetingType ?? ''],
      meetingTypeAr: [this.meetingTypeAr ?? ''],
      meetingAddress: [this.meetingAddress ?? ''],
      meetingAddressAr: [this.meetingAddressAr ?? ''],
      minutesOfMeeting: [this.minutesOfMeeting ?? ''],
      meetingInvitations: [this.meetingInvitations ?? ''],
      meetingLink: [this.meetingLink ?? ''],
      meetingDate: [this.meetingDate ?? ''],
      meetingDay: [this.meetingDay ?? ''],
      meetingTime: [this.meetingTime ?? ''],
    });

  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const requestNumberParam = this.route.snapshot.paramMap.get('requestNumber');
      if (requestNumberParam) {
        this.visitId = +requestNumberParam;
      } else {
        console.error('requestNumber parameter is missing or invalid');
        this.visitId = 0; // Or handle this case as needed
      }
      this.loadVisitData();
      this.generateTimeOptions();
    }
  }

  generateTimeOptions() {
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const formattedHour = hour.toString().padStart(2, '0');
        const formattedMinute = minute.toString().padStart(2, '0');
        this.timeOptions.push(`${formattedHour}:${formattedMinute}`);
      }
    }
  }
  loadVisitData() {
    if (this.visitId) {
      this.visitPresidentService.getRequestById(this.visitId).subscribe(
        data => {
          this.visit = data as VisitPresidentRequest;
          this.visitForm.patchValue(this.visit);

        },
        error => console.error('Error loading request:', error)
      );
    }
  }

  isFormInvalid(): boolean {
    if (!this.selectedStatus) {
      return true; // If no status is selected, the form is invalid
    }
    if (this.selectedStatus === 'Accepted') {
      if (!this.meetingDate || !this.meetingTime) {
        return true; // Meeting date and time are always required
      }
      if (this.meetingType === 'Online') {
        if (!this.EditedMeetingAddress || !this.emailInvitation.length || this.emailInvitation.some(email => !email)) {
          return true; // For online meetings, link and at least one valid email are required
        }
      }
    }
    if (this.selectedStatus === 'Completed' && !this.EditedMinutesOfMeeting) {
      return true;
    }
    return false;
  }

  updateRequestStatus() {
    if (this.visit && this.selectedStatus) {
      this.visit.requestStatus = this.selectedStatus;
      this.visit.requestStatusAr = this.selectedStatus;
    }

    if (this.visit?.requestStatus === 'Rejected') {
      this.visit.requestCloseDate = new Date().toString();
      // Save reject reason for later use
    }

    if (this.visit?.requestStatus === 'Accepted') {
      this.visit.meetingLink = this.EditedMeetingAddress ?? '';
      const emailInvitationList = this.emailInvitation.join(','); // Join email list into a string
      this.visit.meetingInvitations = emailInvitationList;
      this.saveEmailInvitation(emailInvitationList);
      // Save meeting address and email invitation for later use
    }

    if (this.visit?.requestStatus === 'Canceled') {
      this.visit.requestCloseDate = new Date().toString();
      // Handle cancel reasons
    }

    if (this.visit?.requestStatus === 'Completed') {
      this.visit.requestCloseDate = new Date().toString();
      this.visit.minutesOfMeeting = this.EditedMinutesOfMeeting ?? ''; // Update minutesOfMeeting
      // Save minutes of meeting for later use
    }

    const newRequest: VisitPresidentRequest = {
      requestType: this.visit?.requestType ?? '',
      requestTypeAr: this.visit?.requestTypeAr ?? '',
      requestStatus: this.visit?.requestStatus ?? '',
      requestStatusAr: this.visit?.requestStatusAr ?? '',
      requestCreateDate: this.visit?.requestCreateDate ?? '',
      requestCloseDate: this.visit?.requestCloseDate,
      requestSubject: this.visit?.requestSubject ?? "",
      requestMessage: this.visit?.requestMessage ?? "",
      requestFilePath: this.visit?.requestFilePath ?? "",
      //requestFile: this.visit?.requestFile ?? new File(),

      beneficiaryFirstName: this.visit?.beneficiaryFirstName ?? "",
      beneficiaryLastName: this.visit?.beneficiaryLastName ?? "",
      beneficiaryIdentityNumber: this.visit?.beneficiaryIdentityNumber ?? "",
      beneficiaryMobileNumber: this.visit?.beneficiaryMobileNumber ?? "",
      beneficiaryRegion: this.visit?.beneficiaryRegion ?? "",
      beneficiaryRegionAr: this.visit?.beneficiaryRegionAr ?? "",
      beneficiaryCity: this.visit?.beneficiaryCity ?? "",
      beneficiaryCityAr: this.visit?.beneficiaryCityAr ?? "",

      onBehalf: this.visit?.onBehalf ?? false,
      onBehalfIdentityNumber: this.visit?.onBehalfIdentityNumber ?? "",
      onBehalfMobileNumber: this.visit?.onBehalfMobileNumber ?? "",

      complainRelatedAuthorityName: this.visit?.complainRelatedAuthorityName ?? "",
      complainRelatedAuthorityNameAr: this.visit?.complainRelatedAuthorityNameAr ?? "",
      complainRelatedAuthorityComplaintNumber: this.visit?.complainRelatedAuthorityComplaintNumber ?? "",
      complainRelatedAuthorityMeetingHeld: this.visit?.complainRelatedAuthorityMeetingHeld ?? false,
      complainRelatedAuthorityPreferPresence: this.visit?.complainRelatedAuthorityPreferPresence ?? false,

      meetingType: this.visit?.meetingType ?? this.meetingType,
      meetingTypeAr: this.visit?.meetingTypeAr ?? this.meetingTypeAr,
      meetingAddress: this.visit?.meetingAddress ?? "Prince Muhammad Ibn Abd Al Aziz street, Al Olaya, Riyadh 12213",
      meetingAddressAr: this.visit?.meetingAddressAr ?? "شارع الأمير محمد بن عبد العزيز، العليا، الرياض 12213",
      minutesOfMeeting: this.visit?.minutesOfMeeting ?? "",
      meetingInvitations: this.visit?.meetingInvitations ?? "",
      meetingLink: this.visit?.meetingLink ?? "",
      meetingDate: this.meetingDate ?? "",
      meetingTime: this.meetingTime ?? "",
      meetingDay: this.meetingDay ?? "",
    };

    if (this.selectedStatus == "Under Review") {
      newRequest.requestStatus = "Under Review";
      newRequest.requestStatusAr = 'قيد المراجعة';
    } else if (this.selectedStatus == "Rejected - Lack of Jurisdiction") {
      newRequest.requestStatus = "Rejected - Lack of Jurisdiction";
      newRequest.requestStatusAr = 'مرفوض لعدم الاختصاص';
    } else if (this.selectedStatus == "Rejected - Requesting Information") {
      newRequest.requestStatus = "Rejected - Requesting Information";
      newRequest.requestStatusAr = 'مرفوض لطلب المزيد من المعلومات';
    } else if (this.selectedStatus == "Accepted") {
      newRequest.requestStatus = "Accepted";
      newRequest.requestStatusAr = 'مقبول';
    } else if (this.selectedStatus == "Completed") {
      newRequest.requestStatus = "Completed";
      newRequest.requestStatusAr = 'مكتمل';
    } else if (this.selectedStatus == "Canceled - Absence") {
      newRequest.requestStatus = "Canceled - Absence";
      newRequest.requestStatusAr = 'ملغي لعدم حضور المواطن';
    } else if (this.selectedStatus == "Canceled - Rescheduling") {
      newRequest.requestStatus = "Canceled - Rescheduling";
      newRequest.requestStatusAr = 'ملغي لإعادة الجدولة';
    }

    // console.log('Visit President Request:', JSON.stringify(this.visit, null, 2));
    console.log('Visit President NewRequest:', JSON.stringify(newRequest, null, 2));

    const visitPresidentRequest: VisitPresidentRequest = {
      ...this.visitForm.value,
    };

    this.visitPresidentService.updateVisitRequest(this.visitId ?? 0, newRequest)
      .subscribe({
        next: () => {
          this.sweetAlertService.success('Success', 'Your submission was successful.', 'OK')
            .then(() => {
              this.router.navigate(['/dashboard/visit-president']); // Navigate after the user confirms
            });
        },
        error: (error) => {
          console.error('Error updating request status:', error);
          // Handle error (e.g., show an error message to the user)
        }
      });
  }

  saveEmailInvitation(emailInvitationList: string) {
    // Handle saving email invitations separately, e.g., sending it to the backend
    console.log('Saving email invitations:', emailInvitationList);
    // You can call another service or API to save this list if needed
  }

  addEmailField() {
    this.emailInvitation.push(''); // Add a new empty email field
  }

  trackByIndex(index: number, obj: any): any {
    return index;
  }

  resetForm() {
    this.uId = 0;
    this.uRequest = {
      requestType: '',
      requestNumber: undefined,
      requestStatus: '',
      requestCreateDate: new Date().toString(),
      beneficiaryIdentityNumber: '',
      beneficiaryRegion: '',
      beneficiaryCity: '',
      beneficiaryMobileNumber: '',
      requestSubject: '',
      requestMessage: '',
      onBehalfIdentityNumber: '',
      onBehalfMobileNumber: '',
      requestFilePath: '',
      complainRelatedAuthorityName: '',
      complainRelatedAuthorityComplaintNumber: '',
      complainRelatedAuthorityMeetingHeld: false,
      complainRelatedAuthorityPreferPresence: false,
      requestCloseDate: undefined,
      beneficiaryFirstName: '',
      beneficiaryLastName: '',
      meetingType: '',
      meetingAddress: '',
      minutesOfMeeting: '',
      requestTypeAr: '',
      requestStatusAr: '',
      beneficiaryRegionAr: '',
      beneficiaryCityAr: '',
      onBehalf: false,
      complainRelatedAuthorityNameAr: '',
      meetingTypeAr: '',
      meetingAddressAr: '',
      meetingInvitations: '',
      meetingLink: ''
    };
  }

  @ViewChildren(FileDisplayComponent) fileDisplayComponents!: QueryList<FileDisplayComponent>;
  handleFileAction(event: { action: 'view' | 'download'; fileName: string }) {
    if (!this.visit || !this.visit.requestNumber) {
      console.error('Visit information is missing');
      return;
    }

    const filename = this.getFileName(this.visit.requestFilePath);
    this.visitPresidentService.downloadFile(this.visit.requestNumber, filename).subscribe(
      (blob) => {
        const url = window.URL.createObjectURL(blob);
        if (event.action === 'view') {
          const fileDisplayComponent = this.fileDisplayComponents.find(
            (c) => c.fileName === filename
          );
          if (fileDisplayComponent) {
            fileDisplayComponent.openInPopup(url);
          } else {
            window.open(url, '_blank');
          }
        } else if (event.action === 'download') {
          this.downloadBlob(blob, filename);
        }
      },
      (error) => {
        console.error('Failed to process file', error);
        // Implement error handling (e.g., show a toast message)
      }
    );
  }

  public getFileName(filePath: string | undefined): string {
    if (!filePath) return '';
    return filePath.split('/').pop() || '';
  }

  private downloadBlob(blob: Blob, fileName: string) {
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(link.href);
  }

  onMeetingDateChange(date: string) {
    if (date) {
      const dayOfWeek = new Date(date).getDay();
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      this.meetingDay = days[dayOfWeek];
    } else {
      this.meetingDay = '';
    }
  }

  addEmail() {
    if (this.newEmail && this.newEmail.trim() !== '' && this.emailInvitation.indexOf(this.newEmail.trim()) === -1) {
      this.emailInvitation.push(this.newEmail.trim());
      this.newEmail = '';
    }
  }

  removeEmail(index: number) {
    this.emailInvitation.splice(index, 1);
  }
}
