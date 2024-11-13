export interface OpenDataRequest {

    entityName?: string;
    entityType?: string;

    applicantName?: string;
    identityNumber?: string;
    mobileNumber?: string;
    email?: string;

    requestImportance?: string;
    dataDescription?: string;
    importanceClarifications?: string;
    dataPurpose?: string;

    sharedInfoAgreementsCheck?: boolean;
    personalDataCheck?: boolean;
    entityDataOfficeCheck?: boolean;
    entityLegalJustificationCheck?: boolean;
}