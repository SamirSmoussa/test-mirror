import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, HostListener, SimpleChanges } from '@angular/core';
import { EChartsOption } from 'echarts';
import { NgxEchartsModule } from 'ngx-echarts';
import { HttpClient } from '@angular/common/http';

interface RegionDatum { region: string; avg: number }
interface ConsumptionData { years: Record<string, RegionDatum[]> }

@Component({
  selector: 'app-average-region-chart',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule],
  templateUrl: './average-region-chart.component.html',
  styleUrls: ['./average-region-chart.component.scss'],
})
export class AverageRegionChartComponent {
  isBrowser = false;
  chartOptions: any;
  data: ConsumptionData | null = null;
  years: string[] = [];
  selectedYear = '2025';

  constructor(@Inject(PLATFORM_ID) platformId: object, private http: HttpClient) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (!this.isBrowser) return;
    this.http.get<ConsumptionData>('assets/data/consumption_data.json').subscribe((json) => {
      this.data = json;
      this.years = Object.keys(json?.years ?? {}).sort();
      if (!this.years.includes(this.selectedYear) && this.years.length) {
        this.selectedYear = this.years[this.years.length];
      }
      this.buildOptions();
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedYear']) {
      this.buildOptions();
    }
  }

  @HostListener('window:resize') onResize() { this.buildOptions(); }

  onYearChange(year: string) { this.selectedYear = year; this.buildOptions(); }

  private barWidth(): number {
    if (!this.isBrowser) return 40;
    const w = window.innerWidth;
    if (w >= 1280) return 64; // large on big screens
    if (w >= 768) return 40;  // medium
    return 10;
  }

  private showAxisLabels(): boolean {
    if (!this.isBrowser) return true;
    return window.innerWidth >= 768;
  }

  private buildOptions() {
    if (!this.isBrowser || !this.data) return;
    const rows = this.data.years[this.selectedYear] ?? [];
    const categories = rows.map(r => r.region);
    const values = rows.map(r => r.avg);

    this.chartOptions = {
      grid: { containLabel: true },
      tooltip: { trigger: 'axis' },
      legend: {},
      title: {
        left: 'center',
        text: `متوسط استهلاك المياه حسب المنطقة ${this.selectedYear}`,
        textStyle: { fontSize: 22, fontWeight: 700 },
      },
      xAxis: { type: 'category', data: categories, axisLabel: { interval: 0, show: this.showAxisLabels() } },
      yAxis: { type: 'value', name: 'الاستهلاك الشهري', nameLocation: 'end' },
      series: [
        {
          name: 'متوسط حجم الاستهلاك بالمتر المكعب',
          type: 'bar',
          data: values,
          large: true,
          itemStyle: { color: '#14573A' },
          barWidth: this.barWidth(),
          barCategoryGap: '20%',
        },
      ],
    };
  }
}
