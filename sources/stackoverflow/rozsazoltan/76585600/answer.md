# Stack Overflow Question 76585600 — Answers

- Question ID: 76585600
- Question title: Apache Echarts using different dataset formats to achieve the same chart
- Question URL: https://stackoverflow.com/questions/76585600/apache-echarts-using-different-dataset-formats-to-achieve-the-same-chart
- Question author: Bueller
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76596744
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76585600/apache-echarts-using-different-dataset-formats-to-achieve-the-same-chart/76596744#76596744
- Question author: Bueller

### Answer Markdown

### Echart's example source

```
source: [
  ['product', '2012', '2013', '2014', '2015'],
  ['Matcha Latte', 41.1, 30.4, 65.1, 53.3],
  ['Milk Tea', 86.5, 92.1, 85.7, 83.1],
  ['Cheese Cocoa', 24.1, 67.2, 79.5, 86.4]
]
```

If you observe, we actually passed a matrix table to the source. Where the 'product' is actually the irrelevant intersection of X (year) and Y (name) headers. Here, each intersection of X and Y receives a common value, which I could appropriately draw on paper with logical reasoning.


This can also work because the X-axis of the two diagrams is of "category" type, which allows for the interpretation of this matrix. Please refer to the [documentation](https://echarts.apache.org/en/option.html#xAxis.type).

> 'category' --> Category axis, suitable for discrete category data. Category data can be auto retrieved from series.data or dataset.source, or can be specified via xAxis.data.

### Solution

Actually, it's simpler than we might think. The necessary matrix can be created from the values you provided. See my example below.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const data = [
      {'product': 'Matcha Latte', 'year': '2012', 'value': 41.1},
      {'product': 'Matcha Latte', 'year': '2013', 'value': 30.4},
      {'product': 'Matcha Latte', 'year': '2014', 'value': 65.1},
      {'product': 'Matcha Latte', 'year': '2015', 'value': 53.3},
      {'product': 'Milk Tea', 'year': '2012', 'value': 86.5},
      {'product': 'Milk Tea', 'year': '2013', 'value': 92.1},
      {'product': 'Milk Tea', 'year': '2014', 'value': 85.7},
      {'product': 'Milk Tea', 'year': '2015', 'value': 83.1},
      {'product': 'Cheese Cocoa', 'year': '2012', 'value': 24.1},
      {'product': 'Cheese Cocoa', 'year': '2013', 'value': 67.2},
      {'product': 'Cheese Cocoa', 'year': '2014', 'value': 79.5},
      {'product': 'Cheese Cocoa', 'year': '2015', 'value': 86.4}
    ]

    // Determine the X and Y headers first
    const xHeaders = Array.from(new Set(data.map(item => item.year)));
    const yHeaders = Array.from(new Set(data.map(item => item.product)))

    // Create the matrix and set the first row as headers
    const matrix = [ ['product', ...xHeaders] ]

    // Add data to the matrix
    yHeaders.forEach(product => {
      const row = [product]
      xHeaders.forEach(year => {
        const value = data.find(item => item.product === product && item.year === year).value
        row.push(value)
      });
      matrix.push(row)
    });

    console.log(matrix)

<!-- end snippet -->

If we implement this into a function and pass it to the `source`, our diagram will start working right away.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    /**
     ** Function: Matrix Generator
     */
    const getMatrix = (array, xHeaderName, yHeaderName) => {
      // Determine the X and Y headers first
      const xHeaders = Array.from(new Set(array.map(item => item[xHeaderName])))
      const yHeaders = Array.from(new Set(array.map(item => item[yHeaderName])))

      // Create the matrix and set the first row as headers
      const matrix = [ [yHeaderName, ...xHeaders] ]

      // Add data to the matrix
      yHeaders.forEach(yHeader => {
        const row = [yHeader]
        xHeaders.forEach(xHeader => {
          const value = data.find(item => item[yHeaderName] === yHeader && item[xHeaderName] === xHeader).value
          row.push(value)
        })
        matrix.push(row)
      })
      
      return matrix
    }

    /**
     ** Initialize
     */
    const chartDom = document.getElementById('chart')
    const chart = echarts.init(chartDom)

    /**
     ** Data
     */
    const data = [
      {'product': 'Matcha Latte', 'year': '2012', 'value': 41.1},
      {'product': 'Matcha Latte', 'year': '2013', 'value': 30.4},
      {'product': 'Matcha Latte', 'year': '2014', 'value': 65.1},
      {'product': 'Matcha Latte', 'year': '2015', 'value': 53.3},
      {'product': 'Milk Tea', 'year': '2012', 'value': 86.5},
      {'product': 'Milk Tea', 'year': '2013', 'value': 92.1},
      {'product': 'Milk Tea', 'year': '2014', 'value': 85.7},
      {'product': 'Milk Tea', 'year': '2015', 'value': 83.1},
      {'product': 'Cheese Cocoa', 'year': '2012', 'value': 24.1},
      {'product': 'Cheese Cocoa', 'year': '2013', 'value': 67.2},
      {'product': 'Cheese Cocoa', 'year': '2014', 'value': 79.5},
      {'product': 'Cheese Cocoa', 'year': '2015', 'value': 86.4}
    ]

    /**
     ** Option
     */
    option = {
      legend: {},
      tooltip: {},
      dataset: {
        source: getMatrix(data, 'year', 'product')
      },
      xAxis: [
        { type: 'category', gridIndex: 0 },
        { type: 'category', gridIndex: 1 }
      ],
      yAxis: [{ gridIndex: 0 }, { gridIndex: 1 }],
      grid: [{ bottom: '55%' }, { top: '55%' }],
      series: [
        // These series are in the first grid.
        { type: 'bar', seriesLayoutBy: 'row' },
        { type: 'bar', seriesLayoutBy: 'row' },
        { type: 'bar', seriesLayoutBy: 'row' },
        // These series are in the second grid.
        { type: 'bar', xAxisIndex: 1, yAxisIndex: 1 },
        { type: 'bar', xAxisIndex: 1, yAxisIndex: 1 },
        { type: 'bar', xAxisIndex: 1, yAxisIndex: 1 },
        { type: 'bar', xAxisIndex: 1, yAxisIndex: 1 }
      ]
    }

    /**
     ** Render Chart
     */
    chart.setOption(option)

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.4.2/echarts.min.js" integrity="sha512-VdqgeoWrVJcsDXFlQEKqE5MyhaIgB9yXUVaiUa8DR2J4Lr1uWcFm+ZH/YnzV5WqgKf4GPyHQ64vVLgzqGIchyw==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <div id="chart" style="width: 600px; height: 300px;"></div>

<!-- end snippet -->
