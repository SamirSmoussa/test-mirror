import { Component, Inject, OnInit, PLATFORM_ID, NgZone } from '@angular/core';
import { AddEditStrategicStorageComponent } from './add-edit-strategic-storage/add-edit-strategic-storage.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  getFriendlySector,
  getFriendlyTankType,
  SECTOR_OPTIONS,
  SectorOption,
  StrategicStorageUnit,
  TANK_TYPE_OPTIONS,
  TankTypeOption,
} from '../../../_shared/_models/strategic-storage';
import { CompanyAssetsService } from '../../../_shared/_services/company-assets.service';
import { AccountService } from '../../../_shared/_services/account.service';
import { User } from '../../../_shared/_models/user';
import { HasRoleDirective } from '../../../_shared/directives/has-role.directive';
import { HasNoRoleDirective } from '../../../_shared/directives/has-no-role.directive';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { LeafletMapComponent } from '../../../_shared/components/leaflet-map/leaflet-map.component';
import { DropdownComponent } from '../../../_shared/components/dropdown/dropdown.component';
import { FormsModule } from '@angular/forms';
import { SaudiCitiesService } from '../../../_shared/_services/saudi-cities.service';
import { DashboardCardComponent } from '../../../_shared/components/dashboard-card/dashboard-card.component';
import * as XLSX from 'xlsx';
import { HasNoRolesDirective } from '../../../_shared/directives/has-no-roles.directive';
import { CompanyAssetStatus } from '../../../_shared/_models/enums';

type TankTypeDropdownOption = TankTypeOption | { value: null; stringId: 'All'; label: string };
type SectorDropdownOption = SectorOption | { value: null; stringId: 'All'; label: string };
type StatusDropdownOption = { id: CompanyAssetStatus | null; name: string };

@Component({
  selector: 'app-strategic-storages',
  standalone: true,
  imports: [
    CommonModule,
    HasRoleDirective,
    // HasNoRoleDirective,
    HasNoRolesDirective,
    AddEditStrategicStorageComponent,
    RouterModule,
    LeafletMapComponent,
    DropdownComponent,
    FormsModule,
    DashboardCardComponent
  ],
  templateUrl: './strategic-storages.component.html',
  styleUrls: ['./strategic-storages.component.css'],
})
export class StrategicStoragesComponent implements OnInit {
  en = $localize`:@@en:en`;
  user: User | null = null;
  companyId: number | undefined;
  data: StrategicStorageUnit[] = [];
  mapData: any[] = [];

  getFriendlyTankType = getFriendlyTankType;

  center: [number, number] = [24.0, 45.0];
  zoom: number = 5;

  tankTypeOptions: TankTypeDropdownOption[] = [];
  sectorOptions: SectorDropdownOption[] = [];
  statusOptions: StatusDropdownOption[] = [];

  selectedTankType: TankTypeDropdownOption | null = null;
  selectedSector: SectorDropdownOption | null = null;
  selectedStatus: StatusDropdownOption | null = null;

  constructor(
    private service: CompanyAssetsService,
    public accountService: AccountService,
    private route: ActivatedRoute,
    private saudiCitiesService: SaudiCitiesService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.accountService.currentUser$.subscribe((user) => {
        this.user = user;
        if (user) {
          let isloggedinAsCompany = user.islogedinasCompany && user.chosenCompany;
          if (isloggedinAsCompany) {
            this.companyId = user.chosenCompany.id;
            this.loadData(this.companyId);
          } else {
            this.loadData(0);
          }
        }
      });
    }

    // Add 'All' option to tankTypeOptions
    this.tankTypeOptions = [
      { value: null, stringId: 'All', label: this.en == 'en' ? 'All' : 'الكل' },
      ...TANK_TYPE_OPTIONS,
    ];

    // Add 'All' option to sectorOptions
    this.sectorOptions = [
      { value: null, stringId: 'All', label: this.en == 'en' ? 'All' : 'الكل' },
      ...SECTOR_OPTIONS,
    ];

