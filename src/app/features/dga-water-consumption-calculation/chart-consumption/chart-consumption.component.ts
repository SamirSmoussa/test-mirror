import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, Input, HostListener } from '@angular/core';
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
  chartOptions: any;
  chartHeight = '50vh';
  @Input() categories: string[] = [];
  @Input() seriesData: { name: string; data: number[]; color?: string; barWidth?: number; large?: boolean }[] = [];
  @Input() stackedPercent: boolean = false;
  @Input() percentLabelShow: boolean = true;
  @Input() percentLabelShowSmall: boolean = false;
  @Input() percentLabelPosition?: string;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  private barWidth(): number {
    if (!this.isBrowser) return 40;
    const w = window.innerWidth;
    if (w >= 1280) return 64; // large on big screens
    if (w >= 768) return 40;  // medium
    return 18;
  }
  private isSmall(): boolean { return this.isBrowser && window.innerWidth < 768; }

  private buildOptions() {
    if (!this.categories.length || !this.seriesData.length) { this.chartOptions = {}; return; }
    const usePercent = this.stackedPercent;
    const width = this.barWidth();
    const horizontal = this.isSmall();
    const labelShow = usePercent ? (horizontal ? this.percentLabelShowSmall : this.percentLabelShow) : false;
    const labelPosition = this.percentLabelPosition ?? (horizontal ? 'insideRight' : 'insideTop');
    let series = this.seriesData;
    if (usePercent) {
      const sums: number[] = this.categories.map((_, i) => this.seriesData.reduce((acc, s) => acc + (s.data[i] ?? 0), 0));
      series = this.seriesData.map(s => ({
        name: s.name,
        data: s.data.map((v, i) => {
          const sum = sums[i] || 0; return sum > 0 ? +(v * 100 / sum).toFixed(1) : 0;
        }),
        color: s.color,
        barWidth: s.barWidth
      }));
    }
    this.chartHeight = horizontal ? `${Math.max(300, this.categories.length * 42)}px` : '50vh';
    this.chartOptions = {
      grid: { containLabel: true },
      tooltip: { trigger: 'axis' },
      legend: {},
      xAxis: horizontal ? (usePercent ? { type: 'value', max: 100 } : { type: 'value' }) : { type: 'category', data: this.categories },
      yAxis: horizontal ? { type: 'category', data: this.categories } : (usePercent ? { type: 'value', max: 100 } : { type: 'value' }),
      series: series.map(s => ({
        name: s.name,
        type: 'bar',
        data: s.data,
        large: true,
        itemStyle: s.color ? { color: s.color } : undefined,
        barWidth: width,
        barCategoryGap: '15%',
        barGap: '5%',
        stack: usePercent ? 'total' : undefined,
        label: labelShow ? { show: true, position: labelPosition, formatter: ({ value }: any) => (value ? value + '%' : '') } : undefined,
      }))
    };
  }
  ngOnInit() {
    if (!this.isBrowser) return;
    this.buildOptions();
  }
  ngOnChanges() {
    if (!this.isBrowser) return;
    this.buildOptions();
  }
  @HostListener('window:resize') onResize() { if (this.isBrowser) this.buildOptions(); }
}
