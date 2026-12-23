# Stack Overflow Question 78187400 — Answers

- Question ID: 78187400
- Question title: Problem generating pie charts in Vue (ECharts)
- Question URL: https://stackoverflow.com/questions/78187400/problem-generating-pie-charts-in-vue-echarts
- Question author: matheus1714
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78188257
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78187400/problem-generating-pie-charts-in-vue-echarts/78188257#78188257
- Question author: matheus1714

### Answer Markdown

The values are actually ratios, as the pie chart can only represent proportions. Therefore, if all values are 0, the chart correctly draws that the values cut out the same proportion from the chart. If the value is "empty", meaning there is "none", then `null` should be applied. If all values are `null`, then it is correct not to draw a pie chart, as we have no data for it.

By the way, the community has already discussed the error:
- https://github.com/apache/echarts/issues/3264

### Solution

So, the answer is how we can draw a circle indicating an "empty pie chart" if all values are `null`, meaning we have no values.

```
graphic: { 
  elements: [
    {
      type: 'circle',
      left: 'center', // Position at horizontal center according to its parent.
      top: 'middle',  // Position at vertical center according to its parent.
      shape: {
        r: 100,
      },
      style: {
        fill: '#f7f7f7',
        stroke: '#ddd',
        lineWidth: 1
      }
    }
  ]
}
```

If all values are null, a gray circle will appear; unfortunately, the R cannot contain a percentage, so the circle must have a fixed width OR you need to dynamically calculate and provide the value of r. I have now fixed it to 100, so the circle and the gray graphic element have a fixed width.

### Example

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    /**
     ** Initialize
     */
    const chartDom = document.getElementById('chart')
    const chart = echarts.init(chartDom)

    /**
     ** Data
     */
    let values = [null, null, null, null, null]
    const names = ['A', 'B', 'C', 'D', 'E']

    // Just for the sake of example, it's here so you can see it both with data and without.
    document.getElementById('showNullChart').addEventListener('click', (e) => {
      const showNull = e.target.checked

      if (showNull) {
        values.fill(null)
      } else {
        values = [10, 20, 30, 40, 50]
      }
      
      updateChart()
    })

    /**
     ** Chart
     */
    function updateChart () {
      /**
       ** Option
       */
      const option = {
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
            radius: '100',
            center: ['50%', '50%'],
            selectedMode: 'single',
            data: values.map((v, i) => ({ name: names[i], value: v })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            },
          }
        ],
        // Extra graphics
        graphic: { 
          elements: [
            {
              type: 'circle',
              left: 'center', // Position at horizontal center according to its parent.
              top: 'middle',  // Position at vertical center according to its parent.
              shape: {
                r: 100,
              },
              style: {
                fill: '#f7f7f7',
                stroke: '#ddd',
                lineWidth: 1
              }
            }
          ]
        }
      }

      /**
       ** Render Chart
       */
      chart.setOption(option)
    }
    // First render
    updateChart() 

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.4.2/echarts.min.js" integrity="sha512-VdqgeoWrVJcsDXFlQEKqE5MyhaIgB9yXUVaiUa8DR2J4Lr1uWcFm+ZH/YnzV5WqgKf4GPyHQ64vVLgzqGIchyw==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <input type="checkbox" id="showNullChart" checked> Null (Empty Chart)

    <div id="chart" style="width: 300px; height: 300px;"></div>

<!-- end snippet -->

### Extra

I omitted the variable named `initialValues` from the formula, you'll find it inserted into the `data` parameter. If you additionally include there that every 0 value should be converted to null, the chart will consider 0 as empty as well.

```js
const initialValues = values.map((v, i) => ({ name: names[i], value: v === 0 ? null : v }));
```
