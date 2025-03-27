import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CategoryButtonComponent } from '../../components/buttons/category-button/category-button.component';
import { RadioComponent } from '../../components/buttons/radio/radio.component';
import { SubmitComponent } from '../../components/buttons/submit/submit.component';
import { DashboardCardComponent } from '../../components/dashboard-card/dashboard-card.component';
import { NafathAuthComponent } from '../../components/nafath/nafath.component';
import { NewsCardsComponent } from '../../components/news-cards/news-cards.component';
import { ServiceCardComponent } from '../../components/service-card/service-card.component';
import { BoxShadowComponent } from './box-shadow/box-shadow.component';
import { ButtonsComponent } from './buttons/buttons.component';
import { ColorsComponent } from './colors/colors.component';
import { DropdownsComponent } from './dropdowns/dropdowns.component';
import { IconsBoxComponent } from './icons-box/icons-box.component';
import { InputsComponent } from './inputs/inputs.component';
import { ReusableHeaderBreadcrumbComponent } from './reusable-header-breadcrumb/reusable-header-breadcrumb.component';
import { TypographyComponent } from './typography/typography.component';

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
    NafathAuthComponent,
    ServiceCardComponent,
    NewsCardsComponent,
    BoxShadowComponent,
    IconsBoxComponent,

    ReusableHeaderBreadcrumbComponent,
    RadioComponent,
    RadioComponent,
    CategoryButtonComponent,
    SubmitComponent
  ],
  templateUrl: './components-list.component.html',
  styleUrls: ['./components-list.component.scss'],
})
export class ComponentsListComponent {
  en = $localize`:@@en:en`;
  currentLang!: string;
  constructor(private elRef: ElementRef) {
    this.currentLang = this.elRef.nativeElement.ownerDocument.documentElement.getAttribute('lang') || 'ar';
  }

  @ViewChild(InputsComponent) inputsComponent!: InputsComponent;
  Hello: string = "Hello"
  canDeactivate(): boolean {
    if (this.inputsComponent && this.inputsComponent.form.dirty) {
      return confirm(
        'Are you sure you want to continue? Any unsaved changes will be lost'
      );
    }
    return true;
  }
  // Dashboard card data
  totalUsers: number = 1234;
  businessUsers: number = 567;
  personalUsers: number = 678;
  inactiveUsers: number = 89;

  //Reusable Radio ButtonComponent
  isYesSelected: boolean = false;
  isNoSelected: boolean = false;

  toggleYesSelection() {
    this.isYesSelected = !this.isYesSelected;
    if (this.isYesSelected) {
      this.isNoSelected = false;
    }
    else
      this.isNoSelected = true;
  }
  toggleNoSelection() {
    this.isNoSelected = !this.isNoSelected;
    if (this.isNoSelected) {
      this.isYesSelected = false;
    }
    else
      this.isYesSelected = true;
  }
}

