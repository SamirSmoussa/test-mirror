// app.routes.ts - Direct lazy loading without creating new files
import { Routes } from '@angular/router';
import { SkipPrerenderGuard } from './core/guards/skip-prerender.guard';
import { DgaCoopTrainingComponent } from './features/coop-training/components/dga-coop-training/dga-coop-training.component';
import { DgaCoopTrainingFormComponent } from './features/coop-training/components/dga-coop-training-form/dga-coop-training-form.component';
import { environment } from '../environments/environment';
import { EventsCalendarComponent } from './features/events-calendar/components/events-calendar/events-calendar.component';
import { SystemMaintenanceComponent } from './features/static-pages/components/system-maintenance/system-maintenance.component';
import { SystemMaintenanceGuard } from './core/guards/system-maintenance.guard';

export const routes: Routes = [
  // Home - Keep eager loaded if critical
  {
    path: '',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-home/dga-home.component'
      ).then((m) => m.DgaHomeComponent),
    pathMatch: 'full',
  },
  {
    path: 'home',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-home/dga-home.component'
      ).then((m) => m.DgaHomeComponent),
    pathMatch: 'full',
  },

  // Static Pages - Lazy load
  {
    path: 'about-us',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-about-us/dga-about-us.component'
      ).then((m) => m.DgaAboutUsComponent),
  },
  {
    path: 'local-content',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-local-content/dga-local-content.component'
      ).then((m) => m.DgaLocalContentComponent),
  },
  {
    path: 'regulations-rules',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-regulations-rules/dga-regulations-rules.component'
      ).then((m) => m.DgaRegulationsRulesComponent),
  },

  // News - Direct lazy loading.
  {
    path: 'news',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/news/components/dga-all-news/dga-all-news.component'
      ).then((m) => m.DgaAllNewsComponent),
  },
  {
    path: 'news/:id',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/news/components/dga-single-news/dga-single-news.component'
      ).then((m) => m.DgaSingleNewsComponent),
  },
  {
    path: 'all-news',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/news/components/dga-all-news-without-pagination/dga-all-news-without-pagination.component'
      ).then((m) => m.DgaAllNewsWithoutPaginationComponent),
  },

  // Services - Direct lazy loading
  {
    path: 'services',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/service-layout/components/dga-services/dga-services.component'
      ).then((m) => m.DgaServicesComponent),
  },
  {
    path: 'services/:slug',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/service-layout/components/dga-services/dga-service-detail/dga-service-detail.component'
      ).then((m) => m.DgaServiceDetailComponent),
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
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/complaint-v2/components/dga-complaint-v2/dga-complaint-v2.component'
      ).then((m) => m.DgaComplaintV2Component),
  },
  {
    path: 'inquiry-complaints',
    redirectTo: '/services/request-service/inquiry-complaints',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/inquiry-complaints',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/complaint-v2/components/dga-complaint-v2/dga-complaint-v2.component'
      ).then((m) => m.DgaComplaintV2Component),
  },

  // Visit President
  {
    path: 'request-visit/visit-president',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/Communicate-with-president/components/dga-visit-president-v2/dga-visit-president-v2.component'
      ).then((m) => m.DgaVisitV2Component),
  },
  {
    path: 'request-visit/elm-visit-president',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/Communicate-with-president/elm-dga-visit-president.component/elm-dga-visit-president.component.component'
      ).then((m) => m.ElmDgaVisitPresidentComponentComponent),
  },

  // Other components
  {
    path: 'components',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './_shared/dga-components/components-list/components-list.component'
      ).then((m) => m.ComponentsListComponent),
  },
  {
    path: 'board-of-directors',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-board-of-directors/dga-board-of-directors.component'
      ).then((m) => m.DgaBoardOfDirectorsComponent),
  },
  {
    path: 'site-map',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/site-map/components/dga-site-map/dga-site-map.component'
      ).then((m) => m.DgaSiteMapComponent),
  },
  {
    path: 'faq',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import('./features/faqs/components/dga-faq/dga-faq.component').then(
        (m) => m.DgaFAQComponent
      ),
  },
  {
    path: 'faq/:category',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import('./features/faqs/components/dga-faq/dga-faq.component').then(
        (m) => m.DgaFAQComponent
      ),
  },
  {
    path: 'organization-structure',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-organization-structure/dga-organization-structure.component'
      ).then((m) => m.DgaOrganizationStructureComponent),
  },
  {
    path: 'sustainability',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-sustainability/dga-sustainability.component'
      ).then((m) => m.DgaSustainabilityComponent),
  },
  {
    path: 'community-page',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-community-page/dga-community-page.component'
      ).then((m) => m.DgaCommunityPageComponent),
  },
  {
    path: 'reports',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/reports/components/dga-reports/dga-reports.component'
      ).then((m) => m.DgaReportsComponent),
  },
  {
    path: 'vision',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-vision/dga-vision.component'
      ).then((m) => m.DgaVisionComponent),
  },

  {
    path: 'related-sectors/:slug',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/sector-governance/components/dga-related-sectors/dga-related-sectors.component'
      ).then((m) => m.DgaRelatedSectorsComponent),
  },

  // Open Data
  {
    path: 'open-data',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/new-open-data/components/open-data-library/open-data-library.component'
      ).then((m) => m.OpenDataLibraryComponent),
  },

  // Strategies
  {
    path: 'water-strategy',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-national-water-strategy/dga-national-water-strategy.component'
      ).then((m) => m.DgaNationalWaterStrategyComponent),
  },
  {
    path: 'swa-strategy',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/dga-water-authority-strategy/dga-water-authority-strategy.component'
      ).then((m) => m.DgaWaterAuthorityStrategyComponent),
  },

  // Search
  {
    path: 'search',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/search-results-list/components/search-results/search-results.component'
      ).then((m) => m.SearchResultsComponent),
  },

  // Policies
  {
    path: 'terms-and-policies',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/policies-and-legal/components/dga-policies/dga-policies.component'
      ).then((m) => m.DgaPoliciesComponent),
  },
  {
    path: 'use-and-disclaimer',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/policies-and-legal/components/dga-policies/dga-policies.component'
      ).then((m) => m.DgaPoliciesComponent),
  },
  {
    path: 'privacy-policy',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/policies-and-legal/components/dga-policies/dga-policies.component'
      ).then((m) => m.DgaPoliciesComponent),
  },
  {
    path: 'intellectual-property-rights',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/policies-and-legal/components/dga-policies/dga-policies.component'
      ).then((m) => m.DgaPoliciesComponent),
  },
  {
    path: 'customer-charter',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/customer-charter/customer-charter.component'
      ).then((m) => m.CustomerCharterComponent),
  },
  {
    path: 'safe-usage-policy',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/safe-usage-policy/safe-usage-policy.component'
      ).then((m) => m.SafeUsagePolicyComponent),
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
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/contact-form/contact-form/contact-form.component'
      ).then((m) => m.ContactFormComponent),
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
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import('./features/jadarat/jadarat.component').then(
        (m) => m.JadaratComponent
      ),
  },
  {
    path: 'water-sector-governance',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/sector-governance/components/dga-water-sector-governance/dga-water-sector-governance.component'
      ).then((m) => m.DgaWaterSectorGovernanceComponent),
  },
  {
    path: 'Key-Residential-Water',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/Key-Residential-Water/components/dga-Key-Residential-Water/dga-Key-Residential-Water.component'
      ).then((m) => m.DgaWaterKeyResidentialWaterComponent),
  },
  {
    path: 'Dashboards', 
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/Dashboards/components/dga-Dashboards/dga-Dashboards.component'
      ).then((m) => m.DgaDashboardsComponent),
  },

  // WTIIRA
  {
    path: 'wtiira',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/WTIIRA/components/dga-watiira-layout/dga-watiira-layout.component'
      ).then((m) => m.DgaWatiiraLayoutComponent),
  },
  {
    path: 'about-institute',
    redirectTo: 'wtiira/about-institute'
  },
  {
    path: 'wtiira/about-institute',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/WTIIRA/components/dga-watiira/dga-watiira.component'
      ).then((m) => m.DgaWatiiraComponent),
  },
  {
    path: 'laborateis-watiira',
    redirectTo: 'wtiira/laborateis-watiira'
  },
  {
    path: 'wtiira/laborateis-watiira',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/WTIIRA/components/dga-laborateies-watiira/dga-laborateies-watiira.component'
      ).then((m) => m.DgaLaborateiesWatiiraComponent),
  },
  {
    path: 'patents',
    redirectTo: 'wtiira/patents'
  },
  {
    path: 'wtiira/patents',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/WTIIRA/components/dga-patents/dga-patents.component'
      ).then((m) => m.DgaPatentsComponent),
  },
  {
    path: 'research-areas',
    redirectTo: 'wtiira/research-areas'
  },
  {
    path: 'wtiira/research-areas',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/WTIIRA/components/dga-research-areas/dga-research-areas.component'
      ).then((m) => m.DgaResearchAreasComponent),
  },
  { path: 'pilot-plant', redirectTo: 'wtiira/pilot-plant' },
  {
    path: 'wtiira/pilot-plant',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/WTIIRA/components/dga-pilot-plant/dga-pilot-plant.component'
      ).then((m) => m.DgaPilotPlantComponent),
  },
  {
    path: 'wtiira-services',
    redirectTo: 'wtiira/wtiira-services',
  },
  {
    path: 'wtiira/wtiira-services',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/WTIIRA/components/watira-services/watira-services.component'
      ).then((m) => m.WatiraServicesComponent),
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
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/licensed/components/licensed-entities/licensed-entities.component'
      ).then((m) => m.LicensedEntitiesComponent),
  },
  {
    path: 'licensed-entities/:id',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/licensed/components/verify-license/verify-license.component'
      ).then((m) => m.VerifyLicenseComponent),
  },

  // Service Level
  {
    path: 'service-level-agreement',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/service-lvl/service-lvl.component'
      ).then((m) => m.ServiceLvlComponent),
  },

  // ELM Complaints
  {
    path: 'elm-complaint-escalation',
    redirectTo: '/services/request-service/elm-complaint-escalation',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/elm-complaint-escalation',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/elm-complaint-escalation/elm-complaint-escalation.component'
      ).then((m) => m.ElmComplaintEscalationComponent),
  },
  {
    path: 'elm-complaint-inquiry',
    redirectTo: '/services/request-service/elm-complaint-inquiry',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/elm-complaint-inquiry',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/elm-complaint-inquiry/elm-complaint-inquiry.component'
      ).then((m) => m.ElmComplaintInquiryComponent),
  },

  // Citizens Violation Reports
  {
    path: 'submit-citizens-violation-report',
    redirectTo: '/services/request-service/submit-citizens-violation-report',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/citizens-violation/components/citizens-violation-reports/citizens-violation-reports.component'
      ).then((m) => m.CitizensViolationReportsComponent),
  },
  {
    path: 'inquiry-citizens-violation-report',
    redirectTo: '/services/request-service/inquiry-citizens-violation-report',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/inquiry-citizens-violation-report',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/citizens-violation/components/citizens-violation-reports/citizens-violation-reports.component'
      ).then((m) => m.CitizensViolationReportsComponent),
  },
  {
    path: 'license-inquiry',
    redirectTo: '/services/request-service/license-inquiry',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/license-inquiry',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/licensed/components/license-inquiry/license-inquiry.component'
      ).then((m) => m.LicenseInquiryComponent),
  },
  {
    path: 'submit-citizens-violation-report2',
    redirectTo: '/services/request-service/submit-citizens-violation-report2',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report2',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/water-incident-report/components/water-incident-report-submission/water-incident-report-submission.component'
      ).then((m) => m.WaterIncidentReportSubmissionComponent),
  },
  {
    path: 'submit-citizens-violation-report-ai',
    redirectTo: '/services/request-service/submit-citizens-violation-report-ai',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report-ai',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/water-incident-report-ai/components/water-incident-report-ai/water-incident-report-ai.component'
      ).then((m) => m.WaterIncidentReportAiComponent),
  },

  // Bill Calculator with red
  {
    path: 'water-bill-calculator',
    redirectTo: '/services/service-calculator/water-bill-calculator',
    pathMatch: 'full',
  },
  {
    path: 'services/service-calculator/water-bill-calculator',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/bill-calculator/components/dga-bill-calculator/dga-bill-calculator.component'
      ).then((m) => m.DgaBillCalculatorComponent),
  },

  // Request Services
  {
    path: 'escalate-complaints-request',
    redirectTo: '/services/escalate-complaints-request',
    pathMatch: 'full',
  },
  {
    path: 'request-visit',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/Communicate-with-president/components/dga-request-visit/dga-request-visit.component'
      ).then((m) => m.DgaRequestVisitComponent),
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
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/transaction-inquery/components/dga-transaction-inquery/dga-transaction-inquery.component'
      ).then((m) => m.DgaTransactionInqueryComponent),
  },
  {
    path: 'services/request-service/request-transaction-inquiry/transaction-inquiry',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/transaction-inquery/components/dga-transaction-inquery-form/dga-transaction-inquery-form.component'
      ).then((m) => m.DgaTransactionInqueryFormComponent),
  },

  // SAWQI
  {
    path: 'request-saudi-water-quality-index',
    redirectTo: '/services/request-service/request-saudi-water-quality-index',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/request-saudi-water-quality-index',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/SAWQI/components/sawqi-service-request/sawqi-service-request.component'
      ).then((m) => m.SawqiServiceRequestComponent),
  },
  {
    path: 'services/request-service/request-saudi-water-quality-index/sawqi',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import('./features/SAWQI/components/sawqi-ui/sawqi-ui.component').then(
        (m) => m.SawqiUiComponent
      ),
  },

  // Investment
  {
    path: 'investment-chances',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/investment-and-localization/components/dga-investment-chances/dga-investment-chances.component'
      ).then((m) => m.DgaInvestmentChancesComponent),
  },
  {
    path: 'localization-field',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/investment-and-localization/components/dga-localization-field/dga-localization-field.component'
      ).then((m) => m.DgaLocalizationFieldComponent),
  },
  {
    path: 'localization-item/:id',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/investment-and-localization/components/dga-localization-items/dga-localization-items.component'
      ).then((m) => m.DgalocalizationItemsComponent),
  },

  // Satisfaction Survey
  {
    path: 'satisfaction-survey',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/satisfaction-survey/components/dga-satisfaction-survey/dga-satisfaction-survey.component'
      ).then((m) => m.DgaSatisfactionSurveyComponent),
  },

  // --------------------------------------------------------------------------------------------------------------

  // events routes
  {
    path: 'events',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/events-calendar/components/events-calendar/events-calendar.component'
      ).then((m) => m.EventsCalendarComponent),
  },

  {
    path: 'events/:slug',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/events-calendar/components/events-calendar-details/events-calendar-details.component'
      ).then((m) => m.EventsCalendarDetailsComponent),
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
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/coop-training/components/dga-coop-training/dga-coop-training.component'
      ).then((m) => m.DgaCoopTrainingComponent),
  },
  {
    path: 'services/request-service/request-coop-training-program/coop-training',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/coop-training/components/dga-coop-training-form/dga-coop-training-form.component'
      ).then((m) => m.DgaCoopTrainingFormComponent),
  },
  {
    path: 'request-coop-training-program',
    redirectTo: '/services/request-service/request-coop-training-program',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/request-coop-training-program',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/coop-training/components/dga-coop-training/dga-coop-training.component'
      ).then((m) => m.DgaCoopTrainingComponent),
  },
  {
    path: 'services/request-service/request-coop-training-program/coop-training',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/coop-training/components/dga-coop-training-form/dga-coop-training-form.component'
      ).then((m) => m.DgaCoopTrainingFormComponent),
  },

  // License Service
  {
    path: 'request-non-networked-water-license',
    redirectTo: 'services/request-non-networked-water-license',
    pathMatch: 'full',
  },
  {
    path: 'request-service/request-non-networked-water-license',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/license-request/non-network-water/non-network-water-license-request.component'
      ).then((m) => m.NonNetworkWaterLicenseRequestComponent),
  },
  {
    path: 'request-non-potable-water-license',
    redirectTo: 'services/request-non-potable-water-license',
    pathMatch: 'full',
  },
  {
    path: 'request-service/request-non-potable-water-license',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/license-request/non-potable-water/non-potable-water-license-request.component'
      ).then((m) => m.NonPotableWaterLicenseRequestComponent),
  },

  // New Open Data
  {
    path: 'open-data-overview',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/new-open-data/components/open-data-overview/open-data-overview.component'
      ).then((m) => m.OpenDataOverviewComponent),
  },
  {
    path: 'open-data-policy',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/new-open-data/components/open-data-policy/open-data-policy.component'
      ).then((m) => m.OpenDataPolicyComponent),
  },
  {
    path: 'open-data-request',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/new-open-data/components/open-data-request/open-data-request.component'
      ).then((m) => m.OpenDataRequestComponent),
  },
  {
    path: 'open-data-library',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/new-open-data/components/open-data-library/open-data-library.component'
      ).then((m) => m.OpenDataLibraryComponent),
  },

  // Public Data
  {
    path: 'freedom-of-information-overview',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/public-data/components/freedom-of-information-overview/freedom-of-information-overview.component'
      ).then((m) => m.FreedomOfInformationOverviewComponent),
  },
  {
    path: 'public-data-request',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/public-data/components/public-data-request/public-data-request.component'
      ).then((m) => m.PublicDataRequestComponent),
  },

  // Community
  {
    path: 'community-participation',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/community-participation/components/community-participation/community-participation.component'
      ).then((m) => m.CommunityParticipationComponent),
  },
  {
    path: 'public-visuals',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/public-visual/components/public-visuals/public-visuals.component'
      ).then((m) => m.PublicVisualsComponent),
  },

  {
    path: 'public-visuals/:surveySlug',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/public-visual/components/public-visuals-details/public-visuals-details.component'
      ).then((m) => m.PublicVisualsDetailsComponent),
  },
  {
    path: 'public-visuals/:surveySlug/complete-survey',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/public-visual/components/survey-form/survey-form.component'
      ).then((m) => m.SurveyFormComponent),
  },

  {
    path: 'water-academy',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/water-academy/water-academy.component'
      ).then((m) => m.WaterAcademyComponent),
  },
  environment.staging
    ? {
      path: 'consumption-tariff',
      loadComponent: () =>
        import(
          './features/static-pages/components/consumption-tariff/consumption-tariff.component'
        ).then((m) => m.ConsumptionTariffComponent),
    }
    : {
      path: 'consumption-tariff',
      redirectTo: '/404',
      pathMatch: 'full',
    },

  {
    path: 'digital-accessibility-policy',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/static-pages/components/accessibility-policy/accessibility-policy.component'
      ).then((m) => m.AccessibilityPolicyComponent),
  },

  // Supplier relations
  {
    path: 'supplier-relations',
    canActivate: [SystemMaintenanceGuard],
    loadComponent: () =>
      import(
        './features/Supplier-relations/components/Supplier-relations/Supplier-relations.component'
      ).then((m) => m.SupplierRelationsComponent),
  },
  // archive routes
  // { path: 'journey-swa', component: JourneySwaComponent },

  // --------------------------------------------------------------------------------------------------------------

  // { path: 'tamkeen', component: TamkeenComponent },

  //system-maintenance
  {
    path: 'system-maintenance',
    loadComponent: () =>
      import(
        './features/static-pages/components/system-maintenance/system-maintenance.component'
      ).then((m) => m.SystemMaintenanceComponent),
    pathMatch: 'full',
  },
  // 404
  {
    path: '404',
    loadComponent: () =>
      import(
        './features/static-pages/components/page-not-found/page-not-found.component'
      ).then((m) => m.PageNotFoundComponent),
  },
  { path: '**', redirectTo: '/404' },
];
