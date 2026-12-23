# Stack Overflow Question 79544548

- Question ID: 79544548
- Title: Apache Echarts Custom Gauge Label positioning
- URL: https://stackoverflow.com/questions/79544548/apache-echarts-custom-gauge-label-positioning
- Question author: Evangelos
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using this great library to create some reports. One of my challenges is with Custom Gauge, where I need to position the label with two values.
In figure one, one can see what I built. <br>

In Figure 2, this is the requirement of what I should design.<br> Is it possible to modify the labels' positioning and do it?
Thank you for being so supportive,

|What I made|What expected|
|---|---|
|[![what i made][1]][1]|[![what expected][2]][2]|

```
// code to customise the labels
ing


import { Component } from '@angular/core';
import { NgxEchartsModule, NGX_ECHARTS_CONFIG } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import { GaugeChart } from 'echarts/charts';
import { GridComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { offset } from '@popperjs/core';

echarts.use([GaugeChart, GridComponent, CanvasRenderer]);

@Component({
  selector: 'app-gauge',
  standalone: true,
  imports: [NgxEchartsModule],
  templateUrl: './gauge.component.html',
  styleUrls: ['./gauge.component.scss'],
  providers: [
    { provide: NGX_ECHARTS_CONFIG, useValue: { echarts } }
  ]
})
export class GaugeComponent {
  chartOptions = {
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
            width: 20,
            color: [
              [0.125, '#FC0202FF'],
              [0.250, '#A15D39FF'],
              [0.375, '#F8C187FF'],
              [0.500, '#F5FF6EAF'],
              [0.625, '#A8FF6EFF'],
              [0.750, '#60FD72FF'],
              [0.875, '#2FCE77FF'],
              [1,     '#16852EFF']
            ]
          }
        },
        pointer: {
          icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
          length: '12%',
          width: 25,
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
          lenth:20,
          lineStyle: {
            color: 'auto',
            width: 5
          }
        },
        axisLabel: {
          color: '#464646',
          fontSize: 15,
          distance: -40,
          offset: -20,
          rotate: 'tangential',
          formatter: function (value: number) {
            if (value >= 0.875 && value <= 1.00) {
              return 'AAA';

            } else if (value === 0.875) {
                return 'AA';
            } else if (value === 0.750) {
                return 'A';
            } else if (value === 0.625) {
                return 'BBB';
            } else if (value === 0.500) {
              return 'BB';
            } else if (value === 0.375) {
              return 'B';
            } else if (value === 0.250) {
              return 'C';
          }  else if (value >= 0.00 && value < 0.125) {
            return 'D';
          }
          return '';
          }
        },
        title: {
          offsetCenter: [0, '-10%'],
          fontSize: 20
        },
        detail: {
          fontSize: 30,
          offsetCenter: [0, '-30%'],
          valueAnimation: true,
          formatter: function (value: number) {
            return Math.round(value * 100) + '';
          },
          color: 'inherit'
        },
        data: [
          {
            value: 0.9,
            name: 'Grade Rating'
          }
        ]
      }
    ]
  };
}
```


  [1]: https://i.sstatic.net/inY8JLj8.png
  [2]: https://i.sstatic.net/4aR1nTyL.png
