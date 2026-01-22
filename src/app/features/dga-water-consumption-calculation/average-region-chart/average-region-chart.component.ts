import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  Inject,
  PLATFORM_ID,
  HostListener,
  Input,
} from '@angular/core';
import { NgxEchartsModule } from 'ngx-echarts';
import { HttpClient } from '@angular/common/http';
import { CalculationResult } from '../../../_shared/_models/consumption-calculate';
import { environment } from '../../../../environments/environment';

interface RegionDatum {
  region: string;
  avg: number;
}
interface ConsumptionData {
  years: Record<string, RegionDatum[]>;
}

@Component({
  selector: 'app-average-region-chart',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule],
  templateUrl: './average-region-chart.component.html',
  styleUrls: ['./average-region-chart.component.scss'],
})
export class AverageRegionChartComponent {
  baseUrl = `${environment.apiUrl}/api/`;
  isBrowser = false;
  chartOptions: any;
  chartHeight = '420px';
  data: ConsumptionData | null = null;
  years: string[] = [];
  selectedYear: string = String(new Date().getFullYear());
  en = $localize`:@@en:en`;
  avg = 0;
  @Input() avg_data?: CalculationResult;

  constructor(
    @Inject(PLATFORM_ID) platformId: object,
    private http: HttpClient
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (!this.isBrowser) return;
    this.buildOptions();
    this.loadAndComputeRegionAverages();
    this.avg = Number(this.avg_data?.avgConsumption || 0);
  }

  private loadAndComputeRegionAverages() {
    const customerClass = 'Residential';
    const current = Number(new Date().getFullYear() - 1);
    const previous = current - 1;

    this.tryLoadForYear(current, previous, customerClass);
  }

  private tryLoadForYear(
    yearToTry: number,
    fallbackYear: number,
    customerClass: string,
    triedFallback = false
  ) {
    // const url = `https://e-services-swa-api.atit.sa/api/WaterCalculator/GetAverageConsumptions/?CustomerClassifications=${encodeURIComponent(customerClass)}&Years=${encodeURIComponent(String(yearToTry))}`;

    // const url = `https://e-services-tst-api.swa.gov.sa/api/WaterCalculator/GetAverageConsumptions/?CustomerClassifications=${encodeURIComponent(
    //   customerClass
    // )}&Years=${encodeURIComponent(String(yearToTry))}`;

    const url = `${this.baseUrl
      }WaterCalculator/GetAverageConsumptions/?CustomerClassifications=${encodeURIComponent(
        customerClass
      )}&Years=${encodeURIComponent(String(yearToTry))}`;

    this.http.get<any>(url).subscribe({
      next: (res) => {
        const items: any[] = Array.isArray(res?.items) ? res.items : [];
        // this.avg = Number(res?.average_AverageConsumptionByMeter ?? 0);

        const hasDataForYear = items.some(
          (it) =>
            Number(it.year) === Number(yearToTry) &&
            it?.region &&
            it.averageConsumptionByMeter != null
        );

        if (!hasDataForYear && !triedFallback) {
          // try prev year
          console.warn(
            `No data for ${yearToTry}, retrying with ${fallbackYear}`
          );
          this.tryLoadForYear(
            fallbackYear,
            fallbackYear - 1,
            customerClass,
            true
          );
          return;
        }

        if (!hasDataForYear && triedFallback) {
          console.warn(
            `No data found for ${yearToTry} nor for fallback. Response years:`,
            res?.years
          );
          this.newChartAvgData = [];
          this.buildOptions();
          return;
        }

        const map = new Map<string, { sum: number; count: number }>();

        for (const it of items) {
          if (!it?.region) continue;
          if (Number(it.year) !== Number(yearToTry)) continue;

          const val = Number(it.averageConsumptionByMeter ?? 0);
          if (isNaN(val)) continue;

          const key = it.region.trim();
          const cur = map.get(key) ?? { sum: 0, count: 0 };
          cur.sum += val;
          cur.count += 1;
          map.set(key, cur);
        }

        const arr = Array.from(map.entries()).map(([region, s]) => {
          const avg = s.count ? s.sum / s.count : 0;
          return {
            area: region || 'Unknown',
            avg: Math.round(avg * 100) / 100,
          };
        });

        const engToAr: Record<string, string> = {
          Riyadh: 'الرياض',
          Makkah: 'مكة المكرمة',
          'Al Madinah': 'المدينة المنورة',
          'Eastern Province': 'المنطقة الشرقية',
          Tabuk: 'تبوك',
          Hail: 'حائل',
          'Al Jouf': 'الجوف',
          'Al Qassim': 'القصيم',
          'Northern Borders': 'الحدود الشمالية',
          Najran: 'نجران',
          Asir: 'عسير',
          Jazan: 'جازان',
          'Al Baha': 'الباحة',
          'Al Bahah': 'الباحة',
        };

        this.newChartAvgData = arr.map((r, i) => ({
          id: i + 1,
          area: engToAr[r.area] ?? r.area,
          avg: r.avg,
        }));

        this.selectedYear = String(yearToTry);
        this.buildOptions();
      },
      error: (err) => {
        console.error('API error', err);
      },
    });
  }

  @HostListener('window:resize') onResize() {
    this.buildOptions();
  }

  onYearChange(year: string) {
    this.selectedYear = year;
    this.buildOptions();
  }

  private barWidth(): number {
    if (!this.isBrowser) return 40;
    const w = window.innerWidth;
    if (w >= 1280) return 64; // large on big screens
    if (w >= 768) return 40; // medium
    return 10;
  }

  private isSmall(): boolean {
    if (!this.isBrowser) return false;
    return window.innerWidth < 768;
  }

