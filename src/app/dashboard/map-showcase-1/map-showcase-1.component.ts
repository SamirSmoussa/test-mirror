import { Component, AfterViewInit, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LatLngExpression } from 'leaflet';
import { SweetAlertService } from '../../_shared/_services/sweet-alert.service';
import Swal from 'sweetalert2';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import { MapService } from '../../_shared/_services/map.service';
import { LeafletMapComponent } from '../../_shared/components/leaflet-map/leaflet-map.component';

@Component({
  selector: 'app-map-showcase-1',
  standalone: true,
  imports: [CommonModule, DashboardCardComponent, LeafletMapComponent],
  templateUrl: './map-showcase-1.component.html',
  styles: [],
})
export class MapShowCase1Component {
  en = $localize`:@@en:en`;

  // Organization and Plants statistics
  totalPlants: number = 0;
  activePlants: number = 0;
  maintenancePlants: number = 0;
  inactivePlants: number = 0;

  mapData: any[] = [];
  center: [number, number] = [24.0, 45.0];
  zoom: number = 5;

  locations: {
    name: string;
    coords: [number, number];
    description: string;
    capacity: number;
    type: string;
    region: string;
  }[] = [
    {
      name: this.en == 'en' ? 'Khafji Production Unit' : 'وحدة إنتاج الخفجي',
      coords: [28.4137, 48.4878], // Approximate coordinates for Khafji
      description: this.en == 'en' ? 'Reverse Osmosis' : 'تناضح عكسي',
      capacity: 60000,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Eastern Province' : 'الشرقية',
    },
    {
      name: this.en == 'en' ? 'Ras Al Khair Production System' : 'منظومة انتاج راس الخير',
      coords: [27.5319, 49.1694],
      description:
        this.en == 'en'
          ? 'Reverse Osmosis and Multi-Stage Flash Distillation'
          : 'تناضح عكسي والتبخير الوميضي المتعدد المراحل',
      capacity: 1080656,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Eastern Province - Riyadh' : 'الشرقية - الرياض',
    },
    {
      name: this.en == 'en' ? 'Jubail Production System' : 'منظومة انتاج الجبيل',
      coords: [27.0054, 49.6462],
      description:
        this.en == 'en'
          ? 'Multi-Stage Flash Distillation and Reverse Osmosis'
          : 'التبخير الوميضي المتعدد المراحل والتناضح العكسي',
      capacity: 1350000,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Eastern Province - Riyadh - Qassim' : 'الشرقية - الرياض - القصيم',
    },
    {
      name: this.en == 'en' ? 'Khobar Production System' : 'منظومة انتاج الخبر',
      coords: [26.2172, 50.2761],
      description:
        this.en == 'en'
          ? 'Multi-Stage Flash Distillation and Reverse Osmosis'
          : 'التبخير الوميضي المتعدد المراحل والتناضح العكسي',
      capacity: 1343000,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Eastern Province' : 'الشرقية',
    },
    {
      name: this.en == 'en' ? 'Yanbu Production System' : 'منظومة انتاج ينبع',
      coords: [23.9862, 38.2489],
      description:
        this.en == 'en'
          ? 'Multi-Stage Flash Distillation and Reverse Osmosis'
          : 'التبخير الوميضي المتعدد المراحل والتناضح العكسي',
      capacity: 1085958,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Madinah' : 'المدينة المنورة',
    },
    {
      name: this.en == 'en' ? 'Jeddah Production System' : 'منظومة انتاج جدة',
      coords: [21.5433, 39.1728],
      description: this.en == 'en' ? 'Reverse Osmosis' : 'التناضح العكسي',
      capacity: 240000,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Makkah' : 'مكة المكرمة',
    },
    {
      name: this.en == 'en' ? 'Shuaiba Production System' : 'منظومة انتاج الشعيبة',
      coords: [20.7121, 39.5198],
      description:
        this.en == 'en'
          ? 'Multi-Stage Flash Distillation and Reverse Osmosis'
          : 'التبخير الوميضي المتعدد المراحل والتناضح العكسي',
      capacity: 1726200,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Makkah - Al Baha' : 'مكة المكرمة - الباحة',
    },
    {
      name: this.en == 'en' ? 'Ash Shuqaiq Production System' : 'منظومة انتاج الشقيق',
      coords: [17.6307, 42.0753],
      description: this.en == 'en' ? 'Reverse Osmosis' : 'التناضح العكسي',
      capacity: 82500,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Asir - Jazan' : 'عسير - جازان',
    },
    {
      name: this.en == 'en' ? 'Farasan Production Unit' : 'وحدة إنتاج فرسان',
      coords: [16.7022, 42.1183],
      description: this.en == 'en' ? 'Reverse Osmosis' : 'التناضح العكسي',
      capacity: 17500,
      type: this.en == 'en' ? 'Desalination Plant' : 'محطة تحلية',
      region: this.en == 'en' ? 'Jazan' : 'جازان',
    },
  ];

