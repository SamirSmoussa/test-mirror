import { Component } from '@angular/core';
import { DgaPageContainerComponent } from '../../../_shared/dga-components/dga-page-container/dga-page-container.component';
import { trigger, transition, style, animate } from '@angular/animations';
import { IPreviousRoutes } from '../../../_shared/dga-components/dga-page-container/IPreviousRoutes.interface';
import { ILocalizedItem } from '../../../_shared/_models/ILocalizedItem.interface';
import { FormGroup } from '@angular/forms';
import { ConsumptionCalculateFlatComponent } from '../consumption-calculate-flat/consumption-calculate-flat.component';
import { ConsumptionCalculateVillaComponent } from '../consumption-calculate-villa/consumption-calculate-villa.component';
import { ToggleButtonGroupConsumptionComponent } from '../../../_shared/components/toggle-button-group-consumption/toggle-button-group-consumption.component';

@Component({
  selector: 'app-consumption-calculate-main',
  standalone: true,
  imports: [
    DgaPageContainerComponent,
    ToggleButtonGroupConsumptionComponent,
    ConsumptionCalculateFlatComponent,
    ConsumptionCalculateVillaComponent,
  ],
  animations: [
    trigger('inOutAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1s ease-out', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        style({ opacity: 1 }),
        animate('1s ease-in', style({ opacity: 0 })),
      ]),
    ]),
  ],
  templateUrl: './consumption-calculate-main.component.html',
  styleUrl: './consumption-calculate-main.component.scss',
})
export class ConsumptionCalculateMainComponent {
  en = $localize`:@@en:en`;
  language: string = $localize`:@@en:en`;
  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Services', ar: 'الخدمات الإلكترونية' },
      link: { path: '/services' },
    },
  ];
  serviceData: any;

  pageName: ILocalizedItem = {
    en: 'Water Consumption Estimation Calculator',
    ar: 'حاسبة تقدير استهلاك المياه',
  };

  headerContent: ILocalizedItem = {
    en: 'The water consumption estimator helps you estimate your approximate monthly consumption based on the number of people and your daily usage, enabling you to better manage your water use and improve efficiency.',
    ar: 'حاسبة تقدير استهلاك المياه تساعدك في تقدير استهلاكك الشهري بشكل تقريبي بناءً على عدد الأفراد واستخداماتك اليومية، لتتمكن من تقدير استهلاكك ورفع الكفاءة في استخدام المياه',
  };

  menuTab = [
    {
      value: 'flat',
      label: this.en === 'en' ? 'Flat' : 'شقة',
    },
    {
      value: 'villa',
      label: this.en === 'en' ? 'Villa' : 'فيلا',
    },
  ];
  selctedType = 'flat';

  CustomerCategory = [
    {
      ar: 'سكني',
      en: 'Residential',
      value: 'Residential',
    },
    {
      ar: 'غير سكني',
      en: 'Non-Residential',
      value: 'Non-Residential',
    },
    {
      ar: 'حكومي',
      en: 'Governmental',
      value: 'Governmental',
    },
  ];

  MeterSize = [
    {
      ar: '0-20',
      en: '0-20',
      value: 20,
    },
    {
      ar: '25-40',
      en: '25-40',
      value: 40,
    },
    {
      ar: '46-60',
      en: '46-60',
      value: 50,
    },
  ];

  UnitsOptions = [
    {
      ar: 'وحدة واحدة',
      en: 'One unit',
      value: 1,
    },
    {
      ar: 'وحدتين',
      en: 'Two units',
      value: 2,
    },
    {
      ar: '3 وحدات',
      en: '3 units',
      value: 3,
    },
  ];
}
