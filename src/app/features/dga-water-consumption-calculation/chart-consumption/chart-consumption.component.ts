import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, Input } from '@angular/core';
import { EChartsOption } from 'echarts';
import { NgxEchartsModule } from 'ngx-echarts';

@Component({
  selector: 'app-chart-consumption',
  templateUrl: './chart-consumption.component.html',
  standalone: true,
  imports: [NgxEchartsModule, CommonModule],
  styleUrl: './chart-consumption.component.scss',
})
export class ChartConsumptionComponent {
  isBrowser = false;
  chartOptions!: EChartsOption;
  @Input() categories: string[] = [];
  @Input() seriesData: { name: string; data: number[]; color?: string; barWidth?: number; large?: boolean }[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (!this.isBrowser) return;
    if (this.categories.length && this.seriesData.length) {
      this.chartOptions = {
        grid: { containLabel: true },
        tooltip: { trigger: 'axis' },
        legend: {},
        xAxis: { type: 'category', data: this.categories },
        yAxis: { type: 'value' },
        series: this.seriesData.map(s => ({ name: s.name, type: 'bar', data: s.data, large: true, itemStyle: s.color ? { color: s.color } : undefined, barWidth: s.barWidth ?? 56, barCategoryGap: '15%', barGap: '5%' }))
      };
    } else {
      this.chartOptions = {}
    }
  }
  ngOnChanges() {
    if (!this.isBrowser) return;
    if (!this.categories.length || !this.seriesData.length) return;
    this.chartOptions = {
      grid: { containLabel: true },
      tooltip: { trigger: 'axis' },
      legend: {},
      xAxis: { type: 'category', data: this.categories },
      yAxis: { type: 'value' },
      series: this.seriesData.map(s => ({ name: s.name, type: 'bar', data: s.data, large: true, itemStyle: s.color ? { color: s.color } : undefined, barWidth: s.barWidth ?? 56, barCategoryGap: '15%', barGap: '5%' }))
    };
  }
}
