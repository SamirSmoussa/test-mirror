import { Routes } from '@angular/router';
import { HomeComponent } from './external/home/home.component';

import { AuthLaayoutComponent as AuthLayoutComponent } from './auth/auth-layout/auth-layout.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { PublicLayoutComponent } from './external/public-layout/public-layout.component';
import { RegisterationComponent } from './auth/registeration/registeration.component';
import { adminGuard, hasAnyRoleGuard, hasNoRolesGuard } from './_shared/_guards/admin.guard';
import { authGuard } from './_shared/_guards/auth.guard';
import { DashboardHomeComponent } from './dashboard/dashboard-home/dashboard-home.component';
import { DashboardLayoutComponent } from './dashboard/dashboard-layout/dashboard-layout.component';
import { DashboardUsersComponent } from './dashboard/dashboard-users/dashboard-users.component';
import { NotFoundComponent } from './external/errors/not-found/not-found.component';
import { ServerErrorComponent } from './external/errors/server-error/server-error.component';
import { TestErrorComponent } from './external/errors/test-error/test-error.component';
import { TestSecureFilesComponent } from './external/test-secure-files/test-secure-files.component';
import { LicensesComponent } from './dashboard/licenses/licenses.component';
import { TestTaskComponent } from './external/test-task/test-task.component';
import { EServicesComponent } from './pages/e-services/e-services.component';
import { GuidelinesComponent } from './pages/guidelines/guidelines.component';
import { FAQsComponent } from './pages/faqs/faqs.component';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';
import { ServiceDetailsComponent } from './pages/service-details/service-details.component';
import { EditAddUserComponent } from './dashboard/dashboard-users/edit-user/edit-add-user.component';
import { DashboardServiceComponent } from './dashboard/dashboard-service/dashboard-service.component';
import { AccountTypeSelectionComponent } from './auth/account-type-selection/account-type-selection.component';
import { ServiceDetailComponent } from './dashboard/service-detail/service-detail.component';
import { DashboardServiceRequestComponent } from './dashboard/dashboard-service-request/dashboard-service-request.component';
import { AccoutTypeDetailsComponent } from './auth/accout-type-details/accout-type-details.component';
import { DashboardRequestsComponent } from './dashboard/dashboard-requests/dashboard-requests.component';
import { RequestDetailComponent } from './dashboard/dashboard-requests/request-detail/request-detail.component';
import { DashboardMyProfileComponent } from './dashboard/dashboard-my-profile/dashboard-my-profile.component';
import { DashboardEstablishmentsComponent } from './dashboard/dashboard-establishments/dashboard-establishments.component';
import { DashboardAddEditEstablishmentComponent } from './dashboard/dashboard-establishments/dashboard-add-edit-establishment/dashboard-add-edit-establishment.component';
import { DashboardLicensesComponent } from './dashboard/dashboard-licenses/dashboard-licenses.component';
import { AddEditEstablishmentComponent } from './dashboard/dashboard-establishments/add-edit-establishment/add-edit-establishment.component';
import { AuthAddEditEstablishmentComponent } from './auth/add-establishment/auth-add-edit-establishment.component';
import { companyPendingForEditGuard } from './_shared/_guards/company-pending-for-edit.guard';
import { DashboardViewEstablishmentComponent } from './dashboard/dashboard-establishments/dashboard-view-establishment/dashboard-view-establishment.component';
import { ExcelImportComponent } from './dashboard/excel-import/excel-import.component';
import { MapShowCase1Component } from './dashboard/map-showcase-1/map-showcase-1.component';
// import { StrategicStoragesComponent } from './dashboard/dashboard-establishment-assets/strategic-storages/strategic-storages.component';
import { AddEditStrategicStorageComponent } from './dashboard/dashboard-establishment-assets/strategic-storages/add-edit-strategic-storage/add-edit-strategic-storage.component';
import { StrategicStoragesComponent } from './dashboard/dashboard-establishment-assets/strategic-storages/strategic-storages.component';
import { dashboardGuard } from './_shared/_guards/dashboard.guard';
import { ComponentsListComponent } from './dashboard/components-list/components-list.component';
import { preventUnsavedChangesGuard } from './_shared/_guards/prevent-unsaved-changes.guard';
import { InputsComponent } from './dashboard/components-list/inputs/inputs.component';
import { ProductionPlantsComponent } from './dashboard/dashboard-establishment-assets/production-plants/production-plants.component';
import { AddEditProductionPlantComponent } from './dashboard/dashboard-establishment-assets/production-plants/add-edit-production-plant/add-edit-production-plant.component';
import { TreatmentPlantsComponent } from './dashboard/dashboard-establishment-assets/treatment-plants/treatment-plants.component';
import { AddEditTreatmentPlantComponent } from './dashboard/dashboard-establishment-assets/treatment-plants/add-edit-treatment-plant/add-edit-treatment-plant.component';
import { VisitPresidentComponent } from './dashboard/visit-president/visit-president.component';
import { VisitDetailsComponent } from './dashboard/visit-president/visit-details/visit-details.component';
import { ServiceRatingsComponent } from './dashboard/service-rating/service-ratings.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      // { path: '', component: HomeComponent },
      { path: '', redirectTo: '/auth/login', pathMatch: 'full' },
      // { path: '', component: TestTaskComponent },
      // { path: 'about-us', component: TestTaskComponent },
      // { path: 'errors', component: TestErrorComponent },
      // { path: 'test-secure-files', component: TestSecureFilesComponent },
      // { path: 'not-found', component: NotFoundComponent },
      // { path: 'server-error', component: ServerErrorComponent },
      // { path: 'e-services', component: EServicesComponent },
      // { path: 'guidelines', component: GuidelinesComponent },
      // { path: 'faqs', component: FAQsComponent },
      // { path: 'contact-us', component: ContactUsComponent },
      // { path: 'service-details/:id', component: ServiceDetailsComponent },
    ],
  },
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      // First Level
      { path: 'login', component: LoginComponent },
      {
        path: 'register',
        component: RegisterationComponent,
      },
      // Second Level
      {
        runGuardsAndResolvers: 'always',
        canActivate: [authGuard],
        path: 'account-type',
        component: AccountTypeSelectionComponent,
      },
      // Third Level
      {
        runGuardsAndResolvers: 'always',
        canActivate: [authGuard, hasNoRolesGuard],
        path: 'account-type/detail',
        component: AccoutTypeDetailsComponent,
      },
      // Forth Level
      {
        path: ':username/establishment/add',
        component: AuthAddEditEstablishmentComponent,
        canActivate: [authGuard],
      },
      {
        path: ':companyId/establishment/edit',
        component: AuthAddEditEstablishmentComponent,
        canActivate: [authGuard, companyPendingForEditGuard],
      },
    ],
  },
  {
    path: 'dashboard',
    runGuardsAndResolvers: 'always',
    canActivate: [dashboardGuard],
    component: DashboardLayoutComponent,
    children: [
      // { path: 'home', component: DashboardHomeComponent },
      // { path: 'home', component: DashboardHomeComponent },
      { path: 'my-profile', component: DashboardMyProfileComponent },
      {
        path: 'users',
        component: DashboardUsersComponent,
        canActivate: [adminGuard],
      },

      // {
      //   canActivate: [adminGuard],
      //   path: 'users/add',
      //   component: EditAddUserComponent,
      // },

      // {
      //   path: 'users/edit/:username',
      //   component: EditAddUserComponent,
      //   canActivate: [adminGuard],
      // },
      {
        path: 'users/view/:username',
        component: EditAddUserComponent,
        canActivate: [adminGuard],
      },
      {
        canActivate: [hasAnyRoleGuard],
        path: 'establishments',
        component: DashboardEstablishmentsComponent,
      },
      {
        canActivate: [adminGuard],
        path: 'establishment/:username/add',
        component: DashboardAddEditEstablishmentComponent,
      },
      {
        path: 'establishment/view/:companyId',
        component: DashboardViewEstablishmentComponent,
        // canActivate: [adminGuard],
      },
      {
        path: 'establishment/edit/:companyId',
        component: DashboardAddEditEstablishmentComponent,
        canActivate: [adminGuard, companyPendingForEditGuard],
      },
      { path: 'services', component: DashboardServiceComponent },
      {
        path: 'services/:slug/service-detail',
        component: ServiceDetailComponent,
      },
      {
        path: 'services/:slug/service-request',
        component: DashboardServiceRequestComponent,
      },
      { path: 'licenses', component: DashboardLicensesComponent },
      { path: 'requests', component: DashboardRequestsComponent },
      { path: 'license-requests', component: DashboardRequestsComponent },
      // { path: 'requests/request-detail', component: RequestDetailComponent },
      { path: 'requests/:request_id/detail', component: RequestDetailComponent },
      { path: 'excel-import-to-form', component: ExcelImportComponent },
      { path: 'map', component: MapShowCase1Component },

      //  Assets section

      { path: 'strategic-storages', component: StrategicStoragesComponent },
      { path: 'strategic-storages/manage', component: AddEditStrategicStorageComponent },
      // { path: ':company_id/strategic-storages/view', component: AddEditStrategicStorageComponent },

      { path: 'production-plants', component: ProductionPlantsComponent },
      { path: 'production-plants/manage', component: AddEditProductionPlantComponent },

      { path: 'treatment-plants', component: TreatmentPlantsComponent },
      { path: 'treatment-plants/manage', component: AddEditTreatmentPlantComponent },

      {
        canActivate: [adminGuard],
        path: 'visit-president',
        component: VisitPresidentComponent,
      },
      {
        canActivate: [adminGuard],
        path: 'visit-president/visit-details/:requestNumber',
        component: VisitDetailsComponent,
      },

      {
        canActivate: [hasAnyRoleGuard],
        path: 'services-ratings',
        component: ServiceRatingsComponent,
      },

      {
        path: 'components',
        component: ComponentsListComponent,
        canDeactivate: [preventUnsavedChangesGuard],
        canActivate: [adminGuard],
      },
      // {
      //   path: 'inputs',
      //   component: InputsComponent,
      //   canDeactivate: [preventUnsavedChangesGuard],
      // },

      // { path: 'my-profile', component: DashboardMyProfileComponent }
    ],
  },
  { path: '**', redirectTo: 'auth/account-type' }, // Redirect any unknown paths to 'not-found'
  // { path: '**', redirectTo: 'not-found' }, // Redirect any unknown paths to 'not-found'
];
