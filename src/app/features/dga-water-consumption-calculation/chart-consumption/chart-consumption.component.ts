import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, Input, HostListener, OnChanges } from '@angular/core';
import { EChartsOption } from 'echarts';
import { NgxEchartsModule } from 'ngx-echarts';
import { CalculationResult } from '../../../_shared/_models/consumption-calculate';

@Component({
  selector: 'app-chart-consumption',
  templateUrl: './chart-consumption.component.html',
  standalone: true,
  imports: [NgxEchartsModule, CommonModule],
  styleUrl: './chart-consumption.component.scss',
})
export class ChartConsumptionComponent implements OnChanges {
  isBrowser = false;
  chartOptions: any;
  chartHeight = '50vh';
  @Input() data?: CalculationResult;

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
    if (!this.data) { this.chartOptions = {}; return; }
    const monthly: any = this.data.monthly as any;
    const months = Object.keys(monthly).map(m => m);
    const has0 = Object.prototype.hasOwnProperty.call(monthly, '0');
    const has1 = Object.prototype.hasOwnProperty.call(monthly, '1');
    const isOneBased = !has0 && has1;
    const monthsAr = ['يناير', 'فبراير', 'مارس', 'ابريل', 'مايو', 'يونيو', 'يوليو', 'اغسطس', 'سبتمبر', 'اكتوبر', 'نوفمبر', 'ديسمبر'];
    const toLabelIdx = (n: number) => Math.max(0, Math.min(11, isOneBased ? n - 1 : n));
    const idxs = months.map(i => Number(i)).filter(n => !Number.isNaN(n)).sort((a, b) => a - b);
    const categories = idxs.map(i => monthsAr[toLabelIdx(i)]);
    const residence = idxs.map(i => monthly[i]?.residence || 0);
    const green = idxs.map(i => monthly[i]?.greenLandscape || 0);
    const pool = idxs.map(i => monthly[i]?.swimmingPool || 0);
    const openSpace = idxs.map(i => monthly[i]?.openSpace || 0);
    const cars = idxs.map(i => monthly[i]?.carWashing || 0);
    const total = idxs.map(i => monthly[i]?.total || 0);


    const horizontal = this.isSmall();
    const width = this.barWidth();
    this.chartHeight = horizontal ? `${Math.max(300, categories.length * 42)}px` : '50vh';
    this.chartOptions = {
      grid: { containLabel: true },
      tooltip: { trigger: 'axis' },
      legend: {},
      xAxis: horizontal
        ? { type: 'value' }
        : { type: 'category', data: categories, axisLabel: { interval: 0 }, axisTick: { alignWithLabel: true } },
      yAxis: horizontal
        ? { type: 'category', data: categories, axisLabel: { interval: 0 }, axisTick: { alignWithLabel: true } }
        : { type: 'value' },
      series: [
        { name: 'السكن', type: 'bar', stack: 'total', data: residence, itemStyle: { color: '#1B8354' }, barWidth: width },
        { name: 'غسل السيارات', type: 'bar', stack: 'total', data: cars, itemStyle: { color: '#166A45' }, barWidth: width },
        { name: 'المساحة الخضراء', type: 'bar', stack: 'total', data: green, itemStyle: { color: '#54C08A' }, barWidth: width },
        { name: 'حمام السباحة', type: 'bar', stack: 'total', data: pool, itemStyle: { color: '#E5E7EB' }, barWidth: width },
        { name: 'الفناء المنزلي', type: 'bar', stack: 'total', data: openSpace, itemStyle: { color: '#14573A' }, barWidth: width },
        { name: 'المجموع الكلي', type: 'bar', stack: 'total', data: total, itemStyle: { color: '#14573A' }, barWidth: width },
      ],
    } as EChartsOption;
  }

  ngOnChanges() {
    if (!this.isBrowser) return;
    this.buildOptions();
  }
  @HostListener('window:resize') onResize() { if (this.isBrowser) this.buildOptions(); }
}
