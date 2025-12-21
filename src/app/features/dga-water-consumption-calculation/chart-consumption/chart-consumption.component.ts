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
  en = $localize`:@@en:en`;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  private barWidth(): number {
    if (!this.isBrowser) return 40;
    const w = window.innerWidth;
    if (w >= 1280) return 64; // large on big screens
    if (w >= 768) return 40;  // medium
    return 10;
  }
  private isSmall(): boolean { return this.isBrowser && window.innerWidth < 768; }


  private buildOptions() {
    if (!this.data) { this.chartOptions = {}; return; }
    const unit = this.en === 'en' ? 'm³' : 'م³';
    const monthly: any = this.data.monthly as any;
    const months = Object.keys(monthly).map(m => m);
    const has0 = Object.prototype.hasOwnProperty.call(monthly, '0');
    const has1 = Object.prototype.hasOwnProperty.call(monthly, '1');
    const isOneBased = !has0 && has1;
    const monthsAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const toLabelIdx = (n: number) => Math.max(0, Math.min(11, isOneBased ? n - 1 : n));
    const idxs = months.map(i => Number(i)).filter(n => !Number.isNaN(n)).sort((a, b) => a - b);
    const isArabic = this.en !== 'en';
    const orderedIdxs = isArabic ? [...idxs].reverse() : idxs;
    const categories = orderedIdxs.map(i => (this.en === 'en' ? monthsEn[toLabelIdx(i)] : monthsAr[toLabelIdx(i)]));
    const residence = orderedIdxs.map(i => monthly[i]?.residence || 0);
    const green = orderedIdxs.map(i => monthly[i]?.greenLandscape || 0);
    const pool = orderedIdxs.map(i => monthly[i]?.swimmingPool || 0);
    const openSpace = orderedIdxs.map(i => monthly[i]?.openSpace || 0);
    const cars = orderedIdxs.map(i => monthly[i]?.carWashing || 0);
    const total = orderedIdxs.map(i => monthly[i]?.total || 0);


    const horizontal = this.isSmall();
    const width = this.barWidth();
    const categoryGap = horizontal ? '10%' : '20%';
    const avg = Number(this.data?.avgConsumption || 0);
    const maxValueRaw = Math.max(...(total.length ? total : [0]), avg || 0);
    const maxValue = Math.ceil(maxValueRaw * 1.15);
    this.chartHeight = horizontal ? `${Math.max(360, categories.length * 56)}px` : '65vh';
    const nameResidence = this.en === 'en' ? 'Residence' : 'السكن';
    const nameCars = this.en === 'en' ? 'Car Washing' : 'غسل السيارات';
    const nameGreen = this.en === 'en' ? 'Green Landscape' : 'المساحة الخضراء';
    const namePool = this.en === 'en' ? 'Swimming Pool' : 'حمام السباحة';
    const nameOpen = this.en === 'en' ? 'Open Space' : 'الفناء المنزلي';
    const nameTotal = this.en === 'en' ? 'Total' : 'المجموع الكلي';
    const labelAvg = this.en === 'en' ? 'Avg Consumption' : 'متوسط الاستهلاك';
    this.chartOptions = {
      grid: { containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'line' },
        formatter: (params: any) => {
          const list = Array.isArray(params) ? params : [params];
          const title = list[0]?.axisValueLabel ?? list[0]?.name ?? '';
          const lines = list.map(
            (p: any) =>
              `${p.seriesName}: ${Number(p.value).toLocaleString()} ${unit}`
          );
          const idx = list[0]?.dataIndex ?? 0;
          const totalValue = total && total[idx] ? total[idx] : 0;
          lines.push(
            `${nameTotal}: ${Number(totalValue).toLocaleString()} ${unit}`
          );
          return `${title}<br/>${lines.join('<br/>')}`;
        },
      },
      legend: {},
      xAxis: horizontal
        ? { type: 'value', min: 0, max: maxValue, boundaryGap: [0, '15%'] }
        : {
            type: 'category',
            data: categories,
            axisLabel: { interval: 0 },
            axisTick: { alignWithLabel: true },
          },
      yAxis: horizontal
        ? {
            type: 'category',
            data: categories,
            axisLabel: { interval: 0 },
            axisTick: { alignWithLabel: true },
          }
        : { type: 'value', min: 0, max: maxValue, boundaryGap: [0, '15%'] },

      series: [
        {
          name: nameResidence,
          type: 'bar',
          stack: 'total',
          data: residence,
          label: { show: false },

          emphasis: {
            itemStyle: {
              opacity: 1,
              borderWidth: 0,
              borderColor: 'transparent',
              shadowBlur: 0,
            },
          },
          itemStyle: { color: '#1B8354', opacity: 1 },
          barWidth: width,
          barCategoryGap: categoryGap,
          markLine:
            avg > 0
              ? {
                  silent: true,
                  symbol: 'none',
                  lineStyle: { type: 'dashed', color: '#FF0000', width: 2 },
                  itemStyle: { color: '#FF0000' },
                  emphasis: { lineStyle: { color: '#FF0000' } },
                  data: [
                    horizontal
                      ? {
                          xAxis: avg,
                          name: labelAvg,
                          lineStyle: { color: '#FF0000' },
                        }
                      : {
                          yAxis: avg,
                          name: labelAvg,
                          lineStyle: { color: '#FF0000' },
                        },
                  ],
                  label: {
                    show: true,
                    formatter: `{b}: {c} ${this.en === 'en' ? 'm³' : 'م³'}`,
                    color: '#FF0000',
                    width: 110,
                    overflow: 'break',
                  }
                }
              : undefined,
        },
        {
          name: nameCars,
          type: 'bar',
          stack: 'total',
          data: cars,
          label: { show: false },
          emphasis: {
            itemStyle: {
              opacity: 1,
              borderWidth: 0,
              borderColor: 'transparent',
              shadowBlur: 0,
            },
          },
          itemStyle: { color: '#166A45', opacity: 1 },
          barWidth: width,
          barCategoryGap: categoryGap,
        },
        {
          name: nameGreen,
          type: 'bar',
          stack: 'total',
          data: green,
          label: { show: false },
          emphasis: {
            itemStyle: {
              opacity: 1,
              borderWidth: 0,
              borderColor: 'transparent',
              shadowBlur: 0,
            },
          },
          itemStyle: { color: '#54C08A', opacity: 1 },
          barWidth: width,
          barCategoryGap: categoryGap,
        },
        {
          name: namePool,
          type: 'bar',
          stack: 'total',
          data: pool,
          label: { show: false },
          emphasis: {
            itemStyle: {
              opacity: 1,
              borderWidth: 0,
              borderColor: 'transparent',
              shadowBlur: 0,
            },
          },
          itemStyle: { color: '#E5E7EB', opacity: 1 },
          barWidth: width,
          barCategoryGap: categoryGap,
        },
        {
          name: nameOpen,
          type: 'bar',
          stack: 'total',
          data: openSpace,
          label: { show: false },
          emphasis: {
            itemStyle: {
              opacity: 1,
              borderWidth: 0,
              borderColor: 'transparent',
              shadowBlur: 0,
            },
          },
          itemStyle: { color: '#14573A', opacity: 1 },
          barWidth: width,
          barCategoryGap: categoryGap,
        },

        {
          name: labelAvg,
          type: 'line',
          data: categories.map(() => avg),
          symbol: 'none',
          showSymbol: false,
          lineStyle: { type: 'dashed', color: '#FF0000', width: 2 },
          emphasis: { lineStyle: { color: '#FF0000' } },
        },
      ],
    } as EChartsOption;
  }

  ngOnChanges() {
    if (!this.isBrowser) return;
    this.buildOptions();
  }
  @HostListener('window:resize') onResize() { if (this.isBrowser) this.buildOptions(); }
}
