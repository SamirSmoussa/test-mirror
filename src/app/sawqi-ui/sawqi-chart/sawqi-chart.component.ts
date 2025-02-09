import { Component, OnInit, Input, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { NgxEchartsModule } from 'ngx-echarts';
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-sawqi-chart',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule],
  template: `
    <div *ngIf="isBrowser" class="w-full">
      <div
        echarts
        [options]="gaugeOption"
        class="demo-chart"
        style="width: 100%; height: 400px;"
      ></div>
    </div>
  `
})
export class SawqiChartComponent implements OnInit {
  @Input() data: number = 0;

  isBrowser = false;
  gaugeOption: EChartsOption = {};

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  ngOnChanges() {
    if (this.isBrowser) {
      this.createGaugeChart();
    }
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.createGaugeChart();
    }
  }

  createGaugeChart() {
    this.gaugeOption = {
      series: [
        {
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          center: ['50%', '75%'],
          radius: '90%',
          min: 0,
          max: 1,
          splitNumber: 8,
          axisLine: {
            lineStyle: {
              width: 6,
              color: [
                [0.25, '#FF6E76'],
                [0.5, '#FDDD60'],
                [0.75, '#58D9F9'],
                [1, '#7CFFB2']
              ]
            }
          },
          pointer: {
            icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
            length: '12%',
            width: 20,
            offsetCenter: [0, '-60%'],
            itemStyle: {
              color: 'auto'
            }
          },
          axisTick: {
            length: 12,
            lineStyle: {
              color: 'auto',
              width: 2
            }
          },
          splitLine: {
            length: 20,
            lineStyle: {
              color: 'auto',
              width: 5
            }
          },
          axisLabel: {
            color: '#464646',
            fontSize: 20,
            distance: -60,
            rotate: 'tangential',
            formatter: (value: number) => {
              if (value === 0.875) {
                return "High Quality";
              } else if (value === 0.625) {
                return "Very Good";
              } else if (value === 0.375) {
                return "Medium Quality";
              } else if (value === 0.125) {
                return "Low Quality";
              } else {
                return "Poor";
              }
            }
          },
          title: {
            offsetCenter: [0, '-10%'],
            fontSize: 20
          },
          detail: {
            fontSize: 30,
            offsetCenter: [0, '-35%'],
            valueAnimation: true,
            formatter: (value: number) => {
              let data = this.convertToGaugeValue(value);
              return data + '';
            },
            color: 'inherit'
          },
          data: [
            {
              value: this.data,
              name: this.getQualityStatus(this.data)
            }
          ]
        }
      ]
    };
  }

  private getQualityStatus(data: number): string {
    if (data >= 95 && data <= 100) {
      return "High Quality";
    } else if (data >= 85 && data <= 94) {
      return "Very Good";
    } else if (data >= 75 && data <= 84) {
      return "Medium Quality";
    } else if (data >= 65 && data <= 74) {
      return "Low Quality";
    } else {
      return "Poor";
    }
  }

  // Helper method to convert score to gauge value
  private convertToGaugeValue(score: number): number {
    if (score >= 95 && score <= 100) {
      return 0.875; // High Quality
    } else if (score >= 85 && score <= 94) {
      return 0.625; // Very Good
    } else if (score >= 75 && score <= 84) {
      return 0.375; // Medium Quality
    } else if (score >= 65 && score <= 74) {
      return 0.125; // Low Quality
    } else {
      return 0.125; // Poor
    }
  }
}
