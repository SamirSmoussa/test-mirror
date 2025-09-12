export interface Service {
  id: number;
  category: string;
  serviceTitle: string;
  serviceTitleAr: string;
  serviceDescription: string;
  serviceDescriptionAr: string;
  imgSrc: string;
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
      attachmentLink: string | undefined;
      attachmentLinkAr: string | undefined;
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
}
