export interface LicenseRequestStatusHistoryDto {
    id: number;
    licenseRequestId?: number;
    licenseRequestName?: string;
    licenseRequestNameAr?: string;
    statusId?: number;
    statusName?: string;
    statusNameAr?: string;
    actionId?: number;
    comment?: string;
    actionAt: Date;
    actionByUserId: number;
    userFullName?: string;
    userFullNameAr?: string;
  }