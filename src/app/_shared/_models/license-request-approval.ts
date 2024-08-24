export interface LicenseRequestApproval {
    licenseRequestId: number;
    statusId: number;
    actionId: number;
    comment?: string | null;
    licenseStartDate?: Date | null;
}
