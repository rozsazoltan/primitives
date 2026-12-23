# Stack Overflow Question 78844742

- Question ID: 78844742
- Title: ECharts: Candlestick width not increasing on zoom with time xAxis and 'empty' filterMode
- URL: https://stackoverflow.com/questions/78844742/echarts-candlestick-width-not-increasing-on-zoom-with-time-xaxis-and-empty-fi
- Question author: Xavier Patiño
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Using ECharts, I've noticed that candlesticks don't widen when zooming in with these settings:

 1. xAxis type is 'time'
 2. dataZoom filterMode is 'empty'
 3. Series type is 'candlestick'

```js
var option = {
  xAxis: { type: "time" },
  yAxis: { type: "value", scale: true },
  series: [
    {
      type: "candlestick",
      data: ohlcData,
    },
  ],
  dataZoom: [
    {
      type: "inside",
      xAxisIndex: [0],
      filterMode: "empty",
    },
    {
      type: "slider",
      xAxisIndex: [0],
      filterMode: "empty",
    },
  ],
};
```

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    var dom = document.getElementById("chart-container");
    var myChart = echarts.init(dom);
    var app = {};
    var option;

    // Generate time series data
    const baseDate = new Date(2023, 0, 1);
    const ohlcData = [];
    const dateData = [];
    let prevClose = 50;
    const volatility = 0.02;
    for (let i = 0; i < 300; i++) {
      const date = new Date(baseDate);
      date.setDate(date.getDate() + i);
      dateData.push(date);
      const dailyReturn =
        (Math.random() + Math.random() + Math.random() - 1.5) * volatility;
      const open = prevClose * (1 + (Math.random() - 0.5) * 0.001);
      const close = open * (1 + dailyReturn);
      const high = Math.max(open, close) * (1 + Math.random() * 0.005);
      const low = Math.min(open, close) * (1 - Math.random() * 0.005);
      ohlcData.push([open, close, low, high]);
      prevClose = close;
    }

    // Create chart
    option = {
      xAxis: {
        type: "time",
      },
      yAxis: {
        type: "value",
        scale: true,
      },
      series: [
        {
          type: "candlestick",
          data: ohlcData.map((item, index) => [dateData[index], ...item]),
        },
      ],
      dataZoom: [
        {
          type: "inside",
          xAxisIndex: [0],
          filterMode: "empty",
        },
        {
          type: "slider",
          xAxisIndex: [0],
          filterMode: "empty",
        },
      ],
    };

    myChart.setOption(option);


<!-- language: lang-css -->

    * {
      margin: 0;
      padding: 0;
    }

    #chart-container {
      position: relative;
      height: 100vh;
      overflow: hidden;
    }


<!-- language: lang-html -->

    <script src="https://fastly.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js"></script>

    <div id="chart-container"></div>


<!-- end snippet -->

How can I make candlesticks widen on zoom while keeping the `time` `xAxis` and `empty` `filterMode`?
