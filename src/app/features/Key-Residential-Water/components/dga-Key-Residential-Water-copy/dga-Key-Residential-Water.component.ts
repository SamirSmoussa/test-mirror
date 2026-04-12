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
  selectedYears: number[] = [2024];
  selectedMonths: number[] = [1];
  selectedCategories: string[] = ['all'];
  selectedAreas: string[] = [];

  availableYears: number[] = [];
  months: { id: number; nameAr: string; nameEn: string }[] = [];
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
      if (years.length) this.selectedYears = [years[years.length - 1]];
    });

    this.dashboardService.getAvailableMonths().subscribe(months => {
      this.months = months;
      if (months.length) this.selectedMonths = [months[0].id];
    });

    this.dashboardService.getConsumerCategories().subscribe(categories => {
      this.categories = categories;
      if (categories.length) this.selectedCategories = [categories[0].id];
    });

    this.dashboardService.getAvailableAreas().subscribe(areas => {
      this.areas = areas;
      this.selectedAreas = []; // Empty means all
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
    const idx = list.indexOf(value);
    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(value);
    }
    this.onFilterChange();
  }

  isChecked(list: any[], value: any): boolean {
    return list.indexOf(value) > -1;
  }

  /** Called when any filter dropdown changes */
  onFilterChange(): void {
    this.loadAllCharts();
  }

  /** Reset all filters to defaults */
  resetFilters(): void {
    this.selectedYears = this.availableYears.length
      ? [this.availableYears[this.availableYears.length - 1]]
      : [2024];
    this.selectedMonths = this.months.length ? [this.months[0].id] : [1];
    this.selectedCategories = this.categories.length ? [this.categories[0].id] : ['all'];
    this.selectedAreas = [];
    this.loadAllCharts();
  }

  // ─── Data Loading ───

  private loadAllCharts(): void {
    this.loadConsumptionChart();
    this.loadBillValueChart();
    this.loadTariffChart();
  }

  private loadConsumptionChart(): void {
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

  private loadBillValueChart(): void {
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

  private loadTariffChart(): void {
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
