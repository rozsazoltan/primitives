# Stack Overflow Question 78893663 — Answers

- Question ID: 78893663
- Question title: Apache eCharts - stacking/unstacking rearranges bars
- Question URL: https://stackoverflow.com/questions/78893663/apache-echarts-stacking-unstacking-rearranges-bars
- Question author: Onychomys
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78969914
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78893663/apache-echarts-stacking-unstacking-rearranges-bars/78969914#78969914
- Question author: Onychomys

### Answer Markdown

### TL;DR

If you want to remove the `stack` from a `serie`, set its value to `null` (or `undefined`).

### How to work stacking in ECharts

With the [`series-bar.stack`](https://echarts.apache.org/en/option.html#series-bar.stack) value, you can change the current state both before and after rendering the chart.

The text passed to the `stack` property must be consistent for all series that you want to merge. If you need multiple groups, you simply need to use different stack names for each group. In my example, I divided a total of 4 series into 2 stacks. If you want to group all series into a single stack, you just need to set the same name for the stack property of all 4 series.

**If you want to remove the `stack` from a `serie`, set its value to `null` (or `undefined`).**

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
      legend: {},
      yAxis: {},
      xAxis: {
        type: 'category',
        data: categoryData,
      },
      series: [
        {
          type: 'bar',
          name: 'firstSerieName',
          data: barData,
          stack: 'firstStackName',
        },
        {
          type: 'bar',
          name: 'secondSerieName',
          data: barData,
          stack: 'secondStackName',
        },
        {
          type: 'bar',
          name: 'thirdSerieName',
          data: barData,
          stack: 'secondStackName',
        },
        {
          type: 'bar',
          name: 'fouthSerieName',
          data: barData,
          stack: 'firstStackName',
        },
      ]
    };

    /**
     ** Render Chart
     */
    chart.setOption(option);

    /**
     ** Track original stack names from option.series
     */
    const originalStacks = option.series.map(series => series.stack);

    /**
     ** Change series stack status by external function
     */
    document.getElementById('toggleStack').addEventListener('click', () => {  
      option.series.forEach((series, index) => {
        const isStacked = series.stack !== null
        
        // if stacked ? remove stack : set original stack name
        series.stack = isStacked ? null : originalStacks[index];
      });
      chart.setOption(option, true);
    });

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.5.0/echarts.min.js" integrity="sha512-k37wQcV4v2h6jgYf5IUz1MoSKPpDs630XGSmCaCCOXxy2awgAWKHGZWr9nMyGgk3IOxA1NxdkN8r1JHgkUtMoQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <button id="toggleStack">Toggle bar stack</button>

    <div id="chart" style="width: 650px; height: 250px;"></div>

<!-- end snippet -->

### Solution

As I mentioned in the 'How to work' section above, if you don't want a column to be stacked, **set the `stack` parameter to `null` (or `undefined`)**.

The issue arises when you want to set them to not be stacked, as in reality, you're assigning each series to a stack, which is named after the corresponding stack index.

**Wrong code from your question**
```js
series.forEach((serie, index) => {
  // index will 1, 2, ... 13 and not null
  serie.stack = shouldStack ? 'stackMe!' : index;
});
```

ECharts displays the stacks in alphabetical order, so your series with the stack property `13` will appear in the last position. Although they don't appear to be stacked, this is because you have only added one series to each stack. In the 'How to work' section, I wrote you two stacks as example so you can see how the unique-name principle of stacking works.

**Successfully** - set `stack` to `null` if you don't want stacking
```js
series.forEach((serie) => {
  serie.stack = shouldStack ? 'stackUniquNameHere' : null;
});
```
