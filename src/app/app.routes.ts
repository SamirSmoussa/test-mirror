// root routing module angular 18

import { Routes } from '@angular/router';
import { BoardOfDirectorsComponent } from './board-of-directors/board-of-directors.component';
import { ComponentsListComponent } from './components-list/components-list.component';
import { HomeComponent } from './home/home.component';
import { LicenseRequestFormComponent } from './licenses/license-request-form/license-request-form.component';
import { LicensesComponent } from './licenses/licenses.component';
import { LoginComponent } from './login/login.component';
import { NewsAllComponent } from './news/news-all/news-all.component';
import { NewsComponent } from './news/news.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { RegulationsComponent } from './regulations/regulations.component';
import { ServiceDetailComponent } from './services/service-detail/service-detail.component';
import { ServicesComponent } from './services/services.component';
import { VisitComponent } from './services/visit-president/visit-president.component';
import { SlaComponent } from './sla/sla.component';
import { TamkeenComponent } from './tamkeen/tamkeen.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'privacy', component: PrivacyComponent },
  { path: 'news/:id', component: NewsComponent },
  { path: 'news', component: NewsAllComponent },
  { path: 'login', component: LoginComponent },
  { path: 'regulations', component: RegulationsComponent },
  { path: 'licenses', component: LicensesComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'services/:slug', component: ServiceDetailComponent },
  { path: 'sla', component: SlaComponent },
  { path: 'tamkeen', component: TamkeenComponent },
  {
    path: 'services/visit-eservice/visit-president',
    component: VisitComponent,
  },
  { path: 'components', component: ComponentsListComponent },
  { path: 'services/licenses/request', component: LicenseRequestFormComponent },
  { path: 'board-of-directors', component: BoardOfDirectorsComponent },

  // { path: 'services/test', component: LicenseRequestFormComponent },

  { path: '404', component: PageNotFoundComponent },
  { path: '**', redirectTo: '/404' },
];
