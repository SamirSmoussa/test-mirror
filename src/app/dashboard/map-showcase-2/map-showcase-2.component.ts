// map-showcase-2.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardCardComponent } from '../../_shared/components/dashboard-card/dashboard-card.component';
import Swal from 'sweetalert2';
import { LeafletMapComponent } from '../../_shared/components/leaflet-map/leaflet-map.component';

@Component({
  selector: 'app-map-showcase-2',
  standalone: true,
  imports: [CommonModule, DashboardCardComponent, LeafletMapComponent],
  templateUrl: './map-showcase-2.component.html',
})
export class MapShowCase2Component implements OnInit {
  en = $localize`:@@en:en`;

  totalStorageUnits = 0;
  licensedUnits = 0;
  pendingLicenseUnits = 0;
  totalCapacity = 0;

  defaultEntries = [
    {
      storageUnitNumber: 10,
      strategicStorageName: 'DIST-B',
      type: 'Concrete',
      manufacturingCompany: 'HANIL CONST. CO.',
      operationStartDate: 1982,
      unitLifespan: 20,
      designCapacity: 31059,
      isLicensed: true,
      coords: [24.7136, 46.6753], // Riyadh
    },
    {
      storageUnitNumber: 11,
      strategicStorageName: 'DIST-B',
      type: 'Concrete',
      manufacturingCompany: 'HANIL CONST. CO.',
      operationStartDate: 1982,
      unitLifespan: 20,
      designCapacity: 31059,
      isLicensed: true,
      coords: [21.4858, 39.1925], // Jeddah
    },
    {
      storageUnitNumber: 10,
      strategicStorageName: 'DIST-D',
      type: 'Concrete',
      manufacturingCompany: 'ACMECON CONST. CO.',
      operationStartDate: 1982,
      unitLifespan: 20,
      designCapacity: 31059,
      isLicensed: true,
      coords: [26.3173, 50.224], // Dammam
    },
    {
      storageUnitNumber: 11,
      strategicStorageName: 'DIST-D',
      type: 'Concrete',
      manufacturingCompany: 'ACMECON CONST. CO.',
      operationStartDate: 1982,
      unitLifespan: 20,
      designCapacity: 31059,
      isLicensed: false,
      coords: [24.4667, 39.6], // Medina
    },
    {
      storageUnitNumber: 1,
      strategicStorageName: 'EPS',
      type: 'Steel',
      manufacturingCompany: 'ARABIAN CBI LTD.',
      operationStartDate: 1979,
      unitLifespan: 33,
      designCapacity: 10264,
      isLicensed: true,
      coords: [21.4225, 39.8261], // Mecca
    },
    {
      storageUnitNumber: 2,
      strategicStorageName: 'EPS',
      type: 'Steel',
      manufacturingCompany: 'ARABIAN CBI LTD.',
      operationStartDate: 1979,
      unitLifespan: 33,
      designCapacity: 10264,
      isLicensed: true,
      coords: [26.4367, 50.1033], // Al Khobar
    },
    {
      storageUnitNumber: 3,
      strategicStorageName: 'EPS',
      type: 'Steel',
      manufacturingCompany: 'SHINHAN ENG.CONST',
      operationStartDate: 1981,
      unitLifespan: 33,
      designCapacity: 39948,
      isLicensed: false,
      coords: [28.3998, 36.5714], // Tabuk
    },
    {
      storageUnitNumber: 4,
      strategicStorageName: 'EPS',
      type: 'Steel',
      manufacturingCompany: 'SHINHAN ENG.CONST',
      operationStartDate: 1981,
      unitLifespan: 33,
      designCapacity: 39948,
      isLicensed: true,
      coords: [18.2164, 42.5053], // Abha
    },
    {
      storageUnitNumber: 5,
      strategicStorageName: 'EPS',
      type: 'Steel',
      manufacturingCompany: 'SHINHAN ENG.CONST',
      operationStartDate: 1981,
      unitLifespan: 33,
      designCapacity: 39948,
      isLicensed: false,
      coords: [25.3715, 49.5863], // Hofuf
    },
  ];

  iconSelector(entry: any): string {
    if (entry.isLicensed) return 'blue';
    if (!entry.isLicensed) return 'orange';
    return 'red';
  }

  isDraggable(entry: any): boolean {
    return !entry.isLicensed;
  }

  handleMarkerDragEnd(event: { entry: any; position: any }) {
    console.log('Marker dragged:', event.entry, 'New position:', event.position);
    // Update your data or perform any other actions here
  }

  ngOnInit() {
    this.loadStatistics();
  }

  private loadStatistics() {
    this.totalStorageUnits = this.defaultEntries.length;
    this.licensedUnits = this.defaultEntries.filter((entry) => entry.isLicensed).length;
    this.pendingLicenseUnits = this.defaultEntries.filter((entry) => !entry.isLicensed).length;
    this.totalCapacity = this.defaultEntries.reduce((sum, entry) => sum + entry.designCapacity, 0);
  }

