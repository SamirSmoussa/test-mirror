import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { PaginationComponent } from '../../_shared/components/pagination/pagination.component';
import { HasRoleDirective } from '../../_shared/directives/has-role.directive';
import { DashboardCardSmallComponent } from "../../_shared/components/dashboard-card-small/dashboard-card-small.component";
import { VisitPresidentRequest } from '../../_shared/_models/visit-president-request';
import { VisitPresidentService } from '../../_shared/_services/visit-president.service';

@Component({
  selector: 'app-visit-president',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PaginationComponent, DashboardCardComponent, HasRoleDirective, DashboardCardSmallComponent],
  templateUrl: './visit-president.component.html',
  styleUrls: ['./visit-president.component.scss'],

})

export class VisitPresidentComponent implements OnInit {

  isBrowser: boolean = inject(PLATFORM_ID) === 'browser';
  en = $localize`:@@en:en`;
  uId: number | 0 = 0;

  uRequest: VisitPresidentRequest = {
    requestType: '',
    requestTypeAr: '',
    requestNumber: undefined,
    requestStatus: '',
    requestStatusAr: '',
    requestCreateDate: '',
    requestCloseDate: new Date().toString(),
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

  requests: VisitPresidentRequest[] = [];
  filteredRequests: VisitPresidentRequest[] = [];

  newRequest: VisitPresidentRequest = {
    requestSubject: 'AAA',
    requestMessage: 'AAA',
    beneficiaryFirstName: 'DDD',
    beneficiaryLastName: 'FFF',
    beneficiaryIdentityNumber: "121212",
    beneficiaryMobileNumber: "9890890"
  };

  filterType: string | null = null;
  filterStatus: string | null = null;
  searchTerm: string = '';
  selectedStatus: string = '';
  selectedCardId: string = '';

  statusCounts = {
    new: 0,
    underReview: 0,
    accepted: 0,
    closed: 0,
    total: 0
  };

  constructor(private visitPresidentService: VisitPresidentService) { }

  ngOnInit() {
    this.loadAllRequests();
    this.setFilterType('');
  }

  loadAllRequests() {
    this.visitPresidentService.getAllRequests().subscribe(
      data => {
        this.requests = data as VisitPresidentRequest[];
        this.applyFilters();
        this.countRequestStatuses();
      },
      error => console.error('Error loading requests:', error)
    );
  }

  onRequestTypeChange() {
    if (this.newRequest.requestType === 'Suggestion') {
      this.newRequest.complainRelatedAuthorityName = '';
      this.newRequest.complainRelatedAuthorityComplaintNumber = '';
      this.newRequest.complainRelatedAuthorityMeetingHeld = false;
      this.newRequest.complainRelatedAuthorityPreferPresence = false;
    }
  }

  addNewRequest() {
    const newRequestTemp: VisitPresidentRequest = {
      requestType: "Complaint",
      requestTypeAr: "شكوى",
      requestStatus: "New",
      requestStatusAr: "جديد",
      requestSubject: "New service inquiry",
      requestMessage: "I would like to inquire about your new services",
      requestFilePath: "/files/path/new_request.pdf",
      beneficiaryFirstName: "Jane",
      beneficiaryLastName: "Smith",
      beneficiaryIdentityNumber: "987654321",
      beneficiaryMobileNumber: "555987654",
      beneficiaryRegion: "Eastern Region",
      beneficiaryRegionAr: "المنطقة الشرقية",
      beneficiaryCity: "Coastal City",
      beneficiaryCityAr: "المدينة الساحلية",
      onBehalf: false,
      complainRelatedAuthorityName: "New Authority Name",
      complainRelatedAuthorityNameAr: "اسم السلطة الجديدة",
      complainRelatedAuthorityMeetingHeld: false,
      complainRelatedAuthorityPreferPresence: true,
      complainRelatedAuthorityComplaintNumber: "67890",
      meetingType: "In-person",
      meetingTypeAr: "شخصيا",
      meetingAddress: "456 New St, New City",
      meetingAddressAr: "العنوان الجديد باللغة العربية",
      minutesOfMeeting: "Discussed new service options",
      meetingInvitations: "jane@example.com",
      meetingLink: "http://new.meeting.link"
    };

    console.log(newRequestTemp);

    this.visitPresidentService.addNewRequest(newRequestTemp).subscribe(
      response => {
        console.log('Request created successfully:', response);
        // Handle success (e.g., show a success message, reset form, etc.)
      },
      error => {
        console.error('Error creating request:', error);
        // Handle error (e.g., show error message to user)
      }
    );
  }


  // initializeUpdateRequest(id: number) {
  //   const request = this.requests.find(r => r.requestNumber === id);
  //   if (request) {
  //     this.uRequest = { ...request };
  //   } else {
  //     this.uRequest = {
  //       requestType: '',
  //       requestNumber: 0,
  //       requestStatus: '',
  //       requestCreateDate: new Date(),
  //       beneficiaryIdentityNumber: 0,
  //       beneficiaryRegion: '',
  //       beneficiaryCity: '',
  //       beneficiaryMobileNumber: 0,
  //       requestSubject: '',
  //       requestMessage: '',
  //       onBehalfIdentityNumber: 0,
  //       onBehalfMobileNumber: 0,
  //       requestFiles: '',
  //       complainRelatedAuthorityName: '',
  //       complainRelatedAuthorityComplaintNumber: 0,
  //       complainRelatedAuthorityMeetingHeld: false,
  //       complainRelatedAuthorityPreferPresence: false,
  //       requestCloseDate: new Date(),
  //       beneficiaryFirstName: '',
  //       beneficiaryLastName: '',
  //       meetingType: '',
  //       meetingAddress: '',
  //       minutesOfMeeting: ''
  //     };
  //   }
  // }

  // updateRequestStatus() {
  //   if (this.uRequest) {
  //     this.visitPresidentService.updateVisitRequest(this.uRequest.requestNumber, this.uRequest)
  //       .subscribe({
  //         next: () => {
  //           console.log('Request status updated successfully');
  //           // Update the request in the local array
  //           const index = this.requests.findIndex(r => r.requestNumber === this.uRequest.requestNumber);
  //           if (index !== -1) {
  //             this.requests[index] = this.uRequest;
  //           }
  //           // Reset form
  //           this.uId = 0;
  //           this.uRequest = {
  //             requestType: '',
  //             requestNumber: 0,
  //             requestStatus: '',
  //             requestCreateDate: new Date(),
  //             beneficiaryIdentityNumber: 0,
  //             beneficiaryRegion: '',
  //             beneficiaryCity: '',
  //             beneficiaryMobileNumber: 0,
  //             requestSubject: '',
  //             requestMessage: '',
  //             onBehalfIdentityNumber: 0,
  //             onBehalfMobileNumber: 0,
  //             requestFiles: '',
  //             complainRelatedAuthorityName: '',
  //             complainRelatedAuthorityComplaintNumber: 0,
  //             complainRelatedAuthorityMeetingHeld: false,
  //             complainRelatedAuthorityPreferPresence: false,
  //             requestCloseDate: new Date(),
  //             beneficiaryFirstName: '',
  //             beneficiaryLastName: '',
  //             meetingType: '',
  //             meetingAddress: '',
  //             minutesOfMeeting: ''
  //           };
  //           // Optionally, refresh the list or apply filters
  //           this.applyFilters();
  //         },
  //         error: (error) => {
  //           console.error('Error updating request status:', error);
  //           // Handle error (e.g., show an error message to the user)
  //         }
  //       });
  //   }
  // }

  // deleteRequest(id: number) {
  //   this.visitPresidentService.deleteRequest(id).subscribe(
  //     () => {
  //       console.log('Request deleted');
  //       this.requests = this.requests.filter(r => r.requestNumber !== id);
  //       this.applyFilters();
  //     },
  //     error => console.error('Error deleting request:', error)
  //   );
  // }

  setFilterType(type: string) {
    this.filterType = type;
    this.applyFilters();
  }

  setFilterStatus(status: string) {
    this.selectedStatus = status;
    this.filterStatus = status;

    if (this.selectedStatus == this.selectedCardId) {
      console.log(this.selectedStatus + " == " + this.filterStatus)
    }
    this.applyFilters();
  }

  applyFilters() {
    const closedStatuses = [
      'Rejected - Lack of Jurisdiction',
      'مرفوض لعدم الاختصاص',
      'Rejected - Requesting Information',
      'مرفوض لطلب المزيد من المعلومات',
      'Completed',
      'مكتملة',
      'Canceled - Absence',
      'ملغي لعدم حضور المواطن',
      'Canceled - Rescheduling',
      'ملغي لإعادة الجدولة'
    ];

    this.filteredRequests = this.requests.filter(request => {
      let typeMatch = !this.filterType ||
        request.requestType?.toLowerCase() === this.filterType.toLowerCase() ||
        request.requestTypeAr?.toLowerCase() === this.filterType.toLowerCase() ||
        this.translateRequestType(request.requestType ?? '').includes(this.filterType.toLowerCase());

      let statusMatch = !this.filterStatus || (() => {
        const lowerFilterStatus = this.filterStatus.toLowerCase();
        switch (lowerFilterStatus) {
          case 'closed':
            return closedStatuses.includes(request.requestStatus ?? '') || closedStatuses.includes(request.requestStatusAr ?? '');
          default:
            return request.requestStatus?.toLowerCase() === lowerFilterStatus ||
              request.requestStatusAr?.toLowerCase() === lowerFilterStatus ||
              this.translateRequestStatus(request.requestStatus ?? '').includes(lowerFilterStatus);
        }
      })();

      let searchTermMatch = this.searchTerm === '' || [
        request.requestType,
        request.requestTypeAr,
        request.requestNumber?.toString(),
        request.requestStatus,
        request.requestStatusAr,
        request.requestCreateDate,
        request.requestCloseDate,
        request.requestSubject,
        request.requestMessage,
        request.requestFilePath,
        request.beneficiaryFirstName,
        request.beneficiaryLastName,
        request.beneficiaryIdentityNumber,
        request.beneficiaryMobileNumber,
        request.beneficiaryRegion,
        request.beneficiaryRegionAr,
        request.beneficiaryCity,
        request.beneficiaryCityAr,
        request.onBehalfIdentityNumber,
        request.onBehalfMobileNumber,
        request.complainRelatedAuthorityName,
        request.complainRelatedAuthorityNameAr,
        request.complainRelatedAuthorityComplaintNumber,
        request.meetingType,
        request.meetingTypeAr,
        request.meetingAddress,
        request.meetingAddressAr,
        request.minutesOfMeeting,
        request.meetingInvitations,
        request.meetingLink,
        request.meetingDate,
        request.meetingTime,
        request.meetingDay
      ].some(field =>
        field?.toString().toLowerCase().includes(this.searchTerm.toLowerCase())
      ) ||
        (request.onBehalf ? 'yes' : 'no').includes(this.searchTerm.toLowerCase()) ||
        (request.complainRelatedAuthorityMeetingHeld ? 'yes' : 'no').includes(this.searchTerm.toLowerCase()) ||
        (request.complainRelatedAuthorityPreferPresence ? 'yes' : 'no').includes(this.searchTerm.toLowerCase());

      return typeMatch && statusMatch && searchTermMatch;
    });
  }

  setSelectedCard(cardId: string) {
    this.selectedCardId = cardId;
  }

  countRequestStatuses() {
    // Reset counts
    this.statusCounts = {
      new: 0,
      underReview: 0,
      accepted: 0,
      closed: 0,
      total: 0
    };
    this.requests.forEach(request => {
      const status = request.requestStatus?.toLowerCase().trim();
      this.statusCounts.total++;

      switch (status) {
        case 'new':
        case 'جديدة':
          this.statusCounts.new++;
          break;
        case 'under review':
        case 'قيد المراجعة':
          this.statusCounts.underReview++;
          break;
        case 'accepted':
        case 'مقبول':
          this.statusCounts.accepted++;
          break;
        case 'completed':
        case 'مكتملة':
        case 'rejected':
        case 'مرفوضة':
        case 'rejected - lack of jurisdiction':
        case 'مرفوض لعدم الاختصاص':
        case 'rejected - requesting information':
        case 'مرفوض لطلب المزيد من المعلومات':
        case 'canceled':
        case 'ملغية':
        case 'canceled - absence':
        case 'ملغي لعدم حضور المواطن':
        case 'canceled - rescheduling':
        case 'ملغي لإعادة الجدولة':
          this.statusCounts.closed++;
          break;
        default:
          console.warn(`Unhandled request status: ${request.requestStatus}`);
      }
    });
  }

  translateRequestType(requestType: string): string {
    switch (requestType.toLowerCase()) {
      case 'complaint':
        return 'شكوى';
      case 'suggestion':
        return 'ملاحظات';
      // Add more translations as needed
      default:
        return requestType; // Fallback to the original if no translation is found
    }
  }

  translateRequestStatus(requestStatus: string): string {
    switch (requestStatus.toLowerCase()) {
      case 'new':
        return 'جديدة';
      case 'under review':
        return 'قيد المراجعة';
      case 'accepted':
        return 'مقبول';
      case 'rejected - lack of jurisdiction':
        return 'مرفوض لعدم الاختصاص';
      case 'rejected - requesting information':
        return 'مرفوض لطلب المزيد من المعلومات';
      case 'completed':
        return 'مكتملة';
      case 'canceled - absence':
        return 'ملغي لعدم حضور المواطن';
      case 'canceled - rescheduling':
        return 'ملغي لإعادة الجدولة';
      // Add more translations as needed
      default:
        return requestStatus; // Fallback to the original if no translation is found
    }
  }
}