  constructor() {}

  ngOnInit() {
    this.loadStatistics();
    this.prepareMapData();
  }

  loadStatistics() {
    // Here you would typically call a service to fetch the data from your backend
    // For demonstration, we'll use dummy data

    // Organizations and Plants statistics
    this.totalPlants = 50;
    this.activePlants = 40;
    this.maintenancePlants = 5;
    this.inactivePlants = 5;
  }

  prepareMapData() {
    const headquarters = {
      name: this.en == 'en' ? 'Saudi Water Authority' : 'الهيئة السعودية للمياه',
      coords: [24.6963745, 46.6813238],
      description:
        this.en == 'en'
          ? 'Headquarters of the Saudi Water Authority'
          : 'المقر الرئيسي للهيئة السعودية للمياه',
      type: this.en == 'en' ? 'Government office' : 'مكتب حكومي',
      region: this.en == 'en' ? 'Riyadh' : 'الرياض',
      address:
        this.en == 'en'
          ? 'King Fahd Branch Rd, Al Olaya, Riyadh 12213'
          : 'طريق الملك فهد الفرعي، العليا، الرياض 12213',
      openingHours: this.en == 'en' ? '7 AM – 3 PM' : '7 صباحًا - 3 مساءً',
      website: 'swa.gov.sa',
      phone: '011 463 1111',
      isHeadquarters: true,
    };

    this.mapData = [headquarters, ...this.locations];
  }

  iconSelector(entry: any): string {
    return entry.isHeadquarters ? 'red' : 'blue';
  }

  isDraggable(entry: any): boolean {
    return false; // No markers are draggable in this map
  }

  // Must be arrow function to preserve the context of 'this' - THIS IS UNIQUE CASE.
  popupTemplate = (entry: any, latlng: any): string => {
    if (entry.isHeadquarters) {
      return this.headquartersPopupTemplate(entry);
    } else {
      return this.locationPopupTemplate(entry);
    }
  };

  headquartersPopupTemplate(entry: any): string {
    return `
      <div class="max-w-sm rounded overflow-hidden shadow-lg bg-red-50 text-start">
        <div class="px-3 py-3">
          <div class="font-bold text-xl mb-2 text-red-600 text-start">${entry.name}</div>
          <p class="text-gray-700 text-base mb-4 text-start">
            ${entry.description}
          </p>
          <div class="flex flex-col space-y-2">
            <div class="flex items-center">
              <svg class="w-5 h-5 me-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span class="text-sm text-gray-600">${entry.address}</span>
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 me-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span class="text-sm text-gray-600">${entry.openingHours}</span>
            </div>
            <div class="flex items-center">
              <svg class="w-4 h-4 me-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span class="text-sm text-gray-600">${entry.phone}</span>
            </div>
          </div>
        </div>
        <div class="px-6 pt-4 pb-2">
          <span class="inline-block bg-red-200 rounded-full px-3 py-1 text-sm font-semibold text-red-700 me-2 mb-2">
            ${entry.type}
          </span>
          <a href="https://${
            entry.website
          }" target="_blank" rel="noopener noreferrer" class="inline-block bg-red-200 rounded-full px-3 py-1 text-sm font-semibold text-red-700 me-2 mb-2">
            ${this.en ? 'Website' : 'الموقع الإلكتروني'}
          </a>
        </div>
      </div>
    `;
  }

  locationPopupTemplate(entry: any): string {
    return `
      <div class="px-3 py-3 text-start">
        <div class="font-bold text-xl mb-2 text-blue-main">${entry.name}</div>
        <p class="text-gray-700 text-base mb-4">
          ${entry.description}
        </p>
        <div class="flex flex-col space-y-2">
          <div class="flex items-center">
            <svg class="w-4 h-4 me-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
            <span class="text-sm text-gray-600">${
              this.en == 'en' ? 'Capacity' : 'السعة'
            }: ${entry.capacity.toLocaleString()} m³/day</span>
          </div>
          <div class="flex items-center">
            <svg class="w-4 h-4 me-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <span class="text-sm text-gray-600">${this.en == 'en' ? 'Region' : 'المنطقة'}: ${
      entry.region
    }</span>
          </div>
        </div>
      </div>
      <div class="px-4 pt-4 pb-2">
        <span class="inline-block bg-BG-Brand-2 rounded-full px-3 py-1 text-sm font-semibold text-blue-main me-2 mb-2">
          ${entry.type}
        </span>
      </div>
    `;
  }
}
