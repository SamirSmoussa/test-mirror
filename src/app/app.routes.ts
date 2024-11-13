// root routing module angular 18

import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { DgaHomeComponent } from './dga-home/dga-home.component';

export const routes: Routes = [
  { path: '', component: DgaHomeComponent, pathMatch: 'full' },
  { path: 'home', component: DgaHomeComponent },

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
  // { path: 'tamkeen', component: TamkeenComponent },
  // {
  //   path: 'services/visit-eservice/visit-president',
  //   component: VisitComponent,
  // },
  // { path: 'components', component: ComponentsListComponent },
  // { path: 'services/licenses/request', component: LicenseRequestFormComponent },
  // { path: 'board-of-directors', component: BoardOfDirectorsComponent },

  // { path: 'services/test', component: LicenseRequestFormComponent },

  { path: '404', component: PageNotFoundComponent },
  { path: '**', redirectTo: '/404' },
];
