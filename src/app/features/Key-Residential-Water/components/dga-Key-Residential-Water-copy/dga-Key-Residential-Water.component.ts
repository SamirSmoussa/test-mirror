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
import { WaterDashboardService } from "./water-dashboard.service";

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

  readonly regionNamesAr: { [key: string]: string } = {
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
      const currentYear = new Date().getFullYear();
      if (years.some(y => y.id === currentYear)) {
        this.selectedYears = [currentYear];
      } else if (years.length) {
        this.selectedYears = [years[years.length - 1].id];
      } else {
        this.selectedYears = ['all'];
      }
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
    const currentYear = new Date().getFullYear();
    if (this.availableYears.some(y => y.id === currentYear)) {
      this.selectedYears = [currentYear];
    } else if (this.availableYears.length) {
      this.selectedYears = [this.availableYears[this.availableYears.length - 1].id];
    } else {
      this.selectedYears = ['all'];
    }

    this.selectedMonths = ['all'];
    this.selectedCategories = ['all'];
    this.selectedAreas = ['all'];
    this.loadAllCharts();
  }

  // ─── Data Loading ───
  private loadAllCharts(): void {
    this.loadChartsFromApi();
  }

  private loadChartsFromApi(): void {
    this.dashboardService
      .getBillRangesFromApi(this.selectedYears, this.selectedMonths, this.selectedCategories, this.selectedAreas)
      .subscribe((apiData: any) => {
        this.mapTariffChartFromApi(apiData);
      }, error => {
        console.error("Error fetching Tariff data from API:", error);
      });

    this.dashboardService
      .getAverageConsumptionsFromApi(this.selectedYears, this.selectedMonths, this.selectedCategories, this.selectedAreas)
      .subscribe((apiData: any) => {
        this.mapConsumptionChartFromApi(apiData);
      }, error => {
        console.error("Error fetching Consumption data from API:", error);
      });

    this.dashboardService
      .getAverageBillsFromApi(this.selectedYears, this.selectedMonths, this.selectedCategories, this.selectedAreas)
      .subscribe((apiData: any) => {
        this.mapBillValueChartFromApi(apiData);
      }, error => {
        console.error("Error fetching Average Bills data from API:", error);
      });
  }

  private mapTariffChartFromApi(apiData: any): void {
    if (!apiData || !apiData.items) return;

    // Group items by region across all classifications
    const regionMap = new Map<string, any[]>();

    apiData.items.forEach((item: any) => {
      let regionName = '';
      if (!item.region) {
        regionName = this.language === 'ar' ? 'الكل/غير محدد' : 'All/Unknown';
      } else {
        const arName = this.regionNamesAr[item.region] || item.region;
        regionName = this.language === 'ar' ? arName : item.region;
      }

      if (!regionMap.has(regionName)) {
        regionMap.set(regionName, []);
      }
      regionMap.get(regionName)?.push(item);
    });

    const labels: string[] = [];
    const v1: number[] = [], v2: number[] = [], v3: number[] = [], v4: number[] = [], v5: number[] = [], v6: number[] = [];

    regionMap.forEach((itemsArr, regionName) => {
      labels.push(regionName);

      if (itemsArr.length === 1) {
        // Only one object (e.g. filtered by specific customerClassification)
        const item = itemsArr[0];
        v1.push(item.pct_Range_0_15 || 0);
        v2.push(item.pct_Range_16_100 || 0);
        v3.push(item.pct_Range_101_200 || 0);
        v4.push(item.pct_Range_201_500 || 0);
        v5.push(item.pct_Range_501_1000 || 0);
        v6.push(item.pct_Range_gt_1000 || 0);
      } else {
        // Multiple objects, calculate weighted average (for "all" classifications)
        let total = 0, c1 = 0, c2 = 0, c3 = 0, c4 = 0, c5 = 0, c6 = 0;

        itemsArr.forEach(item => {
          total += (item.totalCount || 0);
          c1 += (item.count_Range_0_15 || 0);
          c2 += (item.count_Range_16_100 || 0);
          c3 += (item.count_Range_101_200 || 0);
          c4 += (item.count_Range_201_500 || 0);
          c5 += (item.count_Range_501_1000 || 0);
          c6 += (item.count_Range_gt_1000 || 0);
        });

        const t = total > 0 ? total : 1; // prevent division by zero
        v1.push(Number(((c1 / t) * 100).toFixed(2)));
        v2.push(Number(((c2 / t) * 100).toFixed(2)));
        v3.push(Number(((c3 / t) * 100).toFixed(2)));
        v4.push(Number(((c4 / t) * 100).toFixed(2)));
        v5.push(Number(((c5 / t) * 100).toFixed(2)));
        v6.push(Number(((c6 / t) * 100).toFixed(2)));
      }
    });

    // Provide localized labels for the chart using mapped colors
    const lbl0_15 = this.language === 'ar' ? '0-15 م³' : '0-15';
    const lbl16_100 = this.language === 'ar' ? '16-100 م³' : '16-100';
    const lbl101_200 = this.language === 'ar' ? '101-200 م³' : '101-200';
    const lbl201_500 = this.language === 'ar' ? '201-500 م³' : '201-500';
    const lbl501_1000 = this.language === 'ar' ? '501-1000 م³' : '501-1000';
    const lbl_gt_1000 = this.language === 'ar' ? 'أكثر من 1000 م³' : '>1000';

    this.tariffChartData = {
      labels,
      datasets: [
        { label: lbl0_15, data: v1, backgroundColor: '#1a5632', barPercentage: 0.6 },
        { label: lbl16_100, data: v2, backgroundColor: '#2d8a4e', barPercentage: 0.6 },
        { label: lbl101_200, data: v3, backgroundColor: '#4db06a', barPercentage: 0.6 },
        { label: lbl201_500, data: v4, backgroundColor: '#7ecf96', barPercentage: 0.6 },
        { label: lbl501_1000, data: v5, backgroundColor: '#a4dfb7', barPercentage: 0.6 },
        { label: lbl_gt_1000, data: v6, backgroundColor: '#cbebd5', barPercentage: 0.6 },
      ]
    };
  }

  private mapConsumptionChartFromApi(apiData: any): void {
    if (!apiData || !apiData.items) return;

    const regionMap = new Map<string, { unit: number, meter: number, count: number }>();

    apiData.items.forEach((item: any) => {
      let regionName = '';
      if (!item.region) {
        regionName = this.language === 'ar' ? 'الكل/غير محدد' : 'All/Unknown';
      } else {
        const arName = this.regionNamesAr[item.region] || item.region;
        regionName = this.language === 'ar' ? arName : item.region;
      }

      if (!regionMap.has(regionName)) {
        regionMap.set(regionName, { unit: 0, meter: 0, count: 0 });
      }

      const current = regionMap.get(regionName)!;
      current.unit += (item.averageConsumptionByUnit || 0);
      current.meter += (item.averageConsumptionByMeter || 0);
      current.count += 1;
    });

    const labels: string[] = [];
    const unitValues: number[] = [];
    const meterValues: number[] = [];

    regionMap.forEach((totals, regionName) => {
      labels.push(regionName);
      const avgUnit = totals.count > 0 ? totals.unit / totals.count : 0;
      const avgMeter = totals.count > 0 ? totals.meter / totals.count : 0;
      unitValues.push(Number(avgUnit.toFixed(2)));
      meterValues.push(Number(avgMeter.toFixed(2)));
    });

    const lblUnit = this.language === 'ar' ? 'معدل الاستهلاك بالمتر لكل وحدة' : 'Average Consumption per Unit';
    const lblMeter = this.language === 'ar' ? 'معدل الاستهلاك بالمتر لكل عداد' : 'Average Consumption per Meter';
    const colors = ['#1a5632', '#4db06a'];

    this.consumptionChartData = {
      labels,
      datasets: [
        { label: lblUnit, data: unitValues, backgroundColor: colors[0], borderRadius: 4, barPercentage: 0.7 },
        { label: lblMeter, data: meterValues, backgroundColor: colors[1], borderRadius: 4, barPercentage: 0.7 }
      ]
    };
  }

  private mapBillValueChartFromApi(apiData: any): void {
    if (!apiData || !apiData.items) return;

    const regionMap = new Map<string, { total: number, count: number }>();

    apiData.items.forEach((item: any) => {
      let regionName = '';
      if (!item.region) {
        regionName = this.language === 'ar' ? 'الكل/غير محدد' : 'All/Unknown';
      } else {
        const arName = this.regionNamesAr[item.region] || item.region;
        regionName = this.language === 'ar' ? arName : item.region;
      }

      if (!regionMap.has(regionName)) {
        regionMap.set(regionName, { total: 0, count: 0 });
      }

      const current = regionMap.get(regionName)!;
      current.total += (item.averageBillAmount || 0);
      current.count += 1;
    });

    const labels: string[] = [];
    const values: number[] = [];

    regionMap.forEach((data, regionName) => {
      labels.push(regionName);
      const avgBill = data.count > 0 ? data.total / data.count : 0;
      values.push(Number(avgBill.toFixed(2)));
    });

    this.billValueChartData = {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: '#1a5632',
          borderRadius: 4,
          barPercentage: 0.6,
        }
      ]
    };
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
