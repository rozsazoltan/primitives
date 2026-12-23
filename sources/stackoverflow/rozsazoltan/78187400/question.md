# Stack Overflow Question 78187400

- Question ID: 78187400
- Title: Problem generating pie charts in Vue (ECharts)
- URL: https://stackoverflow.com/questions/78187400/problem-generating-pie-charts-in-vue-echarts
- Question author: matheus1714
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have the following code written in ECharts and you can replace it in the link: https://echarts.apache.org/examples/en/editor.html?c=pie-rich-text&lang=ts

```js
import * as echarts from 'echarts';

type EChartsOption = echarts.EChartsOption;

var chartDom = document.getElementById('main')!;
var myChart = echarts.init(chartDom);
var option: EChartsOption;

const values = [0, 0, 0, 0, 1];
const names = ['A', 'B', 'C', 'D', 'E'];

const initialValues = values.map((v, i) => ({ name: names[i], value: v }));

option = {
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)'
  },
  legend: {
    bottom: 10,
    left: 'center',
    data: names
  },
  series: [
    {
      type: 'pie',
      radius: '65%',
      center: ['50%', '50%'],
      selectedMode: 'single',
      data: initialValues,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }
  ]
};

option && myChart.setOption(option);
```

The problem occurs when I have only one `value`.

```js
const values = [0, 0, 0, 0, 1];
```

When selecting item E to remove the labels, 1/4 of all items appear, but they are zero.

[![problem](https://i.sstatic.net/eyIpv.png)](https://i.sstatic.net/eyIpv.png)

My question is how to ensure that none of these items appear and there is 0% in item E.

Something similar to this:
[![enter image description here](https://i.sstatic.net/tLF9x.png)](https://i.sstatic.net/tLF9x.png)
