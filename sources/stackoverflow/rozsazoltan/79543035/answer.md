# Stack Overflow Question 79543035 — Answers

- Question ID: 79543035
- Question title: How to draw echarts markLine between two dimensions in same group
- Question URL: https://stackoverflow.com/questions/79543035/how-to-draw-echarts-markline-between-two-dimensions-in-same-group
- Question author: michele
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79543506
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79543035/how-to-draw-echarts-markline-between-two-dimensions-in-same-group/79543506#79543506
- Question author: michele

### Answer Markdown

The fundamental issue is that `markLine` can only be attached to a specific `series`. In your case, you want to connect the same `xAxis` values of two different `series`.

Basically, there is no possibility to draw a `markLine` that adjusts its minimum and maximum values to two different series. Unfortunately. 

However, this can be achieved in different ways. For example,
* you could calculate the pixel positions of the two points (though resizing might cause issues in this case),
* or you could draw a new invisible series where you place the corresponding points on the chart, allowing you to draw a `markLine` between any two points.

### Alternative with extra invisible serie

Instead of using the `dataset.source`, let's manually declare the `series` and collect the `data` into an extra invisible serie where can concatenate all the series' values one after another.

Here's an example of how I implement this with a line chart. I created an extra invisible `xAxis` that contains the original `xAxis values * series names`, so it has a total of `7*4 values`. Additionally, I created a custom `data` that concatenates the visible bar values one after another.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    /**
     ** Initialize
     */
    const chartDom = document.getElementById('chart')
    const chart = echarts.init(chartDom)

    const dataset = [
      ["Age group", "Infektiöse\nKrankheiten", "Tuberkulose", "AIDS", "COVID-19", "Bösartige\nTumoren", "Magen", "Dickdarm", "Lunge", "Brust", "Prostata", "Diabetes\nmellitus", "Demenz", "Kreislaufsystem", "Herzkrankheiten\ninsgesamt", "Ischämische\nHerzkrankheiten", "Lungenembolie", "Zerebrovaskuläre\nKrankheiten", "Atmungsorgane\ninsgesamt", "Grippe", "Pneumonie", "Chronische\nBronchitis", "Asthma", "Alkoholische\nLeberzirrhose", "Harnorgane", "Kongenitale\nMissbildungen", "Perinatale\nTodesursachen", "Unfälle und\nGewalteinwirkungen", "Unfälle\ninsgesamt", "Strassenverkehrsunfälle", "Suizid"],
      ["15-44 year old", 0.3, 0, 0.1, 0.1, 7.0, 0.4, 0.7, 0.6, 0, 0, 0.3, 0, 4.8, 3.7, 1.9, 0.2, 0.6, 0.6, 0, 0.5, 0.1, 0, 0.5, 0.1, 0.6, 0, 26.3, 12.1, 3.3, 12.3],
      ["45-64 year old", 4.2, 0.1, 0.5, 2.9, 121.6, 8.3, 7.2, 30.4, 0.1, 4.1, 5.0, 1.2, 63.4, 52.0, 31.8, 1.6, 6.6, 14.4, 0.7, 1.8, 9.1, 0.4, 7.7, 1.1, 3.7, 0, 41.6, 16.8, 3.5, 20.6],
      ["65-84 year old", 33.7, 0.1, 0.3, 50.0, 825.4, 29.8, 43.5, 174.4, 0.1, 112.7, 45.4, 116.0, 569.4, 437.3, 234.0, 9.2, 95.1, 180.9, 7.1, 32.8, 95.2, 1.2, 23.8, 36.8, 3.8, 0, 113.8, 77.6, 5.7, 28.7],
      ["All", 6.4, 0.0, 0.2, 9.0, 130.5, 5.4, 7.3, 26.1, 0.1, 17.3, 8.1, 23.7, 117.6, 93.8, 47.0, 1.9, 17.0, 30.7, 1.2, 7.5, 14.2, 0.3, 4.7, 7.6, 3.9, 3.2, 39.4, 23.3, 3.0, 13.4],
      ["85+ year old", 214.0, 1.2, 0, 418.8, 2466.0, 63.3, 146.1, 249.7, 3.5, 692.6, 296.8, 1458.0, 5279.0, 4326.0, 1894.0, 61.0, 724.8, 1149.0, 43.7, 422.2, 372.8, 8.1, 20.7, 436.1, 5.8, 0, 795.0, 706.4, 9.2, 65.6],
    ]

    const ageGroups = dataset.slice(1) // Removing the header row
    const categories = dataset[0].slice(1) // Extract categories (excluding "Age group")
    const showCategories = ["Infektiöse\nKrankheiten", "Bösartige\nTumoren", "Diabetes\nmellitus", "Demenz", "Kreislaufsystem", "Atmungsorgane\ninsgesamt", "Unfälle und\nGewalteinwirkungen"]
    const showCategoriesIndex = showCategories.map(category => categories.findIndex((c) => c === category))

    const showSeries = ["15-44 year old", "45-64 year old", "65-84 year old", "All"]
    const showSeriesData = ageGroups
      .filter((serie) => showSeries.includes(serie[0]))
      .map(serie => showCategoriesIndex.map(index => serie[index + 1 /* by first serie name */]))
    // Dynamically generate barSeries based on showSeriesData and showSeries
    const barSeries = showSeries.map((label, index) => ({
      name: label,
      type: 'bar',
      data: showSeriesData[index],
    }))

    // Invisible Line Chart xAxis
    const lineCategories = showCategories.flatMap(category => 
      showSeries.map(ageGroup => `${category} - ${ageGroup}`)
    ) // showCategories * showSeries
    // Invisible Line Chart yAxis
    const lineData = []
    for (const index in showCategories) {
      for (const serie of showSeriesData) {
        lineData.push(serie[index])
      }
    }
    // e.g.:[0.3,4.2,33.7,6.4,7,121.6,825.4,130.5,0.3,5,45.4,8.1,0,1.2,116,23.7,4.8,63.4,569.4,117.6,0.6,14.4,180.9,30.7,26.3,41.6,113.8,39.4]

    /**
     ** Option
     */
    const option = {
      title: {
        text: "Mortality in Switzerland",
      },
      legend: {
        right: 0
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      xAxis: [
        {
          type: 'category',
          axisTick: { show: true },
          axisLabel: {
            interval: 0,
          },
          data: showCategories,
        },
        {
          type: 'category',
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: false,
            interval: 0,
          },
          data: lineCategories,
        }
      ],
      yAxis: [
        {
          type: 'value',
        }
      ],
      series: [
        ...barSeries,
        // Invisible line chart for growth visualization
        {
          type: 'line',
          xAxisIndex: 1,
          data: lineData,
          lineStyle: {
            width: 0,
          },
        }
      ],
    }

    /**
     ** Render Chart
     */
    chart.setOption(option)

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/echarts@5.6.0/dist/echarts.min.js"></script>

    <div id="chart" style="width: 800px; height: 300px;"></div>

