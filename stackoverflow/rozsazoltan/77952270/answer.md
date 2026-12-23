# Stack Overflow Question 77952270 — Answers

- Question ID: 77952270
- Question title: How to show X-axis label for the only points where data is available?
- Question URL: https://stackoverflow.com/questions/77952270/how-to-show-x-axis-label-for-the-only-points-where-data-is-available
- Question author: YogeshK887
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78314906
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77952270/how-to-show-x-axis-label-for-the-only-points-where-data-is-available/78314906#78314906
- Question author: YogeshK887

### Answer Markdown

The characteristic of the "time" type X-axis is that it segments the X-axis at specified time intervals, so it's valid to have empty bars every 10 minutes because that's what you requested.

If this is indeed what you wanted to achieve, but you find the labels under the empty bars distracting, you can manipulate them using the [`xAxis.axisLabel.formatter: string|Function`](https://echarts.apache.org/en/option.html#xAxis.axisLabel.formatter) setting. Let me show you.

```
xAxis: {
  type: 'time',
  axisLabel: {
    formatter: function (value, index) {
      // Check if the current value is present in the data points
      for (let i = 0; i < option.series[0].data.length; i++) {
        if (value === option.series[0].data[i][0]) {
          // If yes, format the time to the format of the current data point
          const date = new Date(value)
          return date.toISOString().split('.')[0].replace('T', '.\n').replaceAll('-', '. ')
        }
      }

      // If the value does not match any data point, return an empty string
      return ''
    },
  },
},
```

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
    const data = [
      [1654075800000, 53.75],
      [1654079400000, 98.75],
    ]

    /**
     ** Option
     */
    const option = {
      backgroundColor: 'white',
      grid: { /* only for the sake of resizing for the stackoverflow snippet */
        height: "40%",
        top: "10%"
      },
      xAxis: {
        type: 'time',
        axisLabel: {
          formatter: function (value, index) {
            // Check if the current value is present in the data points
            for (let i = 0; i < option.series[0].data.length; i++) {
              if (value === option.series[0].data[i][0]) {
                // If yes, format the time to the format of the current data point
                const date = new Date(value)
                return date.toISOString().split('.')[0].replace('T', '.\n').replaceAll('-', '. ')
              }
            }
            
            // If the value does not match any data point, return an empty string
            return ''
          },
        },
      },
      yAxis: [
        {
          type: 'value',
        },
      ],
      series: [
        {
          data: data,
          type: 'bar',
          barMaxWidth: 60, /* this will make the bars narrower due to creating 10-minute intervals instead of half-hour intervals */
        }
      ]
    }

    /**
     * Draw
     */
    chart.setOption(option)

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.5.0/echarts.min.js" integrity="sha512-k37wQcV4v2h6jgYf5IUz1MoSKPpDs630XGSmCaCCOXxy2awgAWKHGZWr9nMyGgk3IOxA1NxdkN8r1JHgkUtMoQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <div id="chart" style="width: 600px; height: 300px;"></div>

<!-- end snippet -->


If you're only interested in the data points that are actually present in the dataset, you can use "category" instead of "time" type data display. This way, only the items listed are placed on the X-axis.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    /**
     ** Initialize
     */
    const chartDom = document.getElementById('chart')
    const chart = echarts.init(chartDom)

    /**
     ** Data
     */
    const data = [
      [1654075800000, 53.75],
      [1654079400000, 98.75],
    ]
    const formattedData = data.map(([timestamp, value]) => {
      const date = new Date(timestamp)
      return date.toISOString().split('.')[0].replace('T', '.\n').replaceAll('-', '. ')
    })

    /**
     ** Option
     */
    const option = {
      backgroundColor: 'white',
      grid: { /* only for the sake of resizing for the stackoverflow snippet */
        height: "40%",
        top: "10%"
      },
      xAxis: {
        type: 'category',
        data: formattedData,
      },
      yAxis: [
        {
          type: 'value',
        },
      ],
      series: [
        {
          data: data.map(([timestamp, value]) => value),
          type: 'bar',
          barMaxWidth: 60, /* this will make the bars narrower due to creating 10-minute intervals instead of half-hour intervals */
        }
      ]
    }

    /**
     * Draw
     */
    chart.setOption(option)

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.5.0/echarts.min.js" integrity="sha512-k37wQcV4v2h6jgYf5IUz1MoSKPpDs630XGSmCaCCOXxy2awgAWKHGZWr9nMyGgk3IOxA1NxdkN8r1JHgkUtMoQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <div id="chart" style="width: 600px; height: 300px;"></div>

<!-- end snippet -->
