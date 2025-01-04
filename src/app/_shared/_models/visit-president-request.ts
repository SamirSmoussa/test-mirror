export interface VisitPresidentRequest {
  requestNumber?: number;
  requestType?: string;
  // requestTypeAr?: string;
  requestStatus?: string;
  // requestStatusAr?: string;
  // requestCreateDate?: string;
  // requestCloseDate?: string;
  requestSubject?: string;
  requestMessage?: string;
  requestFilePath?: string;
  requestFile?: File;

  beneficiaryFirstName?: string;
  beneficiaryLastName?: string;
  beneficiaryIdentityNumber?: string;
  beneficiaryMobileNumber?: string;
  beneficiaryRegion?: string;
  // beneficiaryRegionAr?: string;
  beneficiaryCity?: string;
  // beneficiaryCityAr?: string;

  onBehalf?: boolean;
  onBehalfIdentityNumber?: string;
  onBehalfMobileNumber?: string;

  complainRelatedAuthorityName?: string;
  // complainRelatedAuthorityNameAr?: string;
  complainRelatedAuthorityComplaintNumber?: string;
  complainRelatedAuthorityMeetingHeld?: boolean;
  // complainRelatedAuthorityMeetingHeldAr?: boolean;
  complainRelatedAuthorityPreferPresence?: boolean;
  // complainRelatedAuthorityPreferPresenceAr?: boolean;

  meetingType?: string;
  // meetingTypeAr?: string;
  meetingAddress?: string;
  // meetingAddressAr?: string;
  minutesOfMeeting?: string;
  meetingInvitations?: string;
  meetingLink?: string;

  complaintId?: number;
}