  handleMapClick(e: any) {
    Swal.fire({
      title: this.en ? 'Add Storage Unit' : 'إضافة وحدة تخزين',
      html: `
        <input id="swal-input1" class="swal2-input" placeholder="${
          this.en ? 'Storage Unit Number' : 'رقم وحدة التخزين'
        }">
        <input id="swal-input2" class="swal2-input" placeholder="${
          this.en ? 'Strategic Storage Name' : 'اسم التخزين الاستراتيجي'
        }">
        <input id="swal-input3" class="swal2-input" placeholder="${this.en ? 'Type' : 'نوعها'}">
        <input id="swal-input4" class="swal2-input" placeholder="${
          this.en ? 'Manufacturing Company' : 'الشركة المصنعة'
        }">
        <input id="swal-input5" class="swal2-input" placeholder="${
          this.en ? 'Operation Start Date' : 'تاريخ بداية التشغيل'
        }">
        <input id="swal-input6" class="swal2-input" placeholder="${
          this.en ? 'Unit Lifespan (years)' : 'العمر الافتراضي للوحدة (سنة)'
        }">
        <input id="swal-input7" class="swal2-input" placeholder="${
          this.en ? 'Design Capacity (m³/day)' : 'القدرة التصميمية (م³/يوم)'
        }">
      `,
      focusConfirm: false,
      preConfirm: () => {
        return [
          (document.getElementById('swal-input1') as HTMLInputElement).value,
          (document.getElementById('swal-input2') as HTMLInputElement).value,
          (document.getElementById('swal-input3') as HTMLInputElement).value,
          (document.getElementById('swal-input4') as HTMLInputElement).value,
          (document.getElementById('swal-input5') as HTMLInputElement).value,
          (document.getElementById('swal-input6') as HTMLInputElement).value,
          (document.getElementById('swal-input7') as HTMLInputElement).value,
        ];
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const [
          storageUnitNumber,
          strategicStorageName,
          type,
          manufacturingCompany,
          operationStartDate,
          unitLifespan,
          designCapacity,
        ] = result.value;

        const newEntry = {
          storageUnitNumber: parseInt(storageUnitNumber),
          strategicStorageName,
          type,
          manufacturingCompany,
          operationStartDate: parseInt(operationStartDate),
          unitLifespan: parseInt(unitLifespan),
          designCapacity: parseInt(designCapacity),
          isLicensed: false,
          coords: [e.latlng.lat, e.latlng.lng],
        };

        this.defaultEntries.push(newEntry);
        this.loadStatistics();
      }
    });
  }

  popupTemplate(entry: any, latlng: any) {
    return `
        <div class="p-4 w-[300px] text-start">
          <div class="font-bold text-xl mb-4 text-blue-main">${entry.strategicStorageName}</div>
          <div class="grid grid-cols-1 gap-3">
            <div class="flex items-center">
              <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
              <span class="text-sm text-gray-700">${
                this.en ? 'Storage Unit Number' : 'رقم وحدة التخزين'
              }: <strong>${entry.storageUnitNumber}</strong></span>
            </div>
            <div class="flex items-center">
              <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              <span class="text-sm text-gray-700">${this.en ? 'Type' : 'النوع'}: <strong>${
      entry.type
    }</strong></span>
            </div>
            <div class="flex items-center">
              <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              <span class="text-sm text-gray-700">${
                this.en ? 'Manufacturing Company' : 'الشركة المصنعة'
              }: <strong>${entry.manufacturingCompany}</strong></span>
            </div>
            <div class="flex items-center">
              <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              <span class="text-sm text-gray-700">${
                this.en ? 'Operation Start Date' : 'تاريخ بداية التشغيل'
              }: <strong>${entry.operationStartDate}</strong></span>
            </div>
            <div class="flex items-center">
              <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span class="text-sm text-gray-700">${
                this.en ? 'Unit Lifespan' : 'العمر الافتراضي للوحدة'
              }: <strong>${entry.unitLifespan} ${this.en ? 'years' : 'سنة'}</strong></span>
            </div>
            <div class="flex items-center">
              <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              <span class="text-sm text-gray-700">${
                this.en ? 'Design Capacity' : 'القدرة التصميمية'
              }: <strong>${entry.designCapacity.toLocaleString()} m³/day</strong></span>
            </div>
            <div class="flex items-center">
              <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <span class="text-sm text-gray-700">${
                this.en ? 'Coordinates' : 'الإحداثيات'
              }: <strong>${latlng.lat.toFixed(4)}, ${latlng.lng.toFixed(4)}</strong></span>
            </div>
          </div>
          <div class="mt-4">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              entry.isLicensed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }">
              <svg class="w-4 h-4 me-1.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clip-rule="evenodd"></path></svg>
              ${
                entry.isLicensed
                  ? this.en
                    ? 'Licensed'
                    : 'مرخص'
                  : this.en
                  ? 'Pending Licensing'
                  : 'في انتظار الترخيص'
              }
            </span>
          </div>
        </div>
    `;
  }
}
