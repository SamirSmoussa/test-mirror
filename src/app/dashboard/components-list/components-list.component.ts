import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TextInputModernComponent } from '../../_shared/_forms/text-input-modern/text-input-modern.component';
import { TextInputModernComponent2 } from '../../_shared/_forms/text-input-modern2/text-input-modern.component2';
import { FileDropzoneComponent } from '../../_shared/_forms/file-dropzone/file-dropzone.component';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { DropdownInputComponent } from '../../_shared/_forms/dropdown-input/dropdown-input.component';
import { DropdownComponent } from '../../_shared/components/dropdown/dropdown.component';
import {
  startsWith05,
  numericOnly,
} from '../../_shared/_forms/custom-validation/phoneNumberValidator';
import { TypographyComponent } from './typography/typography.component';
import { ColorsComponent } from './colors/colors.component';
import { ButtonsComponent } from './buttons/buttons.component';
import { InputsComponent } from './inputs/inputs.component';
import { DropdownsComponent } from './dropdowns/dropdowns.component';
import { CheckboxesComponent } from './checkboxes/checkboxes.component';
import { TogglesComponent } from './toggles/toggles.component';
import { TooltipsComponent } from './tooltips/tooltips.component';
import { MapShowCase1Component } from '../map-showcase-1/map-showcase-1.component';
import { TooltipComponent } from '../../_shared/components/tooltip/tooltip.component';
import { UserTableShowcaseComponent } from '../../_shared/components/user-table-showcase/user-table-showcase.component';
import { MapShowCase2Component } from '../map-showcase-2/map-showcase-2.component';

@Component({
  selector: 'app-components-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    TextInputModernComponent,
    TextInputModernComponent2,
    FileDropzoneComponent,
    DashboardCardComponent,
    DropdownInputComponent,
    DropdownComponent,
    ColorsComponent,
    TypographyComponent,
    ButtonsComponent,
    InputsComponent,
    DropdownsComponent,
    CheckboxesComponent,
    TogglesComponent,
    TooltipsComponent,
    // cards
    // maps
    MapShowCase1Component,
    MapShowCase2Component,
    // tables
    // modals
    // form wizard
    TooltipComponent,
    UserTableShowcaseComponent,
  ],
  templateUrl: './components-list.component.html',
  styleUrl: './components-list.component.scss',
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
