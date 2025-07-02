import { style } from '@angular/animations';
import { Component, OnInit, Input, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { NgxEchartsModule, provideEchartsCore } from 'ngx-echarts';
// import { NgxEchartsModule } from 'ngx-echarts';
import { EChartsOption } from 'echarts';
import * as echarts from 'echarts/core';
import { GaugeChart } from 'echarts/charts';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([GaugeChart, CanvasRenderer]);

@Component({
  selector: 'app-sawqi-chart',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule],
    providers: [
    provideEchartsCore({
      echarts,
      globalConfig: {
        renderer: 'canvas',
      },
    } as any)
  ],
  template: `
    <div *ngIf="isBrowser" class="w-full flex items-center justify-center">
    <div
  echarts
  [options]="gaugeOption"
  class="demo-chart"
  style="width: 98%; direction: ltr;"></div>
    </div>
  `
})
export class SawqiChartComponent implements OnInit {
  @Input() data: number = 0;

  en = $localize`:@@en:en`;

  isBrowser = false;
  gaugeOption: EChartsOption = {};

  private readonly QUALITY_COLORS = {
    high: '#19b069',    // 95-100
    good: '#2d90fa',    // 85-94
    medium: '#f78f07',  // 75-84
    low: '#f24438',     // 65-74
    poor: '#6b7380'     // 0-64
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnChanges() {
    if (this.isBrowser) {
      setTimeout(() => {
        this.createGaugeChart();
      }, 600)
    }
  }

  ngOnInit() {
    if (this.isBrowser) {
      setTimeout(() => {
      this.createGaugeChart();
      }, 600)
    }
  }

  createGaugeChart() {
    const normalizedValue = this.data / 100; // Convert input to 0-1 scale

    this.gaugeOption = {
      style: {
        fontFamily: "IBM-Plex-Sans-Arabic",
      },
      series: [
        {
          animation: true,
          animationDuration: 1500, // Increased duration for smoother transition
          animationDelay: 200, // Slightly reduced delay
          animationEasing: 'cubicInOut', // More natural easing
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          center: ['50%', '65%'],
          radius: '100%',
          min: 0,
          max: 1,


          axisLine: {
            roundCap: true,

            lineStyle: {
              width: 12,
              color: [
                [0.64, this.QUALITY_COLORS.poor],    // 0-64
                [0.74, this.QUALITY_COLORS.low],     // 65-74
                [0.84, this.QUALITY_COLORS.medium],  // 75-84
                [0.94, this.QUALITY_COLORS.good],    // 85-94
                [1.00, this.QUALITY_COLORS.high],    // 95-100
              ],

            }
          },
          pointer: {

            itemStyle: {
              color: 'auto'
            }
          },
          axisTick: {

            length: 2,
            lineStyle: {
              color: 'auto',
              width: 1
            }
          },
          axisLabel: {


            formatter: (value: number) => {
              const percentage = (value * 100).toFixed(0);
              const status = this.getQualityStatus(value * 100);
              if (percentage === "100") return `${percentage}\n${status}`
              else if (percentage === "0") return `${percentage}\n${status}`;
              else if (percentage === "70") return `${percentage}\n${status}`;
              else if (percentage === "80") return `${percentage}\n${status}`;
              else if (percentage === "90") return `${percentage}\n${status}`;
              else return ``
            },
            color: 'auto',

          },
          title: {
            offsetCenter: [0, '-10%'],
            fontSize: 20
          },
          detail: {
            valueAnimation: true,
            formatter: (value: number) => {
              const percentage = (value * 100).toFixed(2);
              const status = this.getQualityStatus(value * 100);
              return `${percentage}\n${status}`;
            },
            fontFamily: "IBM-Plex-Sans-Arabic",  // Note the quotes
            padding: [10, 0, 0, 0],
            color: 'auto',

          },
          data: [
            {
              value: normalizedValue,
              // name: this.getQualityStatus(this.data)
            }
          ]
        }
      ]
    };
  }

  private getQualityStatus(data: number): string {
    if (data >= 95 && data <= 100) {
      return this.en === "en" ? "High Quality" : "عالية الجودة";
    } else if (data >= 85 && data <= 94) {
      return this.en === "en" ? "Very Good" : "جيدة جدا";
    } else if (data >= 75 && data <= 84) {
      return this.en === "en" ? "Medium Quality" : "متوسطة الجودة";
    } else if (data >= 65 && data <= 74) {
      return this.en === "en" ? "Low Quality" : "منخفضة الجودة";
    } else {
      return this.en === "en" ? "Very Low Quality" : "رديئة";
    }
  }
}