<!-- end snippet -->

It is clear that the line chart is perfect. The only exception is the 4th column, where you can notice a small deviation caused by a default extra margin. While the line chart perfectly fills the given space, the bars do not perfectly maintain a margin between each other.

For remove margin between bar series, use:
```js
{
  barCategoryGap: '0%',
}
```

Next, I will add the `markLine`, which I will place on the invisible bar chart between the appropriate two values.

```js
{
  markLine: {
    lineStyle: {
      type: 'dashed',
      color: 'red',
    },
    data: [
      [
        {
          name: 'Risk growth with next age group',
          xAxis: 17 /* 4*4 + 1 */,
          yAxis: showSeriesData[1 /* 45-64 years old */][4 /* Kreislaufsystem */],
        },
        {
          xAxis: 18 /* 4*4 + 2 */,
          yAxis: showSeriesData[2 /* 65-84 years old */][4 /* Kreislaufsystem */],
        }
      ]
    ]
  }
}
```

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    /**
     ** Initialize
     */
    const chartDom = document.getElementById('chart')
    const chart = echarts.init(chartDom)

    const dataset = [
      ["Age group", "Infektiöse\nKrankheiten", "Tuberkulose", "AIDS", "COVID-19", "Bösartige\nTumoren", "Magen", "Dickdarm", "Lunge", "Brust", "Prostata", "Diabetes\nmellitus", "Demenz", "Kreislaufsystem", "Herzkrankheiten\ninsgesamt", "Ischämische\nHerzkrankheiten", "Lungenembolie", "Zerebrovaskuläre\nKrankheiten", "Atmungsorgane\ninsgesamt", "Grippe", "Pneumonie", "Chronische\nBronchitis", "Asthma", "Alkoholische\nLeberzirrhose", "Harnorgane", "Kongenitale\nMissbildungen", "Perinatale\nTodesursachen", "Unfälle und\nGewalteinwirkungen", "Unfälle\ninsgesamt", "Strassenverkehrsunfälle", "Suizid"],
      ["15-44 year old", 0.3, 0, 0.1, 0.1, 7.0, 0.4, 0.7, 0.6, 0, 0, 0.3, 0, 4.8, 3.7, 1.9, 0.2, 0.6, 0.6, 0, 0.5, 0.1, 0, 0.5, 0.1, 0.6, 0, 26.3, 12.1, 3.3, 12.3],
      ["45-64 year old", 4.2, 0.1, 0.5, 2.9, 121.6, 8.3, 7.2, 30.4, 0.1, 4.1, 5.0, 1.2, 63.4, 52.0, 31.8, 1.6, 6.6, 14.4, 0.7, 1.8, 9.1, 0.4, 7.7, 1.1, 3.7, 0, 41.6, 16.8, 3.5, 20.6],
      ["65-84 year old", 33.7, 0.1, 0.3, 50.0, 825.4, 29.8, 43.5, 174.4, 0.1, 112.7, 45.4, 116.0, 569.4, 437.3, 234.0, 9.2, 95.1, 180.9, 7.1, 32.8, 95.2, 1.2, 23.8, 36.8, 3.8, 0, 113.8, 77.6, 5.7, 28.7],
      ["All", 6.4, 0.0, 0.2, 9.0, 130.5, 5.4, 7.3, 26.1, 0.1, 17.3, 8.1, 23.7, 117.6, 93.8, 47.0, 1.9, 17.0, 30.7, 1.2, 7.5, 14.2, 0.3, 4.7, 7.6, 3.9, 3.2, 39.4, 23.3, 3.0, 13.4],
      ["85+ year old", 214.0, 1.2, 0, 418.8, 2466.0, 63.3, 146.1, 249.7, 3.5, 692.6, 296.8, 1458.0, 5279.0, 4326.0, 1894.0, 61.0, 724.8, 1149.0, 43.7, 422.2, 372.8, 8.1, 20.7, 436.1, 5.8, 0, 795.0, 706.4, 9.2, 65.6],
    ]

    const ageGroups = dataset.slice(1) // Removing the header row
    const categories = dataset[0].slice(1) // Extract categories (excluding "Age group")
    const showCategories = ["Infektiöse\nKrankheiten", "Bösartige\nTumoren", "Diabetes\nmellitus", "Demenz", "Kreislaufsystem", "Atmungsorgane\ninsgesamt", "Unfälle und\nGewalteinwirkungen"]
    const showCategoriesIndex = showCategories.map(category => categories.findIndex((c) => c === category))

    const showSeries = ["15-44 year old", "45-64 year old", "65-84 year old", "All"]
    const showSeriesData = ageGroups
      .filter((serie) => showSeries.includes(serie[0]))
      .map(serie => showCategoriesIndex.map(index => serie[index + 1 /* by first serie name */]))
    // Dynamically generate barSeries based on showSeriesData and showSeries
    const barSeries = showSeries.map((label, index) => ({
      name: label,
      type: 'bar',
      data: showSeriesData[index],
      barCategoryGap: '0%', // Removes padding between bars
    }))

    // Invisible Line Chart xAxis
    const lineCategories = showCategories.flatMap(category => 
      showSeries.map(ageGroup => `${category} - ${ageGroup}`)
    ) // showCategories * showSeries
    // Invisible Line Chart yAxis
    const lineData = []
    for (const index in showCategories) {
      for (const serie of showSeriesData) {
        lineData.push(serie[index])
      }
    }
    // e.g.:[0.3,4.2,33.7,6.4,7,121.6,825.4,130.5,0.3,5,45.4,8.1,0,1.2,116,23.7,4.8,63.4,569.4,117.6,0.6,14.4,180.9,30.7,26.3,41.6,113.8,39.4]

    /**
     ** Option
     */
    const option = {
      title: {
        text: "Mortality in Switzerland",
      },
      legend: {
        right: 0
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      xAxis: [
        {
          type: 'category',
          axisTick: {
            show: true,
          },
          axisLabel: {
            interval: 0,
          },
          data: showCategories,
        },
        {
          type: 'category',
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: false,
            interval: 0,
          },
          data: lineCategories,
        }
      ],
      yAxis: [
        {
          type: 'value',
        }
      ],
      series: [
        ...barSeries,
        // Invisible line chart for growth visualization
        {
          type: 'line',
          xAxisIndex: 1,
          data: lineData,
          symbolSize: 0,
          lineStyle: {
            width: 0,
          }, 
          markLine: {
            lineStyle: {
              type: 'dashed',
              color: 'red',
            },
            data: [
              [
                {
                  name: 'Risk growth with next age group',
                  xAxis: 17 /* 4*4 + 1 */,
                  yAxis: showSeriesData[1 /* 45-64 years old */][4 /* Kreislaufsystem */],
                },
                {
                  xAxis: 18 /* 4*4 + 2 */,
                  yAxis: showSeriesData[2 /* 65-84 years old */][4 /* Kreislaufsystem */],
                }
              ],
              [
                {
                  name: 'Example #2',
                  lineStyle: {
                    type: 'line',
                    color: 'green',
                  },
                  xAxis: 7 /* 1*4 + 3 */,
                  yAxis: showSeriesData[3 /* All */][1 /* Bösartige Tumoren */],
                },
                {
                  xAxis: 18 /* 4*4 + 2 */,
                  yAxis: showSeriesData[2 /* 65-84 years old */][4 /* Kreislaufsystem */],
                }
              ],
              [
                {
                  name: 'Example #3',
                  lineStyle: {
                    type: 'dotted',
                    color: 'blue',
                  },
                  xAxis: 6 /* 1*4 + 2 */,
                  yAxis: showSeriesData[2 /* 65-84 years old */][1 /* Bösartige Tumoren */],
                },
                {
                  xAxis: 11 /* 4*4 + 3 */,
                  yAxis: showSeriesData[3 /* All */][3 /* Diabetes mellitus */],
                }
              ]
            ]
          }
        }
      ],
    }

    /**
     ** Render Chart
     */
    chart.setOption(option)

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/echarts@5.6.0/dist/echarts.min.js"></script>

    <div id="chart" style="width: 800px; height: 300px;"></div>

<!-- end snippet -->

I trust that I have managed to convey the logic. In most of these special cases, it is always better to design dynamically, as I have done. In most cases, I avoid using `dataset.source` because it limits the dynamic nature of the code. In contrast, with my solution, we have access to the `categories` and the values of individual `series`, so even the placement of the `markLine` can be considered dynamic.
