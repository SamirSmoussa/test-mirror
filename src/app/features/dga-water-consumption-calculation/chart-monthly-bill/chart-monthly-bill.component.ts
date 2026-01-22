import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, HostListener, Inject, Input, OnChanges, PLATFORM_ID } from "@angular/core";
import { NgxEchartsModule } from "ngx-echarts";
import { EChartsOption } from "echarts";
import { CalculationResult } from "../../../_shared/_models/consumption-calculate";


@Component({
    selector: 'app-chart-monthly-bill',
    standalone: true,
    imports: [CommonModule, NgxEchartsModule],
    templateUrl: './chart-monthly-bill.component.html',
    styleUrls: [],
})
export class ChartMonthlyBillComponent implements OnChanges {
    @Input() data?: CalculationResult;
    isBrowser = false;
    chartOptions: any;
    chartHeight = '50vh';
    en = $localize`:@@en:en`;

    constructor(@Inject(PLATFORM_ID) platformId: object) {
        this.isBrowser = isPlatformBrowser(platformId)
    }

    private barWidth(): number {
        if (!this.isBrowser) return 40;
        const w = window.innerWidth;
        if (w >= 1280) return 64;
        if (w >= 768) return 40;
        return 18;
    }
    private isSmall(): boolean { return this.isBrowser && window.innerWidth < 768; }

    private buildOptions() {
        if (!this.data) { this.chartOptions = {}; return; }
        const monthly: any = this.data.monthlyBilling as any;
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
        const totals = orderedIdxs.map(i => monthly[i]?.totalAfterVat || monthly[i]?.totalBeforeVat || 0);
        const avg = Number(this.data?.avgBill || 0);
        const horizontal = this.isSmall();
        const maxValue = Math.max(...(totals.length ? totals : [0]), avg || 0);
        const width = this.barWidth();
        this.chartHeight = horizontal ? `${Math.max(300, categories.length * 42)}px` : '50vh';
        const nameBill = this.en === 'en' ? 'Bill Value' : 'قيمة الفاتورة';
        const labelAvg = this.en === 'en' ? 'Average Bill' : 'متوسط الفاتورة';
        this.chartOptions = {
            grid: { containLabel: true },
            tooltip: {
                trigger: 'axis',
                formatter: (params: any) => {
                    const p = params[0];

                    const currencyIcon = `<img src="assets/images/Saudi_Riyal_Symbol.svg" 
                            style="width:14px;height:14px;vertical-align:middle;margin-left:4px;" />`
                    return `
                    ${p.axisValue}<br/>
                    ${p.marker} ${p.seriesName}: 
                    <div class="flex items-center justify-center gap-1">
                    <b>${p.value}</b>${currencyIcon}
                    </div>
                    `;
                }
            },
            legend: {
                show: true,
                selectedMode: false,
                icon: 'image://assets/images/Saudi_Riyal_Symbol.svg',
                itemGap: 10,
                textStyle: {
                    color: '#333',
                    fontSize: 14,
                    fontWeight: 'bold',
                }
            },
            xAxis: horizontal
                ? { type: 'value', min: 0, max: maxValue }
                : { type: 'category', data: categories, axisLabel: { interval: 0 }, axisTick: { alignWithLabel: true } },
            yAxis: horizontal
                ? { type: 'category', data: categories, axisLabel: { interval: 0 }, axisTick: { alignWithLabel: true } }
                : { type: 'value', min: 0, max: maxValue },
            series: [
                {
                    name: nameBill,
                    type: 'bar',
                    data: totals,
                    itemStyle: { color: '#1B8354' },
                    barWidth: width,
                    markLine: avg > 0 ? {
                        silent: true,
                        symbol: 'none',
                        lineStyle: { type: 'dashed', color: '#FF0000', width: 2 },
                        label: {
                            show: true,
                            formatter: `{b}: {c} ${this.en === 'en' ? 'SAR' : 'ريال'}`,
                            color: '#FF0000',
                            width: 110,
                            overflow: 'break',
                        },
                        data: [
                            horizontal
                                ? { xAxis: avg, name: labelAvg, lineStyle: { color: '#FF0000' } }
                                : { yAxis: avg, name: labelAvg, lineStyle: { color: '#FF0000' } }
                        ],
                    } : undefined
                },
                {
                    name: labelAvg,
                    type: 'line',
                    data: categories.map(() => avg),
                    symbol: 'none',
                    showSymbol: false,
                    lineStyle: { type: 'dashed', color: '#FF0000', width: 2 },
                    emphasis: { lineStyle: { color: '#FF0000' } },
                }
            ],
        } as EChartsOption;
    }

    ngOnChanges() {
        if (!this.isBrowser) return;
        this.buildOptions();
    }
    @HostListener('window:resize') onResize() { if (this.isBrowser) this.buildOptions(); }
}
