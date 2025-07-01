export interface Requirement {
    id: number;
    requirement: string;
    requirementAr: string;
  }

export interface EServicesItem {
    'Category': string;
    'Service Title Arabic': string;
    'Service Title English': string;
    'Service Description English': string;
    'Service Description Arabic': string;
    'Service Type English': string;
    'Service Type Arabic': string;
    'Beneficiaries English': string[];
    'Beneficiaries Arabic': string[];
    'Application Method English': string;
    'Application Method Arabic': string;
    'Duration English': string;
    'Duration Arabic': string;
    'Concerned Parties English': string;
    'Concerned Parties Arabic': string;
    'Contact Email': string;
    'Contact Number': string;
    'Url English': string;
    'Url Arabic': string;
  }
  
  export class EServicesData {
    async getAllEServices(): Promise<any[]> {
      const temp = await fetch(
        'https://e-services-swa-api.atit.sa/api/eservicesexternal'
      ).then((res) => res.json());
      return temp;
    }
  }
  