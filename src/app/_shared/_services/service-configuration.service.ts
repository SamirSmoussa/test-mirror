import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServiceConfigurationService {

  private readonly services: ServiceConfig[] = [
    {
      id: 1,
      serviceUrl: '/services/request-service/escalate-complaints',
      detailsUrl: '/services/escalate-complaints-request',
      hasRating: true,
      nameEn: 'Escalate Complaints Service',
      nameAr: 'خدمة تصعيد الشكاوى'
    },
    {
      id: 2,
      serviceUrl: '/services/service-calculator/water-bill-calculator',
      detailsUrl: null,
      hasRating: true,
      nameEn: 'Water Bill Calculator',
      nameAr: 'حاسبة فاتورة المياه'
    },
    {
      id: 3,
      serviceUrl: '/services/request-service/inquiry-complaints',
      detailsUrl: '/services/inquiry-complaints',
      hasRating: true,
      nameEn: 'Inquiry Complaints Service',
      nameAr: 'خدمة الاستعلام عن الشكوى'
    },
    {
      id: 4,
      serviceUrl: '/services/request-service/submit-citizens-violation-report',
      detailsUrl: '/services/submit-citizens-violation-report',
      hasRating: true,
      nameEn: 'Submit Citizens Violation Report',
      nameAr: 'خدمة تقديم البلاغات'
    },
    {
      id: 5,
      serviceUrl: '/services/request-service/inquiry-citizens-violation-report',
      detailsUrl: '/services/inquiry-citizens-violation-report',
      hasRating: true,
      nameEn: 'Inquiry Citizens Violation Report',
      nameAr: 'خدمة الاستعلام عن بلاغ'
    },
    {
      id: 6,
      serviceUrl: '/request-service/request-non-networked-water-license',
      detailsUrl: '/services/request-non-networked-water-license',
      hasRating: true,
      nameEn: 'Request Non-Networked Water License',
      nameAr: 'طلب ترخيص خدمات المياه اللاشبكية (صهريج)'
    },
    {
      id: 7,
      serviceUrl: '/services/request-service/request-saudi-water-quality-index/sawqi',
      detailsUrl: '/services/request-service/request-saudi-water-quality-index',
      hasRating: true,
      nameEn: 'Saudi Water Quality Index Service',
      nameAr: 'خدمة مؤشر جودة المياه السعودي'
    },
    {
      id: 8,
      serviceUrl: '/services/request-service/request-transaction-inquiry/transaction-inquiry',
      detailsUrl: '/services/request-service/request-transaction-inquiry',
      hasRating: false,
      nameEn: 'Transaction Inquiry',
      nameAr: 'الاستعلام عن المعاملات'
    },
    {
      id: 9,
      serviceUrl: '/services/organization-support-entity-representation-eservice',
      detailsUrl: null,
      hasRating: false,
      nameEn: 'Organization Support Request',
      nameAr: 'طلب الدعم التنظيمي'
    },
    {
      id: 10,
      serviceUrl: '/communication-channels',
      detailsUrl: null,
      hasRating: true,
      nameEn: 'Communication channels',
      nameAr: 'قنوات التواصل'
    },
    {
      id: 11,
      serviceUrl: '/request-visit/visit-president',
      detailsUrl: '/request-visit',
      hasRating: true,
      nameEn: 'Visit President',
      nameAr: 'تواصل مع معالي الهيئة'
    },
    {
      id: 12,
      serviceUrl: '/request-visit/elm-visit-president',
      detailsUrl: null,
      hasRating: true,
      nameEn: 'Visit President - Elm',
      nameAr: 'تواصل مع معالي الهيئة - علم'
    },
    {
      id: 13,
      serviceUrl: '/services/request-service/elm-complaint-escalation',
      detailsUrl: null,
      hasRating: true,
      nameEn: 'Escalate Complaints Service - Elm',
      nameAr: 'خدمة تصعيد الشكاوى - علم'
    },
    {
      id: 14,
      serviceUrl: '/open-data-request',
      detailsUrl: null,
      hasRating: true,
      nameEn: 'Open Data Request',
      nameAr: 'طلب مشاركة البيانات'
    },
    {
      id: 15,
      serviceUrl: '/request-open-data',
      detailsUrl: null,
      hasRating: true,
      nameEn: 'Open Data Request',
      nameAr: 'طلب مشاركة البيانات'
    },
    {
      id: 16,
      serviceUrl: '/public-data-request',
      detailsUrl: null,
      hasRating: true,
      nameEn: 'Public Data Request',
      nameAr: 'طلب بيانات عامة'
    },
    {
      id: 17,
      serviceUrl: '/services/request-service/submit-citizens-violation-report2',
      detailsUrl: null,
      hasRating: true,
      nameEn: 'Submit Citizens Violation Report',
      nameAr: 'خدمة تقديم البلاغات'
    },
    {
      id: 18,
      serviceUrl: '/services/request-service/request-coop-training-program/coop-training',
      detailsUrl: '/services/request-service/request-coop-training-program',
      hasRating: true,
      nameEn: 'Apply for Cooperative Training',
      nameAr: 'التقديم على التدريب التعاوني'
    },
  ];

  constructor() { }

  /**
   * Check if the current URL is a service page (either service or details URL)
   */
  isServicePage(currentUrl: string): boolean {
    return this.getServiceByUrl(currentUrl) !== null;
  }

  /**
   * Check if the current URL is a service page that has rating enabled
   */
  isServicePageWithRating(currentUrl: string): boolean {
    const service = this.getServiceByUrl(currentUrl);
    return service ? service.hasRating : false;
  }

  /**
   * Check if the current URL is specifically a service details page (not the service itself)
   */
  isServiceDetails(currentUrl: string): boolean {
    return this.services.some(service =>
      service.detailsUrl && this.urlMatchesExact(currentUrl, service.detailsUrl)
    );
  }

  /**
   * Get service configuration by URL (checks serviceUrl first, then detailsUrl)
   */
  getServiceByUrl(currentUrl: string): ServiceConfig | null {
    // STEP 1: First check if current URL matches any serviceUrl (exact match)
    let matchedService = this.services.find(service =>
      this.urlMatchesExact(currentUrl, service.serviceUrl)
    );

    // STEP 2: If no serviceUrl match, then check detailsUrl
    if (!matchedService) {
      matchedService = this.services.find(service =>
        service.detailsUrl && this.urlMatchesExact(currentUrl, service.detailsUrl)
      );
    }

    return matchedService || null;
  }

  /**
   * Get the service URL for rating API (if on details page, return serviceUrl)
   */
  getRatingUrl(currentUrl: string): string | null {
    const service = this.getServiceByUrl(currentUrl);
    return service ? service.serviceUrl : null;
  }

  /**
   * Get all services
   */
  getAllServices(): ServiceConfig[] {
    return [...this.services]; // Return a copy to prevent external modification
  }

  /**
   * Get all services with rating enabled
   */
  getServicesWithRating(): ServiceConfig[] {
    return this.services.filter(service => service.hasRating);
  }

  /**
   * Helper method to match URLs (handles both relative and absolute URLs)
   */
  private urlMatches(currentUrl: string, configUrl: string): boolean {
    // Remove protocol and domain for comparison
    const normalizeUrl = (url: string): string => {
      return url.replace(/^https?:\/\/[^\/]+/, '').toLowerCase();
    };

    const normalizedCurrent = normalizeUrl(currentUrl);
    const normalizedConfig = normalizeUrl(configUrl);

    // Check exact match or if current URL starts with config URL
    return normalizedCurrent === normalizedConfig ||
      normalizedCurrent.startsWith(normalizedConfig);
  }

  /**
   * Helper method for exact URL matching only (no startsWith)
   */
  private urlMatchesExact(currentUrl: string, configUrl: string): boolean {
    // Remove protocol and domain for comparison
    const normalizeUrl = (url: string): string => {
      return url.replace(/^https?:\/\/[^\/]+/, '').toLowerCase();
    };

    const normalizedCurrent = normalizeUrl(currentUrl);
    const normalizedConfig = normalizeUrl(configUrl);

    // Only exact match, no startsWith
    return normalizedCurrent === normalizedConfig;
  }
}

export interface ServiceConfig {
  id: number;
  serviceUrl: string;           // The actual service URL (for rating API)
  detailsUrl: string | null;    // The details/info page URL (nullable)
  hasRating: boolean;           // Whether this service supports ratings
  nameEn: string;               // Service name in English
  nameAr: string;               // Service name in Arabic
}