import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, OnInit, Inject, PLATFORM_ID, CUSTOM_ELEMENTS_SCHEMA, HostListener } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { ChartConfiguration, ChartData } from 'chart.js';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import * as XLSX from 'xlsx';

import { ILocalizedItem } from "../../../../_shared/_models/ILocalizedItem.interface";
import { MetaTagsService } from "../../../../_shared/_services/meta-tags.service";
import { IPreviousRoutes } from "../../../../_shared/components/page-container/IPreviousRoutes.interface";
import { DgaPageContainerComponent } from "../../../../_shared/dga-components/dga-page-container/dga-page-container.component";
import { WaterDashboardService, ConsumptionData, BillValueData, TariffBandsData } from "./water-dashboard.service";

@Component({
  selector: 'app-dga-Key-Residential-Water',
  templateUrl: './dga-Key-Residential-Water.component.html',
  styleUrls: ['./dga-Key-Residential-Water.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, DgaPageContainerComponent, BaseChartDirective],
  providers: [provideCharts(withDefaultRegisterables())],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DgaWaterKeyResidentialWaterComponent implements OnInit {
  language: string = $localize`:@@en:en`;
  isBrowser: boolean;

  previousRoutes: IPreviousRoutes[] = [
    { title: { en: 'Main Page', ar: ' الرئيسية' }, link: { path: '/home' } },
    {
      title: { en: 'Information Center', ar: 'مركز المعلومات' },
    },
  ];

  pageName: ILocalizedItem = {
    en: 'Water sector dashboard',
    ar: 'مؤشرات منظومة المياه ',
  };

  description: ILocalizedItem = {
    en: 'This page outlines the governance structure of the water sector, detailing the framework and policies that ensure sustainable management, regulatory oversight, and accountability within the Saudi Water Authority.',
    ar: 'تستعرض هذه الصفحة هيكل الحوكمة في قطاع المياه، موضحة الإطار والسياسات التي تضمن الإدارة المستدامة، والرقابة التنظيمية، والمساءلة داخل هيئة المياه السعودية.',
  };
  keywords: ILocalizedItem = {
    en: 'water governance, regulatory oversight, accountability, sustainable management, water authority',
    ar: 'حوكمة المياه، الرقابة التنظيمية، المساءلة، الإدارة المستدامة، هيئة المياه',
  };

  // ─── Filter State ───
  selectedYears: any[] = ['all'];
  selectedMonths: any[] = ['all'];
  selectedCategories: any[] = ['all'];
  selectedAreas: any[] = ['all'];

  availableYears: { id: any; nameAr: string; nameEn: string }[] = [];
  months: { id: any; nameAr: string; nameEn: string }[] = [];
  categories: { id: string; nameAr: string; nameEn: string }[] = [];
  areas: { id: string; nameAr: string; nameEn: string }[] = [];

  activeDropdown: string | null = null;

  // ─── Chart 1: Average Consumption ───
  consumptionChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  consumptionChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: { font: { size: 11 }, boxWidth: 14, padding: 12 }
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y} م³`
        }
      }
    },
    scales: {
      x: {
        ticks: { font: { size: 11 }, maxRotation: 45, minRotation: 30 },
        grid: { display: false }
      },
      y: {
        beginAtZero: true,
        ticks: { font: { size: 11 } },
        title: { display: true, text: 'م³', font: { size: 12 } }
      }
    }
  };

  // ─── Chart 2: Average Bill Value ───
  billValueChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  billValueChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.parsed.y} ر.س`
        }
      }
    },
    scales: {
      x: {
        ticks: { font: { size: 11 }, maxRotation: 45, minRotation: 30 },
        grid: { display: false }
      },
      y: {
        beginAtZero: true,
        ticks: { font: { size: 11 } },
        title: { display: true, text: 'ر.س', font: { size: 12 } }
      }
    }
  };

  // ─── Chart 3: Tariff Bands (stacked) ───
  tariffChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  tariffChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: { font: { size: 11 }, boxWidth: 14, padding: 10 }
      }
    },
    scales: {
      x: {
        stacked: true,
        ticks: { font: { size: 11 }, maxRotation: 45, minRotation: 30 },
        grid: { display: false }
      },
      y: {
        stacked: true,
        beginAtZero: true,
        ticks: { font: { size: 11 } },
        title: { display: true, text: 'ر.س / م³', font: { size: 12 } }
      }
    }
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: MetaTagsService,
    private dashboardService: WaterDashboardService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.metaService.setMetaTags(
      this.pageName,
      this.description,
      this.keywords,
      this.language
    );

    // Load filter options then fetch chart data
    this.dashboardService.getAvailableYears().subscribe(years => {
      this.availableYears = years;
      if (years.length) this.selectedYears = ['all'];
    });

    this.dashboardService.getAvailableMonths().subscribe(months => {
      this.months = months;
      if (months.length) this.selectedMonths = ['all'];
    });

    this.dashboardService.getConsumerCategories().subscribe(categories => {
      this.categories = categories;
      if (categories.length) this.selectedCategories = ['all'];
    });

    this.dashboardService.getAvailableAreas().subscribe(areas => {
      this.areas = areas;
      this.selectedAreas = ['all'];
    });

    this.loadAllCharts();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.filter-group')) {
      this.activeDropdown = null;
    }
  }

  toggleDropdown(dropdownName: string): void {
    this.activeDropdown = this.activeDropdown === dropdownName ? null : dropdownName;
  }

  toggleSelection(list: any[], value: any): void {
    if (value === 'all') {
      if (!list.includes('all')) {
        list.length = 0;
        list.push('all');
      } else {
        list.splice(list.indexOf('all'), 1);
      }
    } else {
      const allIndex = list.indexOf('all');
      if (allIndex > -1) {
        list.splice(allIndex, 1);
      }
      
      const idx = list.indexOf(value);
      if (idx > -1) {
        list.splice(idx, 1);
      } else {
        list.push(value);
      }
    }

    // Default to "All" if nothing is selected
    if (list.length === 0) list.push('all');

    this.onFilterChange();
  }

  isChecked(list: any[], value: any): boolean {
    return list.indexOf(value) > -1;
  }

  getSelectionText(selectedItems: any[], allItems: any[]): string {
    if (selectedItems.length === 0 || selectedItems.length === allItems.length || (selectedItems.length === 1 && selectedItems[0] === 'all')) {
      return this.language === 'ar' ? 'الكل' : 'All';
    }
    const count = selectedItems.includes('all') ? selectedItems.length - 1 : selectedItems.length;
    return count + (this.language === 'ar' ? ' محدد' : ' Selected');
  }

  /** Called when any filter dropdown changes */
  onFilterChange(): void {
    this.loadAllCharts();
  }

  /** Reset all filters to defaults */
  resetFilters(): void {
    this.selectedYears = ['all'];
    this.selectedMonths = ['all'];
    this.selectedCategories = ['all'];
    this.selectedAreas = ['all'];
    this.loadAllCharts();
  }

  // ─── Data Loading ───

  private loadAllCharts(): void {
    // --- 1. NEW API IMPLEMENTATION (ACTIVE) ---
    this.loadChartsFromApi();

    // --- 2. OLD LOCAL IMPLEMENTATION (COMMENTED OUT) ---
    /*
    this.loadConsumptionChartLocal();
    this.loadBillValueChartLocal();
    this.loadTariffChartLocal();
    */
  }

  private loadChartsFromApi(): void {
    this.dashboardService
      .getBillRangesFromApi(this.selectedYears, this.selectedMonths, this.selectedCategories, this.selectedAreas)
      .subscribe((apiData: any) => {
        this.mapTariffChartFromApi(apiData);
      }, error => {
        console.error("Error fetching data from API:", error);
      });

    // Populate chart 1 & 2 with local defaults so they do not remain blank
    this.loadConsumptionChartLocal();
    this.loadBillValueChartLocal();
  }

  private mapTariffChartFromApi(apiData: any): void {
    if (!apiData || !apiData.items) return;

    // Group items by region across all classifications
    const regionMap = new Map<string, any>();
    const regionNamesAr: any = {
      'Riyadh': 'الرياض',
      'Makkah': 'مكة المكرمة',
      'Al Madinah': 'المدينة المنورة',
      'Eastern Province': 'المنطقة الشرقية',
      'Al Qassim': 'القصيم',
      'Asir': 'عسير',
      'Tabuk': 'تبوك',
      'Hail': 'حائل',
      'Northern Borders': 'الحدود الشمالية',
      'Jazan': 'جازان',
      'Najran': 'نجران',
      'Al Baha': 'الباحة',
      'Al Jouf': 'الجوف',
    };

    apiData.items.forEach((item: any) => {
      let regionName = '';
      if (!item.region) {
        regionName = this.language === 'ar' ? 'الكل/غير محدد' : 'All/Unknown';
      } else {
        const arName = regionNamesAr[item.region] || item.region;
        regionName = this.language === 'ar' ? arName : item.region;
      }
      
      if (!regionMap.has(regionName)) {
        regionMap.set(regionName, {
          totalCount: 0,
          count_0_15: 0,
          count_16_100: 0,
          count_101_200: 0,
          count_201_500: 0,
          count_501_1000: 0,
          count_gt_1000: 0
        });
      }
      
      const aggregated = regionMap.get(regionName);
      aggregated.totalCount += (item.totalCount || 0);
      aggregated.count_0_15 += (item.count_Range_0_15 || 0);
      aggregated.count_16_100 += (item.count_Range_16_100 || 0);
      aggregated.count_101_200 += (item.count_Range_101_200 || 0);
      aggregated.count_201_500 += (item.count_Range_201_500 || 0);
      aggregated.count_501_1000 += (item.count_Range_501_1000 || 0);
      aggregated.count_gt_1000 += (item.count_Range_gt_1000 || 0);
    });

    const labels: string[] = [];
    const v1: number[] = [], v2: number[] = [], v3: number[] = [], v4: number[] = [], v5: number[] = [], v6: number[] = [];

    regionMap.forEach((data, regionName) => {
      labels.push(regionName);
      const total = data.totalCount > 0 ? data.totalCount : 1; // prevent division by zero
      
      // Calculate Percentage for each band based on total items corresponding to that region
      v1.push(Number(((data.count_0_15 / total) * 100).toFixed(2)));
      v2.push(Number(((data.count_16_100 / total) * 100).toFixed(2)));
      v3.push(Number(((data.count_101_200 / total) * 100).toFixed(2)));
      v4.push(Number(((data.count_201_500 / total) * 100).toFixed(2)));
      v5.push(Number(((data.count_501_1000 / total) * 100).toFixed(2)));
      v6.push(Number(((data.count_gt_1000 / total) * 100).toFixed(2)));
    });

    this.tariffChartData = {
      labels,
      datasets: [
        { label: '0-15', data: v1, backgroundColor: '#1a5632', barPercentage: 0.6 },
        { label: '16-100', data: v2, backgroundColor: '#2d8a4e', barPercentage: 0.6 },
        { label: '101-200', data: v3, backgroundColor: '#4db06a', barPercentage: 0.6 },
        { label: '201-500', data: v4, backgroundColor: '#7ecf96', barPercentage: 0.6 },
        { label: '501-1000', data: v5, backgroundColor: '#a4dfb7', barPercentage: 0.6 },
        { label: '>1000', data: v6, backgroundColor: '#cbebd5', barPercentage: 0.6 },
      ]
    };
  }

  private loadConsumptionChartLocal(): void {
    // 2 datasets: per unit, per meter
    const colors = ['#1a5632', '#4db06a'];

    this.dashboardService
      .getConsumptionData(this.selectedYears, this.selectedMonths, this.selectedCategories, this.selectedAreas)
      .subscribe((data: ConsumptionData) => {
        this.consumptionChartData = {
          labels: data.labels,
          datasets: data.datasets.map((ds, i) => ({
            label: ds.label,
            data: ds.values,
            backgroundColor: colors[i % colors.length],
            borderRadius: 4,
            barPercentage: 0.7,
          }))
        };
      });
  }

  private loadBillValueChartLocal(): void {
    // 1 dataset: average bill value
    this.dashboardService
      .getBillValueData(this.selectedYears, this.selectedMonths, this.selectedCategories, this.selectedAreas)
      .subscribe((data: BillValueData) => {
        this.billValueChartData = {
          labels: data.labels,
          datasets: [
            {
              data: data.values,
              backgroundColor: '#1a5632',
              borderRadius: 4,
              barPercentage: 0.6,
            }
          ]
        };
      });
  }

  private loadTariffChartLocal(): void {
    this.dashboardService
      .getTariffBandsData(this.selectedYears, this.selectedMonths, this.selectedCategories, this.selectedAreas)
      .subscribe((data: TariffBandsData) => {
        this.tariffChartData = {
          labels: data.labels,
          datasets: data.datasets.map(ds => ({
            label: ds.label,
            data: ds.values,
            backgroundColor: ds.color,
            barPercentage: 0.6,
          }))
        };
      });
  }

  exportToExcel(): void {
    const regions = this.consumptionChartData.labels as string[];
    if (!regions || regions.length === 0) return;

    const data: any[] = [];
    regions.forEach((region, i) => {
      const row: any = {
        'المنطقة (Region)': region
      };

      this.consumptionChartData.datasets.forEach(ds => {
        row[ds.label || ''] = (ds.data[i] !== undefined) ? ds.data[i] : null;
      });

      if (this.billValueChartData.datasets[0]) {
        row['متوسط قيمة الفاتورة (Average Bill)'] = this.billValueChartData.datasets[0].data[i];
      }

      this.tariffChartData.datasets.forEach(ds => {
        row[`تعرفة: ${ds.label || ''}`] = (ds.data[i] !== undefined) ? ds.data[i] : null;
      });

      data.push(row);
    });

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Dashboard Data');
    XLSX.writeFile(workbook, 'Water_Dashboard_Data.xlsx');
  }
}
