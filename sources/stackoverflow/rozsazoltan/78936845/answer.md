# Stack Overflow Question 78936845 — Answers

- Question ID: 78936845
- Question title: In ECHARTS how to start with a hidden serie and then make it visible with custom legend
- Question URL: https://stackoverflow.com/questions/78936845/in-echarts-how-to-start-with-a-hidden-serie-and-then-make-it-visible-with-custom
- Question author: user20417316
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78969796
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78936845/in-echarts-how-to-start-with-a-hidden-serie-and-then-make-it-visible-with-custom/78969796#78969796
- Question author: user20417316

### Answer Markdown

You can use the [`legend.selected`](https://echarts.apache.org/en/option.html#legend.selected) setting to hide/show specific series by default or to modify their visibility status in response to an external event.

```js
const option = {
  legend: {
    selected: {
      // serieName: true (show) / false (hide)
      serieName: false,
    },
  },
};
```

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    /**
     ** Initialize
     */
    const chartDom = document.getElementById('chart');
    const chart = echarts.init(chartDom);

    /**
     ** Data
     */
    const categoryData = ['category0', 'category1', 'category2', 'category3', 'category4'];
    const barData = [30, 50, 70, 60, 80];

    /**
     ** Option
     */
    const option = {
      legend: {
        selected: {
          // serieName: true (show) / false (hide)
          serieName: false,
        },
      },
      yAxis: {},
      xAxis: {
        type: 'category',
        data: categoryData,
      },
      series: [
        {
          type: 'bar',
          name: 'serieName',
          data: barData,
        },
      ]
    };

    /**
     ** Render Chart
     */
    chart.setOption(option);

    /**
     ** Change series legend selected status by external function
     */
    document.getElementById('toggleVisibility').addEventListener('click', () => {
      const legendSelected = option.legend.selected['serieName'];
      option.legend.selected['serieName'] = ! legendSelected;
      chart.setOption(option, true);
    });

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.5.0/echarts.min.js" integrity="sha512-k37wQcV4v2h6jgYf5IUz1MoSKPpDs630XGSmCaCCOXxy2awgAWKHGZWr9nMyGgk3IOxA1NxdkN8r1JHgkUtMoQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <button id="toggleVisibility">Toggle legend visibility</button>

    <div id="chart" style="width: 650px; height: 250px;"></div>

<!-- end snippet -->
