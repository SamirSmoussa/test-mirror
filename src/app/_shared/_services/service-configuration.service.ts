// This service is used to manage configuration for all application services.
// external services (same domain, uses full URL rating API) and
// Internal services (different domain, uses slug-based rating API).
// Service details page  has evaluation and rating sections, and
// Service page has rating section only.
//
// Key responsibilities:
// - Match URLs to service configurations
// - Determine which services support ratings and how to query them
// - Convert between service URLs and details URLs
// - Differentiate between internal/external services
//
// Usage examples:
// - Check if current page is a service: isServicePageWithRating(url)
// - Get service config: getServiceByUrl(url)
// - Get rating URL: getRatingUrl(url)
// - Get slug for internal services: service.isInternal ? service.slug : undefined
//
// Service types:
// - External: Same domain, has serviceUrl, uses full URL for ratings
// - Internal: Different domain, serviceUrl is null, has slug, uses slug for ratings
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServiceConfigurationService {
  private readonly services: ServiceConfig[] = [
    {
      id: 1,
      serviceUrl: '/services/request-service/escalate-complaints',
      detailsUrl: '/services/escalate-complaints-request',
      isInternal: false,
      hasRating: true,
      nameEn: 'Escalate Complaints Service',
      nameAr: 'خدمة تصعيد الشكاوى',
    },
    {
      id: 2,
      serviceUrl: '/services/service-calculator/water-bill-calculator',
      detailsUrl: null,
      isInternal: false,
      hasRating: true,
      nameEn: 'Water Bill Calculator',
      nameAr: 'حاسبة فاتورة المياه',
    },
    {
      id: 3,
      serviceUrl: '/services/request-service/inquiry-complaints',
      detailsUrl: '/services/inquiry-complaints',
      isInternal: false,
      hasRating: true,
      nameEn: 'Inquiry Complaints Service',
      nameAr: 'خدمة الاستعلام عن الشكوى',
    },
    {
      id: 4,
      serviceUrl: '/services/request-service/submit-citizens-violation-report',
      detailsUrl: '/services/submit-citizens-violation-report',
      isInternal: false,
      hasRating: true,
      nameEn: 'Submit Citizens Violation Report',
      nameAr: 'خدمة تقديم البلاغات',
    },
    {
      id: 5,
      serviceUrl: '/services/request-service/inquiry-citizens-violation-report',
      detailsUrl: '/services/inquiry-citizens-violation-report',
      isInternal: false,
      hasRating: true,
      nameEn: 'Inquiry Citizens Violation Report',
      nameAr: 'خدمة الاستعلام عن بلاغ',
    },
    {
      id: 6,
      serviceUrl: '/request-service/request-non-networked-water-license',
      detailsUrl: '/services/request-non-networked-water-license',
      isInternal: false,
      hasRating: true,
      nameEn: 'Request Non-Networked Water License',
      nameAr: 'طلب ترخيص خدمات المياه اللاشبكية (صهريج)',
    },
    {
      id: 7,
      serviceUrl:
        '/services/request-service/request-saudi-water-quality-index/sawqi',
      detailsUrl: '/services/request-service/request-saudi-water-quality-index',
      isInternal: false,
      hasRating: true,
      nameEn: 'Saudi Water Quality Index Service',
      nameAr: 'خدمة مؤشر جودة المياه السعودي',
    },
    {
      id: 8,
      serviceUrl:
        '/services/request-service/request-transaction-inquiry/transaction-inquiry',
      detailsUrl: '/services/request-service/request-transaction-inquiry',
      isInternal: false,
      hasRating: false,
      nameEn: 'Transaction Inquiry',
      nameAr: 'الاستعلام عن المعاملات',
    },
    {
      id: 9,
      serviceUrl:
        '/services/organization-support-entity-representation-eservice',
      detailsUrl: null,
      isInternal: false,
      hasRating: false,
      nameEn: 'Organization Support Request',
      nameAr: 'طلب الدعم التنظيمي',
    },
    {
      id: 10,
      serviceUrl: '/communication-channels',
      detailsUrl: null,
      isInternal: false,
      hasRating: true,
      nameEn: 'Communication channels',
      nameAr: 'قنوات التواصل',
    },
    {
      id: 11,
      serviceUrl: '/request-visit/visit-president',
      detailsUrl: '/request-visit',
      isInternal: false,
      hasRating: true,
      nameEn: 'Visit President',
      nameAr: 'تواصل مع معالي الهيئة',
    },
    {
      id: 12,
      serviceUrl: '/request-visit/elm-visit-president',
      detailsUrl: null,
      isInternal: false,
      hasRating: true,
      nameEn: 'Visit President - Elm',
      nameAr: 'تواصل مع معالي الهيئة - علم',
    },
    {
      id: 13,
      serviceUrl: '/services/request-service/elm-complaint-escalation',
      detailsUrl: null,
      isInternal: false,
      hasRating: true,
      nameEn: 'Escalate Complaints Service - Elm',
      nameAr: 'خدمة تصعيد الشكاوى - علم',
    },
    {
      id: 14,
      serviceUrl: '/open-data-request',
      detailsUrl: null,
      isInternal: false,
      hasRating: true,
      nameEn: 'Open Data Request',
      nameAr: 'طلب مشاركة البيانات',
    },
    {
      id: 15,
      serviceUrl: '/request-open-data',
      detailsUrl: null,
      isInternal: false,
      hasRating: true,
      nameEn: 'Open Data Request',
      nameAr: 'طلب مشاركة البيانات',
    },
    {
      id: 16,
      serviceUrl: '/public-data-request',
      detailsUrl: null,
      isInternal: false,
      hasRating: true,
      nameEn: 'Public Data Request',
      nameAr: 'طلب بيانات عامة',
    },
    {
      id: 17,
      serviceUrl: '/services/request-service/submit-citizens-violation-report2',
      detailsUrl: null,
      isInternal: false,
      hasRating: true,
      nameEn: 'Submit Citizens Violation Report',
      nameAr: 'خدمة تقديم البلاغات',
    },
    {
      id: 18,
      serviceUrl:
        '/services/request-service/request-coop-training-program/coop-training',
      detailsUrl: '/services/request-service/request-coop-training-program',
      isInternal: false,
      hasRating: true,
      nameEn: 'Apply for Cooperative Training',
      nameAr: 'التقديم على التدريب التعاوني',
    },
    {
      id: 19,
      serviceUrl: null,
      detailsUrl: '/services/desalinated-water-eservice',
      isInternal: true,
      slug: 'desalinated-water-eservice',
      hasRating: true,
      nameEn: 'Production of Desalinated Water',
      nameAr: 'إنتاج المياه المحلاة',
    },
    {
      id: 20,
      serviceUrl: null,
      detailsUrl: '/services/purified-water-eservice',
      isInternal: true,
      slug: 'purified-water-eservice',
      hasRating: true,
      nameEn: 'Production of Purified Water',
      nameAr: 'إنتاج المياه المنقاة',
    },
    {
      id: 21,
      serviceUrl: null,
      detailsUrl: '/services/transport-purified-water-service',
      isInternal: true,
      slug: 'transport-purified-water-service',
      hasRating: true,
      nameEn: 'Transport of Desalinated and Purified Water',
      nameAr: 'نقل المياه المحلاة و المنقاة',
    },
    {
      id: 22,
      serviceUrl: null,
      detailsUrl: '/services/water-storage-eservice',
      isInternal: true,
      slug: 'water-storage-eservice',
      hasRating: true,
      nameEn: 'Strategic Water Storage',
      nameAr: 'الخزن الإستراتيجي',
    },
    {
      id: 23,
      serviceUrl: null,
      detailsUrl: '/services/water-retail-eservice',
      isInternal: true,
      slug: 'water-retail-eservice',
      hasRating: true,
      nameEn: 'Distribution of Desalinated and Purified Water',
      nameAr: 'توزيع المياه المحلاة والمنقاة',
    },
    {
      id: 24,
      serviceUrl: null,
      detailsUrl: '/services/sewage-wastewater-eservice',
      isInternal: true,
      slug: 'sewage-wastewater-eservice',
      hasRating: true,
      nameEn: 'Collecting and Transmitting of Sewage Wastewater',
      nameAr: 'تجميع ونقل مياه الصرف الصحي',
    },
    {
      id: 25,
      serviceUrl: null,
      detailsUrl: '/services/wastewater-treatment-eservice',
      isInternal: true,
      slug: 'wastewater-treatment-eservice',
      hasRating: true,
      nameEn: 'Wastewater Treatment',
      nameAr: 'معالجة مياه الصرف الصحي',
    },
    {
      id: 26,
      serviceUrl: null,
      detailsUrl: '/services/treated-water-eservice',
      isInternal: true,
      slug: 'treated-water-eservice',
      hasRating: true,
      nameEn: 'Transportation and Distribution of Treated Water',
      nameAr: 'نقل وتوزيع المياه المعالجة',
    },
    {
      id: 27,
      serviceUrl: null,
      detailsUrl: '/services/purified-mini-plants-eservice',
      isInternal: true,
      slug: 'purified-mini-plants-eservice',
      hasRating: true,
      nameEn: 'Production of Purified Water from Small Stations',
      nameAr: 'إنتاج المياه المنقاة من المحطات المصغرة',
    },
    {
      id: 28,
      serviceUrl: null,
      detailsUrl: '/services/desalinated-mini-plants-eservice',
      isInternal: true,
      slug: 'desalinated-mini-plants-eservice',
      hasRating: true,
      nameEn: 'Production of Desalinated Water from Small Stations',
      nameAr: 'إنتاج المياه المحلاة من المحطات المصغرة',
    },
    {
      id: 29,
      serviceUrl: '/request-service/request-non-potable-water-license',
      detailsUrl: '/services/request-non-potable-water-license',
      isInternal: false,
      hasRating: true,
      nameEn: 'Non-Potable Water Production License Request',
      nameAr: 'طلب رخصة إنتاج المياه غير صالحة للشرب',
    },
    {
      id: 29,
      serviceUrl: '/request-service/request-non-potable-water-license',
      detailsUrl: '/services/request-non-potable-water-license',
      isInternal: false,
      hasRating: true,
      nameEn: 'Non-Potable Water Production License Request',
      nameAr: 'طلب رخصة إنتاج المياه غير صالحة للشرب',
    },
    // ADD CALC TO THE DETAILS HERE WHAT KH UPDATE
    // {
    //   id: 30,
    //   serviceUrl: '/request-service/request-non-potable-water-license',
    //   detailsUrl: '/services/request-non-potable-water-license',
    //   isInternal: false,
    //   hasRating: true,
    //   nameEn: 'Non-Potable Water Production License Request',
    //   nameAr: 'حاسبة استهلاك المياه',
    // },
  ];

  constructor() {}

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
    return this.services.some(
      (service) =>
        service.detailsUrl &&
        this.urlMatchesExact(currentUrl, service.detailsUrl)
    );
  }

  /**
   * Get service configuration by URL (checks serviceUrl first, then detailsUrl)
   */
  getServiceByUrl(currentUrl: string): ServiceConfig | null {
    // STEP 1: First check if current URL matches any serviceUrl (exact match)
    // Only check services that have a non-null serviceUrl
    let matchedService = this.services.find(
      (service) =>
        service.serviceUrl &&
        this.urlMatchesExact(currentUrl, service.serviceUrl)
    );

    // STEP 2: If no serviceUrl match, then check detailsUrl
    if (!matchedService) {
      matchedService = this.services.find(
        (service) =>
          service.detailsUrl &&
          this.urlMatchesExact(currentUrl, service.detailsUrl)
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
    return this.services.filter((service) => service.hasRating);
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
    return (
      normalizedCurrent === normalizedConfig ||
      normalizedCurrent.startsWith(normalizedConfig)
    );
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
  serviceUrl: string | null; // The actual service URL (for rating API)
  detailsUrl: string | null; // The details/info page URL (nullable)
  isInternal: boolean; // Whether this service is internal
  slug?: string; // for internal services
  hasRating: boolean; // Whether this service supports ratings
  nameEn: string; // Service name in English
  nameAr: string; // Service name in Arabic
}
