// root routing module angular 18

import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './features/static-pages/components/page-not-found/page-not-found.component';
import { DgaHomeComponent } from './features/static-pages/components/dga-home/dga-home.component';
import { DgaSingleNewsComponent } from './features/news/components/dga-single-news/dga-single-news.component';
import { DgaAllNewsComponent } from './features/news/components/dga-all-news/dga-all-news.component';
import { DgaServicesComponent } from './features/service-layout/components/dga-services/dga-services.component';
import { DgaServiceDetailComponent } from './features/service-layout/components/dga-services/dga-service-detail/dga-service-detail.component';
import { DgaAboutUsComponent } from './features/static-pages/components/dga-about-us/dga-about-us.component';
import { DgaLocalContentComponent } from './features/static-pages/components/dga-local-content/dga-local-content.component';
import { DgaRegulationsRulesComponent } from './features/static-pages/components/dga-regulations-rules/dga-regulations-rules.component';
import { DgaVisitComponent } from './features/Communicate-with-president/components/dga-visit-president/dga-visit-president.component';
import { DgaComplaintComponent } from './features/complaint-v1/components/dga-complaint/dga-complaint.component';
import { DgaBoardOfDirectorsComponent } from './features/static-pages/components/dga-board-of-directors/dga-board-of-directors.component';
import { DgaSiteMapComponent } from './features/site-map/components/dga-site-map/dga-site-map.component';
import { DgaFAQComponent } from './features/faqs/components/dga-faq/dga-faq.component';
import { DgaOrganizationStructureComponent } from './features/static-pages/components/dga-organization-structure/dga-organization-structure.component';
import { DgaSustainabilityComponent } from './features/static-pages/components/dga-sustainability/dga-sustainability.component';
import { DgaCommunityPageComponent } from './features/static-pages/components/dga-community-page/dga-community-page.component';
import { DgaReportsComponent } from './features/reports/components/dga-reports/dga-reports.component';
import { DgaVisionComponent } from './features/static-pages/components/dga-vision/dga-vision.component';
import { DgaRelatedSectorsComponent } from './features/sector-governance/components/dga-related-sectors/dga-related-sectors.component';
import { DgaNationalWaterStrategyComponent } from './features/static-pages/components/dga-national-water-strategy/dga-national-water-strategy.component';
import { DgaOpenDataComponent } from './features/open-data/components/dga-open-data/dga-open-data.component';
import { DgaPoliciesComponent } from './features/policies-and-legal/components/dga-policies/dga-policies.component';
import { DgaWaterAuthorityStrategyComponent } from './features/static-pages/components/dga-water-authority-strategy/dga-water-authority-strategy.component';
import { CommunicationChannelsComponent } from './features/communication-channels/components/communication-channels/communication-channels.component';
import { DgaWaterSectorGovernanceComponent } from './features/sector-governance/components/dga-water-sector-governance/dga-water-sector-governance.component';
import { DgaResearchAreasComponent } from './features/WTIIRA/components/dga-research-areas/dga-research-areas.component';
import { DgaRequestVisitComponent } from './features/Communicate-with-president/components/dga-request-visit/dga-request-visit.component';
// import { DgaEscalateComplaintsComponent } from './dga-escalate-complaints/dga-escalate-complaints.component';
import { DgaBillCalculatorComponent } from './features/bill-calculator/components/dga-bill-calculator/dga-bill-calculator.component';
import { DgaOpenDataRequestComponent } from './features/open-data/components/dga-open-data-request/dga-open-data-request.component';
import { DgaEventPageComponent } from './features/events/components/dga-event-page/dga-event-page.component';
import { DgaEventFormComponent } from './features/events/components/dga-event-form/dga-event-form.component';
import { SearchResultsComponent } from './features/search-results-list/components/search-results/search-results.component';
import { TamkeenComponent } from './features/static-pages/components/tamkeen/tamkeen.component';
import { DgaAllNewsWithoutPaginationComponent } from './features/news/components/dga-all-news-without-pagination/dga-all-news-without-pagination.component';
import { ComponentsListComponent } from './_shared/dga-components/components-list/components-list.component';
import { LicensedEntitiesComponent } from './features/licensed/components/licensed-entities/licensed-entities.component';
import { CitizensViolationReportsComponent } from './features/citizens-violation/components/citizens-violation-reports/citizens-violation-reports.component';
import { DgaTransactionInqueryFormComponent } from './features/transaction-inquery/components/dga-transaction-inquery-form/dga-transaction-inquery-form.component';
import { DgaTransactionInqueryComponent } from './features/transaction-inquery/components/dga-transaction-inquery/dga-transaction-inquery.component';
import { SkipPrerenderGuard } from './core/guards/skip-prerender.guard';
import { DgaComplaintV2Component } from './features/complaint-v2/components/dga-complaint-v2/dga-complaint-v2.component';
import { DgaVisitV2Component } from './features/Communicate-with-president/components/dga-visit-president-v2/dga-visit-president-v2.component';
import { VerifyLicenseComponent } from './features/licensed/components/verify-license/verify-license.component';
import { SawqiUiComponent } from './features/SAWQI/components/sawqi-ui/sawqi-ui.component';
import { SawqiServiceRequestComponent } from './features/SAWQI/components/sawqi-service-request/sawqi-service-request.component';
import { JourneySwaComponent } from './features/static-pages/components/journey-swa/journey-swa.component';
import { DgaCoopTrainingFormComponent } from './features/coop-training/components/dga-coop-training-form/dga-coop-training-form.component';
import { DgaCoopTrainingComponent } from './features/coop-training/components/dga-coop-training/dga-coop-training.component';
import { DgaInvestmentChancesComponent } from './features/investment-and-localization/components/dga-investment-chances/dga-investment-chances.component';
import { DgaLocalizationFieldComponent } from './features/investment-and-localization/components/dga-localization-field/dga-localization-field.component';
import { DgalocalizationItemsComponent } from './features/investment-and-localization/components/dga-localization-items/dga-localization-items.component';
import { DgaSatisfactionSurveyComponent } from './features/satisfaction-survey/components/dga-satisfaction-survey/dga-satisfaction-survey.component';
import { DgaLaborateiesWatiiraComponent } from './features/WTIIRA/components/dga-laborateies-watiira/dga-laborateies-watiira.component';
import { DgaPatentsComponent } from './features/WTIIRA/components/dga-patents/dga-patents.component';
import { DgaPilotPlantComponent } from './features/WTIIRA/components/dga-pilot-plant/dga-pilot-plant.component';
import { DgaWatiiraLayoutComponent } from './features/WTIIRA/components/dga-watiira-layout/dga-watiira-layout.component';
import { DgaWatiiraComponent } from './features/WTIIRA/components/dga-watiira/dga-watiira.component';
import { WaterIncidentReportSubmissionComponent } from './features/water-incident-report/components/water-incident-report-submission/water-incident-report-submission.component';
import { LicenseServiceRequestComponent } from './features/license-service-request/license-service-request.component';
import { ServiceLvlComponent } from './features/static-pages/components/service-lvl/service-lvl.component';
import { WaterIncidentReportAiComponent } from './features/water-incident-report-ai/components/water-incident-report-ai/water-incident-report-ai.component';
import { ElmComplaintEscalationComponent } from './features/elm-complaint-escalation/elm-complaint-escalation.component';
import { ElmComplaintInquiryComponent } from './features/elm-complaint-inquiry/elm-complaint-inquiry.component';
import { ElmDgaVisitPresidentComponentComponent } from './features/Communicate-with-president/elm-dga-visit-president.component/elm-dga-visit-president.component.component';
import { OpenDataOverviewComponent } from './features/new-open-data/components/open-data-overview/open-data-overview.component';
import { OpenDataPolicyComponent } from './features/new-open-data/components/open-data-policy/open-data-policy.component';
import { OpenDataRequestComponent } from './features/new-open-data/components/open-data-request/open-data-request.component';
import { OpenDataLibraryComponent } from './features/new-open-data/components/open-data-library/open-data-library.component';
import { FreedomOfInformationOverviewComponent } from './features/public-data/components/freedom-of-information-overview/freedom-of-information-overview.component';
import { PublicDataRequestComponent } from './features/public-data/components/public-data-request/public-data-request.component';
import { CommunityParticipationComponent } from './features/community-participation/components/community-participation/community-participation.component';
import { JadaratComponent } from './features/jadarat/jadarat.component';