    // Modify statusOptions to include 'All'
    this.statusOptions = [
      { id: null, name: this.en == 'en' ? 'All' : 'الكل' },
      { id: CompanyAssetStatus.Unlicensed, name: this.en == 'en' ? 'Unlicensed' : 'غير مرخص' },
      { id: CompanyAssetStatus.Licensed, name: this.en == 'en' ? 'Licensed' : 'مرخص' },
      { id: CompanyAssetStatus.Expired, name: this.en == 'en' ? 'Expired' : 'منتهي الصلاحية' },
    ];
  }

  addRiyadhPin() {
    const riyadhPin = {
      id: this.mapData.length + 1,
      name: 'New Riyadh Storage',
      latitude: 24.7136,
      longitude: 46.6753,
      coords: [24.7136, 46.6753],
      tankType: 'Concrete',
      manufacturer: 'Test Manufacturer',
      commercialOperationDate: new Date().toISOString().split('T')[0],
      lifespan: 30,
      designCapacity: 50000,
      status: 0,
    };

    this.mapData = [...this.mapData, riyadhPin];
    // this.data = [...this.data, riyadhPin];
  }

  loadData(companyId: number) {
    this.service.getStorageUnits(companyId).subscribe({
      next: (response: StrategicStorageUnit[]) => {
        this.data = response;
        console.log('Strategic Storages:', response);
        this.updateStorageCounts();

        this.filterData();

        this.mapData = response.map((unit) => ({
          ...unit,
          coords: [unit.latitude, unit.longitude],
        }));
        // Force change detection
        this.mapData = [...this.mapData];
      },
      error: (err) => {
        console.error('Failed to load data', err);
      },
    });
  }

  iconSelector = (entry: StrategicStorageUnit): string => {
    return 'blue'; // You can customize this based on your requirements
  };

  isDraggable = (entry: StrategicStorageUnit): boolean => {
    return false; // Set to true if you want markers to be draggable
  };

  popupTemplate = (entry: StrategicStorageUnit, latlng: any) => {
    return `
      <div class="p-4 w-[300px] text-start">
        <div class="font-bold text-xl mb-4 text-blue-main">${entry.name}</div>
        <div class="grid grid-cols-1 gap-3">
          <div class="flex items-center">
            <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
            <span class="text-sm text-gray-700">${
              this.en ? 'Storage Unit Number' : 'رقم وحدة التخزين'
            }: <strong>${entry.id}</strong></span>
          </div>
          <div class="flex items-center">
            <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            <span class="text-sm text-gray-700">${
              this.en ? 'Type' : 'النوع'
            }: <strong>${getFriendlyTankType(entry.tankType)}</strong></span>
          </div>
          <div class="flex items-center">
            <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            <span class="text-sm text-gray-700">${
              this.en ? 'Manufacturing Company' : 'الشركة المصنعة'
            }: <strong>${entry.manufacturer}</strong></span>
          </div>
          <div class="flex items-center">
            <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            <span class="text-sm text-gray-700">${
              this.en ? 'Operation Start Date' : 'تاريخ بداية التشغيل'
            }: <strong>${entry.commercialOperationDate}</strong></span>
          </div>
          <div class="flex items-center">
            <svg class="w-5 h-5 me-2 text-blue-main" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span class="text-sm text-gray-700">${
              this.en ? 'Unit Lifespan' : 'العمر الافتراضي للوحدة'
            }: <strong>${entry.lifespan} ${this.en ? 'years' : 'سنة'}</strong></span>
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
            entry.status === 1 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          }">
            <svg class="w-4 h-4 me-1.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clip-rule="evenodd"></path></svg>
            ${
              entry.status === 1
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
  };

  // Summary statistics
  totalStorages: number = 0;
  licensedStorages: number = 0;
  unlicensedStorages: number = 0;
  expiredStorages: number = 0;

  updateStorageCounts() {
    this.totalStorages = this.filteredData.length;
    this.licensedStorages = this.filteredData.filter(
      (unit) => unit.status === CompanyAssetStatus.Licensed
    ).length;
    this.unlicensedStorages = this.filteredData.filter(
      (unit) => unit.status === CompanyAssetStatus.Unlicensed
    ).length;
    this.expiredStorages = this.filteredData.filter(
      (unit) => unit.status === CompanyAssetStatus.Expired
    ).length;
  }

  // Table
  CompanyAssetStatus = CompanyAssetStatus;

  getFriendlySector = getFriendlySector;

  getCityName(cityCode: string): string {
    const city = this.saudiCitiesService.getCityByCode(cityCode);
    return city ? (this.en === 'en' ? city.nameEn : city.nameAr) : cityCode;
  }

  getStatusName(status: CompanyAssetStatus): string {
    // todo ro shared
    switch (status) {
      case CompanyAssetStatus.Unlicensed:
        return this.en === 'en' ? 'Unlicensed' : 'غير مرخص';
      case CompanyAssetStatus.Licensed:
        return this.en === 'en' ? 'Licensed' : 'مرخص';
      case CompanyAssetStatus.Expired:
        return this.en === 'en' ? 'Expired' : 'منتهي الصلاحية';
      default:
        return this.en === 'en' ? 'Unknown' : 'غير معروف';
    }
  }

  // Filter data

  filteredData: StrategicStorageUnit[] = [];
  searchTerm: string = '';

  // tankTypeOptions = TANK_TYPE_OPTIONS;
  // sectorOptions = SECTOR_OPTIONS;
  // statusOptions = [
  //   { id: CompanyAssetStatus.Unlicensed, name: this.en ? 'Unlicensed' : 'غير مرخص' },
  //   { id: CompanyAssetStatus.Licensed, name: this.en ? 'Licensed' : 'مرخص' },
  //   { id: CompanyAssetStatus.Expired, name: this.en ? 'Expired' : 'منتهي الصلاحية' },
  // ];

  // selectedTankType: any = null;
  // selectedSector: any = null;
  // selectedStatus: any = null;

  onTankTypeSelected(selectedTankType: TankTypeDropdownOption) {
    this.selectedTankType = selectedTankType;
    this.filterData();
  }

  onSectorSelected(selectedSector: SectorDropdownOption) {
    this.selectedSector = selectedSector;
    this.filterData();
  }

  onStatusSelected(selectedStatus: StatusDropdownOption) {
    this.selectedStatus = selectedStatus;
    this.filterData();
  }

  filterData() {
    const lowerSearchTerm = this.searchTerm.toLowerCase();

    this.filteredData = this.data.filter((unit) => {
      const matchesTankType =
        !this.selectedTankType ||
        this.selectedTankType.value === null ||
        unit.tankType === this.selectedTankType.value;
      const matchesSector =
        !this.selectedSector ||
        this.selectedSector.value === null ||
        unit.sector === this.selectedSector.value;
      const matchesStatus =
        !this.selectedStatus ||
        this.selectedStatus.id === null ||
        unit.status === this.selectedStatus.id;

      const matchesSearch =
        !this.searchTerm ||
        unit.name.toLowerCase().includes(lowerSearchTerm) ||
        unit.company?.companyNameEnglish.toLowerCase().includes(lowerSearchTerm) ||
        unit.company?.companyName.toLowerCase().includes(lowerSearchTerm) ||
        this.getCityName(unit.location).toLowerCase().includes(lowerSearchTerm) ||
        unit.manufacturer.toLowerCase().includes(lowerSearchTerm) ||
        getFriendlyTankType(unit.tankType).toLowerCase().includes(lowerSearchTerm) ||
        getFriendlySector(unit.sector).toLowerCase().includes(lowerSearchTerm) ||
        this.getStatusName(unit.status).toLowerCase().includes(lowerSearchTerm);

      return matchesTankType && matchesSector && matchesStatus && matchesSearch;
    });

    this.updateStorageCounts();

    this.mapData = this.filteredData.map((unit) => ({
      ...unit,
      coords: [unit.latitude, unit.longitude],
    }));

    // Force change detection for the map
    this.mapData = [...this.mapData];
  }

  exportToExcel() {
    // Prepare the data for export
    const exportData = this.filteredData.map((unit) => ({
      Name: unit.name,
      Manufacturer: unit.manufacturer,
      Location: this.getCityName(unit.location),
      'Tank Type': getFriendlyTankType(unit.tankType),
      'Design Capacity': unit.designCapacity,
      Sector: getFriendlySector(unit.sector),
      'Operation Date': new Date(unit.commercialOperationDate).toLocaleDateString(),
      Status: this.getStatusName(unit.status),
      Lifespan: unit.lifespan,
      // Latitude: unit.latitude,
      // Longitude: unit.longitude,
    }));

    // Create a worksheet
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(exportData);

    // Create a workbook
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Strategic Storages');

    // Save the file
    XLSX.writeFile(wb, 'strategic_storages_export.xlsx');
  }

  clearFilter() {
    this.selectedTankType = null;
    this.selectedSector = null;
    this.selectedStatus = null;
    this.searchTerm = '';
    this.filterData();
  }
}