  private showAxisLabels(): boolean {
    if (!this.isBrowser) return true;
    return window.innerWidth >= 768;
  }

  categories: { value: string; label: string }[] = [
    { value: 'Commercial', label: 'تجاري' },
    { value: 'Government', label: 'حكومي' },
    { value: 'Residential', label: 'سكني' },
  ];
  selectedCategory = 'CUSTOMER_CLASS_NAME_en';

  months: { value: string; label: string }[] = [
    { value: '01', label: 'يناير' },
    { value: '02', label: 'فبراير' },
    { value: '03', label: 'مارس' },
    { value: '04', label: 'أبريل' },
    { value: '05', label: 'مايو' },
    { value: '06', label: 'يونيو' },
    { value: '07', label: 'يوليو' },
    { value: '08', label: 'أغسطس' },
    { value: '09', label: 'سبتمبر' },
    { value: '10', label: 'أكتوبر' },
    { value: '11', label: 'نوفمبر' },
    { value: '12', label: 'ديسمبر' },
  ];
  selectedMonth = '01';

  onMonthChange(month: string) {
    this.selectedMonth = month;
    this.buildOptions();
  }
  onCategoryChange(category: string) {
    this.selectedCategory = category;
    this.buildOptions();
  }

  newChartAvgData: { id: number; area: string; avg: number }[] = [];

  private buildOptions() {
    if (!this.isBrowser) return;
    let categories: string[] = [];
    let values: number[] = [];

    if (Array.isArray(this.newChartAvgData) && this.newChartAvgData.length) {
      const enMap: Record<string, string> = {
        الرياض: 'Riyadh',
        'مكة المكرمة': 'Makkah',
        'المدينة المنورة': 'Madinah',
        'المنطقة الشرقية': 'Eastern Province',
        تبوك: 'Tabuk',
        حائل: "Ha'il",
        الجوف: 'Al-Jawf',
        القصيم: 'Qassim',
        'الحدود الشمالية': 'Northern Borders',
        نجران: 'Najran',
        عسير: 'Asir',
        جازان: 'Jazan',
        الباحة: 'Al Bahah',
      };
      categories = this.newChartAvgData.map((r) =>
        this.en === 'en' ? enMap[r.area] ?? r.area : r.area
      );
      values = this.newChartAvgData.map((r) => r.avg);
    } else if (this.data) {
      const rows: any[] = (this.data as any).years?.[this.selectedYear] ?? [];
      const enMap2: Record<string, string> = {
        الرياض: 'Riyadh',
        'مكة المكرمة': 'Makkah',
        'المدينة المنورة': 'Madinah',
        'المنطقة الشرقية': 'Eastern Province',
        تبوك: 'Tabuk',
        حائل: "Ha'il",
        الجوف: 'Al-Jawf',
        القصيم: 'Qassim',
        'الحدود الشمالية': 'Northern Borders',
        نجران: 'Najran',
        عسير: 'Asir',
        جازان: 'Jazan',
        الباحة: 'Al Bahah',
      };
      categories = rows.map((r) =>
        this.en === 'en' ? enMap2[r.region] ?? r.region : r.region
      );
      values = rows.map((r) => r.avg);
    } else {
      this.chartOptions = undefined;
      return;
    }

    const labelAvg = this.en === 'en' ? 'Avg Consumption' : 'متوسط الاستهلاك';
    const horizontal = this.isSmall();
    const maxValueRaw = Math.max(...(values.length ? values : [0]), this.avg || 0);
    const maxValue = Math.ceil(maxValueRaw * 1.15);
    this.chartHeight = horizontal ? `w-[90%]` : '50vh';
    this.chartOptions = {
      grid: { containLabel: true },
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const p = params[0];
          return `
                  ${p.axisValue}<br/>
                  ${p.marker} ${p.seriesName}: <b>${p.value} ${this.en === 'en' ? 'm³' : 'م³'
            }</b>
                `;
        },
      },
      legend: { show: true, selectedMode: false, icon: 'none' },
      xAxis: horizontal
        ? { type: 'value', min: 0, max: maxValue }
        : { type: 'category', data: categories, axisLabel: { interval: 0, show: this.showAxisLabels() }, axisTick: { alignWithLabel: true } },
      yAxis: horizontal
        ? { type: 'category', data: categories, axisLabel: { interval: 0, show: true }, axisTick: { alignWithLabel: true } }
        : { type: 'value', name: '', nameLocation: 'end' },
      series: [
        {
          name:
            this.en === 'en' ? 'Average consumption' : 'متوسط حجم الاستهلاك',
          type: 'bar',
          data: values,
          large: true,
          itemStyle: { color: '#1B8354' },
          barWidth: this.barWidth(),
          barCategoryGap: horizontal ? '10%' : '25%',
          markLine:
            this.avg > 0
              ? {
                silent: true,
                symbol: 'none',
                lineStyle: { type: 'dashed', color: '#FF0000', width: 2 },
                itemStyle: { color: '#FF0000' },
                emphasis: { lineStyle: { color: '#FF0000' } },
                data: horizontal
                  ? [{ xAxis: this.avg, name: labelAvg, lineStyle: { color: '#FF0000' } }]
                  : [{ yAxis: this.avg, name: labelAvg, lineStyle: { color: '#FF0000' } }],
                label: {
                  formatter: `{b}: {c} ${this.en === 'en' ? 'm³' : 'م³'}`,
                  distance: 6,
                  fontSize: 11,
                  color: '#FF0000',
                  overflow: 'break',
                },
              }
              : undefined,
        },
      ],
    };
  }
}