export const routes: Routes = [
  // pages

  { path: '', component: DgaHomeComponent, pathMatch: 'full' },
  { path: 'home', component: DgaHomeComponent, pathMatch: 'full' },
  { path: 'about-us', component: DgaAboutUsComponent },
  { path: 'local-content', component: DgaLocalContentComponent },
  { path: 'regulations-rules', component: DgaRegulationsRulesComponent },
  // { path: 'request-visit/visit-president', component: DgaVisitComponent }, v1
  { path: 'request-visit/visit-president', component: DgaVisitV2Component }, // v2
  { path: 'request-visit/elm-visit-president', component: ElmDgaVisitPresidentComponentComponent }, // elm
  { path: 'components', component: ComponentsListComponent },
  { path: 'board-of-directors', component: DgaBoardOfDirectorsComponent },
  { path: 'site-map', component: DgaSiteMapComponent },
  { path: 'faq', component: DgaFAQComponent },
  {
    path: 'organization-structure',
    component: DgaOrganizationStructureComponent,
  },
  { path: 'sustainability', component: DgaSustainabilityComponent },
  { path: 'community-page', component: DgaCommunityPageComponent },
  { path: 'reports', component: DgaReportsComponent },
  { path: 'vision', component: DgaVisionComponent },
  { path: 'related-sectors/:slug', component: DgaRelatedSectorsComponent },
  {
    path: 'open-data',
    component: DgaOpenDataComponent,
    canActivate: [SkipPrerenderGuard],
    data: { skipPrerender: false }  // ← أضف هذا
  },
  { path: 'water-strategy', component: DgaNationalWaterStrategyComponent },
  { path: 'search', component: SearchResultsComponent },
  { path: 'terms-and-policies', component: DgaPoliciesComponent },
  { path: 'use-and-disclaimer', component: DgaPoliciesComponent },
  { path: 'privacy-policy', component: DgaPoliciesComponent },
  { path: 'intellectual-property-rights', component: DgaPoliciesComponent },
  { path: 'swa-strategy', component: DgaWaterAuthorityStrategyComponent },
  { path: 'communication-channels', component: CommunicationChannelsComponent },
  { path: 'jadarat', component: JadaratComponent },
  {
    path: 'water-sector-governance',
    component: DgaWaterSectorGovernanceComponent,
  },
  { path: 'wtiira', component: DgaWatiiraLayoutComponent },
  { path: 'about-institute', redirectTo: 'wtiira/about-institute' },
  { path: 'wtiira/about-institute', component: DgaWatiiraComponent },
  { path: 'laborateis-watiira', redirectTo: 'wtiira/laborateis-watiira' },
  {
    path: 'wtiira/laborateis-watiira',
    component: DgaLaborateiesWatiiraComponent,
  },
  { path: 'patents', redirectTo: 'wtiira/patents' },
  { path: 'wtiira/patents', component: DgaPatentsComponent },
  { path: 'research-areas', redirectTo: 'wtiira/research-areas' },
  { path: 'wtiira/research-areas', component: DgaResearchAreasComponent },
  { path: 'pilot-plant', redirectTo: 'wtiira/pilot-plant' },
  { path: 'wtiira/pilot-plant', component: DgaPilotPlantComponent },
  { path: 'licensed-entities', component: LicensedEntitiesComponent },
  { path: 'licensed-entities/:id', component: VerifyLicenseComponent },

  { path: 'service-level-agreement', component: ServiceLvlComponent },
  // --------------------------------------------------------------------------------------------------------------

  // news routes
  { path: 'news/:id', component: DgaSingleNewsComponent },
  { path: 'news', component: DgaAllNewsComponent },
  { path: 'all-news', component: DgaAllNewsWithoutPaginationComponent },

  // --------------------------------------------------------------------------------------------------------------

  // services routes
  { path: 'services', component: DgaServicesComponent },
  { path: 'services/:slug', component: DgaServiceDetailComponent },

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

  // استعلام عن الشكوى v2

  {
    path: 'escalate-complaints',
    redirectTo: '/services/request-service/escalate-complaints',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/escalate-complaints',
    component: DgaComplaintV2Component,
  },

  // استعلام عن الشكوى v2
  {
    path: 'inquiry-complaints',
    redirectTo: '/services/request-service/inquiry-complaints',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/inquiry-complaints',
    component: DgaComplaintV2Component,
  },

  // استعلام عن الشكوى elm

  {
    path: 'elm-complaint-escalation',
    redirectTo: '/services/request-service/elm-complaint-escalation',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/elm-complaint-escalation',
    component: ElmComplaintEscalationComponent,
  },

  // استعلام عن الشكوى elm
  {
    path: 'elm-complaint-inquiry',
    redirectTo: '/services/request-service/elm-complaint-inquiry',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/elm-complaint-inquiry',
    component: ElmComplaintInquiryComponent,
  },

  // خدمة البلاغات
  {
    path: 'submit-citizens-violation-report',
    redirectTo: '/services/request-service/submit-citizens-violation-report',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report',
    component: CitizensViolationReportsComponent,
  },

  // استعلام عن بلاغ
  {
    path: 'inquiry-citizens-violation-report',
    redirectTo: '/services/request-service/inquiry-citizens-violation-report',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/inquiry-citizens-violation-report',
    component: CitizensViolationReportsComponent,
  },

  // خدمة البلاغات
  {
    path: 'submit-citizens-violation-report2',
    redirectTo: '/services/request-service/submit-citizens-violation-report2',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report2',
    component: WaterIncidentReportSubmissionComponent,
  },

  // ai
  {
    path: 'submit-citizens-violation-report-ai',
    redirectTo: '/services/request-service/submit-citizens-violation-report-ai',
    pathMatch: 'full',
  },
  {
    path: 'services/request-service/submit-citizens-violation-report-ai',
    component: WaterIncidentReportAiComponent,
  },

  // حاسبة الفاتورة
  {
    path: 'services/service-calculator/water-bill-calculator',
    component: DgaBillCalculatorComponent,
  },

  // طلب الشكوى
  {
    path: 'escalate-complaints-request',
    redirectTo: '/services/escalate-complaints-request',
  },
  { path: 'request-visit', component: DgaRequestVisitComponent },
  { path: 'request-open-data', component: DgaOpenDataRequestComponent },

  // الاستعلام عن معاملة
  // {
  //   path: 'request-transaction-inquiry',
  //   redirectTo: '/services/request-service/request-transaction-inquiry',
  // },
  {
    path: 'services/request-service/request-transaction-inquiry',
    component: DgaTransactionInqueryComponent,
  },
  {
    path: 'services/request-service/request-transaction-inquiry/transaction-inquiry',
    component: DgaTransactionInqueryFormComponent,
  },

  // swaqi routes
  {
    path: 'request-saudi-water-quality-index',
    redirectTo: '/services/request-service/request-saudi-water-quality-index',
  },
  {
    path: 'services/request-service/request-saudi-water-quality-index',
    component: SawqiServiceRequestComponent,
  },
  {
    path: 'services/request-service/request-saudi-water-quality-index/sawqi',
    component: SawqiUiComponent,
  },

  // investment chances
  { path: 'investment-chances', component: DgaInvestmentChancesComponent },
  { path: 'localization-field', component: DgaLocalizationFieldComponent },
  { path: 'localization-item/:id', component: DgalocalizationItemsComponent },

  // satisfaction survey service
  { path: 'satisfaction-survey', component: DgaSatisfactionSurveyComponent },

  // --------------------------------------------------------------------------------------------------------------

  // events routes
  // { path: 'event/:id', component: DgaEventPageComponent },
  // { path: 'event/:community/registration', component: DgaEventFormComponent },


  // co-op transaction
  // {
  //   path: 'request-coop-training-program',
  //   redirectTo: '/services/request-service/request-coop-training-program',
  // },
  // {
  //   path: 'services/request-service/request-coop-training-program',
  //   component: DgaCoopTrainingComponent,
  // },
  // {
  //   path: 'services/request-service/request-coop-training-program/coop-training',
  //   component: DgaCoopTrainingFormComponent,
  // },
  // { path: 'request-coop-training-program', redirectTo: '/services/request-service/request-coop-training-program' },
  // { path: 'services/request-service/request-coop-training-program', component: DgaCoopTrainingComponent, },
  // { path: 'services/request-service/request-coop-training-program/coop-training', component: DgaCoopTrainingFormComponent },


  {
    path: 'request-non-networked-water-license',
    redirectTo: 'services/request-non-networked-water-license', // services / :slug
  },
  {
    path: 'request-service/request-non-networked-water-license',
    component: LicenseServiceRequestComponent,
  },

  // new open data
  {
    path: 'open-data-overview',
    component: OpenDataOverviewComponent,
  },
  {
    path: 'open-data-policy',
    component: OpenDataPolicyComponent,
  }, {
    path: 'open-data-request',
    component: OpenDataRequestComponent,
  }, {
    path: 'open-data-library',
    component: OpenDataLibraryComponent,
  },

  // public data
  {
    path: 'freedom-of-information-overview',
    component: FreedomOfInformationOverviewComponent,
  },
  {
    path: 'public-data-request',
    component: PublicDataRequestComponent,
  },

  // community-participation
  {
    path: 'community-participation',
    component: CommunityParticipationComponent
  },
  // archive routes
  // { path: 'journey-swa', component: JourneySwaComponent },

  // --------------------------------------------------------------------------------------------------------------

  // { path: 'tamkeen', component: TamkeenComponent },
  { path: '404', component: PageNotFoundComponent },
  { path: '**', redirectTo: '/404' },
];
