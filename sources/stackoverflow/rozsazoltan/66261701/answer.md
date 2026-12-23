# Stack Overflow Question 66261701 — Answers

- Question ID: 66261701
- Question title: Realtime ECG Data plotting using ECharts
- Question URL: https://stackoverflow.com/questions/66261701/realtime-ecg-data-plotting-using-echarts
- Question author: Bachu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78191858
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/66261701/realtime-ecg-data-plotting-using-echarts/78191858#78191858
- Question author: Bachu

### Answer Markdown

To achieve this, you just need to consistently get the X-axis right. For example, if we take values from 0 to 100 on the X-axis, I'll start at 0 and go up to 100, then restart at 0 when I get to 100, and so on. It is your responsibility to delete certain values before the given value, like 5-6 values as you mentioned, to create a "blank" space before the given value as your example shows.

The ECharts' example shown always takes new and increasing values on the X-axis, so the value always moves to the right.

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
    // example fix ECG values (1x)
    const sampleECGData = [
      50, 49, 51, 58, 82, 81, 20, 24
    ]

    // generate full ECG data values (infinite)
    function generateECGData() {
      const data = []
      let x = 0
      while (data.length < 100) {
        for (const y of sampleECGData) {
          data.push([x, y])
          x++
          if (data.length >= 100) {
            break
          }
        }
      }
      return data
    }

    // started data
    let data = generateECGData()

    // simulate ECG data value changes
    function simulateECG(index) {
      // just take the value that is 6 steps ahead of the current value and write it into the current value's place
      const newIndex = (index + 6) % 100
      
      // between the current index and the index that is 6 steps ahead, I set every Y value to null (0 is not suitable because the chart draws a line to 0)
      const range = newIndex > index ? data.slice(index + 1, newIndex) : [...data.slice(index + 1), ...data.slice(0, newIndex)];
      for (const i of range) {
        i[1] = null;
      }
      
      // just take the value that is 6 steps ahead of the current value and write it into the current value's place
      data[index][1] = data[newIndex][1]
    }

    let currentIndex = 0
    setInterval(function() {
      simulateECG(currentIndex) // update current and next 5 values
      currentIndex++
      
      if (currentIndex >= 100) currentIndex = 0 // restart (in next interval)
      
      updateChart() // rerender
    }, 200); // example infinite change ECG values

    /**
     ** Chart
     */
    function updateChart () {
      /**
       ** Option
       */
      const option = {
        grid: {
          left: '30px',
          right: '30px',
          top: '10px',
          bottom: '30px'
        },
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            return 'X: ' + params[0].value[0] + '<br/>Y: ' + params[0].value[1];
          },
          axisPointer: {
            animation: false
          }
        },
        xAxis: {
          type: 'value'
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          type: 'line',
          smooth: true,
          data: data
        }]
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

    <div id="chart" style="width: 500px; height: 170px;"></div>

<!-- end snippet -->


The logic of updating the data is up to you. In the example, in an infinite (but fast) loop, every 200ms, I iterate through the X axis ranging from 0 to 100, and I always update the value corresponding to the current X with the value 6 steps ahead of it. I set the Y values between them (current X and 6 steps ahead) to null to create a small gap between the old and new data as in reality.

So, the logic of updating the data is up to you. In the ECharts example you linked, they always removed the 0th data point and pushed a new one. Instead, I overwrite the Y values of my fixed-length array each time.

```js
// started data
let data = generateECGData()

// simulate ECG data value changes
function simulateECG(index) {
  // just take the value that is 6 steps ahead of the current value and write it into the current value's place
  const newIndex = (index + 6) % 100
  
  // between the current index and the index that is 6 steps ahead, I set every Y value to null (0 is not suitable because the chart draws a line to 0)
  const range = newIndex > index ? data.slice(index + 1, newIndex) : [...data.slice(index + 1), ...data.slice(0, newIndex)];
  for (const i of range) {
    i[1] = null;
  }
  
  // just take the value that is 6 steps ahead of the current value and write it into the current value's place
  data[index][1] = data[newIndex][1]
}

let currentIndex = 0
setInterval(function() {
  simulateECG(currentIndex) // update current and next 5 values
  currentIndex++
  
  if (currentIndex >= 100) currentIndex = 0 // restart (in next interval)
  
  updateChart() // rerender
}, 200); // example infinite change ECG values
```

The key is to somehow update the chart after modifying the `data` array and notify that the dataset has changed.


Of course, 100 data points are too few for a real ECG, but this was just an example. The more data you have, the more detailed and nicer the result will be.
