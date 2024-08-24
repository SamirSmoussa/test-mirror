export interface Contract { // CreateContractDto
    id: number;
    otherParty: string; // الطرف الآخر
    contractType: ContractType; // نوع العقد
    currentStatus: ContractStatus; // الوضع الحالي للعقد
    duration?: number; // مدة العقد
    annualPriceRate?: number; // معدل السعر السنوي
    contractedQuantity?: number; // الكمية المتعاقد عليها
    notes?: string; // ملاحظات
    contractFile?: File; // ملف العقد (actual file for upload)
    // licenseRequestId: number;
}

export interface ContractDto {
    id: number;
    otherParty: string; // الطرف الآخر
    contractType: ContractType; // نوع العقد
    currentStatus: ContractStatus; // الوضع الحالي للعقد
    duration?: number; // مدة العقد
    annualPriceRate?: number; // معدل السعر السنوي
    contractedQuantity?: number; // الكمية المتعاقد عليها
    notes?: string; // ملاحظات
    contractFile?: string; // ملف العقد (file path)
    licenseRequestId: number;
}

export enum ContractType {
    Wholesale = 1,
    Retail,
    Other
}

export enum ContractStatus {
    UnderExecution = 1,
    Negotiation,
    Other
}