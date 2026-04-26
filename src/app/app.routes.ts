// app.routes.ts - Direct lazy loading without creating new files
import { Routes } from '@angular/router';
import { SkipPrerenderGuard } from './core/guards/skip-prerender.guard';
import { DgaCoopTrainingComponent } from './features/coop-training/components/dga-coop-training/dga-coop-training.component';
import { DgaCoopTrainingFormComponent } from './features/coop-training/components/dga-coop-training-form/dga-coop-training-form.component';
import { environment } from '../environments/environment';
import { EventsCalendarComponent } from './features/events-calendar/components/events-calendar/events-calendar.component';
import { SystemMaintenanceComponent } from './features/static-pages/components/system-maintenance/system-maintenance.component';
// import { SystemMaintenanceGuard } from './core/guards/system-maintenance.guard';

//TODO: removed the guard if not using feature flags, can be done in a better way in root/parent

export const routes: Routes = [
  // Home - Keep eager loaded if critical
  {
    path: '',

    loadComponent: () =>
      import('./features/static-pages/components/dga-home/dga-home.component').then(
        (m) => m.DgaHomeComponent,
      ),
    pathMatch: 'full',
  },
  {
    path: 'home',

    loadComponent: () =>
      import('./features/static-pages/components/dga-home/dga-home.component').then(
        (m) => m.DgaHomeComponent,
      ),
    pathMatch: 'full',
  },
  {
    path: 'innovation',
    title: 'SWA | Innovation',
    loadComponent: () =>
      import('./features/static-pages/components/innovation/innovation/innovation.component').then(
        (m) => m.InnovationComponent,
      ),
  },
  // app-water-research-community
  {
    path: 'water-research-community',
    title: 'SWA | Water Research Community',
    loadComponent: () =>
      import('./features/static-pages/components/innovation/water-research-community/water-research-community.component').then(
        (m) => m.WaterResearchCommunityComponent,
      ),
  },
  // Static Pages - Lazy load
  {
    path: 'about-us',

    loadComponent: () =>
      import('./features/static-pages/components/dga-about-us/dga-about-us.component').then(
        (m) => m.DgaAboutUsComponent,
      ),
  },
  {
    path: 'local-content',

    loadComponent: () =>
      import('./features/static-pages/components/dga-local-content/dga-local-content.component').then(
        (m) => m.DgaLocalContentComponent,
      ),
  },
  {
    path: 'regulations-rules',

    loadComponent: () =>
      import('./features/static-pages/components/dga-regulations-rules/dga-regulations-rules.component').then(
        (m) => m.DgaRegulationsRulesComponent,
      ),
  },

  // News - Direct lazy loading.
  {
    path: 'news',

    loadComponent: () =>
      import('./features/news/components/dga-all-news/dga-all-news.component').then(
        (m) => m.DgaAllNewsComponent,
      ),
  },
  {
    path: 'news/:id',

    loadComponent: () =>
      import('./features/news/components/dga-single-news/dga-single-news.component').then(
        (m) => m.DgaSingleNewsComponent,
      ),
  },
  {
    path: 'all-news',

    loadComponent: () =>
      import('./features/news/components/dga-all-news-without-pagination/dga-all-news-without-pagination.component').then(
        (m) => m.DgaAllNewsWithoutPaginationComponent,
      ),
  },

  // Services - Direct lazy loading
  {
    path: 'services',

    loadComponent: () =>
      import('./features/service-layout/components/dga-services/dga-services.component').then(
        (m) => m.DgaServicesComponent,
      ),
  },
  {
    path: 'services/:slug',

    loadComponent: () =>
      import('./features/service-layout/components/dga-services/dga-service-detail/dga-service-detail.component').then(
        (m) => m.DgaServiceDetailComponent,
      ),
  },

  // تصعيد الشكوى v1
  // {
  //   path: 'escalate-complaints',
  //   redirectTo: '/services/request-service/escalate-complaints',
  //   pathMatch: 'full',
  // },
  // {
  //   path: 'services/request-service/escalate-complaints',
  //   component: DgaComplaintComponent,
  // },

  // v1
  // {
  //   path: 'inquiry-complaints',
  //   redirectTo: '/services/request-service/inquiry-complaints',
  //   pathMatch: 'full',
  // },
  // {
  //   path: 'services/request-service/inquiry-complaints',
  //   component: DgaComplaintComponent,
  // },

  // Complaints - All lazy loaded
  {
    path: 'escalate-complaints',
    redirectTo: '/services/request-service/escalate-complaints',
    pathMatch: 'full',
  },

  {
    path: 'services/request-service/escalate-complaints',

    loadComponent: () =>
      import('./features/complaint-v2/components/dga-complaint-v2/dga-complaint-v2.component').then(
        (m) => m.DgaComplaintV2Component,
      ),
  },
  {
    path: 'inquiry-complaints',
    redirectTo: '/services/request-service/inquiry-complaints',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/inquiry-complaints',

    loadComponent: () =>
      import('./features/complaint-v2/components/dga-complaint-v2/dga-complaint-v2.component').then(
        (m) => m.DgaComplaintV2Component,
      ),
  },

  // Visit President
  {
    path: 'request-visit/visit-president',

    loadComponent: () =>
      import('./features/Communicate-with-president/components/dga-visit-president-v2/dga-visit-president-v2.component').then(
        (m) => m.DgaVisitV2Component,
      ),
  },
  {
    path: 'request-visit/elm-visit-president',

    loadComponent: () =>
      import('./features/Communicate-with-president/elm-dga-visit-president.component/elm-dga-visit-president.component.component').then(
        (m) => m.ElmDgaVisitPresidentComponentComponent,
      ),
  },

  // Other components
  {
    path: 'components',

    loadComponent: () =>
      import('./_shared/dga-components/components-list/components-list.component').then(
        (m) => m.ComponentsListComponent,
      ),
  },
  {
    path: 'board-of-directors',

    loadComponent: () =>
      import('./features/static-pages/components/dga-board-of-directors/dga-board-of-directors.component').then(
        (m) => m.DgaBoardOfDirectorsComponent,
      ),
  },
  {
    path: 'site-map',

    loadComponent: () =>
      import('./features/site-map/components/dga-site-map/dga-site-map.component').then(
        (m) => m.DgaSiteMapComponent,
      ),
  },
  {
    path: 'faq',

    loadComponent: () =>
      import('./features/faqs/components/dga-faq/dga-faq.component').then(
        (m) => m.DgaFAQComponent,
      ),
  },
  {
    path: 'faq/:category',

    loadComponent: () =>
      import('./features/faqs/components/dga-faq/dga-faq.component').then(
        (m) => m.DgaFAQComponent,
      ),
  },
  {
    path: 'organization-structure',

    loadComponent: () =>
      import('./features/static-pages/components/dga-organization-structure/dga-organization-structure.component').then(
        (m) => m.DgaOrganizationStructureComponent,
      ),
  },
  {
    path: 'sustainability',

    loadComponent: () =>
      import('./features/static-pages/components/dga-sustainability/dga-sustainability.component').then(
        (m) => m.DgaSustainabilityComponent,
      ),
  },

  {
    path: 'community-page',

    loadComponent: () =>
      import('./features/static-pages/components/dga-community-page/dga-community-page.component').then(
        (m) => m.DgaCommunityPageComponent,
      ),
  },

  {
    path: 'reports',

    loadComponent: () =>
      import('./features/reports/components/dga-reports/dga-reports.component').then(
        (m) => m.DgaReportsComponent,
      ),
  },
  {
    path: 'vision',

    loadComponent: () =>
      import('./features/static-pages/components/dga-vision/dga-vision.component').then(
        (m) => m.DgaVisionComponent,
      ),
  },

  {
    path: 'related-sectors/:slug',

    loadComponent: () =>
      import('./features/sector-governance/components/dga-related-sectors/dga-related-sectors.component').then(
        (m) => m.DgaRelatedSectorsComponent,
      ),
  },

  // Open Data
  {
    path: 'open-data',

    loadComponent: () =>
      import('./features/new-open-data/components/open-data-library/open-data-library.component').then(
        (m) => m.OpenDataLibraryComponent,
      ),
  },

  // Strategies
  {
    path: 'water-strategy',

    loadComponent: () =>
      import('./features/static-pages/components/dga-national-water-strategy/dga-national-water-strategy.component').then(
        (m) => m.DgaNationalWaterStrategyComponent,
      ),
  },
  {
    path: 'swa-strategy',

    loadComponent: () =>
      import('./features/static-pages/components/dga-water-authority-strategy/dga-water-authority-strategy.component').then(
        (m) => m.DgaWaterAuthorityStrategyComponent,
      ),
  },

  // Search
  {
    path: 'search',

    loadComponent: () =>
      import('./features/search-results-list/components/search-results/search-results.component').then(
        (m) => m.SearchResultsComponent,
      ),
  },

  // Policies
  {
    path: 'terms-and-policies',

    loadComponent: () =>
      import('./features/policies-and-legal/components/dga-policies/dga-policies.component').then(
        (m) => m.DgaPoliciesComponent,
      ),
  },
  {
    path: 'use-and-disclaimer',

    loadComponent: () =>
      import('./features/policies-and-legal/components/dga-policies/dga-policies.component').then(
        (m) => m.DgaPoliciesComponent,
      ),
  },
  {
    path: 'privacy-policy',

    loadComponent: () =>
      import('./features/policies-and-legal/components/dga-policies/dga-policies.component').then(
        (m) => m.DgaPoliciesComponent,
      ),
  },
  {
    path: 'intellectual-property-rights',

    loadComponent: () =>
      import('./features/policies-and-legal/components/dga-policies/dga-policies.component').then(
        (m) => m.DgaPoliciesComponent,
      ),
  },
  {
    path: 'customer-charter',

    loadComponent: () =>
      import('./features/static-pages/components/customer-charter/customer-charter.component').then(
        (m) => m.CustomerCharterComponent,
      ),
  },
  {
    path: 'safe-usage-policy',

    loadComponent: () =>
      import('./features/static-pages/components/safe-usage-policy/safe-usage-policy.component').then(
        (m) => m.SafeUsagePolicyComponent,
      ),
  },

  // Communication
  // {
  //   path: 'communication-channels',
  //   loadComponent: () =>
  //     import(
  //       './features/communication-channels/components/communication-channels/communication-channels.component'
  //     ).then((m) => m.CommunicationChannelsComponent),
  // },
  {
    path: 'communication-channels',

    loadComponent: () =>
      import('./features/contact-form/contact-form/contact-form.component').then(
        (m) => m.ContactFormComponent,
      ),
  },

  // {
  //   path: 'visitor-satisfaction-feedback',
  //   loadComponent: () =>
  //     import(
  //       './features/visitor-satisfaction-feedback/components/visitor-satisfaction-feedback/visitor-satisfaction-feedback.component'
  //     ).then((m) => m.VisitorSatisfactionFeedbackComponent),
  // },
  {
    path: 'jadarat',

    loadComponent: () =>
      import('./features/jadarat/jadarat.component').then(
        (m) => m.JadaratComponent,
      ),
  },
  {
    path: 'water-sector-governance',

    loadComponent: () =>
      import('./features/sector-governance/components/dga-water-sector-governance/dga-water-sector-governance.component').then(
        (m) => m.DgaWaterSectorGovernanceComponent,
      ),
  },
  {
    path: 'Key-Residential-Water',

    loadComponent: () =>
      import('./features/Key-Residential-Water/components/dga-Key-Residential-Water/dga-Key-Residential-Water.component').then(
        (m) => m.DgaWaterKeyResidentialWaterComponent,
      ),
  },
  // {
  //   path: 'Key-Residential-Water',

  //   loadComponent: () =>
  //     import('./features/Key-Residential-Water/components/dga-Key-Residential-Water-copy/dga-Key-Residential-Water.component').then(
  //       (m) => m.DgaWaterKeyResidentialWaterComponent,
  //     ),
  // },
  {
    path: 'Dashboards',

    loadComponent: () =>
      import('./features/Dashboards/components/dga-Dashboards/dga-Dashboards.component').then(
        (m) => m.DgaDashboardsComponent,
      ),
  },

  // WTIIRA
  {
    path: 'wtiira',

    loadComponent: () =>
      import('./features/WTIIRA/components/dga-watiira-layout/dga-watiira-layout.component').then(
        (m) => m.DgaWatiiraLayoutComponent,
      ),
  },
  {
    path: 'about-institute',
    redirectTo: 'wtiira/about-institute',
  },
  {
    path: 'wtiira/about-institute',

    loadComponent: () =>
      import('./features/WTIIRA/components/dga-watiira/dga-watiira.component').then(
        (m) => m.DgaWatiiraComponent,
      ),
  },
  {
    path: 'laborateis-watiira',
    redirectTo: 'wtiira/laborateis-watiira',
  },
  {
    path: 'wtiira/laborateis-watiira',

    loadComponent: () =>
      import('./features/WTIIRA/components/dga-laborateies-watiira/dga-laborateies-watiira.component').then(
        (m) => m.DgaLaborateiesWatiiraComponent,
      ),
  },
  {
    path: 'patents',
    redirectTo: 'wtiira/patents',
  },
  {
    path: 'wtiira/patents',

    loadComponent: () =>
      import('./features/WTIIRA/components/dga-patents/dga-patents.component').then(
        (m) => m.DgaPatentsComponent,
      ),
  },
  {
    path: 'research-areas',
    redirectTo: 'wtiira/research-areas',
  },
  {
    path: 'wtiira/research-areas',

    loadComponent: () =>
      import('./features/WTIIRA/components/dga-research-areas/dga-research-areas.component').then(
        (m) => m.DgaResearchAreasComponent,
      ),
  },
  { path: 'pilot-plant', redirectTo: 'wtiira/pilot-plant' },
  {
    path: 'wtiira/pilot-plant',

    loadComponent: () =>
      import('./features/WTIIRA/components/dga-pilot-plant/dga-pilot-plant.component').then(
        (m) => m.DgaPilotPlantComponent,
      ),
  },
  {
    path: 'wtiira-services',
    redirectTo: 'wtiira/wtiira-services',
  },
  {
    path: 'wtiira/wtiira-services',

    loadComponent: () =>
      import('./features/WTIIRA/components/watira-services/watira-services.component').then(
        (m) => m.WatiraServicesComponent,
      ),
  },

  { path: 'wtiira-partnership', redirectTo: 'wtiira/wtiira-partnership' },

  // {
  //   path: 'wtiira/wtiira-partnership',
  //   loadComponent: () =>
  //     import(
  //       './features/WTIIRA/components/wtiira-partnership/wtiira-partnership.component'
  //     ).then((m) => m.WtiiraPartnershipComponent),
  // },

  // Licensed
  {
    path: 'licensed-entities',

    loadComponent: () =>
      import('./features/licensed/components/licensed-entities/licensed-entities.component').then(
        (m) => m.LicensedEntitiesComponent,
      ),
  },
  {
    path: 'licensed-entities/:id',

    loadComponent: () =>
      import('./features/licensed/components/verify-license/verify-license.component').then(
        (m) => m.VerifyLicenseComponent,
      ),
  },

  // Service Level
  {
    path: 'service-level-agreement',

    loadComponent: () =>
      import('./features/static-pages/components/service-lvl/service-lvl.component').then(
        (m) => m.ServiceLvlComponent,
      ),
  },

  // ELM Complaints
  {
    path: 'elm-complaint-escalation',
    redirectTo: '/services/request-service/elm-complaint-escalation',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/elm-complaint-escalation',

    loadComponent: () =>
      import('./features/elm-complaint-escalation/elm-complaint-escalation.component').then(
        (m) => m.ElmComplaintEscalationComponent,
      ),
  },
  {
    path: 'elm-complaint-inquiry',
    redirectTo: '/services/request-service/elm-complaint-inquiry',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/elm-complaint-inquiry',
    title: 'SWA | Complaint Inquiry',
    loadComponent: () =>
      import('./features/elm-complaint-inquiry/elm-complaint-inquiry.component').then(
        (m) => m.ElmComplaintInquiryComponent,
      ),
  },

  // Citizens Violation Reports
  {
    path: 'submit-citizens-violation-report',
    redirectTo: '/services/request-service/submit-citizens-violation-report',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report',

    loadComponent: () =>
      import('./features/citizens-violation/components/citizens-violation-reports/citizens-violation-reports.component').then(
        (m) => m.CitizensViolationReportsComponent,
      ),
  },
  {
    path: 'inquiry-citizens-violation-report',
    redirectTo: '/services/request-service/inquiry-citizens-violation-report',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/inquiry-citizens-violation-report',

    loadComponent: () =>
      import('./features/citizens-violation/components/citizens-violation-reports/citizens-violation-reports.component').then(
        (m) => m.CitizensViolationReportsComponent,
      ),
  },
  {
    path: 'license-inquiry',
    redirectTo: '/services/request-service/license-inquiry',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/license-inquiry',

    loadComponent: () =>
      import('./features/licensed/components/license-inquiry/license-inquiry.component').then(
        (m) => m.LicenseInquiryComponent,
      ),
  },
  {
    path: 'submit-citizens-violation-report2',
    redirectTo: '/services/request-service/submit-citizens-violation-report2',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report2',

    loadComponent: () =>
      import('./features/water-incident-report/components/water-incident-report-submission/water-incident-report-submission.component').then(
        (m) => m.WaterIncidentReportSubmissionComponent,
      ),
  },
  {
    path: 'submit-citizens-violation-report-ai',
    redirectTo: '/services/request-service/submit-citizens-violation-report-ai',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report-ai',

    loadComponent: () =>
      import('./features/water-incident-report-ai/components/water-incident-report-ai/water-incident-report-ai.component').then(
        (m) => m.WaterIncidentReportAiComponent,
      ),
  },

  // Bill Calculator with red
  {
    path: 'water-bill-calculator',
    redirectTo: '/services/service-calculator/water-bill-calculator',
    pathMatch: 'full',
  },
  {
    path: 'services/service-calculator/water-bill-calculator',

    loadComponent: () =>
      import('./features/bill-calculator/components/dga-bill-calculator/dga-bill-calculator.component').then(
        (m) => m.DgaBillCalculatorComponent,
      ),
  },

  // Water Consumption Calculator
  {
    path: 'water-consumption-calculator',
    redirectTo: '/services/service-calculator/water-consumption-calculator',
    pathMatch: 'full',
  },
  {
    path: 'services/service-calculator/water-consumption-calculator',
    title: 'SWA | Water Consumption Calculator',
    loadComponent: () =>
      import('./features/dga-water-consumption-calculation/consumption-calculate-main/consumption-calculate-main.component').then(
        (m) => m.ConsumptionCalculateMainComponent,
      ),
  },

  // Request Services
  {
    path: 'escalate-complaints-request',
    redirectTo: '/services/escalate-complaints-request',
    pathMatch: 'full',
  },
  {
    path: 'request-visit',

    loadComponent: () =>
      import('./features/Communicate-with-president/components/dga-request-visit/dga-request-visit.component').then(
        (m) => m.DgaRequestVisitComponent,
      ),
  },
  {
    path: 'request-open-data',
    redirectTo: 'open-data-request',
    pathMatch: 'full',
  },

  // الاستعلام عن معاملة
  // {
  //   path: 'request-transaction-inquiry',
  //   redirectTo: '/services/request-service/request-transaction-inquiry',
  // },

  // Transaction Inquiry
  {
    path: 'services/request-service/request-transaction-inquiry',

    loadComponent: () =>
      import('./features/transaction-inquery/components/dga-transaction-inquery/dga-transaction-inquery.component').then(
        (m) => m.DgaTransactionInqueryComponent,
      ),
  },
  {
    path: 'services/request-service/request-transaction-inquiry/transaction-inquiry',

    loadComponent: () =>
      import('./features/transaction-inquery/components/dga-transaction-inquery-form/dga-transaction-inquery-form.component').then(
        (m) => m.DgaTransactionInqueryFormComponent,
      ),
  },

  // SAWQI
  {
    path: 'request-saudi-water-quality-index',
    redirectTo: '/services/request-service/request-saudi-water-quality-index',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/request-saudi-water-quality-index',

    loadComponent: () =>
      import('./features/SAWQI/components/sawqi-service-request/sawqi-service-request.component').then(
        (m) => m.SawqiServiceRequestComponent,
      ),
  },
  {
    path: 'services/request-service/request-saudi-water-quality-index/sawqi',

    loadComponent: () =>
      import('./features/SAWQI/components/sawqi-ui/sawqi-ui.component').then(
        (m) => m.SawqiUiComponent,
      ),
  },

  // Investment
  // {
  //   path: 'investment-chances',

  //   loadComponent: () =>
  //     import('./features/investment-and-localization/components/dga-investment-chances/dga-investment-chances.component').then(
  //       (m) => m.DgaInvestmentChancesComponent,
  //     ),
  // },
  // {
  //   path: 'localization-field',

  //   loadComponent: () =>
  //     import('./features/investment-and-localization/components/dga-localization-field/dga-localization-field.component').then(
  //       (m) => m.DgaLocalizationFieldComponent,
  //     ),
  // },
  {
    path: 'localization-item/:id',

    loadComponent: () =>
      import('./features/investment-and-localization/components/dga-localization-items/dga-localization-items.component').then(
        (m) => m.DgalocalizationItemsComponent,
      ),
  },

  // Satisfaction Survey
  {
    path: 'satisfaction-survey',

    loadComponent: () =>
      import('./features/satisfaction-survey/components/dga-satisfaction-survey/dga-satisfaction-survey.component').then(
        (m) => m.DgaSatisfactionSurveyComponent,
      ),
  },

  // --------------------------------------------------------------------------------------------------------------

  // events routes
  {
    path: 'events',

    loadComponent: () =>
      import('./features/events-calendar/components/events-calendar/events-calendar.component').then(
        (m) => m.EventsCalendarComponent,
      ),
  },

  {
    path: 'events/:slug',

    loadComponent: () =>
      import('./features/events-calendar/components/events-calendar-details/events-calendar-details.component').then(
        (m) => m.EventsCalendarDetailsComponent,
      ),
  },
  //  { path: 'event/:id', component: DgaEventPageComponent },
  //  { path: 'event/:community/registration', component: DgaEventFormComponent },

  // co-op transaction
  {
    path: 'request-coop-training-program',
    redirectTo: '/services/request-service/request-coop-training-program',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/request-coop-training-program',

    loadComponent: () =>
      import('./features/coop-training/components/dga-coop-training/dga-coop-training.component').then(
        (m) => m.DgaCoopTrainingComponent,
      ),
  },
  // {
  //   path: 'services/request-service/request-coop-training-program/coop-training',

  //   loadComponent: () =>
  //     import('./features/coop-training/components/dga-coop-training-form/dga-coop-training-form.component').then(
  //       (m) => m.DgaCoopTrainingFormComponent,
  //     ),
  // },
  {
    path: 'request-coop-training-program',
    redirectTo: '/services/request-service/request-coop-training-program',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/request-coop-training-program',

    loadComponent: () =>
      import('./features/coop-training/components/dga-coop-training/dga-coop-training.component').then(
        (m) => m.DgaCoopTrainingComponent,
      ),
  },
  // {
  //   path: 'services/request-service/request-coop-training-program/coop-training',

  //   loadComponent: () =>
  //     import('./features/coop-training/components/dga-coop-training-form/dga-coop-training-form.component').then(
  //       (m) => m.DgaCoopTrainingFormComponent,
  //     ),
  // },

  // License Service
  {
    path: 'request-non-networked-water-license',
    redirectTo: 'services/request-non-networked-water-license',
    pathMatch: 'full',
  },
  {
    path: 'services/inquery-service/non-networked-water-license',

    loadComponent: () =>
      import('./features/license-request/non-network-water-2/inquiry-service/inquiry-service.component').then(
        (m) => m.InquiryServiceComponent,
      ),
  },
  {
    path: 'request-service/request-non-networked-water-license',

    loadComponent: () =>
      import('./features/license-request/non-network-water-2/non-network-water-license-request.component').then(
        (m) => m.NonNetworkWaterLicenseRequestComponent,
      ),
  },
  {
    path: 'services/request-service/payment-service',

    loadComponent: () =>
      import('./features/payment-service/payment-service.component').then(
        (m) => m.PaymentServiceComponent,
      ),
  },
  {
    path: 'request-non-potable-water-license',
    redirectTo: 'services/request-non-potable-water-license',
    pathMatch: 'full',
  },
  {
    path: 'request-service/request-non-potable-water-license',

    loadComponent: () =>
      import('./features/license-request/non-potable-water/non-potable-water-license-request.component').then(
        (m) => m.NonPotableWaterLicenseRequestComponent,
      ),
  },

  // New Open Data
  {
    path: 'open-data-overview',

    loadComponent: () =>
      import('./features/new-open-data/components/open-data-overview/open-data-overview.component').then(
        (m) => m.OpenDataOverviewComponent,
      ),
  },
  {
    path: 'open-data-policy',

    loadComponent: () =>
      import('./features/new-open-data/components/open-data-policy/open-data-policy.component').then(
        (m) => m.OpenDataPolicyComponent,
      ),
  },
  {
    path: 'open-data-request',

    loadComponent: () =>
      import('./features/new-open-data/components/open-data-request/open-data-request.component').then(
        (m) => m.OpenDataRequestComponent,
      ),
  },
  {
    path: 'open-data-library',

    loadComponent: () =>
      import('./features/new-open-data/components/open-data-library/open-data-library.component').then(
        (m) => m.OpenDataLibraryComponent,
      ),
  },

  // Public Data
  {
    path: 'freedom-of-information-overview',

    loadComponent: () =>
      import('./features/public-data/components/freedom-of-information-overview/freedom-of-information-overview.component').then(
        (m) => m.FreedomOfInformationOverviewComponent,
      ),
  },
  {
    path: 'public-data-request',

    loadComponent: () =>
      import('./features/public-data/components/public-data-request/public-data-request.component').then(
        (m) => m.PublicDataRequestComponent,
      ),
  },

  // Community
  {
    path: 'community-participation',

    loadComponent: () =>
      import('./features/community-participation/components/community-participation/community-participation.component').then(
        (m) => m.CommunityParticipationComponent,
      ),
  },
  {
    path: 'public-visuals',

    loadComponent: () =>
      import('./features/public-visual/components/public-visuals/public-visuals.component').then(
        (m) => m.PublicVisualsComponent,
      ),
  },

  {
    path: 'public-visuals/:surveySlug',

    loadComponent: () =>
      import('./features/public-visual/components/public-visuals-details/public-visuals-details.component').then(
        (m) => m.PublicVisualsDetailsComponent,
      ),
  },
  {
    path: 'public-visuals/:surveySlug/complete-survey',

    loadComponent: () =>
      import('./features/public-visual/components/survey-form/survey-form.component').then(
        (m) => m.SurveyFormComponent,
      ),
  },

  {
    path: 'water-academy',

    loadComponent: () =>
      import('./features/static-pages/components/water-academy/water-academy.component').then(
        (m) => m.WaterAcademyComponent,
      ),
  },
  environment.staging
    ? {
        path: 'consumption-tariff',
        loadComponent: () =>
          import('./features/static-pages/components/consumption-tariff/consumption-tariff.component').then(
            (m) => m.ConsumptionTariffComponent,
          ),
      }
    : {
        path: 'consumption-tariff',
        redirectTo: '/404',
        pathMatch: 'full',
      },

  {
    path: 'digital-accessibility-policy',

    loadComponent: () =>
      import('./features/static-pages/components/accessibility-policy/accessibility-policy.component').then(
        (m) => m.AccessibilityPolicyComponent,
      ),
  },

  // Supplier relations
  {
    path: 'supplier-relations',

    loadComponent: () =>
      import('./features/Supplier-relations/components/Supplier-relations/Supplier-relations.component').then(
        (m) => m.SupplierRelationsComponent,
      ),
  },
  // archive routes
  // { path: 'journey-swa', component: JourneySwaComponent },

  // --------------------------------------------------------------------------------------------------------------

  // { path: 'tamkeen', component: TamkeenComponent },

  //system-maintenance
  {
    path: 'system-maintenance',
    loadComponent: () =>
      import('./features/static-pages/components/system-maintenance/system-maintenance.component').then(
        (m) => m.SystemMaintenanceComponent,
      ),
    pathMatch: 'full',
  },
  //service-maintenance
  {
    path: 'service-maintenance',
    loadComponent: () =>
      import('./features/static-pages/components/service-maintenance/service-maintenance.component').then(
        (m) => m.ServiceMaintenanceComponent,
      ),
    pathMatch: 'full',
  },
  // 404
  {
    path: '404',
    loadComponent: () =>
      import('./features/static-pages/components/page-not-found/page-not-found.component').then(
        (m) => m.PageNotFoundComponent,
      ),
  },
  { path: '**', redirectTo: '/404' },
];
