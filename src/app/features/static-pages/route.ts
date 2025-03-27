// src/app/features/static-pages/routes.ts
import { Routes } from '@angular/router';

// Import all static page components
import { DgaAboutUsComponent } from './components/dga-about-us/dga-about-us.component';
import { DgaBoardOfDirectorsComponent } from './components/dga-board-of-directors/dga-board-of-directors.component';
import { DgaCommunityPageComponent } from './components/dga-community-page/dga-community-page.component';
import { DgaHomeComponent } from './components/dga-home/dga-home.component';
import { DgaLocalContentComponent } from './components/dga-local-content/dga-local-content.component';
import { DgaNationalWaterStrategyComponent } from './components/dga-national-water-strategy/dga-national-water-strategy.component';
import { DgaOrganizationStructureComponent } from './components/dga-organization-structure/dga-organization-structure.component';
import { DgaRegulationsRulesComponent } from './components/dga-regulations-rules/dga-regulations-rules.component';
import { DgaSustainabilityComponent } from './components/dga-sustainability/dga-sustainability.component';
import { DgaVisionComponent } from './components/dga-vision/dga-vision.component';
import { DgaWaterAuthorityStrategyComponent } from './components/dga-water-authority-strategy/dga-water-authority-strategy.component';
import { JourneySwaComponent } from './components/journey-swa/journey-swa.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { TamkeenComponent } from './components/tamkeen/tamkeen.component';

export const STATIC_PAGES_ROUTES: Routes = [
  // Home routes
  { path: '', component: DgaHomeComponent, pathMatch: 'full' },
  { path: 'home', component: DgaHomeComponent, pathMatch: 'full' },

  // Main static pages
  { path: 'about-us', component: DgaAboutUsComponent },
  { path: 'board-of-directors', component: DgaBoardOfDirectorsComponent },
  { path: 'community-page', component: DgaCommunityPageComponent },
  { path: 'local-content', component: DgaLocalContentComponent },
  { path: 'organization-structure', component: DgaOrganizationStructureComponent },
  { path: 'sustainability', component: DgaSustainabilityComponent },
  { path: 'vision', component: DgaVisionComponent },
  { path: 'journey-swa', component: JourneySwaComponent },
  { path: 'tamkeen', component: TamkeenComponent },

  // Strategy and rules pages
  { path: 'water-strategy', component: DgaNationalWaterStrategyComponent },
  { path: 'swa-strategy', component: DgaWaterAuthorityStrategyComponent },
  { path: 'regulations-rules', component: DgaRegulationsRulesComponent },

  // Error page
  { path: '404', component: PageNotFoundComponent }
];