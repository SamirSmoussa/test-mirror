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
  en = $localize`:@@en:en`;

  constructor(@Inject(PLATFORM_ID) platformId: object, private http: HttpClient) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (!this.isBrowser) return;
    this.buildOptions();
    this.http.get<ConsumptionData>('assets/data/consumption_data.json').subscribe((json) => {
      this.data = json;
      console.log("ttttttttttttttt", this.data);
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

  categories: { value: string, label: string }[] = [
    { value: 'Commercial', label: 'تجاري' },
    { value: 'Government', label: 'حكومي' },
    { value: 'Residential', label: 'سكني' },
  ]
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

  onMonthChange(month: string) { this.selectedMonth = month; this.buildOptions(); }
  onCategoryChange(category: string) { this.selectedCategory = category; this.buildOptions(); }


  newChartAvgData = [
    { id: 1, area: "الرياض", avg: 66.48 },
    { id: 2, area: "مكة المكرمة", avg: 81.39 },
    { id: 3, area: "المدينة المنورة", avg: 69.72 },
    { id: 4, area: "المنطقة الشرقية", avg: 67.73 },
    { id: 5, area: "تبوك", avg: 63.00 },
    { id: 6, area: "حائل", avg: 30.37 },
    { id: 7, area: "الجوف", avg: 41.73 },
    { id: 8, area: "القصيم", avg: 36.09 },
    { id: 9, area: "الحدود الشمالية", avg: 44.64 },
    { id: 10, area: "نجران", avg: 22.51 },
    { id: 11, area: "عسير", avg: 42.40 },
    { id: 12, area: "جازان", avg: 33.09 },
    { id: 13, area: "الباحة", avg: 29.08 },
  ]


  private buildOptions() {
    if (!this.isBrowser) return;
    let categories: string[] = [];
    let values: number[] = [];

    if (Array.isArray(this.newChartAvgData) && this.newChartAvgData.length) {
      const enMap: Record<string, string> = {
        'الرياض': 'Riyadh',
        'مكة المكرمة': 'Makkah',
        'المدينة المنورة': 'Madinah',
        'المنطقة الشرقية': 'Eastern Province',
        'تبوك': 'Tabuk',
        'حائل': "Ha'il",
        'الجوف': 'Al-Jawf',
        'القصيم': 'Qassim',
        'الحدود الشمالية': 'Northern Borders',
        'نجران': 'Najran',
        'عسير': 'Asir',
        'جازان': 'Jazan',
        'الباحة': 'Al Bahah',
      };
      categories = this.newChartAvgData.map(r => this.en === 'en' ? (enMap[r.area] ?? r.area) : r.area);
      values = this.newChartAvgData.map(r => r.avg);
    } else if (this.data) {
      const rows = this.data.years[this.selectedYear] ?? [];
      const enMap2: Record<string, string> = {
        'الرياض': 'Riyadh',
        'مكة المكرمة': 'Makkah',
        'المدينة المنورة': 'Madinah',
        'المنطقة الشرقية': 'Eastern Province',
        'تبوك': 'Tabuk',
        'حائل': "Ha'il",
        'الجوف': 'Al-Jawf',
        'القصيم': 'Qassim',
        'الحدود الشمالية': 'Northern Borders',
        'نجران': 'Najran',
        'عسير': 'Asir',
        'جازان': 'Jazan',
        'الباحة': 'Al Bahah',
      };
      categories = rows.map(r => this.en === 'en' ? (enMap2[r.region] ?? r.region) : r.region);
      values = rows.map(r => r.avg);
    } else {
      return;
    }

    this.chartOptions = {
      grid: { containLabel: true },
      tooltip: { trigger: 'axis' },
      legend: {},
      xAxis: { type: 'category', data: categories, axisLabel: { interval: 0, show: this.showAxisLabels() } },
      yAxis: { type: 'value', name: '', nameLocation: 'end' },
      series: [
        {
          name: this.en === 'en' ? 'Average consumption (m³)' : 'متوسط حجم الاستهلاك بالمتر المكعب',
          type: 'bar',
          data: values,
          large: true,
          itemStyle: { color: '#1B8354' },
          barWidth: this.barWidth(),
          barCategoryGap: '20%',
        },
      ],
    };
  }
}
