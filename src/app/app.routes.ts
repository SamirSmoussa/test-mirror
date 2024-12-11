// root routing module angular 18

import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { DgaHomeComponent } from './dga-home/dga-home.component';
import { DgaSingleNewsComponent } from './dga-single-news/dga-single-news.component';
import { DgaAllNewsComponent } from './dga-all-news/dga-all-news.component';
import { DgaServicesComponent } from './dga-services/dga-services.component';
import { DgaServiceDetailComponent } from './dga-services/dga-service-detail/dga-service-detail.component';
import { DgaAboutUsComponent } from './dga-about-us/dga-about-us.component';
import { DgaLocalContentComponent } from './dga-local-content/dga-local-content.component';
import { DgaRegulationsRulesComponent } from './dga-regulations-rules/dga-regulations-rules.component';
import { DgaVisitComponent } from './dga-services/dga-visit-president/dga-visit-president.component';
import { DgaComplaintComponent } from './services/dga-complaint/dga-complaint.component';
import { DgaBoardOfDirectorsComponent } from './dga-board-of-directors/dga-board-of-directors.component';
import { DgaSiteMapComponent } from './dga-site-map/dga-site-map.component';
import { DgaFAQComponent } from './dga-faq/dga-faq.component';
import { DgaOrganizationStructureComponent } from './dga-organization-structure/dga-organization-structure.component';
import { DgaSustainabilityComponent } from './dga-sustainability/dga-sustainability.component';
import { DgaCommunityPageComponent } from './dga-community-page/dga-community-page.component';
import { DgaReportsComponent } from './dga-reports/dga-reports.component';
import { DgaVisionComponent } from './dga-vision/dga-vision.component';
import { DgaRelatedSectorsComponent } from './dga-related-sectors/dga-related-sectors.component';
import { DgaNationalWaterStrategyComponent } from './dga-national-water-strategy/dga-national-water-strategy.component';
import { DgaOpenDataComponent } from './dga-open-data/dga-open-data.component';
import { DgaPoliciesComponent } from './dga-policies/dga-policies.component';
import { DgaWaterAuthorityStrategyComponent } from './dga-water-authority-strategy/dga-water-authority-strategy.component';
import { CommunicationChannelsComponent } from './communication-channels/communication-channels.component';
import { DgaWaterSectorGovernanceComponent } from './dga-water-sector-governance/dga-water-sector-governance.component';
import { DgaWatiiraLayoutComponent } from './dga-watiira-layout/dga-watiira-layout.component';
import { DgaWatiiraComponent } from './dga-watiira/dga-watiira.component';
import { DgaLaborateiesWatiiraComponent } from './dga-laborateies-watiira/dga-laborateies-watiira.component';
import { DgaPatentsComponent } from './dga-patents/dga-patents.component';
import { DgaResearchAreasComponent } from './dga-research-areas/dga-research-areas.component';
import { DgaPilotPlantComponent } from './dga-pilot-plant/dga-pilot-plant.component';
import { DgaRequestVisitComponent } from './dga-request-visit/dga-request-visit.component';
import { DgaEscalateComplaintsComponent } from './dga-escalate-complaints/dga-escalate-complaints.component';
import { DgaBillCalculatorComponent } from './dga-bill-calculator/dga-bill-calculator.component';
import { DgaOpenDataRequestComponent } from './dga-open-data-request/dga-open-data-request.component';
import { DgaEventPageComponent } from './dga-event-page/dga-event-page.component';
import { DgaEventFormComponent } from './dga-event-page/dga-event-form/dga-event-form.component';
import { SearchResultsComponent } from './search-results/search-results.component';
import { TamkeenComponent } from './tamkeen/tamkeen.component';
import { DgaAllNewsWithoutPaginationComponent } from './dga-all-news-without-pagination/dga-all-news-without-pagination.component';
import { ComponentsListComponent } from './components-list/components-list.component';
import { LicensedEntitiesComponent } from './licensed-entities/licensed-entities.component';
import { LicenseRequestFormComponent } from './licenses/license-request-form/license-request-form.component';
import { VerifyLicenseComponent } from './verify-license/verify-license.component';
import { DgaTransactionInqueryComponent } from './dga-transaction-inquery/dga-transaction-inquery.component';
import { DgaTransactionInqueryFormComponent } from './dga-transaction-inquery/dga-transaction-inquery-form/dga-transaction-inquery-form.component';

