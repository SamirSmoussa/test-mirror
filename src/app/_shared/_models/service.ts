export interface Service {
  id: number;
  category: string;
  serviceTitle: string;
  serviceTitleAr: string;
  serviceDescription: string;
  serviceDescriptionAr: string;
  imgSrc: string;
  serviceGuideAr: string | undefined;
  serviceGuideEn: string | undefined;
  serviceType: string;
  serviceTypeAr: string;
  beneficiaries: string;
  beneficiariesAr: string;
  applicationMethod: string;
  applicationMethodAr: string;
  duration: string;
  durationAr: string;
  concernedParties: string;
  concernedPartiesAr: string;
  contactEmail: string;
  contactNumber: string;
  serviceLink: string;
  slug: string;
  requirements: [
    {
      id: number;
      requirement: string;
      requirementAr: string;
      hasAttachment: string | undefined;
      attachmentNames: string[] | undefined;
      attachmentNamesAr: string[] | undefined;
      attachmentLinks: string[] | undefined;
      attachmentLinksAr: string[] | undefined;
    }
  ];
  policies: [
    {
      id: number;
      policy: string;
      policyAr: string;
    }
  ];
  steps: [
    {
      id: number;
      descriptionEn: string;
      descriptionAr: string;
    }
  ];
  isExternalUrl?: boolean;
}
