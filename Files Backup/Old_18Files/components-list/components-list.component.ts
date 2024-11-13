import { Component, OnInit, ViewChild } from '@angular/core';

import { DashboardCardComponent } from '../_shared/components/dashboard-card/dashboard-card.component';
import { TypographyComponent } from './typography/typography.component';
import { ColorsComponent } from './colors/colors.component';
import { ButtonsComponent } from './buttons/buttons.component';
import { InputsComponent } from './inputs/inputs.component';
import { DropdownsComponent } from './dropdowns/dropdowns.component';
import { CheckboxesComponent } from './checkboxes/checkboxes.component';
import { TogglesComponent } from './toggles/toggles.component';
import { TooltipsComponent } from './tooltips/tooltips.component';


@Component({
  selector: 'app-components-list',
  standalone: true,
  imports: [
    DashboardCardComponent,
    ColorsComponent,
    TypographyComponent,
    ButtonsComponent,
    InputsComponent,
    DropdownsComponent,
  ],
  templateUrl: './components-list.component.html',
  styleUrls: ['./components-list.component.scss'],
})
export class ComponentsListComponent {
  en = $localize`:@@en:en`;

  @ViewChild(InputsComponent) inputsComponent!: InputsComponent;

  canDeactivate(): boolean {
    if (this.inputsComponent && this.inputsComponent.form.dirty) {
      return confirm('Are you sure you want to continue? Any unsaved changes will be lost');
    }
    return true;
  }
  // Dashboard card data
  totalUsers: number = 1234;
  businessUsers: number = 567;
  personalUsers: number = 678;
  inactiveUsers: number = 89;
}