export const routes: Routes = [
  { path: '', component: DgaHomeComponent, pathMatch: 'full' },
  // { path: '/', component: DgaHomeComponent, pathMatch: 'full' },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: 'news/:id', component: DgaSingleNewsComponent },
  // { path: 'news', component: NewsAllComponent },
  { path: 'news', component: DgaAllNewsComponent },
  { path: 'all-news', component: DgaAllNewsWithoutPaginationComponent },

  // { path: 'login', component: LoginComponent },
  // { path: 'regulations', component: RegulationsComponent },
  // { path: 'licenses', component: LicensesComponent },
  // { path: 'services', component: ServicesComponent },
  { path: 'services', component: DgaServicesComponent },

  // { path: 'services/:slug', component: ServiceDetailComponent },
  { path: 'services/:slug', component: DgaServiceDetailComponent },
  // { path: 'sla', component: SlaComponent },
  // { path: 'tamkeen', component: TamkeenComponent },
  // { path: 'posts', component: PostsComponent },
  // { path: 'services2', component: Services2Component },
  // { path: 'services2/:slug', component: ServicesDetails2Component },
  // { path: 'about-us', component: AboutUsComponent },
  { path: 'about-us', component: DgaAboutUsComponent },
  // { path: 'local-content', component: LocalContentComponent },
  { path: 'local-content', component: DgaLocalContentComponent },
  // { path: 'regulations-rules', component: RegulationsRulesComponent },
  { path: 'regulations-rules', component: DgaRegulationsRulesComponent },
  // { path: 'Icons', component: IconsBoxComponent },
  // { path: 'verify-license/:id', component: VerifyLicenseComponent },

  // { path: 'testing-page', component: TroubleshootingPageComponent },

  // {
  //   path: 'services/visit-eservice/visit-president',
  //   component: VisitComponent,
  // },
  {
    path: 'request-visit/visit-president',
    component: DgaVisitComponent,
  },

  // تصعيد الشكوى
  {
    path: 'escalate-complaints',
    redirectTo: '/services/request-service/escalate-complaints',
    pathMatch: 'full' // Ensure exact match before redirection
  },
  {
    path: 'services/request-service/escalate-complaints',
    component: DgaComplaintComponent,
  },

  // استعلام عن الشكوى
  {
    path: 'inquiry-complaints',
    redirectTo: '/services/request-service/inquiry-complaints',
    pathMatch: 'full' // Ensure exact match before redirection
  },
  {
    path: 'services/request-service/inquiry-complaints',
    component: DgaComplaintComponent,
  },


  { path: 'licensed-entities', component: LicensedEntitiesComponent },
  // { path: 'licensed-entities/:id', component: EntityDetailsComponent },
  { path: 'licensed-entities/:id', component: VerifyLicenseComponent },

  { path: 'components', component: ComponentsListComponent },
  { path: 'services/licenses/request', component: LicenseRequestFormComponent },
  { path: 'board-of-directors', component: DgaBoardOfDirectorsComponent },
  { path: 'site-map', component: DgaSiteMapComponent },
  // { path: 'faq', component: FAQComponent },
  { path: 'faq', component: DgaFAQComponent },
  // { path: 'organization-structure', component: OrganizationStructureComponent },
  {
    path: 'organization-structure',
    component: DgaOrganizationStructureComponent,
  },
  // { path: 'sustainability', component: SustainabilityComponent },
  { path: 'sustainability', component: DgaSustainabilityComponent },
  //{ path: '', component: OrganizationStructureComponent },
  // { path: 'community-page', component: CommunityPageComponent },
  { path: 'community-page', component: DgaCommunityPageComponent },
  // { path: 'reports', component: ReportsComponent },
  { path: 'reports', component: DgaReportsComponent },
  // { path: 'media-center', component: MediaCenterV2Component },
  // { path: 'media-center-old', component: MediaCenterComponent },
  // { path: 'vision', component: VisionComponent },
  { path: 'vision', component: DgaVisionComponent },

  // { path: 'RelatedSectors', component: RelatedSectorsComponent },
  // { path: 'related-sectors/:slug', component: RelatedSectorsComponent },
  { path: 'related-sectors/:slug', component: DgaRelatedSectorsComponent },

  // {path: 'search-results', component: SearchResultsComponent},
  // { path: 'open-data', component: OpenDataComponent },
  { path: 'open-data', component: DgaOpenDataComponent },
  // { path: 'water-strategy', component: NationalWaterStrategyComponent },
  { path: 'water-strategy', component: DgaNationalWaterStrategyComponent },
  { path: 'search', component: SearchResultsComponent },
  // { path: 'terms-and-policies', component: PoliciesComponent },
  { path: 'terms-and-policies', component: DgaPoliciesComponent },
  // { path: 'use-and-disclaimer', component: PoliciesComponent },
  { path: 'use-and-disclaimer', component: DgaPoliciesComponent },
  // { path: 'privacy-policy', component: PoliciesComponent },
  { path: 'privacy-policy', component: DgaPoliciesComponent },
  // { path: 'intellectual-property-rights', component: PoliciesComponent },
  { path: 'intellectual-property-rights', component: DgaPoliciesComponent },
  // { path: 'swa-strategy', component: WaterAuthorityStrategyComponent },
  { path: 'swa-strategy', component: DgaWaterAuthorityStrategyComponent },
  { path: 'communication-channels', component: CommunicationChannelsComponent },
  // {
  //   path: 'communication-channels',
  //   component: DgaCommunicationChannelsComponent,
  // },
  {
    path: 'water-sector-governance',
    component: DgaWaterSectorGovernanceComponent,
  },
  //{
  //   path: 'water-sector-governance',
  //   component: WaterSectorGovernanceComponent,
  // },
  // {
  //   path: 'watiira',
  //   component: WatiiraLayoutComponent,
  // },
  {
    path: 'wtiira',
    component: DgaWatiiraLayoutComponent,
  },
  {
    path: 'about-institute',
    redirectTo: 'wtiira/about-institute',
  },
  {
    path: 'wtiira/about-institute',
    component: DgaWatiiraComponent,
  },

  {
    path: 'laborateis-watiira',
    redirectTo: 'wtiira/laborateis-watiira',
  },
  {
    path: 'wtiira/laborateis-watiira',
    component: DgaLaborateiesWatiiraComponent,
  },
  {
    path: 'patents',
    redirectTo: 'wtiira/patents',
  },
  {
    path: 'wtiira/patents',
    component: DgaPatentsComponent,
  },
  {
    path: 'research-areas',
    redirectTo: 'wtiira/research-areas',
  }
  ,
  {
    path: 'wtiira/research-areas',
    component: DgaResearchAreasComponent,
  },
  {
    path: 'pilot-plant',
    redirectTo: 'wtiira/pilot-plant',
  },
  {
    path: 'wtiira/pilot-plant',
    component: DgaPilotPlantComponent,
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
  {
    path: 'request-visit',
    component: DgaRequestVisitComponent,
  },
  // { path: 'services/test', component: LicenseRequestFormComponent },
  // {
  //   path: 'request-open-data',
  //   component: OpenDataRequestComponent,
  // },
  {
    path: 'request-open-data',
    component: DgaOpenDataRequestComponent,
  },
  {
    path: 'event/:id',
    component: DgaEventPageComponent,
  },
  {
    path: ':community/registration',
    component: DgaEventFormComponent,
  },

  // { path: '', component: HomeComponent, pathMatch: 'full' },
  // { path: 'home', component: HomeComponent },
  // { path: 'privacy', component: PrivacyComponent },
  // { path: 'news/:id', component: NewsComponent },
  // { path: 'news', component: NewsAllComponent },
  // { path: 'login', component: LoginComponent },
  // { path: 'regulations', component: RegulationsComponent },
  // { path: 'licenses', component: LicensesComponent },
  // { path: 'services', component: ServicesComponent },
  // { path: 'services/:slug', component: ServiceDetailComponent },
  // { path: 'sla', component: SlaComponent },
  { path: 'tamkeen', component: TamkeenComponent },
  // {
  //   path: 'services/visit-eservice/visit-president',
  //   component: VisitComponent,
  // },
  // { path: 'components', component: ComponentsListComponent },
  // { path: 'services/licenses/request', component: LicenseRequestFormComponent },
  // { path: 'board-of-directors', component: BoardOfDirectorsComponent },

  // { path: 'services/test', component: LicenseRequestFormComponent },

  // الاستعلام عن معاملة
  {
    path: 'request-transaction-inquiry',
    component: DgaTransactionInqueryComponent,
  }, {
    path: 'request-transaction-inquiry/transaction-inquiry',
    component: DgaTransactionInqueryFormComponent,
  },

  { path: '404', component: PageNotFoundComponent },
  { path: '**', redirectTo: '/404' },
];
